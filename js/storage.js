// Small helpers for saving progress and custom questions in the browser.
window.Store = {
  get(key, fallback) {
    try { const v = localStorage.getItem("quizstack:" + key); return v === null ? fallback : JSON.parse(v); }
    catch { return fallback; }
  },
  set(key, value) { localStorage.setItem("quizstack:" + key, JSON.stringify(value)); },
  remove(key) { localStorage.removeItem("quizstack:" + key); },

  // Questions edited in admin.html are saved here and override data/questions.js.
  getQuestionBank() { return this.get("customQuestions", null) || window.QUESTION_BANK; },
};
