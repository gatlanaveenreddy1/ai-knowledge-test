/**
 * LearnTest - Core Quiz & Assessment Engine
 * Manages active assessment lifecycle, question queue, strict skipping logic,
 * time tracking, scoring calculation, and subtopic mastery profiling.
 */

import { QUESTIONS_BANK, TOPICS } from "./data.js";
import { Storage } from "./storage.js";

export class QuizSession {
  constructor(config) {
    this.topicId = config.topicId;
    this.topicName = config.topicName || "General Assessment";
    this.categoryName = config.categoryName || "Knowledge Test";
    this.difficulty = config.difficulty || "Intermediate"; // "Beginner", "Intermediate", "Advanced", "Mixed"
    this.targetQuestionCount = parseInt(config.questionCount, 10) || 30;
    
    // Internal state
    this.questions = [];
    this.currentIndex = 0;
    this.userAnswers = {}; // { [index]: { selectedIndex, status: 'answered' | 'skipped', timeSpent } }
    this.startTime = null;
    this.endTime = null;
    this.timerInterval = null;
    this.elapsedSeconds = 0;
    this.isCompleted = false;

    this.initQuestions();
  }

  /**
   * Initializes question pool for the session based on topic and difficulty
   */
  initQuestions() {
    let pool = QUESTIONS_BANK[this.topicId] ? [...QUESTIONS_BANK[this.topicId]] : [];

    // Fallback: If not enough questions in this specific topic, supplement from other topics in same domain or general
    if (pool.length < this.targetQuestionCount) {
      const allOtherQuestions = Object.values(QUESTIONS_BANK).flat().filter(q => q.topicId !== this.topicId);
      // shuffle and take needed
      const shuffledOthers = this.shuffleArray([...allOtherQuestions]);
      pool = [...pool, ...shuffledOthers.slice(0, this.targetQuestionCount - pool.length)];
    }

    // Filter by difficulty if not "Mixed"
    if (this.difficulty.toLowerCase() !== "mixed") {
      const diffPool = pool.filter(q => q.difficulty.toLowerCase() === this.difficulty.toLowerCase());
      if (diffPool.length >= this.targetQuestionCount) {
        pool = diffPool;
      }
    }

    // Shuffle pool
    pool = this.shuffleArray(pool);

    // Slice to exact requested count
    this.questions = pool.slice(0, this.targetQuestionCount);

    // If still less than requested, clone with variations to guarantee exact count
    if (this.questions.length < this.targetQuestionCount && this.questions.length > 0) {
      while (this.questions.length < this.targetQuestionCount) {
        const item = { ...this.questions[this.questions.length % pool.length] };
        item.id = `${item.id}-dup-${this.questions.length}`;
        this.questions.push(item);
      }
    }
  }

  shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  start() {
    this.startTime = Date.now();
    this.currentIndex = 0;
    this.elapsedSeconds = 0;
    this.isCompleted = false;
  }

  getCurrentQuestion() {
    if (this.currentIndex >= this.questions.length) return null;
    return {
      questionIndex: this.currentIndex,
      totalQuestions: this.questions.length,
      questionData: this.questions[this.currentIndex],
      savedAnswer: this.userAnswers[this.currentIndex] || null
    };
  }

  /**
   * Submits or selects an answer for the current question
   */
  submitCurrentAnswer(selectedIndex) {
    if (selectedIndex === null || selectedIndex === undefined) return;
    
    this.userAnswers[this.currentIndex] = {
      selectedIndex: parseInt(selectedIndex, 10),
      status: "answered",
      timestamp: Date.now()
    };
  }

  /**
   * Handles user clicking Skip:
   * 1. Marks current question internally as 'skipped'
   * 2. Does NOT reveal question answer
   * 3. Will never prompt this question again in this run
   * 4. Moves immediately to the next question
   */
  skipCurrentQuestion() {
    this.userAnswers[this.currentIndex] = {
      selectedIndex: null,
      status: "skipped",
      timestamp: Date.now()
    };

    return this.next();
  }

  hasAnswerForCurrent() {
    return this.userAnswers[this.currentIndex]?.status === "answered";
  }

  canGoPrevious() {
    return this.currentIndex > 0;
  }

  previous() {
    if (this.canGoPrevious()) {
      this.currentIndex--;
      return true;
    }
    return false;
  }

  canGoNext() {
    return this.currentIndex < this.questions.length - 1;
  }

  next() {
    if (this.canGoNext()) {
      this.currentIndex++;
      return true;
    } else {
      // Reached the end of questions
      return false;
    }
  }

  isLastQuestion() {
    return this.currentIndex === this.questions.length - 1;
  }

  getProgress() {
    const answeredCount = Object.values(this.userAnswers).filter(a => a.status === "answered").length;
    const skippedCount = Object.values(this.userAnswers).filter(a => a.status === "skipped").length;
    const percentage = Math.round(((this.currentIndex + 1) / this.questions.length) * 100);

    return {
      currentNumber: this.currentIndex + 1,
      total: this.questions.length,
      answeredCount,
      skippedCount,
      percentage
    };
  }

  /**
   * Finalizes assessment, calculates score, subtopic analytics, and saves to history
   */
  finish() {
    this.endTime = Date.now();
    this.isCompleted = true;
    const timeTakenSeconds = Math.max(1, Math.round((this.endTime - this.startTime) / 1000));

    let correctCount = 0;
    let incorrectCount = 0;
    let skippedCount = 0;

    const subtopicPerformance = {}; // { [subtopic]: { correct: 0, total: 0 } }
    const detailedReview = [];

    this.questions.forEach((q, idx) => {
      const sub = q.subtopic || "General Concepts";
      if (!subtopicPerformance[sub]) {
        subtopicPerformance[sub] = { correct: 0, incorrect: 0, skipped: 0, total: 0 };
      }
      subtopicPerformance[sub].total += 1;

      const userAns = this.userAnswers[idx];
      let status = "unanswered";
      let userChoice = null;
      let isCorrect = false;

      if (userAns && userAns.status === "skipped") {
        status = "skipped";
        skippedCount++;
        subtopicPerformance[sub].skipped += 1;
      } else if (userAns && userAns.status === "answered") {
        userChoice = userAns.selectedIndex;
        if (userChoice === q.correctIndex) {
          status = "correct";
          correctCount++;
          isCorrect = true;
          subtopicPerformance[sub].correct += 1;
        } else {
          status = "incorrect";
          incorrectCount++;
          subtopicPerformance[sub].incorrect += 1;
        }
      } else {
        status = "skipped";
        skippedCount++;
        subtopicPerformance[sub].skipped += 1;
      }

      detailedReview.push({
        id: q.id,
        questionText: q.question,
        options: q.options,
        correctIndex: q.correctIndex,
        userSelectedIndex: userChoice,
        subtopic: sub,
        explanation: q.explanation,
        status,
        isCorrect
      });
    });

    const totalQuestions = this.questions.length;
    const scorePercentage = Math.round((correctCount / totalQuestions) * 100);

    // Identify strong and weak topics
    const strongTopics = [];
    const weakTopics = [];

    Object.entries(subtopicPerformance).forEach(([sub, data]) => {
      const accuracy = (data.correct / data.total) * 100;
      if (accuracy >= 75) {
        strongTopics.push(sub);
      } else {
        weakTopics.push(sub);
      }
    });

    // If strongTopics empty but scored well, push majority
    if (strongTopics.length === 0 && correctCount > 0) {
      strongTopics.push("General Fundamentals");
    }
    if (weakTopics.length === 0 && (incorrectCount > 0 || skippedCount > 0)) {
      weakTopics.push("Advanced Edge Cases");
    }

    const result = {
      id: "result-" + Date.now(),
      topicId: this.topicId,
      topicName: this.topicName,
      categoryName: this.categoryName,
      difficulty: this.difficulty,
      timestamp: new Date().toISOString(),
      totalQuestions,
      correctCount,
      incorrectCount,
      skippedCount,
      scorePercentage,
      timeTakenSeconds,
      strongTopics,
      weakTopics,
      detailedReview
    };

    // Save to local storage
    Storage.saveAssessmentResult(result);

    return result;
  }
}
