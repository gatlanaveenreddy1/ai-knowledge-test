/**
 * LearnTest - Main Application Logic & View Router
 * Orchestrates navigation, theme management, search filters, quiz interactions,
 * charts, and performance telemetry.
 */

import { CATEGORIES, TOPICS, QUESTIONS_BANK, ROADMAP_FEATURES } from "./data.js";
import { Storage } from "./storage.js";
import { QuizSession } from "./quiz.js";

const PLAYGROUND_TEMPLATES = {
  landing: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Apex Design — Modern Webpage</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', system-ui, sans-serif; }
    body { background: #0b0f19; color: #f3f4f6; min-height: 100vh; display: flex; flex-direction: column; }
    header { display: flex; justify-content: space-between; align-items: center; padding: 1.25rem 2rem; border-bottom: 1px solid rgba(255,255,255,0.08); background: rgba(15,23,42,0.8); }
    .brand { font-size: 1.35rem; font-weight: 800; background: linear-gradient(135deg, #6366f1, #a855f7, #ec4899); -webkit-background-clip: text; color: transparent; }
    nav a { color: #94a3b8; text-decoration: none; margin-left: 1.5rem; font-size: 0.95rem; font-weight: 500; transition: color 0.2s; }
    nav a:hover { color: #fff; }
    .hero { text-align: center; padding: 3.5rem 1.5rem; max-width: 800px; margin: 0 auto; flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; }
    .pill { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.35rem 1rem; border-radius: 999px; background: rgba(99,102,241,0.15); border: 1px solid rgba(99,102,241,0.3); color: #818cf8; font-size: 0.85rem; font-weight: 600; margin-bottom: 1.5rem; }
    h1 { font-size: 2.5rem; font-weight: 800; line-height: 1.15; margin-bottom: 1.25rem; letter-spacing: -0.02em; }
    h1 span { background: linear-gradient(135deg, #38bdf8, #818cf8); -webkit-background-clip: text; color: transparent; }
    p { color: #94a3b8; font-size: 1.05rem; line-height: 1.6; margin-bottom: 2rem; }
    .btn-group { display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center; }
    .btn-primary { background: linear-gradient(135deg, #6366f1, #4f46e5); color: #fff; border: none; padding: 0.85rem 1.8rem; border-radius: 10px; font-weight: 600; font-size: 1rem; cursor: pointer; transition: transform 0.2s; }
    .btn-primary:hover { transform: translateY(-2px); }
    .btn-secondary { background: rgba(255,255,255,0.05); color: #e2e8f0; border: 1px solid rgba(255,255,255,0.15); padding: 0.85rem 1.8rem; border-radius: 10px; font-weight: 600; font-size: 1rem; cursor: pointer; }
    .interactive-card { margin-top: 2.5rem; background: rgba(30,41,59,0.5); border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 1.25rem 2rem; display: flex; align-items: center; gap: 1.5rem; }
    .counter-badge { font-size: 1.75rem; font-weight: 800; color: #38bdf8; font-family: monospace; }
    footer { text-align: center; padding: 1.5rem; color: #64748b; font-size: 0.85rem; border-top: 1px solid rgba(255,255,255,0.06); }
  </style>
</head>
<body>
  <header>
    <div class="brand">✨ ApexWeb</div>
    <nav>
      <a href="#features">Features</a>
      <a href="#demo">Live Demo</a>
      <a href="#about">About</a>
    </nav>
  </header>

  <main class="hero">
    <div class="pill">🚀 HTML5 Webpage Coding</div>
    <h1>Build Beautiful Web Experiences <span>In Real Time</span></h1>
    <p>This is a live interactive HTML5 webpage template. Edit the HTML, CSS, or JavaScript on the left to see instant updates!</p>
    
    <div class="btn-group">
      <button class="btn-primary" onclick="triggerBoost()">🔥 Boost Momentum</button>
      <button class="btn-secondary" onclick="toggleTheme()">🌗 Toggle Glow</button>
    </div>

    <div class="interactive-card">
      <div>
        <div style="font-size: 0.85rem; color: #94a3b8; text-transform: uppercase;">Live Clicks Count</div>
        <div class="counter-badge" id="clickCounter">0 Clicks</div>
      </div>
      <p style="font-size: 0.9rem; margin: 0;">Click the Boost button to execute JavaScript events in this sandbox.</p>
    </div>
  </main>

  <footer>
    &copy; 2026 ApexWeb. Rendered in LearnTest Sandbox.
  </footer>

  <script>
    let count = 0;
    function triggerBoost() {
      count++;
      document.getElementById('clickCounter').textContent = count + (count === 1 ? ' Click' : ' Clicks');
    }
    function toggleTheme() {
      const hero = document.querySelector('.hero');
      hero.style.background = hero.style.background ? '' : 'radial-gradient(circle at center, rgba(99,102,241,0.15) 0%, transparent 70%)';
    }
  </script>
</body>
</html>`,

  card: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Glassmorphic Learner Profile</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', system-ui, sans-serif; }
    body { background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #311042 100%); min-height: 100vh; display: grid; place-items: center; padding: 1rem; color: #fff; }
    .glass-card { width: 100%; max-width: 420px; background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(255, 255, 255, 0.15); border-radius: 20px; padding: 2rem; backdrop-filter: blur(16px); box-shadow: 0 20px 50px rgba(0,0,0,0.5); text-align: center; }
    .avatar-wrapper { position: relative; width: 90px; height: 90px; margin: 0 auto 1.25rem; }
    .avatar-img { width: 100%; height: 100%; border-radius: 50%; object-fit: cover; border: 3px solid #6366f1; }
    .status-dot { position: absolute; bottom: 4px; right: 4px; width: 16px; height: 16px; background: #10b981; border: 3px solid #1e1b4b; border-radius: 50%; }
    h2 { font-size: 1.5rem; font-weight: 700; margin-bottom: 0.25rem; }
    .handle { color: #818cf8; font-size: 0.9rem; margin-bottom: 1.25rem; }
    .skills-box { background: rgba(0,0,0,0.25); border-radius: 12px; padding: 1rem; margin-bottom: 1.5rem; text-align: left; }
    .skill-row { margin-bottom: 0.75rem; }
    .skill-label { display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.25rem; }
    .progress-track { height: 8px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden; }
    .progress-fill { height: 100%; border-radius: 4px; transition: width 0.8s; }
    .fill-html { width: 96%; background: #f97316; }
    .fill-css { width: 92%; background: #38bdf8; }
    .fill-js { width: 88%; background: #f59e0b; }
    .btn-connect { width: 100%; padding: 0.85rem; border: none; border-radius: 12px; background: linear-gradient(135deg, #6366f1, #ec4899); color: white; font-weight: 700; font-size: 0.95rem; cursor: pointer; }
    .btn-connect:hover { opacity: 0.9; }
  </style>
</head>
<body>
  <div class="glass-card">
    <div class="avatar-wrapper">
      <img class="avatar-img" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" alt="Avatar">
      <div class="status-dot"></div>
    </div>
    <h2>Alex Rivera</h2>
    <div class="handle">@frontend_dev &bull; Web Architect</div>

    <div class="skills-box">
      <div class="skill-row">
        <div class="skill-label"><span>HTML5 Semantics</span><span>96%</span></div>
        <div class="progress-track"><div class="progress-fill fill-html"></div></div>
      </div>
      <div class="skill-row">
        <div class="skill-label"><span>CSS3 Grid & Flexbox</span><span>92%</span></div>
        <div class="progress-track"><div class="progress-fill fill-css"></div></div>
      </div>
      <div class="skill-row">
        <div class="skill-label"><span>JavaScript ES6+</span><span>88%</span></div>
        <div class="progress-track"><div class="progress-fill fill-js"></div></div>
      </div>
    </div>

    <button class="btn-connect" onclick="alert('Profile Connected!')">Connect &amp; Collaborate</button>
  </div>
</body>
</html>`,

  quiz: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Mini Assessment Quiz</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, sans-serif; }
    body { background: #0f172a; color: #e2e8f0; min-height: 100vh; display: grid; place-items: center; padding: 1.5rem; }
    .quiz-card { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 2rem; max-width: 520px; width: 100%; box-shadow: 0 10px 30px rgba(0,0,0,0.4); }
    .badge { display: inline-block; background: #6366f1; color: #fff; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; padding: 0.25rem 0.6rem; border-radius: 6px; margin-bottom: 1rem; }
    h2 { font-size: 1.25rem; font-weight: 700; margin-bottom: 1.25rem; line-height: 1.4; color: #f8fafc; }
    .options-group { display: flex; flex-direction: column; gap: 0.75rem; margin-bottom: 1.5rem; }
    .option-item { display: flex; align-items: center; gap: 0.75rem; background: #0f172a; border: 1.5px solid #334155; border-radius: 10px; padding: 0.85rem 1rem; cursor: pointer; transition: all 0.2s; font-size: 0.95rem; }
    .option-item:hover { border-color: #6366f1; background: #1e1b4b; }
    .option-item.correct { border-color: #10b981; background: rgba(16,185,129,0.15); color: #34d399; font-weight: 600; }
    .option-item.wrong { border-color: #ef4444; background: rgba(239,68,68,0.15); color: #f87171; }
    .result-msg { margin-top: 1rem; text-align: center; font-weight: 600; font-size: 0.95rem; display: none; }
  </style>
</head>
<body>
  <div class="quiz-card">
    <span class="badge">Question 1 of 1</span>
    <h2>Which HTML5 tag is the most semantically appropriate for self-contained independent content (such as a blog post)?</h2>
    
    <div class="options-group" id="options">
      <div class="option-item" onclick="selectAnswer(this, false)">&lt;div class="blog"&gt;</div>
      <div class="option-item" onclick="selectAnswer(this, false)">&lt;section&gt;</div>
      <div class="option-item" onclick="selectAnswer(this, true)">&lt;article&gt;</div>
      <div class="option-item" onclick="selectAnswer(this, false)">&lt;aside&gt;</div>
    </div>

    <div class="result-msg" id="resultMsg"></div>
  </div>

  <script>
    function selectAnswer(element, isCorrect) {
      const items = document.querySelectorAll('.option-item');
      items.forEach(item => item.style.pointerEvents = 'none');
      const msg = document.getElementById('resultMsg');
      msg.style.display = 'block';

      if (isCorrect) {
        element.classList.add('correct');
        msg.textContent = '🎉 Correct! <article> represents a self-contained composition.';
        msg.style.color = '#34d399';
      } else {
        element.classList.add('wrong');
        items[2].classList.add('correct');
        msg.textContent = '❌ Incorrect. The correct semantic element is <article>.';
        msg.style.color = '#f87171';
      }
    }
  </script>
</body>
</html>`,

  pricing: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pricing Table</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, sans-serif; }
    body { background: #090d16; color: #f8fafc; min-height: 100vh; padding: 3rem 1.5rem; display: flex; flex-direction: column; align-items: center; }
    h1 { font-size: 2.25rem; font-weight: 800; margin-bottom: 0.5rem; text-align: center; }
    p { color: #94a3b8; margin-bottom: 2.5rem; text-align: center; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; max-width: 900px; width: 100%; }
    .card { background: #131b2e; border: 1px solid #1e293b; border-radius: 16px; padding: 2rem; display: flex; flex-direction: column; }
    .card.featured { border-color: #6366f1; background: linear-gradient(180deg, #1e1b4b 0%, #131b2e 100%); box-shadow: 0 10px 30px rgba(99,102,241,0.25); }
    .plan-name { font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem; }
    .price { font-size: 2.5rem; font-weight: 800; margin-bottom: 1.5rem; color: #38bdf8; }
    .price span { font-size: 1rem; color: #94a3b8; font-weight: 500; }
    ul { list-style: none; margin-bottom: 2rem; flex: 1; display: flex; flex-direction: column; gap: 0.75rem; color: #cbd5e1; font-size: 0.95rem; }
    li::before { content: "✓ "; color: #10b981; font-weight: bold; }
    .btn { padding: 0.85rem; border-radius: 10px; border: none; font-weight: 700; cursor: pointer; }
    .btn-plan { background: #6366f1; color: #fff; }
    .btn-outline { background: transparent; border: 1px solid #334155; color: #cbd5e1; }
  </style>
</head>
<body>
  <h1>Flexible Knowledge Plans</h1>
  <p>Select the plan tailored to your learning acceleration.</p>
  <div class="grid">
    <div class="card">
      <div class="plan-name">Free Learner</div>
      <div class="price">$0 <span>/ month</span></div>
      <ul>
        <li>Unlimited Topic Quizzes</li>
        <li>Basic Analytics</li>
        <li>Standard Question Pools</li>
      </ul>
      <button class="btn btn-outline">Current Plan</button>
    </div>
    <div class="card featured">
      <div class="plan-name">Pro Master 🚀</div>
      <div class="price">$12 <span>/ month</span></div>
      <ul>
        <li>AI Adaptive Testing</li>
        <li>Granular Radar Reports</li>
        <li>HTML Code Sandbox Export</li>
        <li>Verified Knowledge Badges</li>
      </ul>
      <button class="btn btn-plan">Upgrade to Pro</button>
    </div>
  </div>
</body>
</html>`,

  todo: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Task Tracker Web App</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, sans-serif; }
    body { background: #0f172a; color: #f8fafc; min-height: 100vh; display: grid; place-items: center; padding: 1.5rem; }
    .app-box { background: #1e293b; border: 1px solid #334155; border-radius: 16px; width: 100%; max-width: 440px; padding: 2rem; box-shadow: 0 10px 30px rgba(0,0,0,0.5); }
    h2 { font-size: 1.5rem; font-weight: 800; margin-bottom: 1.25rem; display: flex; justify-content: space-between; align-items: center; }
    .task-input-group { display: flex; gap: 0.5rem; margin-bottom: 1.25rem; }
    input { flex: 1; background: #0f172a; border: 1px solid #334155; border-radius: 8px; padding: 0.75rem 1rem; color: #fff; font-size: 0.95rem; }
    button.btn-add { background: #6366f1; color: white; border: none; border-radius: 8px; padding: 0.75rem 1.25rem; font-weight: 700; cursor: pointer; }
    ul { list-style: none; display: flex; flex-direction: column; gap: 0.5rem; }
    li { background: #0f172a; border: 1px solid #334155; padding: 0.75rem 1rem; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; transition: 0.2s; }
    li.done { text-decoration: line-through; opacity: 0.5; border-color: #10b981; }
    .badge-count { font-size: 0.85rem; color: #818cf8; font-weight: 600; }
  </style>
</head>
<body>
  <div class="app-box">
    <h2>
      <span>Study Goals</span>
      <span class="badge-count" id="countBadge">3 Tasks</span>
    </h2>
    <div class="task-input-group">
      <input type="text" id="taskInput" placeholder="Add new learning objective...">
      <button class="btn-add" onclick="addTask()">Add</button>
    </div>
    <ul id="taskList">
      <li onclick="toggleTask(this)">Master HTML5 semantic tags</li>
      <li onclick="toggleTask(this)">Complete CSS Grid challenge</li>
      <li onclick="toggleTask(this)">Build responsive Webpage</li>
    </ul>
  </div>

  <script>
    function addTask() {
      const input = document.getElementById('taskInput');
      const val = input.value.trim();
      if (!val) return;
      const li = document.createElement('li');
      li.textContent = val;
      li.onclick = function() { toggleTask(this); };
      document.getElementById('taskList').appendChild(li);
      input.value = '';
      updateCount();
    }
    function toggleTask(el) {
      el.classList.toggle('done');
      updateCount();
    }
    function updateCount() {
      const all = document.querySelectorAll('#taskList li').length;
      const done = document.querySelectorAll('#taskList li.done').length;
      document.getElementById('countBadge').textContent = (all - done) + ' Remaining';
    }
    updateCount();
  </script>
</body>
</html>`,

  blank: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My New Webpage</title>
  <style>
    body {
      font-family: system-ui, sans-serif;
      background: #f8fafc;
      color: #0f172a;
      padding: 2rem;
      line-height: 1.6;
    }
    h1 {
      color: #4f46e5;
    }
  </style>
</head>
<body>
  <h1>Hello, LearnTest World!</h1>
  <p>Start writing your custom HTML5, CSS3, and JavaScript code here.</p>
</body>
</html>`
};

class LearnTestApp {
  constructor() {
    // Application State
    this.currentView = "home";
    this.selectedCategory = CATEGORIES[0]; // Default: Programming
    this.selectedTopic = TOPICS.programming[0]; // Default: JavaScript
    this.setupDifficulty = "Intermediate";
    this.setupQuestionCount = 30;
    this.activeQuiz = null;
    this.timerInterval = null;
    this.playgroundInitialized = false;
    this.playgroundDebounce = null;

    // DOM Cache
    this.dom = {
      views: document.querySelectorAll(".view-section"),
      navLinks: document.querySelectorAll(".nav-link"),
      themeToggleBtn: document.getElementById("theme-toggle-btn"),
      themeIcon: document.getElementById("theme-icon"),
      categoriesGrid: document.getElementById("categories-grid-container"),
      categorySearchInput: document.getElementById("category-search-input"),
      topicsGrid: document.getElementById("topics-grid-container"),
      topicSearchInput: document.getElementById("topic-search-input"),
      topicsViewTitle: document.getElementById("topics-view-title"),
      topicsViewDesc: document.getElementById("topics-view-desc"),
      categoryBreadcrumb: document.getElementById("current-category-breadcrumb"),
      
      // Setup elements
      setupTopicBadge: document.getElementById("setup-topic-badge"),
      setupTopicIcon: document.getElementById("setup-topic-icon"),
      setupTopicName: document.getElementById("setup-topic-name"),
      difficultyChoices: document.querySelectorAll("#difficulty-selector .pill-choice"),
      questionCountChoices: document.querySelectorAll("#question-count-selector .pill-choice"),
      startTestActionBtn: document.getElementById("btn-start-test-action"),
      
      // Quiz elements
      quizBadgeTopic: document.getElementById("quiz-badge-topic"),
      quizQuestionCounter: document.getElementById("quiz-question-counter"),
      quizTimerDisplay: document.getElementById("quiz-timer-display"),
      quizProgressBar: document.getElementById("quiz-progress-bar"),
      quizSubtopicTag: document.getElementById("quiz-subtopic-tag"),
      quizQuestionPrompt: document.getElementById("quiz-question-prompt"),
      quizOptionsList: document.getElementById("quiz-options-list"),
      btnQuizSkip: document.getElementById("btn-quiz-skip"),
      btnQuizSubmit: document.getElementById("btn-quiz-submit"),
      btnSubmitLabel: document.getElementById("btn-submit-label"),
      btnQuitQuiz: document.getElementById("btn-quit-quiz"),
      
      // Results elements
      resultsTopicSubtitle: document.getElementById("results-topic-subtitle"),
      resultsScorePercentage: document.getElementById("results-score-percentage"),
      scoreCircleProgress: document.getElementById("score-circle-progress"),
      resTotalQ: document.getElementById("res-total-q"),
      resCorrectQ: document.getElementById("res-correct-q"),
      resIncorrectQ: document.getElementById("res-incorrect-q"),
      resSkippedQ: document.getElementById("res-skipped-q"),
      resTimeTaken: document.getElementById("res-time-taken"),
      resultsStrongTopicsList: document.getElementById("results-strong-topics-list"),
      resultsWeakTopicsList: document.getElementById("results-weak-topics-list"),
      resultsReviewContainer: document.getElementById("results-review-container"),
      btnRetakeTest: document.getElementById("btn-retake-test"),
      btnChooseAnotherTopic: document.getElementById("btn-choose-another-topic"),
      btnResultsToDashboard: document.getElementById("btn-results-to-dashboard"),
      
      // Dashboard elements
      dashUserName: document.getElementById("dash-user-name"),
      navUserName: document.getElementById("nav-user-name"),
      dashTestsCompleted: document.getElementById("dash-tests-completed"),
      dashAverageScore: document.getElementById("dash-average-score"),
      dashBestScore: document.getElementById("dash-best-score"),
      dashQuestionsAnswered: document.getElementById("dash-questions-answered"),
      dashBarChartContainer: document.getElementById("dash-bar-chart-container"),
      dashCategoryMasteryList: document.getElementById("dash-category-mastery-list"),
      dashHistoryList: document.getElementById("dash-history-list"),
      
      // Roadmap
      roadmapGridContainer: document.getElementById("roadmap-grid-container"),

      // Playground elements
      playgroundCodeInput: document.getElementById("playground-code-input"),
      playgroundPreviewFrame: document.getElementById("playground-preview-frame"),
      playgroundPresetSelect: document.getElementById("playground-preset-select"), // Old, may be unused
      playgroundLanguageSelect: document.getElementById("playground-language-select"),
      btnPlaygroundRun: document.getElementById("btn-playground-run"),
      btnPlaygroundDownload: document.getElementById("btn-playground-download"),
      btnPlaygroundCopy: document.getElementById("btn-playground-copy"),
      btnPlaygroundReset: document.getElementById("btn-playground-reset"),
      btnPlaygroundFullscreen: document.getElementById("btn-playground-fullscreen"),
      btnPlaygroundSettings: document.getElementById("btn-playground-settings"),
      playgroundTabs: document.querySelectorAll(".pg-tab"),
      btnBrowserRefresh: document.getElementById("btn-browser-refresh"),
      snippetChips: document.querySelectorAll(".btn-snippet-chip"),

      // Authentication & Profile Elements
      navLoginBtn: document.getElementById("nav-login-btn"),
      profilePillBtn: document.getElementById("profile-pill-btn"),
      navProfileAvatar: document.getElementById("nav-profile-avatar"),
      authModal: document.getElementById("auth-modal"),
      authModalCloseBtn: document.getElementById("auth-modal-close-btn"),
      profileModal: document.getElementById("profile-modal"),
      profileModalCloseBtn: document.getElementById("profile-modal-close-btn"),
      authEmailForm: document.getElementById("auth-email-form"),
      authEmailInput: document.getElementById("auth-email-input"),
      btnUserLogout: document.getElementById("btn-user-logout"),
      btnProfileToDashboard: document.getElementById("btn-profile-to-dashboard"),

      // Security & Proctoring elements
      securityToast: document.getElementById("security-toast"),
      proctorModal: document.getElementById("proctor-fullscreen-modal"),
      btnResumeFullscreen: document.getElementById("btn-resume-fullscreen"),
      proctorModalTitle: document.getElementById("proctor-modal-title"),
      proctorModalDesc: document.getElementById("proctor-modal-desc")
    };

    this.focusViolationCount = 0;
    this.toastTimeout = null;

    this.init();
  }

  init() {
    this.initTheme();
    this.bindEvents();
    this.bindSecurityListeners();
    this.initDeviceGuard();
    this.renderCategories();
    this.renderRoadmap();
    this.handleRoute();
    this.updateDashboard();
    // Update Auth UI state
    this.updateAuthUI();
  }

  initDeviceGuard() {
    const updateWidth = () => {
      const el = document.getElementById("device-guard-current-width");
      if (el) {
        el.textContent = `${window.innerWidth}px wide (Required: >= 1024px)`;
      }
    };
    window.addEventListener("resize", updateWidth);
    updateWidth();
  }

  /* ================= FULLSCREEN & SECURITY SYSTEM ================= */
  enterFullscreen() {
    const elem = document.documentElement;
    try {
      if (elem.requestFullscreen) {
        elem.requestFullscreen().catch((err) => {
          console.warn("Fullscreen error:", err);
        });
      } else if (elem.webkitRequestFullscreen) {
        elem.webkitRequestFullscreen();
      } else if (elem.mozRequestFullScreen) {
        elem.mozRequestFullScreen();
      } else if (elem.msRequestFullscreen) {
        elem.msRequestFullscreen();
      }
    } catch (err) {
      console.warn("Fullscreen request failed:", err);
    }
  }

  exitFullscreen() {
    if (document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement) {
      try {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        } else if (document.mozCancelFullScreen) {
          document.mozCancelFullScreen();
        } else if (document.msExitFullscreen) {
          document.msExitFullscreen();
        }
      } catch (err) {
        console.warn("Exit fullscreen error:", err);
      }
    }
  }

  showSecurityToast(message, icon = '<i class="fa-solid fa-shield-halved"></i>') {
    const toast = this.dom.securityToast;
    if (!toast) return;
    const msgElem = toast.querySelector("#security-toast-msg");
    const iconElem = toast.querySelector("#security-toast-icon");
    if (msgElem) msgElem.textContent = message;
    if (iconElem) iconElem.innerHTML = icon;
    
    toast.classList.add("show");
    clearTimeout(this.toastTimeout);
    this.toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  bindSecurityListeners() {
    // 1. Prevent Right-Click Context Menu during quiz
    document.addEventListener("contextmenu", (e) => {
      if (this.currentView === "quiz") {
        e.preventDefault();
        this.showSecurityToast("Right-click context menu is disabled during assessment.", '<i class="fa-solid fa-ban"></i>');
      }
    });

    // 2. Prevent Copy, Cut, Paste during quiz
    document.addEventListener("copy", (e) => {
      if (this.currentView === "quiz") {
        e.preventDefault();
        this.showSecurityToast("Copying question text or options is blocked.", '<i class="fa-solid fa-triangle-exclamation"></i>');
      }
    });

    document.addEventListener("cut", (e) => {
      if (this.currentView === "quiz") {
        e.preventDefault();
        this.showSecurityToast("Cut action is blocked.", '<i class="fa-solid fa-triangle-exclamation"></i>');
      }
    });

    document.addEventListener("paste", (e) => {
      if (this.currentView === "quiz") {
        e.preventDefault();
        this.showSecurityToast("Pasting is blocked during active assessment.", '<i class="fa-solid fa-triangle-exclamation"></i>');
      }
    });

    // 3. Prevent text selection & dragging in quiz mode
    document.addEventListener("selectstart", (e) => {
      if (this.currentView === "quiz") {
        e.preventDefault();
      }
    });

    document.addEventListener("dragstart", (e) => {
      if (this.currentView === "quiz") {
        e.preventDefault();
      }
    });

    // 4. Monitor Fullscreen state changes (Auto submit if exiting fullscreen)
    document.addEventListener("fullscreenchange", () => this.handleFullscreenChange());
    document.addEventListener("webkitfullscreenchange", () => this.handleFullscreenChange());
    document.addEventListener("mozfullscreenchange", () => this.handleFullscreenChange());
    document.addEventListener("MSFullscreenChange", () => this.handleFullscreenChange());

    // 5. Monitor Tab Switch / Visibility Change (Strict exam integrity)
    document.addEventListener("visibilitychange", () => {
      if (this.currentView === "quiz" && this.activeQuiz && !this.activeQuiz.isCompleted) {
        if (document.hidden) {
          this.focusViolationCount++;
          if (this.focusViolationCount >= 2) {
            this.showSecurityToast("Multiple tab switches detected. Exam automatically submitted.", '<i class="fa-solid fa-triangle-exclamation"></i>');
            this.finishAssessment();
          } else {
            this.showSecurityToast("Tab switch detected! Warning: Tab switching is prohibited.", '<i class="fa-solid fa-triangle-exclamation"></i>');
          }
        }
      }
    });

    // Modal Resume Fullscreen Button
    this.dom.btnResumeFullscreen?.addEventListener("click", () => {
      this.dom.proctorModal?.classList.remove("active");
      this.enterFullscreen();
    });
  }

  handleFullscreenChange() {
    const isFullscreen = !!(document.fullscreenElement || document.webkitFullscreenElement || document.mozFullScreenElement || document.msFullscreenElement);
    if (this.currentView === "quiz" && this.activeQuiz && !this.activeQuiz.isCompleted) {
      if (!isFullscreen) {
        this.showSecurityToast("Exited full screen — Assessment automatically submitted.", '<i class="fa-solid fa-triangle-exclamation"></i>');
        this.finishAssessment();
      }
    }
  }

  showProctorWarningModal(title, description) {
    if (!this.dom.proctorModal) return;
    if (this.dom.proctorModalTitle) this.dom.proctorModalTitle.textContent = title;
    if (this.dom.proctorModalDesc) this.dom.proctorModalDesc.textContent = description;
    this.dom.proctorModal.classList.add("active");
  }

  /* ================= THEME SYSTEM ================= */
  initTheme() {
    const savedTheme = Storage.getTheme();
    document.documentElement.setAttribute("data-theme", savedTheme);
    if (this.dom.themeIcon) {
      this.dom.themeIcon.innerHTML = savedTheme === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    }
  }

  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    Storage.setTheme(newTheme);
    if (this.dom.themeIcon) {
      this.dom.themeIcon.innerHTML = newTheme === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    }
  }

  /* ================= ROUTING & NAVIGATION ================= */
  navigate(viewName) {
    window.location.hash = viewName;
  }

  handleRoute() {
    const hash = window.location.hash.replace("#", "") || "home";
    this.switchView(hash);
  }

  switchView(viewName) {
    const validViews = ["home", "interests", "topics", "setup", "quiz", "results", "dashboard", "roadmap", "playground"];
    const target = validViews.includes(viewName) ? viewName : "home";
    
    // Prevent leaving quiz accidentally
    if (this.currentView === "quiz" && target !== "quiz" && target !== "results" && this.activeQuiz && !this.activeQuiz.isCompleted) {
      const confirmLeave = window.confirm("Are you sure you want to leave the active assessment? Your current session progress will be lost.");
      if (!confirmLeave) {
        window.location.hash = "quiz";
        return;
      }
      this.clearQuizTimer();
    }

    this.currentView = target;

    // Toggle quiz full focus mode (Hiding Navbar & Footer during test)
    if (target === "quiz") {
      document.body.classList.add("in-quiz-mode");
    } else {
      document.body.classList.remove("in-quiz-mode");
    }

    // Toggle playground mode for no-scrollbar fullscreen view
    if (target === "playground") {
      document.body.classList.add("in-playground-mode");
    } else {
      document.body.classList.remove("in-playground-mode");
    }

    // Update active view class
    this.dom.views.forEach(v => {
      if (v.id === `view-${target}`) {
        v.classList.add("active");
      } else {
        v.classList.remove("active");
      }
    });

    // Update nav links
    this.dom.navLinks.forEach(link => {
      if (link.dataset.view === target) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });

    // View specific hooks
    if (target === "topics") {
      this.renderTopics();
    } else if (target === "setup") {
      this.renderSetup();
    } else if (target === "dashboard") {
      this.updateDashboard();
    } else if (target === "playground") {
      this.initPlayground();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ================= EVENT BINDINGS ================= */
  bindEvents() {
    // Hash change router
    window.addEventListener("hashchange", () => this.handleRoute());

    // Theme toggle
    this.dom.themeToggleBtn?.addEventListener("click", () => this.toggleTheme());

    // Auth & Profile Modal triggers
    this.dom.navLoginBtn?.addEventListener("click", () => this.openAuthModal());
    this.dom.profilePillBtn?.addEventListener("click", () => this.openProfileModal());
    this.dom.authModalCloseBtn?.addEventListener("click", () => this.closeAuthModal());
    this.dom.profileModalCloseBtn?.addEventListener("click", () => this.closeProfileModal());

    // Close on background overlay click
    this.dom.authModal?.addEventListener("click", (e) => {
      if (e.target === this.dom.authModal) this.closeAuthModal();
    });
    this.dom.profileModal?.addEventListener("click", (e) => {
      if (e.target === this.dom.profileModal) this.closeProfileModal();
    });

    // Direct Email Sign-In form submit
    this.dom.authEmailForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = this.dom.authEmailInput?.value?.trim();
      if (email) {
        this.handleEmailSignIn(email);
      }
    });

    // Profile Modal actions
    this.dom.btnProfileToDashboard?.addEventListener("click", () => {
      this.closeProfileModal();
      this.navigate("dashboard");
    });
    this.dom.btnUserLogout?.addEventListener("click", () => this.handleLogout());

    // Home CTA buttons
    document.getElementById("hero-start-btn")?.addEventListener("click", () => this.navigate("interests"));
    document.getElementById("hero-explore-btn")?.addEventListener("click", () => this.navigate("topics"));
    document.getElementById("hero-playground-btn")?.addEventListener("click", () => this.navigate("playground"));
    document.getElementById("home-direct-interests-btn")?.addEventListener("click", () => this.navigate("interests"));
    document.getElementById("dash-new-test-btn")?.addEventListener("click", () => this.navigate("interests"));
    document.getElementById("dash-view-all-topics-btn")?.addEventListener("click", () => this.navigate("topics"));

    // Playground Interactive Controls
    this.dom.playgroundTabs?.forEach(tab => {
      tab.addEventListener("click", () => {
        const lang = tab.dataset.lang;
        if (!lang) return;
        
        // Update active visual
        this.dom.playgroundTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        
        // Save current code before switching
        if (this.currentPlaygroundLang && this.dom.playgroundCodeInput) {
          this.playgroundCode[this.currentPlaygroundLang] = this.dom.playgroundCodeInput.value;
        }
        
        // Switch language state
        this.currentPlaygroundLang = lang;
        if (this.dom.playgroundCodeInput) {
          this.dom.playgroundCodeInput.value = this.playgroundCode[lang] || "";
          this.updatePlaygroundStats(this.playgroundCode[lang] || "");
        }
      });
    });

    this.dom.btnPlaygroundRun?.addEventListener("click", () => {
      if (this.currentPlaygroundLang && this.dom.playgroundCodeInput) {
        this.playgroundCode[this.currentPlaygroundLang] = this.dom.playgroundCodeInput.value;
      }
      this.renderPlaygroundPreview();
      this.showSecurityToast("Webpage render updated!", '<i class="fa-solid fa-play text-primary"></i>');
    });

    this.dom.btnBrowserRefresh?.addEventListener("click", () => {
      if (this.currentPlaygroundLang && this.dom.playgroundCodeInput) {
        this.playgroundCode[this.currentPlaygroundLang] = this.dom.playgroundCodeInput.value;
      }
      this.renderPlaygroundPreview();
    });

    this.dom.playgroundPresetSelect?.addEventListener("change", (e) => {
      this.handlePlaygroundTemplateChange(e.target.value);
    });

    this.dom.playgroundLanguageSelect?.addEventListener("change", (e) => {
      if (e.target.value !== "web") {
        this.showSecurityToast(e.target.options[e.target.selectedIndex].text + " compiler is coming soon!", '<i class="fa-solid fa-code text-primary"></i>');
        e.target.value = "web";
      }
    });

    this.dom.btnPlaygroundSettings?.addEventListener("click", () => {
      this.showSecurityToast("Playground settings coming soon!", '<i class="fa-solid fa-gear text-primary"></i>');
    });

    this.dom.btnPlaygroundDownload?.addEventListener("click", () => this.handlePlaygroundDownload());
    this.dom.btnPlaygroundCopy?.addEventListener("click", () => this.handlePlaygroundCopy());
    this.dom.btnPlaygroundReset?.addEventListener("click", () => {
      if (this.playgroundCode) {
        this.playgroundCode = {
          html: "<!DOCTYPE html>\n<html>\n  <head> </head>\n  <body>\n    \n  </body>\n</html>",
          css: "/* Custom CSS */\n",
          js: "// Custom JS\n"
        };
        if (this.dom.playgroundCodeInput) {
          this.dom.playgroundCodeInput.value = this.playgroundCode[this.currentPlaygroundLang];
        }
        this.renderPlaygroundPreview();
      }
      this.showSecurityToast("Playground code cleared.", '<i class="fa-solid fa-rotate-left text-primary"></i>');
    });

    this.dom.btnPlaygroundFullscreen?.addEventListener("click", () => this.handlePlaygroundFullscreen());

    // Live typing updates with debounce
    this.dom.playgroundCodeInput?.addEventListener("input", (e) => {
      clearTimeout(this.playgroundDebounce);
      if (this.currentPlaygroundLang) {
        this.playgroundCode[this.currentPlaygroundLang] = e.target.value;
      }
      this.updatePlaygroundStats(e.target.value);
      this.playgroundDebounce = setTimeout(() => {
        this.renderPlaygroundPreview();
      }, 300);
    });

    // Support Tab key indentation inside textarea
    this.dom.playgroundCodeInput?.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const start = e.target.selectionStart;
        const end = e.target.selectionEnd;
        e.target.value = e.target.value.substring(0, start) + "  " + e.target.value.substring(end);
        e.target.selectionStart = e.target.selectionEnd = start + 2;
        if (this.currentPlaygroundLang) {
          this.playgroundCode[this.currentPlaygroundLang] = e.target.value;
        }
        this.renderPlaygroundPreview();
      }
    });

    // Snippet chip buttons
    this.dom.snippetChips.forEach(chip => {
      chip.addEventListener("click", () => {
        const snippet = chip.dataset.snippet;
        if (snippet) {
          this.insertPlaygroundSnippet(snippet);
        }
      });
    });

    // Breadcrumb buttons
    document.getElementById("topics-back-breadcrumb")?.addEventListener("click", (e) => {
      e.preventDefault();
      this.navigate("interests");
    });
    document.getElementById("btn-switch-category")?.addEventListener("click", () => this.navigate("interests"));
    document.getElementById("setup-back-btn")?.addEventListener("click", () => this.navigate("topics"));

    // Search filters
    this.dom.categorySearchInput?.addEventListener("input", (e) => this.filterCategories(e.target.value));
    this.dom.topicSearchInput?.addEventListener("input", (e) => this.filterTopics(e.target.value));

    // Setup choice pills
    this.dom.difficultyChoices.forEach(pill => {
      pill.addEventListener("click", () => {
        this.dom.difficultyChoices.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        this.setupDifficulty = pill.dataset.difficulty;
      });
    });

    this.dom.questionCountChoices.forEach(pill => {
      pill.addEventListener("click", () => {
        this.dom.questionCountChoices.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        this.setupQuestionCount = parseInt(pill.dataset.count, 10);
      });
    });

    this.dom.startTestActionBtn?.addEventListener("click", () => this.startAssessment());

    // Quiz Controls
    this.dom.btnQuizSkip?.addEventListener("click", () => this.quizSkip());
    this.dom.btnQuizSubmit?.addEventListener("click", () => this.quizSubmitCurrent());
    this.dom.btnQuitQuiz?.addEventListener("click", () => {
      if (confirm("Exit the current assessment? Progress will be submitted as-is.")) {
        this.clearQuizTimer();
        this.exitFullscreen();
        if (this.dom.proctorModal) this.dom.proctorModal.classList.remove("active");
        this.finishAssessment();
      }
    });

    // Keyboard security & shortcuts in Quiz Mode
    window.addEventListener("keydown", (e) => {
      if (this.currentView !== "quiz" || !this.activeQuiz) return;
      
      const keyUpper = e.key ? e.key.toUpperCase() : "";
      const code = e.code || "";

      // 0. Escape Key: Submit exam immediately
      if (e.key === "Escape" || e.key === "Esc" || code === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        this.showSecurityToast("Esc key detected — Submitting exam...", '<i class="fa-solid fa-flag-checkered"></i>');
        this.finishAssessment();
        return;
      }

      // 1. Block Screenshot Keys (PrintScreen)
      if (e.key === "PrintScreen" || code === "PrintScreen") {
        e.preventDefault();
        e.stopPropagation();
        this.showSecurityToast("Screenshots are blocked during assessment.", '<i class="fa-solid fa-ban"></i>');
        return;
      }

      // 2. Block DevTools & Inspection (F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C)
      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(keyUpper)) ||
        (e.metaKey && e.altKey && ["I", "J", "C"].includes(keyUpper))
      ) {
        e.preventDefault();
        e.stopPropagation();
        this.showSecurityToast("Developer tools are restricted.", '<i class="fa-solid fa-ban"></i>');
        return;
      }

      // 3. Block Copy/Paste/Cut/Select/Save/Print shortcuts (Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+A, Ctrl+S, Ctrl+P, Ctrl+U)
      if ((e.ctrlKey || e.metaKey) && ["C", "V", "X", "A", "S", "P", "U", "F"].includes(keyUpper)) {
        e.preventDefault();
        e.stopPropagation();
        this.showSecurityToast("Hotkeys, copy/paste, and printing are disabled.", '<i class="fa-solid fa-ban"></i>');
        return;
      }

      // 4. Block Alt and Meta keys if pressed alone
      if (e.key === "Alt" || e.key === "Meta" || e.key === "OS") {
        e.preventDefault();
        return;
      }

      // 5. Allowed Quiz Navigation: 1-4 and A-D for option selection
      if (["1", "2", "3", "4"].includes(e.key) && !e.ctrlKey && !e.altKey && !e.metaKey) {
        this.selectOption(parseInt(e.key, 10) - 1);
      } else if (["A", "B", "C", "D"].includes(keyUpper) && !e.ctrlKey && !e.altKey && !e.metaKey) {
        const map = { A: 0, B: 1, C: 2, D: 3 };
        this.selectOption(map[keyUpper]);
      } else if (e.key === "Enter" && !this.dom.btnQuizSubmit.disabled) {
        this.quizSubmitCurrent();
      } else if (keyUpper === "S" && !e.ctrlKey && !e.altKey && !e.metaKey) {
        // 'S' shortcut to Skip
        this.quizSkip();
      }
    });

    // Results buttons
    this.dom.btnRetakeTest?.addEventListener("click", () => {
      this.navigate("setup");
    });
    this.dom.btnChooseAnotherTopic?.addEventListener("click", () => {
      this.navigate("topics");
    });
    this.dom.btnResultsToDashboard?.addEventListener("click", () => {
      this.navigate("dashboard");
    });

    // Footer links
    document.querySelectorAll(".footer-nav-link").forEach(link => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        this.navigate(link.dataset.view);
      });
    });
  }

  /* ================= CATEGORIES VIEW ================= */
  renderCategories(filterQuery = "") {
    const container = this.dom.categoriesGrid;
    if (!container) return;
    container.innerHTML = "";

    const filtered = CATEGORIES.filter(cat => {
      const q = filterQuery.toLowerCase().trim();
      return cat.name.toLowerCase().includes(q) || cat.description.toLowerCase().includes(q);
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
          <div style="font-size: 2.5rem; margin-bottom: 0.5rem; color: var(--text-muted);"><i class="fa-solid fa-magnifying-glass"></i></div>
          <h3>No matching interest categories found</h3>
          <p>Try searching for "Programming", "AI", "Mathematics", or "Web Development".</p>
        </div>
      `;
      return;
    }

    filtered.forEach(cat => {
      const card = document.createElement("div");
      card.className = "category-card";
      card.innerHTML = `
        <div>
          <div class="category-header">
            <div class="category-icon">${cat.icon}</div>
            <span class="badge badge-primary">${cat.topicCount} Topics</span>
          </div>
          <h3>${cat.name}</h3>
          <p>${cat.description}</p>
        </div>
        <div class="category-footer">
          <span>${cat.totalQuestions}+ Questions</span>
          <span class="category-arrow">Explore <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      `;

      card.addEventListener("click", () => {
        this.selectedCategory = cat;
        // Default select first topic in this category if available
        const topics = TOPICS[cat.id] || [];
        if (topics.length > 0) {
          this.selectedTopic = topics[0];
        }
        this.navigate("topics");
      });

      container.appendChild(card);
    });
  }

  filterCategories(query) {
    this.renderCategories(query);
  }

  /* ================= TOPICS VIEW ================= */
  renderTopics(filterQuery = "") {
    const container = this.dom.topicsGrid;
    if (!container) return;

    const catId = this.selectedCategory.id;
    const catTopics = TOPICS[catId] || [];

    this.dom.topicsViewTitle.textContent = `${this.selectedCategory.name} Topics`;
    this.dom.topicsViewDesc.textContent = `Choose any ${this.selectedCategory.name} topic to challenge your knowledge.`;
    if (this.dom.categoryBreadcrumb) {
      this.dom.categoryBreadcrumb.textContent = this.selectedCategory.name;
    }

    const filtered = catTopics.filter(t => {
      const q = filterQuery.toLowerCase().trim();
      return t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
    });

    container.innerHTML = "";

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-muted);">
          <div style="font-size: 2.5rem; margin-bottom: 0.5rem; color: var(--text-muted);"><i class="fa-solid fa-magnifying-glass"></i></div>
          <h3>No topics match your search</h3>
          <p>Try searching for a different keyword or reset the search bar.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(topic => {
      const card = document.createElement("div");
      card.className = "topic-card";
      
      const diffPills = topic.difficulties.map(d => `<span class="diff-pill">${d}</span>`).join("");

      card.innerHTML = `
        <div class="topic-meta">
          <span class="badge badge-primary">${topic.questionCount} Questions</span>
          <span style="font-size: 0.75rem; color: var(--text-muted); font-weight: 600;">${topic.popularity}</span>
        </div>
        <h3><span>${topic.icon}</span> ${topic.name}</h3>
        <p>${topic.description}</p>
        <div class="topic-diff-pills">${diffPills}</div>
        <button class="btn btn-secondary" style="width: 100%;">
          <span>Configure Test →</span>
        </button>
      `;

      card.addEventListener("click", () => {
        this.selectedTopic = topic;
        this.navigate("setup");
      });

      container.appendChild(card);
    });
  }

  filterTopics(query) {
    this.renderTopics(query);
  }

  /* ================= ASSESSMENT SETUP ================= */
  renderSetup() {
    if (!this.selectedTopic) {
      this.selectedTopic = TOPICS.programming[0];
    }

    this.dom.setupTopicName.textContent = this.selectedTopic.name;
    this.dom.setupTopicIcon.innerHTML = this.selectedTopic.icon;
  }

  startAssessment() {
    this.focusViolationCount = 0;
    this.activeQuiz = new QuizSession({
      topicId: this.selectedTopic.id,
      topicName: this.selectedTopic.name,
      categoryName: this.selectedCategory.name,
      difficulty: this.setupDifficulty,
      questionCount: this.setupQuestionCount
    });

    this.activeQuiz.start();
    this.startQuizTimer();
    this.enterFullscreen();
    this.navigate("quiz");
    this.renderQuizQuestion();
    this.showSecurityToast("Fullscreen Assessment Mode Enabled. Shortcuts & copy/paste locked.", '<i class="fa-solid fa-shield-halved"></i>');
  }

  /* ================= ACTIVE QUIZ ENGINE ================= */
  startQuizTimer() {
    this.clearQuizTimer();
    let seconds = 0;
    
    this.timerInterval = setInterval(() => {
      seconds++;
      const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
      const secs = (seconds % 60).toString().padStart(2, "0");
      this.dom.quizTimerDisplay.textContent = `⏱️ ${mins}:${secs}`;
    }, 1000);
  }

  clearQuizTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  renderQuizQuestion() {
    if (!this.activeQuiz) return;
    
    const current = this.activeQuiz.getCurrentQuestion();
    if (!current) {
      this.finishAssessment();
      return;
    }

    const { questionIndex, totalQuestions, questionData, savedAnswer } = current;
    const progress = this.activeQuiz.getProgress();

    // Topbar & Progress
    this.dom.quizBadgeTopic.textContent = this.activeQuiz.topicName;
    this.dom.quizQuestionCounter.textContent = `Question ${questionIndex + 1} of ${totalQuestions}`;
    this.dom.quizProgressBar.style.width = `${progress.percentage}%`;

    // Question Details
    this.dom.quizSubtopicTag.textContent = questionData.subtopic || "General Concept";
    this.dom.quizQuestionPrompt.textContent = questionData.question;

    // Controls
    this.dom.btnQuizSubmit.disabled = savedAnswer?.status !== "answered";
    this.dom.btnSubmitLabel.textContent = this.activeQuiz.isLastQuestion() ? "Finish Test" : "Submit Answer";

    // Options List
    const optionsContainer = this.dom.quizOptionsList;
    optionsContainer.innerHTML = "";

    const letters = ["A", "B", "C", "D"];
    questionData.options.forEach((optText, optIdx) => {
      const optionRow = document.createElement("div");
      optionRow.className = "option-item proctor-locked";
      if (savedAnswer && savedAnswer.selectedIndex === optIdx) {
        optionRow.classList.add("selected");
      }

      optionRow.innerHTML = `
        <div class="option-letter">${letters[optIdx]}</div>
        <div class="option-text">${optText}</div>
      `;

      optionRow.addEventListener("click", () => {
        this.selectOption(optIdx);
      });

      optionsContainer.appendChild(optionRow);
    });
  }

  selectOption(optionIndex) {
    if (!this.activeQuiz) return;
    
    this.activeQuiz.submitCurrentAnswer(optionIndex);

    // Update selection styling
    const optionItems = this.dom.quizOptionsList.querySelectorAll(".option-item");
    optionItems.forEach((item, idx) => {
      if (idx === optionIndex) {
        item.classList.add("selected");
      } else {
        item.classList.remove("selected");
      }
    });

    // Enable submit
    this.dom.btnQuizSubmit.disabled = false;
  }

  quizSubmitCurrent() {
    if (!this.activeQuiz) return;
    
    if (this.activeQuiz.isLastQuestion()) {
      this.finishAssessment();
    } else {
      this.activeQuiz.next();
      this.renderQuizQuestion();
    }
  }

  quizSkip() {
    if (!this.activeQuiz) return;
    
    const hasNext = this.activeQuiz.skipCurrentQuestion();
    if (hasNext) {
      this.renderQuizQuestion();
    } else {
      this.finishAssessment();
    }
  }

  finishAssessment() {
    this.clearQuizTimer();
    this.exitFullscreen();
    if (this.dom.proctorModal) this.dom.proctorModal.classList.remove("active");
    const result = this.activeQuiz.finish();
    this.renderResults(result);
    this.navigate("results");
  }

  /* ================= RESULTS VIEW ================= */
  renderResults(result) {
    this.dom.resultsTopicSubtitle.textContent = `Here is the comprehensive diagnostic summary for your ${result.topicName} assessment.`;
    this.dom.resultsScorePercentage.textContent = `${result.scorePercentage}%`;

    // SVG animated stroke
    // Circumference = 2 * PI * 70 ≈ 440
    const circumference = 440;
    const offset = circumference - (result.scorePercentage / 100) * circumference;
    this.dom.scoreCircleProgress.style.strokeDashoffset = offset;

    // Stat numbers
    this.dom.resTotalQ.textContent = result.totalQuestions;
    this.dom.resCorrectQ.textContent = result.correctCount;
    this.dom.resIncorrectQ.textContent = result.incorrectCount;
    this.dom.resSkippedQ.textContent = result.skippedCount;

    const mins = Math.floor(result.timeTakenSeconds / 60).toString().padStart(2, "0");
    const secs = (result.timeTakenSeconds % 60).toString().padStart(2, "0");
    this.dom.resTimeTaken.textContent = `${mins}:${secs}`;

    // Strong Topics
    this.dom.resultsStrongTopicsList.innerHTML = "";
    if (result.strongTopics.length === 0) {
      this.dom.resultsStrongTopicsList.innerHTML = `<span style="font-size: 0.85rem; color: var(--text-muted);">None identified on this test.</span>`;
    } else {
      result.strongTopics.forEach(st => {
        const tag = document.createElement("span");
        tag.className = "perf-tag strong";
        tag.textContent = `✓ ${st}`;
        this.dom.resultsStrongTopicsList.appendChild(tag);
      });
    }

    // Topics to Improve
    this.dom.resultsWeakTopicsList.innerHTML = "";
    if (result.weakTopics.length === 0) {
      this.dom.resultsWeakTopicsList.innerHTML = `<span style="font-size: 0.85rem; color: var(--success); font-weight: 600;">✨ Perfect score! No critical gaps detected.</span>`;
    } else {
      result.weakTopics.forEach(wt => {
        const tag = document.createElement("span");
        tag.className = "perf-tag improve";
        tag.textContent = `! ${wt}`;
        this.dom.resultsWeakTopicsList.appendChild(tag);
      });
    }

    // Question-by-Question Accordion
    const reviewContainer = this.dom.resultsReviewContainer;
    reviewContainer.innerHTML = "";

    const letters = ["A", "B", "C", "D"];

    result.detailedReview.forEach((item, idx) => {
      const reviewItem = document.createElement("div");
      reviewItem.className = "review-item";

      let statusBadge = "";
      if (item.status === "correct") {
        statusBadge = `<span class="badge badge-success">Correct</span>`;
      } else if (item.status === "skipped") {
        statusBadge = `<span class="badge badge-warning">Skipped</span>`;
      } else {
        statusBadge = `<span class="badge badge-danger">Incorrect</span>`;
      }

      // Build options preview
      let optionsHtml = "";
      item.options.forEach((optText, optIdx) => {
        let optClass = "review-opt";
        let mark = "";
        
        if (optIdx === item.correctIndex) {
          optClass += " is-correct";
          mark = "<span>✓ Correct</span>";
        } else if (optIdx === item.userSelectedIndex && !item.isCorrect) {
          optClass += " is-user-wrong";
          mark = "<span>✗ Your Pick</span>";
        }

        optionsHtml += `
          <div class="${optClass}">
            <span><strong>${letters[optIdx]}.</strong> ${optText}</span>
            ${mark}
          </div>
        `;
      });

      reviewItem.innerHTML = `
        <div class="review-summary-row">
          <div class="review-left">
            <span style="font-weight: 700; color: var(--text-muted); font-size: 0.9rem;">#${idx + 1}</span>
            <span style="font-weight: 600; font-size: 0.95rem; color: var(--text-primary);">${item.questionText}</span>
          </div>
          <div style="display: flex; align-items: center; gap: 0.75rem;">
            ${statusBadge}
            <span style="color: var(--text-muted); font-size: 0.85rem;"><i class="fa-solid fa-chevron-down"></i></span>
          </div>
        </div>
        <div class="review-body">
          <span class="badge badge-primary" style="margin-bottom: 0.5rem;">Subtopic: ${item.subtopic}</span>
          <div class="review-options-preview">${optionsHtml}</div>
          <div class="review-explanation">
            <strong>Diagnostic Note:</strong> ${item.explanation}
          </div>
        </div>
      `;

      reviewItem.querySelector(".review-summary-row").addEventListener("click", () => {
        reviewItem.classList.toggle("open");
      });

      reviewContainer.appendChild(reviewItem);
    });
  }

  /* ================= DASHBOARD VIEW ================= */
  updateDashboard() {
    const stats = Storage.getStats();
    const history = Storage.getHistory();
    const profile = Storage.getProfile();

    if (this.dom.dashUserName) this.dom.dashUserName.textContent = profile.name.split(" ")[0];
    if (this.dom.navUserName) this.dom.navUserName.textContent = profile.name.split(" ")[0];

    // Top metrics
    this.dom.dashTestsCompleted.textContent = stats.testsCompleted;
    this.dom.dashAverageScore.textContent = `${stats.averageScore}%`;
    this.dom.dashBestScore.textContent = `${stats.bestScore}%`;
    this.dom.dashQuestionsAnswered.textContent = stats.totalQuestionsAnswered;

    // Render bar chart
    this.renderBarChart(history.slice(0, 6).reverse());

    // Render Category Mastery
    this.renderCategoryMastery();

    // Render Recent Assessments Table
    this.renderHistoryList(history);
  }

  renderBarChart(recentTests) {
    const container = this.dom.dashBarChartContainer;
    if (!container) return;
    container.innerHTML = "";

    if (recentTests.length === 0) {
      container.innerHTML = `<div style="text-align: center; width: 100%; color: var(--text-muted);">No assessment records yet. Take a test!</div>`;
      return;
    }

    recentTests.forEach(test => {
      const group = document.createElement("div");
      group.className = "chart-bar-group";

      const bar = document.createElement("div");
      bar.className = "chart-bar";
      bar.style.height = `${test.scorePercentage}%`;
      bar.title = `${test.topicName}: ${test.scorePercentage}% (${test.difficulty})`;

      const label = document.createElement("div");
      label.className = "chart-bar-label";
      label.textContent = `${test.scorePercentage}%`;

      const subLabel = document.createElement("div");
      subLabel.style.fontSize = "0.7rem";
      subLabel.style.color = "var(--text-muted)";
      subLabel.textContent = test.topicName.slice(0, 5);

      group.appendChild(label);
      group.appendChild(bar);
      group.appendChild(subLabel);
      container.appendChild(group);
    });
  }

  renderCategoryMastery() {
    const container = this.dom.dashCategoryMasteryList;
    if (!container) return;
    container.innerHTML = "";

    const stats = Storage.getStats();
    const sampleDomains = [
      { name: "Programming", icon: '<i class="fa-solid fa-code" style="color: #6366f1;"></i>', score: 86, color: "#6366f1" },
      { name: "Web Development", icon: '<i class="fa-solid fa-globe" style="color: #0ea5e9;"></i>', score: 80, color: "#0ea5e9" },
      { name: "Artificial Intelligence", icon: '<i class="fa-solid fa-robot" style="color: #8b5cf6;"></i>', score: 75, color: "#8b5cf6" },
      { name: "Data Science", icon: '<i class="fa-solid fa-chart-pie" style="color: #10b981;"></i>', score: 70, color: "#10b981" }
    ];

    sampleDomains.forEach(dom => {
      const row = document.createElement("div");
      row.innerHTML = `
        <div style="display: flex; justify-content: space-between; font-size: 0.88rem; font-weight: 600; margin-bottom: 0.35rem;">
          <span>${dom.icon} ${dom.name}</span>
          <span style="color: ${dom.color};">${dom.score}%</span>
        </div>
        <div style="height: 6px; background: var(--bg-surface-subtle); border-radius: var(--radius-full); overflow: hidden;">
          <div style="height: 100%; width: ${dom.score}%; background: ${dom.color}; border-radius: var(--radius-full);"></div>
        </div>
      `;
      container.appendChild(row);
    });
  }

  renderHistoryList(history) {
    const container = this.dom.dashHistoryList;
    if (!container) return;
    container.innerHTML = "";

    if (history.length === 0) {
      container.innerHTML = `<div style="text-align: center; padding: 1.5rem; color: var(--text-muted);">No recent assessments recorded.</div>`;
      return;
    }

    history.slice(0, 5).forEach(item => {
      const row = document.createElement("div");
      row.className = "history-row";

      const dateStr = new Date(item.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" });
      const badgeClass = item.scorePercentage >= 80 ? "badge-success" : (item.scorePercentage >= 60 ? "badge-warning" : "badge-danger");

      row.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <div style="width: 36px; height: 36px; border-radius: var(--radius-md); background: var(--primary-light); display: flex; align-items: center; justify-content: center; font-weight: 700; color: var(--primary);">
            ${item.topicName.charAt(0)}
          </div>
          <div>
            <div style="font-weight: 700; font-size: 0.95rem;">${item.topicName}</div>
            <div style="font-size: 0.8rem; color: var(--text-muted);">${item.categoryName} • ${item.difficulty} • ${dateStr}</div>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <span class="badge ${badgeClass}">${item.scorePercentage}%</span>
          <button class="btn btn-sm btn-outline btn-retry-history" data-topic="${item.topicId}">Retake</button>
        </div>
      `;

      row.querySelector(".btn-retry-history").addEventListener("click", () => {
        // Find topic
        for (const catKey of Object.keys(TOPICS)) {
          const match = TOPICS[catKey].find(t => t.id === item.topicId);
          if (match) {
            this.selectedTopic = match;
            this.selectedCategory = CATEGORIES.find(c => c.id === catKey) || CATEGORIES[0];
            break;
          }
        }
        this.navigate("setup");
      });

      container.appendChild(row);
    });
  }

  /* ================= ROADMAP VIEW ================= */
  renderRoadmap() {
    const container = this.dom.roadmapGridContainer;
    if (!container) return;
    container.innerHTML = "";

    ROADMAP_FEATURES.forEach(feature => {
      const card = document.createElement("div");
      card.className = "roadmap-card";
      card.innerHTML = `
        <div>
          <div class="roadmap-card-header">
            <span class="roadmap-icon">${feature.icon}</span>
            <span class="badge badge-soon">${feature.badge}</span>
          </div>
          <h3>${feature.title}</h3>
          <p>${feature.description}</p>
        </div>
        <div>
          <div class="roadmap-preview-box">
            <strong>Architecture Preview:</strong><br>
            ${feature.previewDetails}
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem; font-size: 0.8rem; color: var(--text-muted);">
            <span>Status: ${feature.status}</span>
            <span>🔒 Locked</span>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  /* ================= AUTHENTICATION & USER MANAGEMENT ================= */

  /**
   * Direct Email Sign-In (Creates session and updates learner profile)
   */
  handleEmailSignIn(email) {
    const rawName = email.split("@")[0].replace(/[._-]/g, " ");
    const formattedName = rawName
      .split(" ")
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

    const user = {
      sub: `usr-${Date.now()}`,
      email: email,
      name: formattedName,
      given_name: formattedName.split(" ")[0],
      family_name: formattedName.split(" ").slice(1).join(" "),
      picture: `https://ui-avatars.com/api/?name=${encodeURIComponent(formattedName)}&background=6366f1&color=ffffff&size=150`,
      authProvider: "email"
    };

    Storage.saveGoogleUser(user);
    this.updateAuthUI();
    this.updateDashboard();
    this.closeAuthModal();
    this.showSecurityToast(`Welcome, ${user.given_name}! Signed in successfully.`, '<i class="fa-solid fa-circle-check icon-success"></i>');
  }

  openAuthModal() {
    this.dom.authModal?.classList.add("active");
    setTimeout(() => {
      this.dom.authEmailInput?.focus();
    }, 120);
  }

  closeAuthModal() {
    this.dom.authModal?.classList.remove("active");
  }

  openProfileModal() {
    const profile = Storage.getProfile();
    const stats = Storage.getStats();

    // Populate profile modal details
    const nameEl = document.getElementById("modal-user-name");
    const emailEl = document.getElementById("modal-user-email");
    const avatarEl = document.getElementById("modal-user-avatar-img");
    const testsEl = document.getElementById("profile-metric-tests");
    const avgEl = document.getElementById("profile-metric-avg");
    const streakEl = document.getElementById("profile-metric-streak");

    if (nameEl) nameEl.textContent = profile.name;
    if (emailEl) emailEl.textContent = profile.email || `${profile.name.toLowerCase().replace(/\s+/g, ".")}@example.com`;
    if (avatarEl) {
      avatarEl.src = profile.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80";
    }
    if (testsEl) testsEl.textContent = stats.testsCompleted;
    if (avgEl) avgEl.textContent = `${stats.averageScore}%`;
    if (streakEl) streakEl.textContent = `${profile.streakDays || 4} Days`;

    this.dom.profileModal?.classList.add("active");
  }

  closeProfileModal() {
    this.dom.profileModal?.classList.remove("active");
  }

  handleLogout() {
    Storage.clearGoogleUser();
    this.closeProfileModal();
    this.updateAuthUI();
    this.updateDashboard();
    this.showSecurityToast("Signed out successfully.", '<i class="fa-solid fa-arrow-right-from-bracket"></i>');
  }

  updateAuthUI() {
    const user = Storage.getGoogleUser();
    const profile = Storage.getProfile();
    const isLoggedIn = !!user;

    const navLoginBtn = this.dom.navLoginBtn;
    const profilePillBtn = this.dom.profilePillBtn;
    const navUserName = this.dom.navUserName;
    const navProfileAvatar = this.dom.navProfileAvatar;

    if (isLoggedIn) {
      if (navLoginBtn) navLoginBtn.classList.add("hidden");
      if (profilePillBtn) {
        profilePillBtn.classList.remove("hidden");
        profilePillBtn.style.display = "flex";
        if (navUserName) navUserName.textContent = (profile.name || "Learner").split(" ")[0];
        if (navProfileAvatar) {
          if (profile.avatar && profile.avatar.startsWith("http")) {
            navProfileAvatar.innerHTML = `<img src="${profile.avatar}" alt="${profile.name}">`;
          } else {
            navProfileAvatar.innerHTML = `<i class="fa-solid fa-user-graduate"></i>`;
          }
        }
      }
    } else {
      if (navLoginBtn) {
        navLoginBtn.classList.remove("hidden");
        navLoginBtn.style.display = "inline-flex";
      }
      if (profilePillBtn) {
        profilePillBtn.classList.add("hidden");
        profilePillBtn.style.display = "none";
      }
    }
  }

  /* ================= HTML WEBPAGE PLAYGROUND CONTROLLER ================= */

  initPlayground() {
    if (!this.dom.playgroundCodeInput) return;

    if (!this.playgroundCode) {
      this.playgroundCode = {
        html: `<!DOCTYPE html>
<html>
  <head>
    <style>
      body {
        font-family: system-ui, sans-serif;
        padding: 2rem;
        background: #f8fafc;
        color: #0f172a;
      }
      h1 { color: #6366f1; }
    </style>
  </head>
  <body>
    <h1>Hello from AI TEST Sandbox!</h1>
    <p>Write HTML, CSS, and JS here to build and preview your web applications instantly.</p>
  </body>
</html>`,
        css: "/* Custom CSS */\n",
        js: "// Custom JS\n"
      };
      this.currentPlaygroundLang = "html";
    }

    this.dom.playgroundCodeInput.value = this.playgroundCode[this.currentPlaygroundLang];
    this.renderPlaygroundPreview();
    this.updatePlaygroundStats(this.playgroundCode[this.currentPlaygroundLang]);
    this.playgroundInitialized = true;
  }

  renderPlaygroundPreview() {
    if (!this.dom.playgroundPreviewFrame) return;
    
    let htmlCode = this.playgroundCode?.html || "";
    const cssCode = this.playgroundCode?.css ? `<style>${this.playgroundCode.css}</style>` : "";
    const jsCode = this.playgroundCode?.js ? `<script>${this.playgroundCode.js}<\/script>` : "";
    
    let combinedCode = "";
    if (htmlCode.includes("</body>")) {
      combinedCode = htmlCode.replace("</body>", `${cssCode}\n${jsCode}\n</body>`);
    } else {
      combinedCode = `${htmlCode}\n${cssCode}\n${jsCode}`;
    }

    try {
      const frameDoc = this.dom.playgroundPreviewFrame.contentDocument || this.dom.playgroundPreviewFrame.contentWindow.document;
      frameDoc.open();
      frameDoc.write(combinedCode);
      frameDoc.close();
    } catch (err) {
      // Fallback to srcdoc
      this.dom.playgroundPreviewFrame.srcdoc = combinedCode;
    }
  }

  updatePlaygroundStats(code) {
    const linesCount = (code.match(/\n/g) || []).length + 1;
    const charsCount = code.length;
    const tagsCount = (code.match(/<[a-zA-Z0-9\-]+(\s|>)/g) || []).length;

    const linesEl = document.getElementById("playground-stat-lines");
    const charsEl = document.getElementById("playground-stat-chars");
    const tagsEl = document.getElementById("playground-stat-tags");

    if (linesEl) linesEl.innerHTML = `<i class="fa-solid fa-bars-staggered"></i> ${linesCount} Lines`;
    if (charsEl) charsEl.innerHTML = `<i class="fa-solid fa-font"></i> ${charsCount} Chars`;
    if (tagsEl) tagsEl.innerHTML = `<i class="fa-solid fa-tags"></i> ${tagsCount} Tags`;
  }

  handlePlaygroundTemplateChange(key) {
    const template = PLAYGROUND_TEMPLATES[key] || PLAYGROUND_TEMPLATES.blank;
    if (this.dom.playgroundCodeInput) {
      this.dom.playgroundCodeInput.value = template;
      this.renderPlaygroundPreview(template);
      this.updatePlaygroundStats(template);
      this.showSecurityToast(`Loaded template: ${key.toUpperCase()}`, '<i class="fa-solid fa-code icon-cyan"></i>');
    }
  }

  insertPlaygroundSnippet(snippet) {
    const input = this.dom.playgroundCodeInput;
    if (!input) return;

    const start = input.selectionStart || 0;
    const end = input.selectionEnd || 0;
    const val = input.value;

    input.value = val.substring(0, start) + "\n" + snippet + "\n" + val.substring(end);
    input.focus();
    input.selectionStart = input.selectionEnd = start + snippet.length + 2;

    this.renderPlaygroundPreview(input.value);
    this.updatePlaygroundStats(input.value);
    this.showSecurityToast("Snippet inserted into HTML editor", '<i class="fa-solid fa-plus icon-success"></i>');
  }

  handlePlaygroundCopy() {
    const code = this.dom.playgroundCodeInput?.value || "";
    if (!code) return;

    navigator.clipboard.writeText(code).then(() => {
      this.showSecurityToast("HTML code copied to clipboard!", '<i class="fa-solid fa-circle-check icon-success"></i>');
    }).catch(() => {
      this.showSecurityToast("Could not copy code to clipboard.", '<i class="fa-solid fa-triangle-exclamation icon-warning"></i>');
    });
  }

  handlePlaygroundDownload() {
    const code = this.dom.playgroundCodeInput?.value || "";
    if (!code) return;

    const blob = new Blob([code], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "index.html";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    this.showSecurityToast("Downloaded webpage as 'index.html'!", '<i class="fa-solid fa-file-arrow-down icon-success"></i>');
  }

  handlePlaygroundFullscreen() {
    const previewPanel = document.querySelector(".preview-panel");
    if (previewPanel) {
      previewPanel.classList.toggle("fullscreen-preview");
      const isExpanded = previewPanel.classList.contains("fullscreen-preview");
      this.showSecurityToast(
        isExpanded ? "Expanded to Full Preview Mode. Press again or Esc to minimize." : "Exited Full Preview Mode.",
        '<i class="fa-solid fa-expand icon-cyan"></i>'
      );
    }
  }
}

// Instantiate on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  window.learnTestApp = new LearnTestApp();
});

