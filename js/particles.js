/**
 * PeakShift: Overdrive - Particle System
 * Creates floating particles in the hero section background
 */

class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.colors = ['#FF00FF', '#00FFFF', '#FFD700', '#9D00FF'];
    this.particleCount = 50;
    this.animationId = null;
    this.isRunning = false;

    this.resize();
    this.init();

    // Handle resize
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const hero = this.canvas.closest('.hero') || this.canvas.parentElement;
    this.canvas.width = hero.offsetWidth;
    this.canvas.height = hero.offsetHeight;
  }

  init() {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push(this.createParticle());
    }
  }

  createParticle(fromTop = false) {
    return {
      x: Math.random() * this.canvas.width,
      y: fromTop ? -10 : Math.random() * this.canvas.height,
      size: Math.random() * 3 + 1,
      speedY: Math.random() * 0.5 + 0.1,
      speedX: (Math.random() - 0.5) * 0.3,
      color: this.colors[Math.floor(Math.random() * this.colors.length)],
      opacity: Math.random() * 0.5 + 0.2,
      twinkle: Math.random() * Math.PI * 2,
      twinkleSpeed: Math.random() * 0.02 + 0.01
    };
  }

  update() {
    this.particles.forEach((particle, index) => {
      // Move particle
      particle.y += particle.speedY;
      particle.x += particle.speedX;

      // Twinkle effect
      particle.twinkle += particle.twinkleSpeed;
      particle.currentOpacity = particle.opacity * (0.5 + 0.5 * Math.sin(particle.twinkle));

      // Reset if off screen
      if (particle.y > this.canvas.height + 10) {
        this.particles[index] = this.createParticle(true);
      }

      // Wrap horizontally
      if (particle.x < -10) particle.x = this.canvas.width + 10;
      if (particle.x > this.canvas.width + 10) particle.x = -10;
    });
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach(particle => {
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx.fillStyle = particle.color;
      this.ctx.globalAlpha = particle.currentOpacity || particle.opacity;
      this.ctx.fill();

      // Add glow effect
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = particle.color;
      this.ctx.fill();
      this.ctx.shadowBlur = 0;
    });

    this.ctx.globalAlpha = 1;
  }

  animate() {
    if (!this.isRunning) return;

    this.update();
    this.draw();
    this.animationId = requestAnimationFrame(() => this.animate());
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.animate();
  }

  stop() {
    this.isRunning = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  // Pause when not visible
  handleVisibility() {
    if (document.hidden) {
      this.stop();
    } else {
      this.start();
    }
  }
}

// Initialize particle system when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    canvas.style.display = 'none';
    return;
  }

  const particleSystem = new ParticleSystem(canvas);
  particleSystem.start();

  // Handle visibility changes
  document.addEventListener('visibilitychange', () => {
    particleSystem.handleVisibility();
  });

  // Expose for debugging
  window.particleSystem = particleSystem;
});
