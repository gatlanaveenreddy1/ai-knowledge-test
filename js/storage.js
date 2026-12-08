/**
 * LearnTest - Storage & State Persistence Manager
 * Handles local profile data, completed assessments, bookmarks, Google auth, and theme state.
 */

const STORAGE_KEYS = {
  THEME: "learntest_theme",
  USER_PROFILE: "learntest_user_profile",
  GOOGLE_USER: "learntest_google_user",
  TEST_HISTORY: "learntest_history",
  STATS: "learntest_stats"
};

const DEFAULT_PROFILE = {
  name: "Alex Rivera",
  email: "alex.rivera.dev@gmail.com",
  handle: "@alex_learner",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
  isAvatarUrl: true,
  level: "Knowledge Explorer",
  joinedDate: "Sept 2026",
  streakDays: 4,
  authProvider: "guest",
  preferences: {
    soundEffects: true,
    hapticFeedback: true,
    showTimer: true
  }
};

const DEFAULT_STATS = {
  testsCompleted: 6,
  totalQuestionsAnswered: 48,
  totalCorrect: 39,
  totalSkipped: 4,
  totalIncorrect: 5,
  bestScore: 100,
  averageScore: 81.25,
  totalTimeSpentSeconds: 1140, // 19 minutes
  categoryStats: {
    programming: { tests: 3, avgScore: 85 },
    "web-dev": { tests: 2, avgScore: 80 },
    ai: { tests: 1, avgScore: 75 }
  }
};

const DEFAULT_HISTORY = [
  {
    id: "hist-101",
    topicId: "javascript",
    topicName: "JavaScript",
    categoryName: "Programming",
    difficulty: "Intermediate",
    timestamp: new Date(Date.now() - 3600 * 1000 * 4).toISOString(),
    totalQuestions: 10,
    correctCount: 8,
    incorrectCount: 1,
    skippedCount: 1,
    scorePercentage: 80,
    timeTakenSeconds: 145,
    strongTopics: ["Variables", "Functions"],
    weakTopics: ["Promises", "Async/Await"]
  },
  {
    id: "hist-102",
    topicId: "python",
    topicName: "Python",
    categoryName: "Programming",
    difficulty: "Beginner",
    timestamp: new Date(Date.now() - 3600 * 1000 * 26).toISOString(),
    totalQuestions: 5,
    correctCount: 5,
    incorrectCount: 0,
    skippedCount: 0,
    scorePercentage: 100,
    timeTakenSeconds: 62,
    strongTopics: ["Data Types", "Functions"],
    weakTopics: []
  },
  {
    id: "hist-103",
    topicId: "react",
    topicName: "React.js",
    categoryName: "Web Development",
    difficulty: "Intermediate",
    timestamp: new Date(Date.now() - 3600 * 1000 * 50).toISOString(),
    totalQuestions: 10,
    correctCount: 7,
    incorrectCount: 2,
    skippedCount: 1,
    scorePercentage: 70,
    timeTakenSeconds: 180,
    strongTopics: ["Hooks", "Virtual DOM"],
    weakTopics: ["Lifecycle & Effects"]
  }
];

export const Storage = {
  getTheme() {
    return localStorage.getItem(STORAGE_KEYS.THEME) || "light";
  },

  setTheme(theme) {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    document.documentElement.setAttribute("data-theme", theme);
  },

  getProfile() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
      return data ? JSON.parse(data) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  },

  saveProfile(profile) {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  },

  // User authentication persistence helpers
  getGoogleUser() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.GOOGLE_USER);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  saveGoogleUser(user) {
    localStorage.setItem(STORAGE_KEYS.GOOGLE_USER, JSON.stringify(user));
    
    // Automatically synchronize user profile
    const profile = this.getProfile();
    profile.name = user.name || profile.name;
    profile.email = user.email || profile.email;
    profile.avatar = user.picture || profile.avatar;
    profile.isAvatarUrl = true;
    profile.handle = `@${(user.email || 'user').split('@')[0]}`;
    profile.authProvider = user.authProvider || "email";
    profile.lastLogin = new Date().toISOString();
    this.saveProfile(profile);
  },

  clearGoogleUser() {
    localStorage.removeItem(STORAGE_KEYS.GOOGLE_USER);
    const profile = this.getProfile();
    profile.authProvider = "guest";
    this.saveProfile(profile);
  },

  getStats() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.STATS);
      return data ? JSON.parse(data) : DEFAULT_STATS;
    } catch {
      return DEFAULT_STATS;
    }
  },

  getHistory() {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TEST_HISTORY);
      return data ? JSON.parse(data) : DEFAULT_HISTORY;
    } catch {
      return DEFAULT_HISTORY;
    }
  },

  saveAssessmentResult(result) {
    const history = this.getHistory();
    history.unshift(result);
    localStorage.setItem(STORAGE_KEYS.TEST_HISTORY, JSON.stringify(history));

    // Update aggregate stats
    const stats = this.getStats();
    stats.testsCompleted += 1;
    stats.totalQuestionsAnswered += (result.correctCount + result.incorrectCount);
    stats.totalCorrect += result.correctCount;
    stats.totalIncorrect += result.incorrectCount;
    stats.totalSkipped += result.skippedCount;
    stats.totalTimeSpentSeconds += result.timeTakenSeconds;

    if (result.scorePercentage > stats.bestScore) {
      stats.bestScore = result.scorePercentage;
    }

    const allScores = history.map(h => h.scorePercentage);
    const sum = allScores.reduce((a, b) => a + b, 0);
    stats.averageScore = Math.round((sum / allScores.length) * 10) / 10;

    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
    return stats;
  },

  resetProgress() {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(DEFAULT_STATS));
    localStorage.setItem(STORAGE_KEYS.TEST_HISTORY, JSON.stringify(DEFAULT_HISTORY));
  }
};
