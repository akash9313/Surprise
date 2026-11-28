/* ==========================================================================
   APP.JS — Friendship Day Orchestrator
   ===========================================================================
   Reads CONFIG, populates dynamic Friendship Day content, injects CSS tokens,
   and boots loader, particles, GSAP animations, and interactions.
   ========================================================================== */

const App = (() => {
  function init() {
    injectCSSVariables();
    populateContent();
    initParticles();
    initLoader();
  }

  // ─── CSS Custom Properties ─────────────────────────────────────────
  function injectCSSVariables() {
    const root = document.documentElement;
    const accent = CONFIG.accentColor || "#FFB703";
    const rgb = hexToRGB(accent);

    root.style.setProperty('--accent', accent);
    root.style.setProperty('--accent-rgb', `${rgb.r}, ${rgb.g}, ${rgb.b}`);
  }

  function hexToRGB(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16),
    } : { r: 255, g: 183, b: 3 };
  }

  // ─── Content Population ─────────────────────────────────────────────
  function populateContent() {
    // Page Title
    document.title = `Happy Friendship Day, ${CONFIG.friendName}! 🤝✨`;

    // Hero: Name letters
    const heroName = document.getElementById('heroName');
    if (heroName) {
      const name = CONFIG.friendName;
      heroName.innerHTML = name.split('').map(
        (char) => char === ' '
          ? `<span class="letter" style="opacity:0;">&nbsp;</span>`
          : `<span class="letter">${char}</span>`
      ).join('');
    }

    // Hero: Subtitle
    const heroSubtitle = document.getElementById('heroSubtitle');
    if (heroSubtitle) heroSubtitle.textContent = CONFIG.messages.heroSubtitle;

    // Intro: Staggered lines
    const introContainer = document.getElementById('introLines');
    if (introContainer && CONFIG.messages.introLines) {
      introContainer.innerHTML = CONFIG.messages.introLines.map(
        line => `<p class="intro__line">${line}</p>`
      ).join('');
    }

    // Polaroid Memories Gallery
    const carousel = document.getElementById('memoriesCarousel');
    if (carousel && CONFIG.memories) {
      carousel.innerHTML = CONFIG.memories.map(mem => `
        <div class="memory-card">
          <img src="${mem.image}" alt="${mem.title}" class="memory-card__image" loading="lazy" />
          <div class="memory-card__content">
            <h3 class="memory-card__title">${mem.title}</h3>
            <p class="memory-card__caption">${mem.caption}</p>
          </div>
        </div>
      `).join('');
    }

    // Interactive Friendship Ceremony Bands
    const bandsGrid = document.getElementById('bandsGrid');
    if (bandsGrid && CONFIG.friendshipBands) {
      const icons = ['✨', '⚡', '🕵️‍♂️', '🚀', '💛', '👑'];
      bandsGrid.innerHTML = CONFIG.friendshipBands.map((band, i) => `
        <div class="band-card" data-id="${band.id}" data-badge="${band.badge}">
          <div class="band-icon">${icons[i % icons.length]}</div>
          <div class="band-label">${band.label}</div>
          <div class="band-badge">Unlock Badge</div>
        </div>
      `).join('');
    }

    // Surprise Message
    const surpriseMsg = document.getElementById('surpriseMessage');
    if (surpriseMsg) surpriseMsg.textContent = CONFIG.surpriseMessage;

    // Wishes Section
    const wishHeading = document.getElementById('wishesHeading');
    if (wishHeading && CONFIG.messages.wishesHeading) {
      wishHeading.textContent = CONFIG.messages.wishesHeading;
    }

    const wishContainer = document.getElementById('wishLines');
    if (wishContainer && CONFIG.messages.wishLines) {
      wishContainer.innerHTML = CONFIG.messages.wishLines.map(
        line => `<p class="wishes__line">${line}</p>`
      ).join('');
    }

    // Closing Section
    const closingMsg = document.getElementById('closingMessage');
    if (closingMsg) closingMsg.textContent = CONFIG.messages.closingMessage;

    const closingSubtext = document.getElementById('closingSubtext');
    if (closingSubtext) closingSubtext.textContent = CONFIG.messages.closingSubtext;

    // Credit
    const closingCredit = document.getElementById('closingCredit');
    if (closingCredit) {
      closingCredit.innerHTML = `crafted with ❤️ by <span>${CONFIG.creditName}</span> · ${CONFIG.creditYear}`;
    }

    // Floating Heart Balloons
    const balloonsContainer = document.getElementById('balloonsContainer');
    if (balloonsContainer) {
      const balloonColors = ['var(--accent)', '#FB8500', '#F72585', '#7209B7', '#4CC9F0', '#FFB703'];
      let balloonsHTML = '';
      for (let i = 0; i < 9; i++) {
        const left = Math.random() * 90 + 5;
        const duration = 10 + Math.random() * 8;
        const delay = Math.random() * 8;
        const size = 32 + Math.random() * 26;
        const color = balloonColors[i % balloonColors.length];
        balloonsHTML += `<div class="balloon" style="
          left: ${left}%;
          width: ${size}px;
          height: ${size * 1.3}px;
          background: ${color};
          --duration: ${duration}s;
          --delay: ${delay}s;
        "></div>`;
      }
      balloonsContainer.innerHTML = balloonsHTML;
    }
  }

  // ─── Particle Init ─────────────────────────────────────────────────
  function initParticles() {
    const rgb = hexToRGB(CONFIG.accentColor);
    ParticleSystem.initConfetti();
    setTimeout(() => {
      ParticleSystem.setAmbientColor(rgb.r, rgb.g, rgb.b);
    }, 100);
  }

  // ─── Loader Init ───────────────────────────────────────────────────
  function initLoader() {
    Loader.init(() => {
      onReady();
    });
  }

  // ─── Post-Loader Boot ──────────────────────────────────────────────
  function onReady() {
    Animations.init();

    Interactions.initCursor();
    Interactions.initHeroParallax();
    Interactions.initCarousel();
    Interactions.initLightbox(CONFIG.memories);
    Interactions.initBandCeremony(CONFIG.friendshipBands.length);
    Interactions.initVibeGenerator(CONFIG.insideJokes);
    Interactions.initSound(CONFIG.musicPath);
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
