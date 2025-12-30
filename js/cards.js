/**
 * PeakShift: Overdrive - Card Interactions
 * 3D card flips, carousel, and floating card effects
 */

// Screenshot Carousel
class Carousel {
  constructor(element) {
    this.carousel = element;
    this.track = element.querySelector('.carousel-track');
    this.slides = element.querySelectorAll('.carousel-slide');
    this.dots = element.querySelectorAll('.carousel-dot');
    this.prevBtn = element.querySelector('.carousel-arrow.prev');
    this.nextBtn = element.querySelector('.carousel-arrow.next');

    this.currentIndex = 0;
    this.slideCount = this.slides.length;
    this.autoplayInterval = null;
    this.autoplayDelay = 5000;

    this.init();
  }

  init() {
    // Arrow navigation
    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.prev());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.next());
    }

    // Dot navigation
    this.dots.forEach((dot, index) => {
      dot.addEventListener('click', () => this.goTo(index));
    });

    // Touch/swipe support
    this.initTouch();

    // Keyboard navigation
    this.carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === 'ArrowRight') this.next();
    });

    // Start autoplay
    this.startAutoplay();

    // Pause on hover/focus
    this.carousel.addEventListener('mouseenter', () => this.stopAutoplay());
    this.carousel.addEventListener('mouseleave', () => this.startAutoplay());
    this.carousel.addEventListener('focusin', () => this.stopAutoplay());
    this.carousel.addEventListener('focusout', () => this.startAutoplay());
  }

  initTouch() {
    let startX = 0;
    let endX = 0;

    this.carousel.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    this.carousel.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      const diff = startX - endX;

      if (Math.abs(diff) > 50) { // Minimum swipe distance
        if (diff > 0) {
          this.next();
        } else {
          this.prev();
        }
      }
    }, { passive: true });
  }

  updateSlide() {
    if (this.track) {
      this.track.style.transform = `translateX(-${this.currentIndex * 100}%)`;
    }

    // Update dots
    this.dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === this.currentIndex);
      dot.setAttribute('aria-selected', index === this.currentIndex);
    });

    // Update aria-hidden on slides
    this.slides.forEach((slide, index) => {
      slide.setAttribute('aria-hidden', index !== this.currentIndex);
    });
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.slideCount;
    this.updateSlide();
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.slideCount) % this.slideCount;
    this.updateSlide();
  }

  goTo(index) {
    this.currentIndex = index;
    this.updateSlide();
  }

  startAutoplay() {
    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    this.stopAutoplay();
    this.autoplayInterval = setInterval(() => this.next(), this.autoplayDelay);
  }

  stopAutoplay() {
    if (this.autoplayInterval) {
      clearInterval(this.autoplayInterval);
      this.autoplayInterval = null;
    }
  }
}

// Feature Card keyboard accessibility
function initFeatureCards() {
  const featureCards = document.querySelectorAll('.feature-card');

  featureCards.forEach(card => {
    // Allow flip on Enter/Space
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.classList.toggle('flipped');
      }
    });

    // Toggle flipped state on click for touch devices
    card.addEventListener('click', function() {
      // Only toggle if not using :hover (touch devices)
      if (window.matchMedia('(hover: none)').matches) {
        this.classList.toggle('flipped');
      }
    });
  });
}

// Add CSS for touch devices to support click-to-flip
function addTouchFlipStyles() {
  if (window.matchMedia('(hover: none)').matches) {
    const style = document.createElement('style');
    style.textContent = `
      @media (hover: none) {
        .feature-card.flipped .card-inner {
          transform: rotateY(180deg);
        }
        .feature-card:hover .card-inner {
          transform: none;
        }
      }
    `;
    document.head.appendChild(style);
  }
}

// Initialize card interactions
document.addEventListener('DOMContentLoaded', () => {
  // Initialize carousel
  const carouselElement = document.querySelector('.carousel');
  if (carouselElement) {
    new Carousel(carouselElement);
  }

  // Initialize feature cards
  initFeatureCards();
  addTouchFlipStyles();
});
