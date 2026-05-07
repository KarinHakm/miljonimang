/* ============================================================
   MILJONIMÄNG – Static frontend, no server required
   Questions come from pre-generated JSON banks in input/*/questions.json
   ============================================================ */

const POINT_VALUES = [100, 200, 300, 500, 1000, 2000, 4000, 8000, 16000, 32000, 64000, 125000, 250000, 500000, 1000000];
const SAFE_INDICES = [4, 9, 14]; // 0-based: levels 5, 10, 15
const LETTERS = ['A', 'B', 'C', 'D'];

const state = {
  assignments: [],
  current: null,
  allQuestions: [],
  gameQuestions: [],
  questionIndex: 0,
  answered: false,
  lifelines: { fifty: true, hint: true, audience: true },
};

// ─── Screen routing ──────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// ─── Init ────────────────────────────────────────────────────
async function init() {
  try {
    const res = await fetch('./data/assignments.json');
    state.assignments = await res.json();
    renderAssignmentGrid();
  } catch {
    document.getElementById('assignment-grid').innerHTML =
      '<p style="color:#ef4444;grid-column:1/-1">Viga: ei suuda laadida data/assignments.json. Käivita rakendust lokaalse veebiserveri kaudu (nt Live Server), mitte otse failisüsteemist.</p>';
  }
}

function renderAssignmentGrid() {
  const grid = document.getElementById('assignment-grid');
  grid.innerHTML = state.assignments.map(a => `
    <div class="assignment-card" onclick="App.selectAssignment('${a.id}')">
      <div class="card-number">Ülesanne ${a.id}</div>
      <div class="card-title">${a.title}</div>
      <div class="card-description">${a.description}</div>
      <div class="card-tags">${a.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <span class="card-arrow">→</span>
    </div>
  `).join('');
}

// ─── Select assignment ────────────────────────────────────────
async function selectAssignment(id) {
  const assignment = state.assignments.find(a => a.id === id);
  if (!assignment) return;
  state.current = assignment;

  document.getElementById('detail-id').textContent = `Ülesanne ${assignment.id}`;
  document.getElementById('detail-tags').innerHTML = assignment.tags
    .map(t => `<span class="tag">${t}</span>`).join('');

  const [mdRes, qRes] = await Promise.all([
    fetch(assignment.assignmentFile),
    fetch(assignment.questionsFile),
  ]);

  const mdText = await mdRes.text();
  const qData  = await qRes.json();
  state.allQuestions = qData.questions;

  const mdEl = document.getElementById('assignment-content');
  mdEl.innerHTML = marked.parse(mdText);
  document.querySelectorAll('pre code').forEach(el => hljs.highlightElement(el));

  const filesList = document.getElementById('solution-files-list');
  filesList.innerHTML = assignment.solutionFiles
    .map(f => `<li>📄 ${f.name}</li>`).join('');

  showScreen('screen-detail');
}

// ─── Start game ───────────────────────────────────────────────
function startGame() {
  if (!state.allQuestions.length) return;

  const easy   = shuffle(state.allQuestions.filter(q => q.difficulty === 'easy'));
  const medium = shuffle(state.allQuestions.filter(q => q.difficulty === 'medium'));
  const hard   = shuffle(state.allQuestions.filter(q => q.difficulty === 'hard'));

  state.gameQuestions = [
    ...easy.slice(0, 5),
    ...medium.slice(0, 5),
    ...hard.slice(0, 5),
  ];

  state.questionIndex = 0;
  state.answered = false;
  state.lifelines = { fifty: true, hint: true, audience: true };

  buildLadder();
  resetLifelineButtons();
  showScreen('screen-game');
  displayQuestion();
}

// ─── Point ladder ─────────────────────────────────────────────
function buildLadder() {
  const list = document.getElementById('ladder-list');
  list.innerHTML = '';
  for (let i = 14; i >= 0; i--) {
    const li = document.createElement('li');
    li.id = `ladder-${i}`;
    li.className = 'ladder-item';
    if (SAFE_INDICES.includes(i)) li.classList.add('is-safe');
    li.innerHTML = `<span class="ladder-level">${i + 1}</span><span class="ladder-pts">${fmtPts(POINT_VALUES[i])}</span>`;
    list.appendChild(li);
  }
  highlightLadder();
}

function highlightLadder() {
  const qi = state.questionIndex;
  for (let i = 0; i < 15; i++) {
    const el = document.getElementById(`ladder-${i}`);
    if (!el) continue;
    el.classList.remove('is-current', 'is-past');
    if (i === qi) el.classList.add('is-current');
    else if (i < qi) el.classList.add('is-past');
  }
}

function fmtPts(n) {
  return n >= 1000 ? (n / 1000).toLocaleString('et-EE') + ' 000' : n.toString();
}

// ─── Display question ─────────────────────────────────────────
function displayQuestion() {
  const q = state.gameQuestions[state.questionIndex];
  state.answered = false;

  document.getElementById('q-number').textContent =
    `Küsimus ${state.questionIndex + 1} / 15`;

  const badge = document.getElementById('q-difficulty');
  const labels = { easy: 'Lihtne', medium: 'Keskmine', hard: 'Raske' };
  badge.textContent = labels[q.difficulty] || q.difficulty;
  badge.className = `difficulty-badge ${q.difficulty}`;

  document.getElementById('question-text').textContent = q.question;

  const optBtns = document.querySelectorAll('.option-btn');
  optBtns.forEach((btn, i) => {
    btn.className = 'option-btn';
    btn.disabled = false;
    btn.querySelector('.opt-letter').textContent = LETTERS[i];
    btn.querySelector('.opt-text').textContent = q.options[i];
    btn.style.display = '';
  });

  document.getElementById('explanation-box').classList.add('hidden');
  highlightLadder();
}

// ─── Answer handling ──────────────────────────────────────────
function answer(optionIndex) {
  if (state.answered) return;
  state.answered = true;

  const q = state.gameQuestions[state.questionIndex];
  const correct = optionIndex === q.correctIndex;
  const optBtns = document.querySelectorAll('.option-btn');

  optBtns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correctIndex) btn.classList.add('correct');
    else if (i === optionIndex && !correct) btn.classList.add('wrong');
  });

  const expBox     = document.getElementById('explanation-box');
  const expVerdict = document.getElementById('explanation-verdict');
  const expText    = document.getElementById('explanation-text');
  const btnNext    = document.getElementById('btn-next');

  expVerdict.textContent = correct ? '✅ Õige vastus!' : '❌ Vale vastus';
  expVerdict.className = `explanation-verdict ${correct ? 'correct-v' : 'wrong-v'}`;
  expText.textContent = q.explanation;
  expBox.classList.remove('hidden');

  if (!correct) {
    btnNext.textContent = 'Vaata tulemust';
    btnNext.onclick = () => endGame(false, optionIndex);
  } else if (state.questionIndex === 14) {
    btnNext.textContent = '🏆 Vaata võidukuva!';
    btnNext.onclick = () => endGame(true);
  } else {
    btnNext.textContent = 'Järgmine küsimus →';
    btnNext.onclick = () => nextQuestion();
  }
}

// ─── Next question ────────────────────────────────────────────
function nextQuestion() {
  state.questionIndex++;
  displayQuestion();
}

// ─── End game ────────────────────────────────────────────────
function endGame(won, wrongIndex) {
  let finalScore;
  if (won) {
    finalScore = POINT_VALUES[14];
  } else {
    // Drop to last safe level below current question
    const qi = state.questionIndex;
    const lastSafe = SAFE_INDICES.filter(s => s < qi).pop();
    finalScore = lastSafe !== undefined ? POINT_VALUES[lastSafe] : 0;
  }

  document.getElementById('result-icon').textContent    = won ? '🏆' : '💸';
  document.getElementById('result-title').textContent   = won ? 'MILJONÄR!' : 'Mäng läbi';
  document.getElementById('result-subtitle').textContent = won
    ? 'Sa vastasid kõigile 15 küsimusele õigesti!'
    : `Vale vastus küsimusel ${state.questionIndex + 1}.`;

  const scoreStr = finalScore.toLocaleString('et-EE') + (won ? '' : ' punkti turvatasemelt');
  document.getElementById('result-score').textContent = finalScore.toLocaleString('et-EE');

  const levelInfo = won
    ? '15 / 15 õiget vastust'
    : (finalScore > 0
        ? `Langeb turvatasemele: ${finalScore.toLocaleString('et-EE')} punkti`
        : 'Kahjuks pole ühtegi turvataset saavutatud');
  document.getElementById('result-level-info').textContent = levelInfo;

  showScreen('screen-result');
}

// ─── Lifelines ────────────────────────────────────────────────
function useLifeline(type) {
  if (!state.lifelines[type] || state.answered) return;
  state.lifelines[type] = false;

  const q = state.gameQuestions[state.questionIndex];

  if (type === 'fifty') {
    const wrongs = [0, 1, 2, 3].filter(i => i !== q.correctIndex);
    const toHide = shuffle(wrongs).slice(0, 2);
    toHide.forEach(i => {
      const btn = document.querySelector(`.option-btn[data-index="${i}"]`);
      if (btn) btn.classList.add('faded');
      if (btn) btn.disabled = true;
    });
    document.getElementById('ll-fifty').disabled = true;
  }

  if (type === 'hint') {
    document.getElementById('hint-text').textContent = q.hint;
    document.getElementById('hint-popup').classList.remove('hidden');
    document.getElementById('ll-hint').disabled = true;
  }

  if (type === 'audience') {
    const votes = simulateAudience(q.correctIndex, q.difficulty);
    renderAudienceBars(votes);
    document.getElementById('audience-popup').classList.remove('hidden');
    document.getElementById('ll-audience').disabled = true;
  }
}

function simulateAudience(correctIndex, difficulty) {
  // Correct answer gets more votes on easier questions
  const ranges = { easy: [55, 75], medium: [38, 58], hard: [22, 42] };
  const [min, max] = ranges[difficulty] || [35, 55];
  const correctPct = randInt(min, max);

  const others = [0, 1, 2, 3].filter(i => i !== correctIndex);
  const remaining = 100 - correctPct;
  const splits = randomSplit(remaining, 3);

  const votes = Array(4).fill(0);
  votes[correctIndex] = correctPct;
  others.forEach((idx, j) => { votes[idx] = splits[j]; });
  return votes;
}

function randomSplit(total, n) {
  const pts = Array(n - 1).fill(0).map(() => randInt(1, total - n + 1)).sort((a, b) => a - b);
  const result = [];
  let prev = 0;
  for (const p of pts) { result.push(p - prev); prev = p; }
  result.push(total - prev);
  return result.map(v => Math.max(1, v));
}

function renderAudienceBars(votes) {
  const container = document.getElementById('audience-bars');
  container.innerHTML = votes.map((pct, i) => `
    <div class="audience-row">
      <span class="audience-letter">${LETTERS[i]}</span>
      <div class="audience-bar-wrap">
        <div class="audience-bar" style="width:${pct}%">
          <span class="audience-pct">${pct}%</span>
        </div>
      </div>
    </div>
  `).join('');
}

function closePopup(id) {
  document.getElementById(id).classList.add('hidden');
}

function resetLifelineButtons() {
  ['ll-fifty', 'll-hint', 'll-audience'].forEach(id => {
    document.getElementById(id).disabled = false;
  });
}

// ─── Navigation ───────────────────────────────────────────────
function goHome() {
  showScreen('screen-home');
}

function quitGame() {
  if (confirm('Kas oled kindel, et soovid mängu katkestada?')) {
    endGame(false);
  }
}

// ─── Utilities ────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ─── Public API (called from HTML onclick) ────────────────────
window.App = {
  selectAssignment,
  startGame,
  answer,
  nextQuestion,
  useLifeline,
  closePopup,
  goHome,
  quitGame,
};

// ─── Boot ─────────────────────────────────────────────────────
init();
