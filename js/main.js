/**
 * PeakShift: Overdrive - Main JavaScript
 * Entry point and general functionality
 */

// Performance: Load images lazily
function initLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px 0px'
    });

    images.forEach(img => imageObserver.observe(img));
  } else {
    // Fallback for older browsers
    images.forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  }
}

// Scroll to top button (if needed)
function initScrollToTop() {
  const scrollBtn = document.getElementById('scroll-to-top');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  }, { passive: true });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Track external link clicks (for analytics)
function initExternalLinkTracking() {
  document.querySelectorAll('a[href^="http"]').forEach(link => {
    if (!link.hostname.includes(window.location.hostname)) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');

      // Optional: Track click event
      link.addEventListener('click', () => {
        if (window.gtag) {
          gtag('event', 'click', {
            'event_category': 'outbound',
            'event_label': link.href
          });
        }
      });
    }
  });
}

// Store badge click tracking
function initStoreBadgeTracking() {
  document.querySelectorAll('.store-badge').forEach(badge => {
    badge.addEventListener('click', (e) => {
      const store = badge.querySelector('img')?.alt?.includes('App Store')
        ? 'app_store'
        : 'google_play';

      if (window.gtag) {
        gtag('event', 'store_click', {
          'event_category': 'conversion',
          'event_label': store
        });
      }

      // If no actual link yet, prevent navigation
      if (badge.getAttribute('href') === '#') {
        e.preventDefault();
        console.log(`Store badge clicked: ${store}`);
      }
    });
  });
}

// Detect device type for analytics
function getDeviceType() {
  const ua = navigator.userAgent;
  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
    return 'tablet';
  }
  if (/Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
    return 'mobile';
  }
  return 'desktop';
}

// Initialize error boundary for JS errors
function initErrorBoundary() {
  window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.message, e.filename, e.lineno);
    // Could send to error tracking service
  });

  window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled Promise Rejection:', e.reason);
  });
}

// Preload critical resources
function preloadResources() {
  const criticalImages = [
    'assets/images/app-store-badge.svg',
    'assets/images/google-play-badge.svg'
  ];

  criticalImages.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    document.head.appendChild(link);
  });
}

// Console welcome message
function showWelcomeMessage() {
  console.log(
    '%c PEAKSHIFT: OVERDRIVE ',
    'background: linear-gradient(90deg, #FF00FF, #00FFFF); color: #0A0612; font-size: 20px; font-weight: bold; padding: 10px 20px;'
  );
  console.log(
    '%c Made with Flame & Flutter ',
    'color: #00FFFF; font-size: 12px;'
  );
  console.log(
    '%c Interested in game development? Check out https://flame-engine.org ',
    'color: #FFD700; font-size: 10px;'
  );
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
  initLazyLoading();
  initScrollToTop();
  initExternalLinkTracking();
  initStoreBadgeTracking();
  initErrorBoundary();
  preloadResources();
  showWelcomeMessage();

  // Log device type for debugging
  console.log(`Device type: ${getDeviceType()}`);
});

// Service Worker registration (for PWA if needed in future)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Uncomment when ready for PWA
    // navigator.serviceWorker.register('/sw.js');
  });
}
