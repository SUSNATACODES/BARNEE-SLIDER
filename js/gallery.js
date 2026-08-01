/**
 * Birthday Website - Gallery JavaScript
 * 3D Carousel (based on SUSNATA CODES), Masonry Grid, Lightbox, Filters
 */

// ============================
// GALLERY INITIALIZATION
// ============================
document.addEventListener('DOMContentLoaded', () => {
  init3DCarousel();
  initLightbox();
  initGalleryFilters();
  initMasonryGallery();
  initSwipeGallery();
});

// ============================
// 3D CAROUSEL (Adapted from SUSNATA CODES)
// ============================
function init3DCarousel() {
  const carousel = document.querySelector('.carousel-3d');
  if (!carousel) return;

  const items = carousel.querySelectorAll('.carousel-item');
  if (items.length === 0) return;

  let progress = 50;
  let startX = 0;
  let active = 0;
  let isDown = false;

  // Configuration
  const speedWheel = 0.02;
  const speedDrag = -0.1;

  // Get Z-index for items
  const getZIndex = (array, index) => {
    return array.map((_, i) => (index === i) ? array.length : array.length - Math.abs(index - i));
  };

  // Display items with proper positioning
  const displayItems = (item, index, active) => {
    const zIndex = getZIndex([...items], active)[index];
    item.style.setProperty('--zIndex', zIndex);
    item.style.setProperty('--active', (index - active) / items.length);
  };

  // Animate function
  const animate = () => {
    progress = Math.max(0, Math.min(progress, 100));
    active = Math.floor(progress / 100 * (items.length - 1));

    items.forEach((item, index) => displayItems(item, index, active));
  };

  // Initialize
  animate();

  // Click on items
  items.forEach((item, i) => {
    item.addEventListener('click', () => {
      progress = (i / items.length) * 100 + 10;
      animate();
    });
  });

  // Wheel handler
  const handleWheel = (e) => {
    e.preventDefault();
    const wheelProgress = e.deltaY * speedWheel;
    progress = progress + wheelProgress;
    animate();
  };

  // Mouse/Touch handlers
  const handleMouseMove = (e) => {
    if (e.type === 'mousemove') {
      // Update custom cursor if present
      const cursors = document.querySelectorAll('.cursor');
      cursors.forEach((cursor) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      });
    }
    if (!isDown) return;

    const x = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const mouseProgress = (x - startX) * speedDrag;
    progress = progress + mouseProgress;
    startX = x;
    animate();
  };

  const handleMouseDown = (e) => {
    isDown = true;
    startX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
  };

  const handleMouseUp = () => {
    isDown = false;
  };

  // Add event listeners
  carousel.addEventListener('wheel', handleWheel, { passive: false });
  carousel.addEventListener('mousedown', handleMouseDown);
  carousel.addEventListener('mousemove', handleMouseMove);
  carousel.addEventListener('mouseup', handleMouseUp);
  carousel.addEventListener('mouseleave', handleMouseUp);
  carousel.addEventListener('touchstart', handleMouseDown, { passive: true });
  carousel.addEventListener('touchmove', handleMouseMove, { passive: true });
  carousel.addEventListener('touchend', handleMouseUp);

  // Auto-play option (optional)
  let autoPlayInterval;
  const startAutoPlay = () => {
    autoPlayInterval = setInterval(() => {
      progress += 0.5;
      if (progress >= 100) progress = 0;
      animate();
    }, 50);
  };

  const stopAutoPlay = () => {
    clearInterval(autoPlayInterval);
  };

  // Uncomment to enable autoplay
  // startAutoPlay();
  // carousel.addEventListener('mouseenter', stopAutoPlay);
  // carousel.addEventListener('mouseleave', startAutoPlay);

  // Handle window resize
  window.addEventListener('resize', () => {
    animate();
  });
}

// ============================
// LIGHTBOX
// ============================
function initLightbox() {
  const lightbox = document.querySelector('.lightbox');
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxClose = lightbox.querySelector('.lightbox-close');
  const galleryItems = document.querySelectorAll('[data-lightbox]');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const imgSrc = item.getAttribute('data-lightbox') || item.src;
      if (lightboxImg) {
        lightboxImg.src = imgSrc;
      }
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close lightbox
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ============================
// GALLERY FILTERS
// ============================
function initGalleryFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item[data-category]');

  if (filterBtns.length === 0 || galleryItems.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      // Filter items
      galleryItems.forEach((item, index) => {
        const category = item.dataset.category;

        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, index * 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

// ============================
// MASONRY GALLERY
// ============================
function initMasonryGallery() {
  const masonryGrid = document.querySelector('.masonry-gallery');
  if (!masonryGrid) return;

  // Simple masonry layout
  const items = masonryGrid.querySelectorAll('.masonry-item');
  let columns = getColumnCount();
  let columnHeights = new Array(columns).fill(0);

  function layout() {
    columns = getColumnCount();
    columnHeights = new Array(columns).fill(0);

    items.forEach((item, index) => {
      const shortestColumn = columnHeights.indexOf(Math.min(...columnHeights));
      const columnWidth = masonryGrid.offsetWidth / columns;

      item.style.position = 'absolute';
      item.style.width = `calc(${100 / columns}% - 10px)`;
      item.style.left = `${shortestColumn * columnWidth}px`;
      item.style.top = `${columnHeights[shortestColumn]}px`;

      columnHeights[shortestColumn] += item.offsetHeight + 10;
    });

    masonryGrid.style.height = `${Math.max(...columnHeights)}px`;
  }

  function getColumnCount() {
    const width = window.innerWidth;
    if (width < 480) return 2;
    if (width < 768) return 2;
    if (width < 1024) return 3;
    return 4;
  }

  // Initial layout
  if (items.length > 0) {
    layout();
  }

  // Re-layout on resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(layout, 200);
  });
}

// ============================
// SWIPE GALLERY (Mobile)
// ============================
function initSwipeGallery() {
  const gallery = document.querySelector('.swipe-gallery');
  if (!gallery) return;

  let startX = 0;
  let currentX = 0;
  let isSwiping = false;
  let currentIndex = 0;
  const items = gallery.querySelectorAll('.swipe-item');

  if (items.length === 0) return;

  gallery.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isSwiping = true;
  }, { passive: true });

  gallery.addEventListener('touchmove', (e) => {
    if (!isSwiping) return;
    currentX = e.touches[0].clientX;
  }, { passive: true });

  gallery.addEventListener('touchend', () => {
    if (!isSwiping) return;
    isSwiping = false;

    const diff = startX - currentX;
    const threshold = 50;

    if (Math.abs(diff) > threshold) {
      if (diff > 0 && currentIndex < items.length - 1) {
        currentIndex++;
      } else if (diff < 0 && currentIndex > 0) {
        currentIndex--;
      }
      updateSwipeGallery();
    }
  });

  function updateSwipeGallery() {
    items.forEach((item, index) => {
      item.style.transform = `translateX(${(index - currentIndex) * 100}%)`;
    });

    // Update indicators
    const indicators = gallery.querySelectorAll('.swipe-indicator');
    indicators.forEach((ind, i) => {
      ind.classList.toggle('active', i === currentIndex);
    });
  }

  // Initialize position
  updateSwipeGallery();
}

// ============================
// IMAGE LAZY LOADING
// ============================
function initGalleryLazyLoad() {
  const lazyImages = document.querySelectorAll('.gallery-item img[data-src], .masonry-item img[data-src]');

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.add('loaded');
        imageObserver.unobserve(img);
      }
    });
  }, {
    rootMargin: '50px'
  });

  lazyImages.forEach(img => {
    imageObserver.observe(img);
  });
}

// ============================
// GALLERY SEARCH
// ============================
function initGallerySearch() {
  const searchInput = document.querySelector('.gallery-search');
  if (!searchInput) return;

  const galleryItems = document.querySelectorAll('.gallery-item');

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();

    galleryItems.forEach(item => {
      const title = item.querySelector('.gallery-title')?.textContent.toLowerCase() || '';
      const category = item.dataset.category || '';

      if (title.includes(query) || category.includes(query)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
}

// ============================
// PHOTO COMPARISON SLIDER
// ============================
function initComparisonSlider() {
  const slider = document.querySelector('.comparison-slider');
  if (!slider) return;

  const handle = slider.querySelector('.comparison-handle');
  const beforeImg = slider.querySelector('.comparison-before');
  let isDragging = false;

  const move = (x) => {
    const rect = slider.getBoundingClientRect();
    let pos = ((x - rect.left) / rect.width) * 100;
    pos = Math.max(0, Math.min(100, pos));

    handle.style.left = pos + '%';
    beforeImg.style.clipPath = `inset(0 ${100 - pos}% 0 0)`;
  };

  handle.addEventListener('mousedown', () => isDragging = true);
  document.addEventListener('mouseup', () => isDragging = false);
  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    move(e.clientX);
  });

  handle.addEventListener('touchstart', () => isDragging = true, { passive: true });
  document.addEventListener('touchend', () => isDragging = false);
  document.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    move(e.touches[0].clientX);
  }, { passive: true });
}
