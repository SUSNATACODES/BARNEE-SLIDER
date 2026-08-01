/**
 * Birthday Website - Main JavaScript
 * Core functionality, loading screen, navigation, theme toggle, scroll effects
 */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initNavigation();
  initThemeToggle();
  initScrollProgress();
  initBackToTop();
  initSmoothScroll();
  initFloatingElements();
  initTypewriterEffect();
  initMemoryJar();
  initSurpriseGift();
  initConfetti();
  initWishSystem();
  initScrollAnimations();
  initParallax();
  initMobileSwipe();
});

// ============================
// LOADING SCREEN
// ============================
function initLoadingScreen() {
  const loadingScreen = document.querySelector('.loading-screen');
  if (!loadingScreen) return;

  const progressBar = document.querySelector('.loading-progress-bar');
  const loadingText = document.querySelector('.loading-text');
  let progress = 0;

  const loadingInterval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loadingInterval);

      setTimeout(() => {
        loadingScreen.classList.add('hidden');
        document.body.style.overflow = '';

        // Trigger hero animations after loading
        triggerHeroAnimations();
      }, 500);
    }

    if (progressBar) {
      progressBar.style.width = progress + '%';
    }

    if (loadingText && progress > 30 && progress < 60) {
      loadingText.innerHTML = 'Loading memories<span class="loading-dots"></span>';
    } else if (loadingText && progress >= 60 && progress < 90) {
      loadingText.innerHTML = 'Preparing surprises<span class="loading-dots"></span>';
    } else if (loadingText && progress >= 90) {
      loadingText.innerHTML = 'Almost ready<span class="loading-dots"></span>';
    }
  }, 200);

  // Prevent scrolling during loading
  document.body.style.overflow = 'hidden';
}

function triggerHeroAnimations() {
  const heroElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-subtitle, .hero-cta');
  heroElements.forEach((el, index) => {
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * 200);
  });
}

// ============================
// NAVIGATION
// ============================
function initNavigation() {
  const header = document.querySelector('.main-header');
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const desktopNav = document.querySelector('.desktop-nav');

  // Header scroll effect
  if (header) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      lastScroll = currentScroll;
    });
  }

  // Mobile menu toggle
  if (mobileMenuBtn && desktopNav) {
    mobileMenuBtn.addEventListener('click', () => {
      desktopNav.classList.toggle('mobile-open');
      mobileMenuBtn.classList.toggle('active');
    });
  }

  // Active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Bottom nav active state
  const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
  bottomNavItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      item.classList.add('active');
    }
  });
}

// ============================
// THEME TOGGLE
// ============================
function initThemeToggle() {
  const themeToggle = document.querySelector('.theme-toggle');
  if (!themeToggle) return;

  // Check for saved theme preference
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (savedTheme === 'dark') {
    themeToggle.classList.add('active');
  }

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    themeToggle.classList.toggle('active');

    // Dispatch custom event for other components
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: newTheme } }));
  });
}

// ============================
// SCROLL PROGRESS
// ============================
function initScrollProgress() {
  const scrollProgress = document.querySelector('.scroll-progress');
  if (!scrollProgress) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPercent + '%';
  });
}

// ============================
// BACK TO TOP
// ============================
function initBackToTop() {
  const backToTop = document.querySelector('.back-to-top');
  if (!backToTop) return;

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================
// SMOOTH SCROLL
// ============================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ============================
// FLOATING ELEMENTS
// ============================
function initFloatingElements() {
  const container = document.querySelector('.hero-section, .floating-container');
  if (!container) return;

  // Don't add too many floating elements on mobile
  const isMobile = window.innerWidth < 768;
  const count = isMobile ? 5 : 12;

  const emojis = ['❤️', '🎈', '⭐', '✨', '🌸', '🎀', '💫', '🎉', '🌟', '💖', '🎵', '🌺'];

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'floating-element';
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = Math.random() * 100 + '%';
    el.style.top = Math.random() * 100 + '%';
    el.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
    el.style.animationDelay = Math.random() * 5 + 's';
    el.style.animationDuration = (Math.random() * 4 + 4) + 's';
    container.appendChild(el);
  }
}

// ============================
// TYPEWRITER EFFECT
// ============================
function initTypewriterEffect() {
  const typewriterElements = document.querySelectorAll('[data-typewriter]');

  typewriterElements.forEach(el => {
    const text = el.getAttribute('data-typewriter');
    const speed = parseInt(el.getAttribute('data-typewriter-speed')) || 50;
    const delay = parseInt(el.getAttribute('data-typewriter-delay')) || 0;

    el.textContent = '';
    el.classList.add('typing-cursor');

    setTimeout(() => {
      let i = 0;
      const typeInterval = setInterval(() => {
        if (i < text.length) {
          el.textContent += text.charAt(i);
          i++;
        } else {
          clearInterval(typeInterval);
          // Remove cursor after typing completes
          setTimeout(() => {
            el.classList.remove('typing-cursor');
          }, 1000);
        }
      }, speed);
    }, delay);
  });
}

// ============================
// MEMORY JAR
// ============================
function initMemoryJar() {
  const jar = document.querySelector('.memory-jar');
  const display = document.querySelector('.memory-display');

  if (!jar || !display) return;

  const memories = [
    "The first time we met, I knew something special was about to begin...",
    "Remember that rainy day when we danced in the puddles?",
    "Your smile on that summer afternoon is etched in my heart forever.",
    "The way you laughed at my terrible jokes made my day.",
    "Our midnight conversations are my favorite memories.",
    "That surprise you planned for me still brings tears to my eyes.",
    "Every moment spent with you is a treasure I hold dear.",
    "Your kindness and warmth make the world a better place.",
    "I still remember the first gift you gave me.",
    "Our adventures together have been nothing short of magical."
  ];

  jar.addEventListener('click', () => {
    // Shake animation
    jar.style.animation = 'shake 0.5s ease';
    setTimeout(() => {
      jar.style.animation = '';
    }, 500);

    // Show random memory
    const randomMemory = memories[Math.floor(Math.random() * memories.length)];
    display.textContent = randomMemory;
    display.classList.add('visible');
  });
}

// ============================
// SURPRISE GIFT
// ============================
function initSurpriseGift() {
  const giftBox = document.querySelector('.gift-box');
  const surpriseMessage = document.querySelector('.surprise-message');

  if (!giftBox || !surpriseMessage) return;

  let isOpen = false;

  giftBox.addEventListener('click', () => {
    if (isOpen) return;
    isOpen = true;

    giftBox.classList.add('open');

    // Trigger confetti
    if (typeof triggerConfetti === 'function') {
      triggerConfetti();
    }

    // Show message after lid opens
    setTimeout(() => {
      surpriseMessage.classList.add('visible');
    }, 600);
  });
}

// ============================
// CONFETTI
// ============================
let confettiActive = false;

function initConfetti() {
  // Confetti container is ready
}

function triggerConfetti(options = {}) {
  if (confettiActive && !options.force) return;
  confettiActive = true;

  const container = document.querySelector('.confetti-container') || document.body;
  const colors = ['#FF6B9D', '#FFD6E8', '#FFF4B8', '#FF8FB3', '#FFE4A0', '#FFB3C6', '#FFD700', '#FF69B4'];
  const count = options.count || 100;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';

    const isCircle = Math.random() > 0.5;
    const size = Math.random() * 10 + 5;

    piece.style.width = size + 'px';
    piece.style.height = isCircle ? size + 'px' : size * 0.4 + 'px';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = isCircle ? '50%' : '2px';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.animationDuration = (Math.random() * 3 + 2) + 's';
    piece.style.animationDelay = (Math.random() * 2) + 's';
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;

    container.appendChild(piece);

    // Remove after animation
    setTimeout(() => {
      piece.remove();
    }, 5000);
  }

  setTimeout(() => {
    confettiActive = false;
  }, 3000);
}

// ============================
// WISH SYSTEM (LocalStorage)
// ============================
function initWishSystem() {
  const wishForm = document.querySelector('.wish-form');
  const wishesWall = document.querySelector('.wishes-wall');

  if (!wishForm || !wishesWall) return;

  // Load existing wishes
  loadWishes();

  // Handle form submission
  wishForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = wishForm.querySelector('#wish-name');
    const messageInput = wishForm.querySelector('#wish-message');

    const name = nameInput ? nameInput.value.trim() : 'Anonymous';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!message) return;

    const wish = {
      id: Date.now(),
      name: name || 'Anonymous',
      message: message,
      date: new Date().toLocaleDateString()
    };

    // Save to localStorage
    const wishes = JSON.parse(localStorage.getItem('birthday-wishes') || '[]');
    wishes.unshift(wish);
    localStorage.setItem('birthday-wishes', JSON.stringify(wishes));

    // Add to wall
    addWishCard(wish, wishesWall, true);

    // Reset form
    wishForm.reset();

    // Show success feedback
    showNotification('Wish added successfully!');
  });
}

function loadWishes() {
  const wishesWall = document.querySelector('.wishes-wall');
  if (!wishesWall) return;

  const wishes = JSON.parse(localStorage.getItem('birthday-wishes') || '[]');

  // Add default wishes if empty
  if (wishes.length === 0) {
    const defaultWishes = [
      { id: 1, name: 'Best Friend', message: 'Happy Birthday! Wishing you a year filled with joy, love, and countless beautiful memories. You deserve all the happiness in the world!', date: 'Today' },
      { id: 2, name: 'Family', message: 'To the most wonderful person - may your special day be as amazing as you are. We love you so much!', date: 'Today' },
      { id: 3, name: 'Secret Admirer', message: 'Every day with you is a gift. On your birthday, I wish you all the love your heart can hold.', date: 'Today' }
    ];
    localStorage.setItem('birthday-wishes', JSON.stringify(defaultWishes));
    defaultWishes.forEach(wish => addWishCard(wish, wishesWall));
  } else {
    wishes.forEach(wish => addWishCard(wish, wishesWall));
  }
}

function addWishCard(wish, container, prepend = false) {
  const card = document.createElement('div');
  card.className = 'wish-card animate-scale';
  card.dataset.wishId = wish.id;

  card.innerHTML = `
    <div class="wish-card-header">
      <div class="wish-avatar">${wish.name.charAt(0).toUpperCase()}</div>
      <div>
        <div class="wish-author">${escapeHtml(wish.name)}</div>
        <div class="wish-date">${wish.date}</div>
      </div>
    </div>
    <div class="wish-message">${escapeHtml(wish.message)}</div>
    <div class="wish-actions">
      <button class="wish-action-btn wish-delete" onclick="deleteWish(${wish.id})">Delete</button>
    </div>
  `;

  if (prepend && container.firstChild) {
    container.insertBefore(card, container.firstChild);
  } else {
    container.appendChild(card);
  }

  // Trigger animation
  setTimeout(() => card.classList.add('visible'), 50);
}

function deleteWish(id) {
  const wishes = JSON.parse(localStorage.getItem('birthday-wishes') || '[]');
  const updated = wishes.filter(w => w.id !== id);
  localStorage.setItem('birthday-wishes', JSON.stringify(updated));

  const card = document.querySelector(`[data-wish-id="${id}"]`);
  if (card) {
    card.style.opacity = '0';
    card.style.transform = 'scale(0.8)';
    setTimeout(() => card.remove(), 300);
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--primary, #FF6B9D);
    color: white;
    padding: 1rem 2rem;
    border-radius: 50px;
    font-weight: 500;
    z-index: 10001;
    animation: fadeInDown 0.5s ease;
    box-shadow: 0 4px 20px rgba(255, 107, 157, 0.4);
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'fadeInUp 0.5s ease forwards';
    setTimeout(() => notification.remove(), 500);
  }, 2500);
}

// ============================
// SCROLL ANIMATIONS
// ============================
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all animated elements
  document.querySelectorAll('.animate-on-scroll, .animate-fade-up, .animate-fade-down, .animate-fade-left, .animate-fade-right, .animate-scale, .animate-rotate, .stagger-children, .blur-reveal, .slide-reveal, .slide-reveal-left').forEach(el => {
    observer.observe(el);
  });
}

// ============================
// PARALLAX EFFECT
// ============================
function initParallax() {
  const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;
  if (isMobile) return; // Skip parallax on mobile

  const parallaxElements = document.querySelectorAll('.parallax');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    parallaxElements.forEach(el => {
      const speed = el.dataset.parallaxSpeed || 0.5;
      const yPos = -(scrollY * speed);
      el.style.transform = `translateY(${yPos}px)`;
    });
  });
}

// ============================
// MOBILE SWIPE
// ============================
function initMobileSwipe() {
  let touchStartX = 0;
  let touchEndX = 0;

  document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const swipeThreshold = 100;
    const diff = touchStartX - touchEndX;

    // Handle gallery swipe if on gallery page
    const galleryTrack = document.querySelector('.gallery-carousel-track');
    if (galleryTrack && Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        // Swipe left - next
        navigateGallery('next');
      } else {
        // Swipe right - prev
        navigateGallery('prev');
      }
    }
  }
}

function navigateGallery(direction) {
  // Placeholder for gallery navigation
  const event = new CustomEvent('galleryNavigate', { detail: { direction } });
  window.dispatchEvent(event);
}

// ============================
// LAZY LOADING IMAGES
// ============================
function initLazyLoading() {
  const lazyImages = document.querySelectorAll('img[data-src]');

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imageObserver.unobserve(img);
      }
    });
  });

  lazyImages.forEach(img => imageObserver.observe(img));
}

// ============================
// COUNTDOWN TIMER
// ============================
function initCountdown() {
  const countdownEl = document.querySelector('.countdown-timer');
  if (!countdownEl) return;

  const targetDate = new Date(countdownEl.dataset.targetDate || '2026-01-01');

  function updateCountdown() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      countdownEl.innerHTML = '<div class="countdown-expired">It\'s Time to Celebrate!</div>';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `
      <div class="countdown-item"><span class="countdown-number">${days}</span><span class="countdown-label">Days</span></div>
      <div class="countdown-item"><span class="countdown-number">${hours}</span><span class="countdown-label">Hours</span></div>
      <div class="countdown-item"><span class="countdown-number">${minutes}</span><span class="countdown-label">Minutes</span></div>
      <div class="countdown-item"><span class="countdown-number">${seconds}</span><span class="countdown-label">Seconds</span></div>
    `;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ============================
// COUNTER ANIMATION
// ============================
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.counter);
        const duration = parseInt(el.dataset.counterDuration) || 2000;
        const prefix = el.dataset.counterPrefix || '';
        const suffix = el.dataset.counterSuffix || '';

        animateCounter(el, 0, target, duration, prefix, suffix);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));
}

function animateCounter(el, start, end, duration, prefix, suffix) {
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.floor(start + (end - start) * easeProgress);

    el.textContent = prefix + current + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

// ============================
// PARTICLE BACKGROUND
// ============================
function initParticles() {
  const container = document.querySelector('.particles-container');
  if (!container) return;

  const isMobile = window.innerWidth < 768;
  const particleCount = isMobile ? 15 : 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = Math.random() * 4 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.background = `rgba(255, 107, 157, ${Math.random() * 0.3 + 0.1})`;
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animation = `float ${Math.random() * 6 + 4}s ease-in-out infinite`;
    particle.style.animationDelay = Math.random() * 5 + 's';

    container.appendChild(particle);
  }
}

// ============================
// MAGNETIC BUTTON EFFECT
// ============================
function initMagneticButtons() {
  const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;
  if (isMobile) return;

  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

// ============================
// VIDEO LAZY LOADING
// ============================
function initVideoLazyLoad() {
  const lazyVideos = document.querySelectorAll('video[data-src]');

  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const video = entry.target;
        video.src = video.dataset.src;
        video.load();
        videoObserver.unobserve(video);
      }
    });
  });

  lazyVideos.forEach(video => videoObserver.observe(video));
}

// ============================
// SERVICE WORKER REGISTRATION (PWA)
// ============================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(registration => {
        console.log('SW registered:', registration.scope);
      })
      .catch(error => {
        console.log('SW registration failed:', error);
      });
  });
}
