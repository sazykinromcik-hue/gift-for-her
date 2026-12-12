// ============================================================
// SCROLL PROGRESS
// ============================================================
window.addEventListener('scroll', () => {
  const h = document.documentElement;
  const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
  document.getElementById('progress').style.width = pct + '%';
});

// ============================================================
// ЛЕТАЮЩИЕ СЕРДЕЧКИ НА ФОНЕ
// ============================================================
(function createHearts() {
  const layer = document.getElementById('heartsBg');
  const emojis = ['💖', '💕', '💗', '💞', '🩷'];
  for (let i = 0; i < 14; i++) {
    const h = document.createElement('div');
    h.className = 'heart-float';
    h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    h.style.left = Math.random() * 100 + '%';
    h.style.fontSize = (14 + Math.random() * 16) + 'px';
    h.style.animationDuration = (10 + Math.random() * 10) + 's';
    h.style.animationDelay = (Math.random() * 10) + 's';
    layer.appendChild(h);
  }
})();

// ============================================================
// КАЧЕСТВА — дописывай сюда сколько хочешь
// ============================================================
const qualities = [
  'Ты красивая — не просто приятная внешне, а по-настоящему',
  'Твоя улыбка делает любой день светлее',
  'Ты милая, когда смущаешься — и я это обожаю',
  'С тобой можно молчать, и это не будет неловко',
  'Ты умеешь слушать по-настоящему',
  'Ты заботливая, даже когда устала',
  'В тебе есть какая-то тихая сила',
  'Ты смеёшься так, что хочется запомнить этот звук',
  'Твои глаза — отдельный вид искусства',
  'Ты думаешь о других больше, чем о себе',
  'С тобой всегда тепло, как бы ни было холодно',
  'Ты гордая, но не горделивая — это разное',
  'Ты умеешь удивлять мелочами',
  'Ты упрямая — и это по-своему красиво',
  'Ты нежная, когда никто не смотрит',
  'Твоё чувство юмора — моя любимая штука',
  'Ты не боишься быть настоящей',
  'Ты умеешь прощать',
  'Ты вдохновляешь меня быть лучше',
  'Ты красивая даже в самом простом',
  'Твои волосы, твой голос, твой профиль — всё',
  'Ты умная, и это чувствуется в разговорах',
  'Ты умеешь радоваться простым вещам',
  'Ты засыпаешь мило',
  'Ты проснулась мило',
  'Ты болтаешь мило',
  'Ты молчишь мило',
  'С тобой я дома',
  'Ты самая родная',
  'Ты — моё самое любимое «мы»',
  'Ты та, кого хочется выбирать каждый день',
  'Ты красивая в своём несовершенстве',
  'Ты сильная, даже когда грустная',
  'Ты тёплая, как солнце сквозь шторы',
  'Ты моя тихая радость',
  'Ты — мой любимый человек, вот и всё',
];

const qualityList = document.getElementById('qualityList');
qualities.forEach((q, i) => {
  const tilt = (Math.random() * 1.2 - 0.6).toFixed(2);
  const card = document.createElement('div');
  card.className = 'quality-card';
  card.style.setProperty('--tilt', tilt + 'deg');
  card.innerHTML = `
    <span class="quality-num">${i + 1}</span>
    <span class="quality-text">${q}</span>
  `;
  qualityList.appendChild(card);
});

// ============================================================
// СТИХИ — редактируй под себя
// ============================================================
const poems = [
  {
    photo: 'images/photo1.jpg',
    title: 'Твой взгляд',
    text: `В твоих глазах я вижу море,
И берег, где всегда тепло.`
  },
  {
    photo: 'images/photo2.jpg',
    title: 'Твоя улыбка',
    text: `Милое лицо которое хочется созерцать^^`
  },
  {
    photo: 'images/photo3.jpg',
    title: 'Твои шутки',
    text: `Это то, что я хочу слышать в самый грустный день.`
  },
  {
    photo: 'images/photo4.jpg',
    title: 'Твоё тепло',
    text: `Ты — тёплая, как солнце сквозь шторы,
Тихая, как утро без спешки.
`
  },
  {
    photo: 'images/photo5.jpg',
    title: 'Твои губы',
    text: `Это первое, что я хочу ощущать на своих по утрам.`
  },
  {
    photo: 'images/photo6.jpg',
    title: 'Родная',
    text: `Ты просто босс.`
  },
];

const poemList = document.getElementById('poemList');
poems.forEach(p => {
  const card = document.createElement('div');
  card.className = 'poem-card';
  card.innerHTML = `
    <img class="poem-photo" src="${p.photo}" alt="" onerror="this.style.display='none'">
    <div class="poem-body">
      <div class="poem-title">${p.title}</div>
      <div class="poem-text">${p.text}</div>
    </div>
  `;
  poemList.appendChild(card);
});

// ============================================================
// АНИМАЦИЯ ПОЯВЛЕНИЯ ПРИ СКРОЛЛЕ
// ============================================================
const elementsToObserve = document.querySelectorAll('.quality-card, .poem-card');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  elementsToObserve.forEach(el => io.observe(el));
} else {
  elementsToObserve.forEach(el => el.classList.add('visible'));
}

// ============================================================
// НАВИГАЦИЯ
// ============================================================
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.target);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ============================================================
// ИГРЫ
// ============================================================
const gamePhotos = ['images/game1.jpg', 'images/game2.jpg', 'images/game3.jpg'];
const fallbackEmojis = ['💖', '💕', '💗'];

function createPhotoEl() {
  const el = document.createElement('div');
  el.className = 'game-photo';
  const src = gamePhotos[Math.floor(Math.random() * gamePhotos.length)];

  const testImg = new Image();
  testImg.onload = () => { el.style.backgroundImage = `url('${src}')`; };
  testImg.onerror = () => {
    el.textContent = fallbackEmojis[Math.floor(Math.random() * fallbackEmojis.length)];
  };
  testImg.src = src;

  return el;
}

const games = {
  game1: {
    id: 'game1',
    area: document.getElementById('gameArea1'),
    overlay: document.getElementById('gameOverlay1'),
    scoreEl: document.getElementById('score1'),
    timeEl: document.getElementById('time1'),
    duration: 30,
    spawnInterval: 500,
    lifespan: 1800,
    points: 1,
    thresholds: { bad: 10, ok: 20, good: 35 },
  },
  game2: {
    id: 'game2',
    area: document.getElementById('gameArea2'),
    overlay: document.getElementById('gameOverlay2'),
    scoreEl: document.getElementById('score2'),
    timeEl: document.getElementById('time2'),
    duration: 20,
    spawnInterval: 350,
    lifespan: 800,
    points: 2,
    thresholds: { bad: 20, ok: 50, good: 80 },
  },
};

Object.values(games).forEach(g => {
  g.score = 0;
  g.timeLeft = 0;
  g.running = false;
});

function spawnPhoto(game) {
  if (!game.running) return;
  if (game.area.querySelectorAll('.game-photo:not(.tapped):not(.fadeout)').length >= 6) return;

  const el = createPhotoEl();
  const size = 76;
  const maxX = Math.max(0, game.area.clientWidth - size - 16);
  const maxY = Math.max(0, game.area.clientHeight - size - 16);
  el.style.left = (8 + Math.random() * maxX) + 'px';
  el.style.top = (8 + Math.random() * maxY) + 'px';

  el.addEventListener('click', () => {
    if (el.classList.contains('tapped') || el.classList.contains('fadeout')) return;

    el.classList.add('tapped');
    game.score += game.points;
    game.scoreEl.textContent = game.score;

    const burst = document.createElement('div');
    burst.className = 'burst-heart';
    burst.textContent = '💖';
    burst.style.left = (parseFloat(el.style.left) + size / 2) + 'px';
    burst.style.top = (parseFloat(el.style.top) + size / 2) + 'px';
    game.area.appendChild(burst);
    setTimeout(() => burst.remove(), 800);

    setTimeout(() => el.remove(), 300);
  });

  game.area.appendChild(el);

  setTimeout(() => {
    if (el.parentNode && !el.classList.contains('tapped')) {
      el.classList.add('fadeout');
      setTimeout(() => el.remove(), 300);
    }
  }, game.lifespan);
}

function startGame(game) {
  game.score = 0;
  game.timeLeft = game.duration;
  game.scoreEl.textContent = '0';
  game.timeEl.textContent = game.duration + 'с';
  game.running = true;
  game.overlay.classList.add('hidden');

  game.area.querySelectorAll('.game-photo, .burst-heart').forEach(p => p.remove());

  game.spawnTimer = setInterval(() => spawnPhoto(game), game.spawnInterval);
  game.countdownTimer = setInterval(() => {
    game.timeLeft--;
    game.timeEl.textContent = Math.max(0, game.timeLeft) + 'с';
    if (game.timeLeft <= 0) endGame(game);
  }, 1000);
}

function endGame(game) {
  game.running = false;
  clearInterval(game.spawnTimer);
  clearInterval(game.countdownTimer);
  game.area.querySelectorAll('.game-photo').forEach(p => p.remove());

  const s = game.score;
  const t = game.thresholds;
  let phrase;
  if (s >= t.good) phrase = 'Ты вообще нереальная! 🔥';
  else if (s >= t.ok) phrase = 'Ого, ты очень внимательная 😍';
  else if (s >= t.bad) phrase = 'Неплохо! Но можно лучше 😊';
  else phrase = 'Ты главное фото моей жизни поймала 💖';

  game.overlay.innerHTML = `
    <div class="game-final-score">${s}</div>
    <p>${phrase}</p>
    <button class="btn-primary">Ещё раз</button>
  `;
  game.overlay.classList.remove('hidden');
}

document.querySelectorAll('.game-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target.closest('.btn-primary')) {
      startGame(games[overlay.dataset.game]);
    }
  });
});

// ============================================================
// КНОПКА МУЗЫКИ
// ============================================================
(function initMusic() {
  const btn = document.getElementById('musicBtn');
  const audio = document.getElementById('bgMusic');
  if (!btn || !audio) return;

  const icon = btn.querySelector('.music-icon');

  btn.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        await audio.play();
        btn.classList.add('playing');
        icon.textContent = '⏸';
      } catch (err) {
        console.warn('Музыка не запустилась:', err);
      }
    } else {
      audio.pause();
      btn.classList.remove('playing');
      icon.textContent = '🎵';
    }
  });

  audio.addEventListener('error', () => {
    console.warn('Файл music.mp3 не найден или не читается');
  });
})();