const questions = [
  {
    category: "Science",
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi body"],
    answer: 2
  },
  {
    category: "History",
    question: "In what year did World War II officially end?",
    options: ["1943", "1944", "1945", "1946"],
    answer: 2
  },
  {
    category: "Geography",
    question: "What is the capital city of Australia?",
    options: ["Sydney", "Melbourne", "Brisbane", "Canberra"],
    answer: 3
  },
  {
    category: "Science",
    question: "What is the chemical symbol for Gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    answer: 2
  },
  {
    category: "Math",
    question: "What is the value of π (pi) to 2 decimal places?",
    options: ["3.12", "3.14", "3.16", "3.18"],
    answer: 1
  },
  {
    category: "Literature",
    question: "Who wrote '1984'?",
    options: ["Aldous Huxley", "Ray Bradbury", "George Orwell", "H.G. Wells"],
    answer: 2
  },
  {
    category: "Technology",
    question: "What does 'HTTP' stand for?",
    options: [
      "HyperText Transfer Protocol",
      "HighText Transfer Program",
      "HyperText Transit Protocol",
      "HyperTool Text Protocol"
    ],
    answer: 0
  },
  {
    category: "Geography",
    question: "Which country has the most natural lakes in the world?",
    options: ["Russia", "USA", "Canada", "Brazil"],
    answer: 2
  },
  {
    category: "Science",
    question: "How many bones are in the adult human body?",
    options: ["196", "206", "216", "226"],
    answer: 1
  },
  {
    category: "Pop Culture",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Saturn", "Mars"],
    answer: 3
  }
];

// ─── STATE ───────────────────────────────────
let currentIndex = 0;
let score = 0;
let selectedOption = null;
let answered = false;
let correctCount = 0;
let wrongCount = 0;

// ─── DOM REFS ────────────────────────────────
const introScreen    = document.getElementById('intro-screen');
const quizScreen     = document.getElementById('quiz-screen');
const resultScreen   = document.getElementById('result-screen');

const startBtn       = document.getElementById('start-btn');
const nextBtn        = document.getElementById('next-btn');
const submitBtn      = document.getElementById('submit-btn');
const restartBtn     = document.getElementById('restart-btn');

const currentQEl     = document.getElementById('current-q');
const totalQEl       = document.getElementById('total-q');
const liveScoreEl    = document.getElementById('live-score');
const progressFill   = document.getElementById('progress-fill');
const categoryPill   = document.getElementById('category-pill');
const questionText   = document.getElementById('question-text');
const optionsGrid    = document.getElementById('options-grid');
const feedbackBar    = document.getElementById('feedback-bar');
const feedbackIcon   = document.getElementById('feedback-icon');
const feedbackMsg    = document.getElementById('feedback-msg');

const finalScoreEl   = document.getElementById('final-score');
const resultTitle    = document.getElementById('result-title');
const resultMsg      = document.getElementById('result-msg');
const resultEmoji    = document.getElementById('result-emoji');
const resultBreakdown = document.getElementById('result-breakdown');
const scoreRingFill  = document.getElementById('score-ring-fill');

const LETTERS = ['A', 'B', 'C', 'D'];

totalQEl.textContent = questions.length;

// ─── SCREEN SWITCHER ─────────────────────────
function showScreen(screen) {
  [introScreen, quizScreen, resultScreen].forEach(s => s.classList.add('hidden'));
  screen.classList.remove('hidden');
  screen.style.animation = 'none';
  requestAnimationFrame(() => { screen.style.animation = ''; });
}

// ─── START ───────────────────────────────────
startBtn.addEventListener('click', () => {
  currentIndex = 0; score = 0;
  correctCount = 0; wrongCount = 0;
  selectedOption = null; answered = false;
  showScreen(quizScreen);
  renderQuestion();
});

// ─── RENDER QUESTION ─────────────────────────
function renderQuestion() {
  const q = questions[currentIndex];
  answered = false;
  selectedOption = null;

  currentQEl.textContent = currentIndex + 1;
  liveScoreEl.textContent = score;
  progressFill.style.width = ((currentIndex / questions.length) * 100) + '%';
  categoryPill.textContent = q.category;

  questionText.style.animation = 'none';
  requestAnimationFrame(() => {
    questionText.style.animation = '';
    questionText.textContent = q.question;
  });

  optionsGrid.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.style.animationDelay = (0.05 + i * 0.05) + 's';
    btn.innerHTML = `<span class="option-letter">${LETTERS[i]}</span><span>${opt}</span>`;
    btn.addEventListener('click', () => handleOptionClick(i, btn));
    optionsGrid.appendChild(btn);
  });

  feedbackBar.className = 'feedback-bar hidden';
  nextBtn.classList.add('hidden');
  submitBtn.classList.add('hidden');
}

// ─── OPTION CLICK ────────────────────────────
function handleOptionClick(index, btn) {
  if (answered) return;
  answered = true;
  selectedOption = index;

  const q = questions[currentIndex];
  const allBtns = optionsGrid.querySelectorAll('.option-btn');
  allBtns.forEach(b => b.disabled = true);

  if (index === q.answer) {
    btn.classList.add('correct', 'bounce');
    score += 10;
    correctCount++;
    liveScoreEl.textContent = score;
    showFeedback(true, q.options[q.answer]);
  } else {
    btn.classList.add('wrong', 'shake');
    allBtns[q.answer].classList.add('correct', 'bounce');
    wrongCount++;
    showFeedback(false, q.options[q.answer]);
  }

  if (currentIndex < questions.length - 1) {
    nextBtn.classList.remove('hidden');
  } else {
    submitBtn.classList.remove('hidden');
  }
}

// ─── FEEDBACK ────────────────────────────────
function showFeedback(isCorrect, correctAnswer) {
  feedbackBar.className = 'feedback-bar';
  feedbackBar.style.animation = 'none';
  requestAnimationFrame(() => { feedbackBar.style.animation = ''; });

  if (isCorrect) {
    feedbackBar.classList.add('correct-fb');
    feedbackIcon.textContent = '✓';
    feedbackMsg.textContent = 'Correct! Well done!';
  } else {
    feedbackBar.classList.add('wrong-fb');
    feedbackIcon.textContent = '✗';
    feedbackMsg.textContent = `Incorrect. Answer: ${correctAnswer}`;
  }
}

// ─── NEXT ────────────────────────────────────
nextBtn.addEventListener('click', () => {
  currentIndex++;
  nextBtn.classList.add('hidden');
  renderQuestion();
});

// ─── SUBMIT ──────────────────────────────────
submitBtn.addEventListener('click', showResult);

// ─── RESULT ──────────────────────────────────
function showResult() {
  showScreen(resultScreen);
  const pct = Math.round((score / (questions.length * 10)) * 100);
  finalScoreEl.textContent = correctCount;

  setTimeout(() => {
    const offset = 314 - (pct / 100) * 314;
    scoreRingFill.style.strokeDashoffset = offset;
    scoreRingFill.style.stroke = pct >= 80 ? '#4ade80' : pct >= 50 ? '#f5c842' : '#f87171';
  }, 200);

  if (pct === 100) {
    resultEmoji.textContent = '🏆'; resultTitle.textContent = 'Perfect!';
    resultMsg.textContent = "A flawless performance. You're a genius!";
    resultTitle.style.color = '#4ade80';
  } else if (pct >= 80) {
    resultEmoji.textContent = '🌟'; resultTitle.textContent = 'Excellent!';
    resultMsg.textContent = 'Outstanding! You really know your stuff.';
    resultTitle.style.color = '#4ade80';
  } else if (pct >= 60) {
    resultEmoji.textContent = '🎉'; resultTitle.textContent = 'Good Job!';
    resultMsg.textContent = 'Solid performance. Keep pushing forward!';
    resultTitle.style.color = '#f5c842';
  } else if (pct >= 40) {
    resultEmoji.textContent = '📚'; resultTitle.textContent = 'Keep Going!';
    resultMsg.textContent = "Not bad! A little more study and you'll ace it.";
    resultTitle.style.color = '#f59e0b';
  } else {
    resultEmoji.textContent = '💪'; resultTitle.textContent = 'Try Again!';
    resultMsg.textContent = "Don't give up — every expert was once a beginner.";
    resultTitle.style.color = '#f87171';
  }

  resultBreakdown.innerHTML = `
    <span class="breakdown-pill correct">✓ ${correctCount} Correct</span>
    <span class="breakdown-pill wrong">✗ ${wrongCount} Wrong</span>
    <span class="breakdown-pill pct">${pct}% Score</span>
  `;
}

// ─── RESTART ─────────────────────────────────
restartBtn.addEventListener('click', () => {
  scoreRingFill.style.strokeDashoffset = 314;
  scoreRingFill.style.stroke = '#f5c842';

  currentIndex = 0; score = 0;
  correctCount = 0; wrongCount = 0;
  selectedOption = null; answered = false;

  showScreen(quizScreen);
  renderQuestion();
});