// =========================================================
// OBSERVATORIUM — logika kuis interaktif
// =========================================================

const TIME_LIMIT = 15;          // detik per soal
const RING_CIRCUMFERENCE = 213.6; // 2 * PI * r(34), harus sama dengan CSS
const BEST_SCORE_KEY = "observatorium_best_score";

// ---------- state ----------
let state = {
  currentIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  answers: [],       // { questionIndex, chosenIndex, correct, timedOut }
  timer: null,
  timeLeft: TIME_LIMIT,
  locked: false      // true saat menunggu transisi ke soal berikutnya
};

// ---------- elemen DOM ----------
const screens = {
  intro: document.getElementById("screen-intro"),
  quiz: document.getElementById("screen-quiz"),
  result: document.getElementById("screen-result")
};

const el = {
  qCurrent: document.getElementById("qCurrent"),
  qTotal: document.getElementById("qTotal"),
  scoreValue: document.getElementById("scoreValue"),
  categoryTag: document.getElementById("categoryTag"),
  questionText: document.getElementById("questionText"),
  optionsGrid: document.getElementById("optionsGrid"),
  feedbackLine: document.getElementById("feedbackLine"),
  progressFill: document.getElementById("progressFill"),
  timerRing: document.getElementById("timerRing"),
  ringProgress: document.getElementById("ringProgress"),
  timerValue: document.getElementById("timerValue"),
  bestScoreValue: document.getElementById("bestScoreValue"),
  resultBadge: document.getElementById("resultBadge"),
  resultTitle: document.getElementById("resultTitle"),
  resultSubtitle: document.getElementById("resultSubtitle"),
  resultScore: document.getElementById("resultScore"),
  resultCorrect: document.getElementById("resultCorrect"),
  resultStreak: document.getElementById("resultStreak"),
  reviewList: document.getElementById("reviewList"),
};

// ---------- util ----------
function showScreen(name){
  Object.values(screens).forEach(s => s.classList.remove("is-active"));
  screens[name].classList.add("is-active");
}

function loadBestScore(){
  const saved = localStorage.getItem(BEST_SCORE_KEY);
  el.bestScoreValue.textContent = saved !== null ? saved : "—";
  return saved !== null ? parseInt(saved, 10) : 0;
}

function saveBestScoreIfNeeded(finalScore){
  const current = loadBestScore();
  if (finalScore > current){
    localStorage.setItem(BEST_SCORE_KEY, String(finalScore));
    el.bestScoreValue.textContent = String(finalScore);
    return true;
  }
  return false;
}

// ---------- alur kuis ----------
function startQuiz(){
  state = {
    currentIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    answers: [],
    timer: null,
    timeLeft: TIME_LIMIT,
    locked: false
  };
  el.qTotal.textContent = QUESTIONS.length;
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion(){
  state.locked = false;
  const q = QUESTIONS[state.currentIndex];

  el.qCurrent.textContent = state.currentIndex + 1;
  el.scoreValue.textContent = state.score;
  el.categoryTag.textContent = q.category;
  el.questionText.textContent = q.question;
  el.feedbackLine.textContent = "\u00A0";
  el.feedbackLine.className = "feedback-line";

  const progressPct = (state.currentIndex / QUESTIONS.length) * 100;
  el.progressFill.style.width = progressPct + "%";

  el.optionsGrid.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  q.options.forEach((optionText, i) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.setAttribute("data-index", i);
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span><span>${optionText}</span>`;
    btn.addEventListener("click", () => selectOption(i));
    el.optionsGrid.appendChild(btn);
  });

  startTimer();
}

function startTimer(){
  clearInterval(state.timer);
  state.timeLeft = TIME_LIMIT;
  updateRing();
  el.timerRing.classList.remove("is-urgent");

  state.timer = setInterval(() => {
    state.timeLeft--;
    updateRing();
    if (state.timeLeft <= 5){
      el.timerRing.classList.add("is-urgent");
    }
    if (state.timeLeft <= 0){
      clearInterval(state.timer);
      handleTimeout();
    }
  }, 1000);
}

function updateRing(){
  el.timerValue.textContent = Math.max(state.timeLeft, 0);
  const fraction = Math.max(state.timeLeft, 0) / TIME_LIMIT;
  el.ringProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - fraction));
}

function handleTimeout(){
  if (state.locked) return;
  state.locked = true;
  const q = QUESTIONS[state.currentIndex];

  revealAnswer(null);
  state.streak = 0;
  el.feedbackLine.textContent = `Waktu habis — jawaban benar: ${q.options[q.correctIndex]}`;
  el.feedbackLine.classList.add("is-bad");

  state.answers.push({
    questionIndex: state.currentIndex,
    chosenIndex: null,
    correct: false,
    timedOut: true
  });

  scheduleNext();
}

function selectOption(chosenIndex){
  if (state.locked) return;
  state.locked = true;
  clearInterval(state.timer);

  const q = QUESTIONS[state.currentIndex];
  const isCorrect = chosenIndex === q.correctIndex;

  revealAnswer(chosenIndex);

  if (isCorrect){
    state.score += 10 + Math.max(state.timeLeft, 0); // bonus kecepatan
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    el.feedbackLine.textContent = `Benar! +${10 + Math.max(state.timeLeft, 0)} poin`;
    el.feedbackLine.classList.add("is-good");
  } else {
    state.streak = 0;
    el.feedbackLine.textContent = `Kurang tepat — jawaban benar: ${q.options[q.correctIndex]}`;
    el.feedbackLine.classList.add("is-bad");
  }

  el.scoreValue.textContent = state.score;

  state.answers.push({
    questionIndex: state.currentIndex,
    chosenIndex,
    correct: isCorrect,
    timedOut: false
  });

  scheduleNext();
}

function revealAnswer(chosenIndex){
  const q = QUESTIONS[state.currentIndex];
  const buttons = el.optionsGrid.querySelectorAll(".option");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correctIndex){
      btn.classList.add("is-correct");
    } else if (i === chosenIndex){
      btn.classList.add("is-wrong");
    }
  });
}

function scheduleNext(){
  setTimeout(() => {
    state.currentIndex++;
    if (state.currentIndex < QUESTIONS.length){
      renderQuestion();
    } else {
      endQuiz();
    }
  }, 1400);
}

function endQuiz(){
  el.progressFill.style.width = "100%";
  const correctCount = state.answers.filter(a => a.correct).length;
  const total = QUESTIONS.length;
  const pct = correctCount / total;

  let grade, title, subtitle;
  if (pct === 1){
    grade = "A+"; title = "Pengamatan Sempurna!";
    subtitle = "Setiap sinyal berhasil kamu tangkap dengan tepat. Luar biasa.";
  } else if (pct >= 0.8){
    grade = "A"; title = "Luar Biasa!";
    subtitle = "Kamu benar-benar mengamati semesta dengan saksama.";
  } else if (pct >= 0.6){
    grade = "B"; title = "Pengamatan Solid";
    subtitle = "Sebagian besar sinyal tertangkap dengan baik. Terus asah!";
  } else if (pct >= 0.4){
    grade = "C"; title = "Sinyal Masih Samar";
    subtitle = "Beberapa jawaban meleset — coba lagi untuk fokus lebih tajam.";
  } else {
    grade = "D"; title = "Perlu Teleskop Lebih Kuat";
    subtitle = "Jangan menyerah, setiap pengamat ulung pernah memulai dari sini.";
  }

  el.resultBadge.textContent = grade;
  el.resultTitle.textContent = title;
  el.resultSubtitle.textContent = subtitle;
  el.resultScore.textContent = state.score;
  el.resultCorrect.textContent = `${correctCount}/${total}`;
  el.resultStreak.textContent = state.bestStreak;

  const isNewBest = saveBestScoreIfNeeded(state.score);
  if (isNewBest){
    el.resultSubtitle.textContent += " Ini rekor skor terbaikmu yang baru!";
  }

  renderReview();
  showScreen("result");
}

function renderReview(){
  el.reviewList.innerHTML = "";
  state.answers.forEach(a => {
    const q = QUESTIONS[a.questionIndex];
    const row = document.createElement("div");
    row.className = "review-item " + (a.correct ? "correct" : "wrong");
    const mark = a.correct ? "✓" : "✕";
    row.innerHTML = `<span class="mark">${mark}</span><span class="q">${a.questionIndex + 1}. ${q.question}</span>`;
    el.reviewList.appendChild(row);
  });
}

function buildShareSummary(){
  const correctCount = state.answers.filter(a => a.correct).length;
  return `Observatorium — Kuis Sains\nSkor: ${state.score}\nBenar: ${correctCount}/${QUESTIONS.length}\nRentetan terbaik: ${state.bestStreak}`;
}

// ---------- event binding ----------
document.getElementById("btnStart").addEventListener("click", startQuiz);
document.getElementById("btnRetry").addEventListener("click", startQuiz);

document.getElementById("btnShare").addEventListener("click", async () => {
  const text = buildShareSummary();
  const btn = document.getElementById("btnShare");
  try {
    await navigator.clipboard.writeText(text);
    const original = btn.textContent;
    btn.textContent = "Tersalin!";
    setTimeout(() => { btn.textContent = original; }, 1600);
  } catch (err) {
    alert(text);
  }
});

// inisialisasi awal
loadBestScore();
