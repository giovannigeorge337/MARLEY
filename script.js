/* ═══════════════════════════════════════════════════
   ROMANTIC GIFT WEBSITE — script.js
   Vanilla JS · No frameworks · Fully commented
═══════════════════════════════════════════════════ */

'use strict';

/* ────────────────────────────────────────────────────
   DATA — customise these to personalise the site
──────────────────────────────────────────────────── */

const LOVE_LETTER = `From the very first moment I saw you, I knew something
extraordinary had entered my life — something I had been
searching for without even knowing it.

You are my favourite adventure, my safest place, and my
greatest joy. Every ordinary day becomes remarkable simply
because I get to share it with you.

On this special day, I want you to know that my love for
you is not a feeling that ebbs and flows with the tide —
it is a decision I make every single morning: to choose
you, to cherish you, to celebrate you.

Happy Birthday, my love. May every wish you make today
come true, just as you made all of mine come true the
day you walked into my life. 💛`;

const REASONS = [
  { icon: '😂', text: 'The way you laugh with your whole body.' },
  { icon: '🫀', text: 'How you love me on my hardest days.' },
  { icon: '✨', text: 'The way your eyes light up doing what you love.' },
  { icon: '🧠', text: 'Your brilliant, beautiful mind.' },
  { icon: '🤝', text: 'You make me a better person every single day.' },
  { icon: '🎶', text: 'The little songs you hum without realising.' },
  { icon: '🌅', text: 'Waking up next to you is my favourite thing.' },
  { icon: '💪', text: 'Your strength — even when you feel weak.' },
  { icon: '🌻', text: 'The way you see beauty in everything.' },
  { icon: '🏡', text: 'You feel like home, wherever we are.' },
  { icon: '☕', text: 'You always know when I need a coffee — or a hug.' },
  { icon: '🌙', text: 'Our late-night conversations about everything.' },
];

const TIMELINE_ITEMS = [
  {
    date: 'The Beginning',
    title: 'We First Met',
    text: 'A chance encounter that turned out to be the most important moment of my life.',
  },
  {
    date: 'Shortly After',
    title: 'First Date',
    text: 'Nervous smiles and endless conversation. I knew then that I was in trouble — the good kind.',
  },
  {
    date: 'A Few Months Later',
    title: 'Official 💑',
    text: 'We made it official, and the world suddenly became a warmer, brighter place.',
  },
  {
    date: 'Our First Trip',
    title: 'Adventure Together',
    text: 'Discovering new places is wonderful; discovering them with you is everything.',
  },
  {
    date: 'Today',
    title: 'Your Birthday 🎂',
    text: 'Celebrating the day you came into this world — and into my life — forever changed it.',
  },
];

/* ────────────────────────────────────────────────────
   LOADING SCREEN
──────────────────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loading-screen');
  // Give a minimum 1.8s for the animation to feel intentional
  setTimeout(() => {
    loader.classList.add('done');
    // Reveal music player once loaded
    document.getElementById('music-player').classList.remove('hidden');
    // Kick off hero animations
    initHero();
  }, 1800);
});

/* ────────────────────────────────────────────────────
   SMOOTH SCROLL — "Open Your Gift" button
──────────────────────────────────────────────────── */
document.getElementById('open-gift-btn').addEventListener('click', () => {
  document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
});

/* ────────────────────────────────────────────────────
   HERO — Particle Canvas + Floating Hearts
──────────────────────────────────────────────────── */
function initHero() {
  initParticles();
  initFloatingHearts();
}

/* Particle field */
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H, particles;

  const COUNT = 80;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function makeParticle() {
    return {
      x:     Math.random() * W,
      y:     Math.random() * H,
      r:     Math.random() * 1.4 + 0.3,
      vx:    (Math.random() - 0.5) * 0.3,
      vy:    (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.1,
    };
  }

  resize();
  particles = Array.from({ length: COUNT }, makeParticle);
  window.addEventListener('resize', resize);

  function draw() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach(p => {
      // Move
      p.x += p.vx;
      p.y += p.vy;

      // Wrap edges
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      // Draw
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212,175,55,${p.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  draw();
}

/* Floating heart emitters */
function initFloatingHearts() {
  const container = document.getElementById('floating-hearts');
  const SYMBOLS   = ['❤', '♡', '💛', '✦'];

  function spawnHeart() {
    const el = document.createElement('span');
    el.className = 'f-heart';
    el.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

    const size      = Math.random() * 18 + 10;
    const duration  = Math.random() * 8 + 8;
    const leftPos   = Math.random() * 100;
    const delay     = Math.random() * 4;

    el.style.cssText = `
      left: ${leftPos}%;
      font-size: ${size}px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;

    container.appendChild(el);
    // Clean up after animation
    setTimeout(() => el.remove(), (duration + delay) * 1000 + 500);
  }

  // Initial burst
  for (let i = 0; i < 12; i++) spawnHeart();

  // Continuous spawning
  setInterval(spawnHeart, 1200);
}

/* ────────────────────────────────────────────────────
   CAROUSEL / PHOTO GALLERY
──────────────────────────────────────────────────── */
(function initCarousel() {
  const carousel = document.getElementById('carousel');
  const slides   = Array.from(carousel.querySelectorAll('.slide'));
  const dotsWrap = document.getElementById('carousel-dots');
  let current    = 0;
  let autoTimer;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.querySelectorAll('.dot'));

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    carousel.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    resetAuto();
  }

  document.getElementById('prev-btn').addEventListener('click', () => goTo(current - 1));
  document.getElementById('next-btn').addEventListener('click', () => goTo(current + 1));

  // Touch / swipe support
  let touchStartX = 0;
  carousel.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  carousel.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1));
  });

  // Auto-advance every 5 s
  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }
  resetAuto();
})();

/* ────────────────────────────────────────────────────
   TYPEWRITER — Love Letter
──────────────────────────────────────────────────── */
(function initTypewriter() {
  const target  = document.getElementById('typewriter-text');
  const cursor  = document.getElementById('typewriter-cursor');
  const letters = document.getElementById('letter');
  let started   = false;

  function type(text, delay = 22) {
    let i = 0;
    const interval = setInterval(() => {
      target.textContent += text[i];
      i++;
      if (i >= text.length) clearInterval(interval);
    }, delay);
  }

  // Start typing when the letter section enters view
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !started) {
      started = true;
      setTimeout(() => type(LOVE_LETTER), 500);
    }
  }, { threshold: 0.3 });

  observer.observe(letters);
})();

/* ────────────────────────────────────────────────────
   REASONS I LOVE YOU — Card Grid
──────────────────────────────────────────────────── */
(function initReasons() {
  const grid = document.getElementById('reasons-grid');

  REASONS.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'reason-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Reason ${i + 1}: tap to reveal`);

    card.innerHTML = `
      <div class="reason-front">
        <div class="reason-icon">${item.icon}</div>
        <div class="reason-num">${String(i + 1).padStart(2, '0')}</div>
        <span class="reason-hint">Tap to reveal</span>
      </div>
      <div class="reason-back">
        <div class="reason-icon">${item.icon}</div>
        <p class="reason-text">${item.text}</p>
      </div>
    `;

    function toggle() {
      card.classList.toggle('flipped');
    }

    card.addEventListener('click', toggle);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') toggle();
    });

    grid.appendChild(card);
  });
})();

/* ────────────────────────────────────────────────────
   TIMELINE
──────────────────────────────────────────────────── */
(function initTimeline() {
  const list = document.getElementById('timeline-list');

  TIMELINE_ITEMS.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'timeline-item reveal';

    const cardHTML = `
      <div class="timeline-card">
        <div class="timeline-date">${item.date}</div>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </div>
    `;
    const spacerHTML = `<div class="timeline-spacer"></div>`;

    // Alternate sides: even index → card left, odd → card right
    el.innerHTML = i % 2 === 0
      ? cardHTML + spacerHTML
      : spacerHTML + cardHTML;

    list.appendChild(el);
  });

  // Observe newly created items
  observeReveal();
})();

/* ────────────────────────────────────────────────────
   MUSIC PLAYER
──────────────────────────────────────────────────── */
(function initMusic() {
  const btn     = document.getElementById('music-toggle');
  const audio   = document.getElementById('bg-audio');
  const playIco = btn.querySelector('.play-icon');
  const pauseIco= btn.querySelector('.pause-icon');
  let playing   = false;

  btn.addEventListener('click', () => {
    if (playing) {
      audio.pause();
      playIco.style.display  = '';
      pauseIco.style.display = 'none';
    } else {
      audio.play().catch(() => {
        // Autoplay blocked — silently fail, user manually pressed
      });
      playIco.style.display  = 'none';
      pauseIco.style.display = '';
    }
    playing = !playing;
  });
})();

/* ────────────────────────────────────────────────────
   FINALE — Heart Explosion
──────────────────────────────────────────────────── */
(function initFinale() {
  const revealBtn = document.getElementById('reveal-finale');
  const overlay   = document.getElementById('finale-overlay');
  const closeBtn  = document.getElementById('close-finale');
  const canvas    = document.getElementById('heart-canvas');
  const ctx       = canvas.getContext('2d');
  let animFrame;
  let particles   = [];

  /* ─ Heart-burst particle system ─ */
  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class HeartParticle {
    constructor() { this.reset(); }

    reset() {
      this.x  = Math.random() * canvas.width;
      this.y  = canvas.height + 20;
      this.vx = (Math.random() - 0.5) * 3;
      this.vy = -(Math.random() * 5 + 2.5);
      this.alpha = 1;
      this.size  = Math.random() * 22 + 8;
      this.decay = Math.random() * 0.008 + 0.004;
      this.color = ['#d4af37','#e8cb6a','#ff6b8a','#ff4466','#ffffff'][
        Math.floor(Math.random() * 5)
      ];
    }

    update() {
      this.x     += this.vx;
      this.y     += this.vy;
      this.vy    += 0.06; // gravity
      this.alpha -= this.decay;
      if (this.alpha <= 0) this.reset();
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.alpha);
      ctx.fillStyle   = this.color;
      ctx.font        = `${this.size}px serif`;
      ctx.textAlign   = 'center';
      ctx.fillText('❤', this.x, this.y);
      ctx.restore();
    }
  }

  function startBurst() {
    resize();
    particles = Array.from({ length: 80 }, () => new HeartParticle());

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      animFrame = requestAnimationFrame(loop);
    }
    loop();
  }

  function stopBurst() {
    cancelAnimationFrame(animFrame);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = [];
  }

  revealBtn.addEventListener('click', () => {
    overlay.classList.remove('hidden');
    // Force reflow so transition fires
    requestAnimationFrame(() => overlay.classList.add('visible'));
    window.addEventListener('resize', resize);
    startBurst();
  });

  closeBtn.addEventListener('click', () => {
    overlay.classList.remove('visible');
    setTimeout(() => {
      overlay.classList.add('hidden');
      stopBurst();
      window.removeEventListener('resize', resize);
    }, 700);
  });
})();

/* ────────────────────────────────────────────────────
   SCROLL REVEAL — IntersectionObserver
──────────────────────────────────────────────────── */
function observeReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => io.observe(el));
}

// Initial call for static elements; called again after timeline builds
observeReveal();
