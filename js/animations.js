/**
 * Birthday Website - Animations JavaScript
 * Scroll-triggered animations, parallax, particles, and special effects
 */

// ============================
// ANIMATIONS INITIALIZATION
// ============================
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initParallaxEffects();
  initParticleBackground();
  initFloatingElements();
  initCounterAnimations();
  initTextScramble();
  initMagneticButtons();
  initTiltEffect();
  initWaveAnimation();
  initGradientText();
});

// ============================
// SCROLL REVEAL
// ============================
function initScrollReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.dataset.revealDelay) || 0;
        const type = el.dataset.reveal || 'fade-up';

        setTimeout(() => {
          el.classList.add(`reveal-${type}`);
          el.classList.add('revealed');
        }, delay);

        revealObserver.unobserve(el);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    revealObserver.observe(el);
  });
}

// ============================
// PARALLAX EFFECTS
// ============================
function initParallaxEffects() {
  const parallaxElements = document.querySelectorAll('[data-parallax]');
  const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;

  if (isMobile) return; // Skip parallax on mobile

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.pageYOffset;

        parallaxElements.forEach(el => {
          const speed = parseFloat(el.dataset.parallax) || 0.5;
          const yPos = scrollY * speed;
          el.style.transform = `translateY(${yPos}px)`;
        });

        ticking = false;
      });

      ticking = true;
    }
  });
}

// ============================
// PARTICLE BACKGROUND
// ============================
function initParticleBackground() {
  const containers = document.querySelectorAll('.particle-bg');
  const isMobile = window.innerWidth < 768;

  containers.forEach(container => {
    const particleCount = parseInt(container.dataset.particles) || (isMobile ? 15 : 30);
    const colors = container.dataset.particleColors?.split(',') || ['#FF6B9D', '#FFD6E8', '#FFF4B8'];

    for (let i = 0; i < particleCount; i++) {
      createParticle(container, colors, isMobile);
    }
  });
}

function createParticle(container, colors, isMobile) {
  const particle = document.createElement('div');
  const size = Math.random() * (isMobile ? 4 : 6) + 2;
  const color = colors[Math.floor(Math.random() * colors.length)];

  particle.style.cssText = `
    position: absolute;
    width: ${size}px;
    height: ${size}px;
    background: ${color};
    border-radius: 50%;
    left: ${Math.random() * 100}%;
    top: ${Math.random() * 100}%;
    opacity: ${Math.random() * 0.4 + 0.1};
    pointer-events: none;
    animation: particleFloat ${Math.random() * 8 + 6}s ease-in-out infinite;
    animation-delay: ${Math.random() * 5}s;
  `;

  container.appendChild(particle);
}

// ============================
// FLOATING ELEMENTS
// ============================
function initFloatingElements() {
  const containers = document.querySelectorAll('.floating-container');

  containers.forEach(container => {
    const emoji = container.dataset.floatEmoji || '✨';
    const count = parseInt(container.dataset.floatCount) || 8;

    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.textContent = emoji;
      el.style.cssText = `
        position: absolute;
        font-size: ${Math.random() * 1.5 + 1}rem;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: ${Math.random() * 0.3 + 0.1};
        animation: floatElement ${Math.random() * 5 + 5}s ease-in-out infinite;
        animation-delay: ${Math.random() * 5}s;
        pointer-events: none;
      `;
      container.appendChild(el);
    }
  });
}

// ============================
// COUNTER ANIMATIONS
// ============================
function initCounterAnimations() {
  const counters = document.querySelectorAll('[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const duration = parseInt(el.dataset.countDuration) || 2000;
        const prefix = el.dataset.countPrefix || '';
        const suffix = el.dataset.countSuffix || '';

        animateCounter(el, target, duration, prefix, suffix);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
}

function animateCounter(el, target, duration, prefix, suffix) {
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(easeOut * target);

    el.textContent = prefix + current.toLocaleString() + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = prefix + target.toLocaleString() + suffix;
    }
  }

  requestAnimationFrame(update);
}

// ============================
// TEXT SCRAMBLE EFFECT
// ============================
class TextScramble {
  constructor(el) {
    this.el = el;
    this.chars = '!<>-_\\/[]{}--=+*^?#________';
    this.update = this.update.bind(this);
  }

  setText(newText) {
    const oldText = this.el.innerText;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise((resolve) => this.resolve = resolve);

    this.queue = [];
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || '';
      const to = newText[i] || '';
      const start = Math.floor(Math.random() * 40);
      const end = start + Math.floor(Math.random() * 40);
      this.queue.push({ from, to, start, end });
    }

    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }

  update() {
    let output = '';
    let complete = 0;

    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i];

      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.randomChar();
          this.queue[i].char = char;
        }
        output += `<span class="scramble-char">${char}</span>`;
      } else {
        output += from;
      }
    }

    this.el.innerHTML = output;

    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }

  randomChar() {
    return this.chars[Math.floor(Math.random() * this.chars.length)];
  }
}

function initTextScramble() {
  const elements = document.querySelectorAll('[data-scramble]');

  elements.forEach(el => {
    const phrases = el.dataset.scramble.split('|');
    if (phrases.length === 0) return;

    const fx = new TextScramble(el);
    let counter = 0;

    const next = () => {
      fx.setText(phrases[counter]).then(() => {
        setTimeout(next, 3000);
      });
      counter = (counter + 1) % phrases.length;
    };

    // Start when element is visible
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          next();
          observer.unobserve(el);
        }
      });
    });

    observer.observe(el);
  });
}

// ============================
// MAGNETIC BUTTONS
// ============================
function initMagneticButtons() {
  const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;
  if (isMobile) return;

  document.querySelectorAll('[data-magnetic]').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const strength = parseFloat(btn.dataset.magnetic) || 0.3;

      btn.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

// ============================
// 3D TILT EFFECT
// ============================
function initTiltEffect() {
  const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;
  if (isMobile) return;

  document.querySelectorAll('[data-tilt]').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      const tiltX = (y - 0.5) * 20;
      const tiltY = (x - 0.5) * -20;

      el.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });
}

// ============================
// WAVE ANIMATION
// ============================
function initWaveAnimation() {
  const waves = document.querySelectorAll('.wave-animation');

  waves.forEach(wave => {
    const bars = wave.querySelectorAll('.wave-bar');
    bars.forEach((bar, i) => {
      bar.style.animationDelay = `${i * 0.1}s`;
    });
  });
}

// ============================
// GRADIENT TEXT ANIMATION
// ============================
function initGradientText() {
  const elements = document.querySelectorAll('[data-gradient-text]');

  elements.forEach(el => {
    const gradient = el.dataset.gradientText;
    el.style.background = gradient;
    el.style.webkitBackgroundClip = 'text';
    el.style.webkitTextFillColor = 'transparent';
    el.style.backgroundClip = 'text';
  });
}

// ============================
// SPECIAL EFFECTS
// ============================

// Fireworks effect
function triggerFireworks(x, y) {
  const container = document.querySelector('.effects-container') || document.body;
  const colors = ['#FF6B9D', '#FFD6E8', '#FFF4B8', '#FF8FB3', '#FFE4A0', '#FFD700'];
  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    const angle = (Math.PI * 2 * i) / particleCount;
    const velocity = Math.random() * 100 + 50;
    const tx = Math.cos(angle) * velocity;
    const ty = Math.sin(angle) * velocity;

    particle.style.cssText = `
      position: fixed;
      width: 6px;
      height: 6px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: 50%;
      left: ${x}px;
      top: ${y}px;
      pointer-events: none;
      z-index: 9999;
      box-shadow: 0 0 6px currentColor;
    `;

    particle.animate([
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
      { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
    ], {
      duration: 800 + Math.random() * 400,
      easing: 'cubic-bezier(0, .9, .57, 1)',
      fill: 'forwards'
    });

    container.appendChild(particle);
    setTimeout(() => particle.remove(), 1200);
  }
}

// Heart burst effect
function triggerHeartBurst(x, y) {
  const container = document.querySelector('.effects-container') || document.body;
  const hearts = ['❤️', '💖', '💕', '💗', '💝', '💘'];
  const count = 12;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];

    const angle = (Math.PI * 2 * i) / count;
    const distance = Math.random() * 80 + 40;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance - 50;

    heart.style.cssText = `
      position: fixed;
      font-size: 1.5rem;
      left: ${x}px;
      top: ${y}px;
      pointer-events: none;
      z-index: 9999;
    `;

    heart.animate([
      { transform: 'translate(0, 0) scale(0)', opacity: 1 },
      { transform: `translate(${tx}px, ${ty}px) scale(1.2)`, opacity: 0.8 },
      { transform: `translate(${tx}px, ${ty - 30}px) scale(0)`, opacity: 0 }
    ], {
      duration: 1000,
      easing: 'ease-out',
      fill: 'forwards'
    });

    container.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
  }
}

// Sparkle trail effect
function initSparkleTrail() {
  const isMobile = window.innerWidth < 768;
  if (isMobile) return;

  let lastSparkle = 0;
  const sparkleColors = ['#FF6B9D', '#FFD6E8', '#FFF4B8', '#FF8FB3'];

  document.addEventListener('mousemove', (e) => {
    const now = Date.now();
    if (now - lastSparkle < 50) return; // Limit sparkle rate
    lastSparkle = now;

    const sparkle = document.createElement('div');
    const size = Math.random() * 6 + 3;

    sparkle.style.cssText = `
      position: fixed;
      width: ${size}px;
      height: ${size}px;
      background: ${sparkleColors[Math.floor(Math.random() * sparkleColors.length)]};
      border-radius: 50%;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      pointer-events: none;
      z-index: 9998;
      box-shadow: 0 0 ${size * 2}px currentColor;
    `;

    document.body.appendChild(sparkle);

    sparkle.animate([
      { transform: 'scale(1)', opacity: 0.8 },
      { transform: 'scale(0)', opacity: 0 }
    ], {
      duration: 500,
      easing: 'ease-out',
      fill: 'forwards'
    });

    setTimeout(() => sparkle.remove(), 500);
  });
}

// ============================
// ANIMATED BACKGROUND SHAPES
// ============================
function initAnimatedBackground() {
  const containers = document.querySelectorAll('.animated-bg');

  containers.forEach(container => {
    for (let i = 0; i < 5; i++) {
      const shape = document.createElement('div');
      shape.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 107, 157, ${Math.random() * 0.1 + 0.05});
        width: ${Math.random() * 200 + 100}px;
        height: ${Math.random() * 200 + 100}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: morphingBlob ${Math.random() * 10 + 10}s ease-in-out infinite;
        animation-delay: ${Math.random() * 5}s;
        pointer-events: none;
        filter: blur(40px);
      `;
      container.appendChild(shape);
    }
  });
}

// ============================
// ENTRANCE ANIMATIONS
// ============================
function initEntranceAnimations() {
  const elements = document.querySelectorAll('[data-entrance]');

  elements.forEach((el, index) => {
    const type = el.dataset.entrance || 'fade-up';
    const delay = parseInt(el.dataset.entranceDelay) || index * 100;

    el.style.animationDelay = `${delay}ms`;
    el.classList.add(`entrance-${type}`);
  });
}
