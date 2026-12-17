const slides = [...document.querySelectorAll('.slide')];
const dotsWrap = document.getElementById('dots');
const prevBtn = document.getElementById('prevBtn');
const nextArrow = document.getElementById('nextArrow');
const progressFill = document.getElementById('progressFill');
const music = document.getElementById('bgMusic');
const soundLabel = document.getElementById('soundLabel');
const soundToggle = document.getElementById('soundToggle');
let current = 0;

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Buka slide ${i + 1}`);
  dot.addEventListener('click', () => showSlide(i));
  dotsWrap.appendChild(dot);
});

function showSlide(index) {
  current = Math.max(0, Math.min(index, slides.length - 1));
  slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
  [...dotsWrap.children].forEach((dot, i) => dot.classList.toggle('active', i === current));
  prevBtn.disabled = current === 0;
  nextArrow.disabled = current === slides.length - 1;
  progressFill.style.width = `${((current + 1) / slides.length) * 100}%`;
}
function next() { if (current < slides.length - 1) showSlide(current + 1); }
function previous() { if (current > 0) showSlide(current - 1); }

document.querySelectorAll('.next-btn').forEach(btn => btn.addEventListener('click', next));
prevBtn.addEventListener('click', previous);
nextArrow.addEventListener('click', next);
document.getElementById('openBtn').addEventListener('click', async () => {
  next();
  // Musik mulai setelah interaksi pengguna agar sesuai aturan autoplay browser/HP.
  try { await music.play(); soundLabel.textContent = 'Music on'; }
  catch { soundLabel.textContent = 'Tap ♫ for music'; }
});
soundToggle.addEventListener('click', async () => {
  if (music.paused) {
    try { await music.play(); soundLabel.textContent = 'Music on'; }
    catch { soundLabel.textContent = 'Check About You.mp3'; }
  } else {
    music.pause(); soundLabel.textContent = 'Music off';
  }
});
document.getElementById('restartBtn').addEventListener('click', () => showSlide(0));
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft') previous();
});

const petals = document.getElementById('petals');
const symbols = ['✿', '✧', '❀', '♡'];
function makePetal() {
  const p = document.createElement('span');
  p.className = 'petal';
  p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  p.style.left = Math.random() * 100 + 'vw';
  p.style.fontSize = (10 + Math.random() * 13) + 'px';
  p.style.animationDuration = (7 + Math.random() * 7) + 's';
  petals.appendChild(p);
  setTimeout(() => p.remove(), 14500);
}
setInterval(makePetal, 850);
showSlide(0);


// GAME 1: tangkap 10 hati
const heartArea = document.getElementById('heartPlayArea');
const heartScore = document.getElementById('heartScore');
const heartStart = document.getElementById('heartStart');
let caughtHearts = 0;
function spawnHeart() {
  heartArea.innerHTML = '';
  const heart = document.createElement('button');
  heart.className = 'floating-heart'; heart.type = 'button'; heart.textContent = '💗';
  heart.style.left = (8 + Math.random() * 72) + '%';
  heart.style.top = (5 + Math.random() * 55) + '%';
  heart.setAttribute('aria-label', 'Tangkap hati');
  heart.addEventListener('click', () => {
    caughtHearts++;
    heartScore.textContent = `${caughtHearts} / 10 hati`;
    if (caughtHearts >= 10) {
      heartArea.innerHTML = '<span class="game-hint">Yeay! Semua hati buat kakak ♡</span>';
      heartStart.textContent = 'Main lagi';
    } else spawnHeart();
  });
  heartArea.appendChild(heart);
}
heartStart.addEventListener('click', () => {
  caughtHearts = 0; heartScore.textContent = '0 / 10 hati'; heartStart.textContent = 'Tangkap!'; spawnHeart();
});

// GAME 2: memory match
const memoryGrid = document.getElementById('memoryGrid');
const memoryStatus = document.getElementById('memoryStatus');
const memorySymbols = ['🌷', '🎂', '⭐', '💌'];
let memoryDeck = [], flipped = [], matchedPairs = 0, lockMemory = false;
function setupMemory() {
  memoryDeck = [...memorySymbols, ...memorySymbols].sort(() => Math.random() - .5);
  flipped = []; matchedPairs = 0; lockMemory = false;
  memoryStatus.textContent = '0 / 4 pasangan'; memoryGrid.innerHTML = '';
  memoryDeck.forEach((symbol, index) => {
    const tile = document.createElement('button');
    tile.className = 'memory-tile'; tile.textContent = '?'; tile.type = 'button';
    tile.setAttribute('aria-label', 'Kartu tertutup');
    tile.addEventListener('click', () => flipMemory(tile, symbol, index));
    memoryGrid.appendChild(tile);
  });
}
function flipMemory(tile, symbol, index) {
  if (lockMemory || tile.classList.contains('matched') || tile.classList.contains('revealed')) return;
  tile.textContent = symbol; tile.classList.add('revealed'); tile.setAttribute('aria-label', symbol);
  flipped.push({ tile, symbol, index });
  if (flipped.length === 2) {
    if (flipped[0].symbol === flipped[1].symbol) {
      flipped.forEach(item => { item.tile.classList.remove('revealed'); item.tile.classList.add('matched'); });
      matchedPairs++; memoryStatus.textContent = `${matchedPairs} / 4 pasangan`; flipped = [];
      if (matchedPairs === 4) memoryStatus.textContent = 'Hebat! Semua ketemu ♡';
    } else {
      lockMemory = true;
      setTimeout(() => {
        flipped.forEach(item => { item.tile.textContent = '?'; item.tile.classList.remove('revealed'); item.tile.setAttribute('aria-label', 'Kartu tertutup'); });
        flipped = []; lockMemory = false;
      }, 750);
    }
  }
}
document.getElementById('memoryReset').addEventListener('click', setupMemory);
setupMemory();

// GAME 3: kuis ulang tahun
const quizQuestions = [
  { q: 'Hari ini kita merayakan apa?', a: ['Hari Senin', 'Ulang tahun Aku', 'Hari libur nasional'], correct: 1 },
  { q: 'Apa yang paling penting di tahun barumu?', a: ['Selalu bahagia dan sehat', 'Jadi spiderman', 'Tidak tidur sama sekali'], correct: 0 },
  { q: 'Apa yang harus kamu lakukan saat ada kue?', a: ['Lansung santap', 'Difoto', 'Make a wish!'], correct: 2 }
];
let quizIndex = 0, quizPoints = 0, quizLocked = false;
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const quizStatus = document.getElementById('quizStatus');
function renderQuiz() {
  quizLocked = false;
  if (quizIndex >= quizQuestions.length) {
    quizQuestion.textContent = `Kuis selesai! Skor kamu ${quizPoints} / 3 ♡`;
    quizOptions.innerHTML = '<div class="game-hint">Makasih sudah ikut main!</div>';
    quizStatus.textContent = 'Birthday star!'; return;
  }
  const q = quizQuestions[quizIndex]; quizQuestion.textContent = q.q;
  quizStatus.textContent = `Pertanyaan ${quizIndex + 1} / 3`;
  quizOptions.innerHTML = '';
  q.a.forEach((answer, i) => {
    const button = document.createElement('button'); button.className = 'quiz-option'; button.textContent = answer;
    button.addEventListener('click', () => {
      if (quizLocked) return; quizLocked = true;
      if (i === q.correct) { quizPoints++; button.classList.add('correct'); }
      else { button.classList.add('wrong'); quizOptions.children[q.correct].classList.add('correct'); }
      [...quizOptions.children].forEach(b => b.disabled = true);
      setTimeout(() => { quizIndex++; renderQuiz(); }, 850);
    });
    quizOptions.appendChild(button);
  });
}
document.getElementById('quizReset').addEventListener('click', () => { quizIndex = 0; quizPoints = 0; renderQuiz(); });
renderQuiz();
