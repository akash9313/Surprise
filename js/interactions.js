/* ==========================================================================
   INTERACTIONS.JS — Custom Cursor, Band Ceremony, Lightbox, Tilt Cards
   ===========================================================================
   Handles all user interactive logic:
   - Custom cursor tracking & hover effects
   - Polaroid carousel drag & 3D tilt cards
   - Full-Screen Photo Lightbox Modal
   - Friendship Band Ceremony weaving & badge unlock
   - Inside joke / memory vibe generator
   - Sound toggle
   ========================================================================== */

const Interactions = (() => {
  // ─── Custom Cursor ──────────────────────────────────────────────────
  const cursor = {
    el: null,
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    isDesktop: false,

    init() {
      this.isDesktop = window.matchMedia('(pointer: fine)').matches;
      if (!this.isDesktop) return;

      this.el = document.getElementById('customCursor');
      if (!this.el) return;

      document.addEventListener('mousemove', (e) => {
        this.targetX = e.clientX;
        this.targetY = e.clientY;
        if (!this.el.classList.contains('visible')) {
          this.el.classList.add('visible');
        }
      });

      document.addEventListener('mouseleave', () => {
        this.el.classList.remove('visible');
      });

      const hoverables = document.querySelectorAll(
        'a, button, .band-card, .memory-card, .vibe-btn, .sound-toggle, .lightbox-nav, .lightbox-close'
      );
      hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => this.el.classList.add('hover'));
        el.addEventListener('mouseleave', () => this.el.classList.remove('hover'));
      });

      this.animate();
    },

    animate() {
      this.x += (this.targetX - this.x) * 0.15;
      this.y += (this.targetY - this.y) * 0.15;

      if (this.el) {
        this.el.style.transform = `translate(${this.x - 11}px, ${this.y - 11}px)`;
      }

      requestAnimationFrame(() => this.animate());
    }
  };

  // ─── Hero Parallax ────────────────────────────────────────────────
  const heroParallax = {
    init() {
      const shapes = document.querySelectorAll('.hero__shape');
      if (!shapes.length) return;

      const isDesktop = window.matchMedia('(pointer: fine)').matches;
      if (!isDesktop) return;

      document.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const moveX = (clientX - centerX) / centerX;
        const moveY = (clientY - centerY) / centerY;

        shapes.forEach((shape, i) => {
          const depth = (i + 1) * 16;
          const x = moveX * depth;
          const y = moveY * depth;
          shape.style.transform = `translate(${x}px, ${y}px)`;
        });
      });
    }
  };

  // ─── Polaroid Carousel ─────────────────────────────────────────────
  const carousel = {
    el: null,
    isDown: false,
    startX: 0,
    scrollLeft: 0,

    init() {
      this.el = document.getElementById('memoriesCarousel');
      if (!this.el) return;

      this.el.addEventListener('mousedown', (e) => this.onMouseDown(e));
      this.el.addEventListener('mousemove', (e) => this.onMouseMove(e));
      this.el.addEventListener('mouseup', () => this.onMouseUp());
      this.el.addEventListener('mouseleave', () => this.onMouseUp());

      this.initTilt();
    },

    onMouseDown(e) {
      this.isDown = true;
      this.el.style.cursor = 'grabbing';
      this.startX = e.pageX - this.el.offsetLeft;
      this.scrollLeft = this.el.scrollLeft;
    },

    onMouseMove(e) {
      if (!this.isDown) return;
      e.preventDefault();
      const x = e.pageX - this.el.offsetLeft;
      const walk = (x - this.startX) * 1.5;
      this.el.scrollLeft = this.scrollLeft - walk;
    },

    onMouseUp() {
      this.isDown = false;
      this.el.style.cursor = 'grab';
    },

    initTilt() {
      const cards = document.querySelectorAll('.memory-card');
      const isDesktop = window.matchMedia('(pointer: fine)').matches;
      if (!isDesktop) return;

      cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = ((y - centerY) / centerY) * -10;
          const rotateY = ((x - centerX) / centerX) * 10;

          card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
        });

        card.addEventListener('mouseleave', () => {
          card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale(1)';
        });
      });
    }
  };

  // ─── Full-Screen Photo Lightbox Modal ──────────────────────────────
  const lightbox = {
    modal: null,
    img: null,
    title: null,
    caption: null,
    counter: null,
    memories: [],
    currentIndex: 0,
    touchStartX: 0,
    touchEndX: 0,

    init(memoriesList) {
      this.memories = memoriesList || [];
      this.modal = document.getElementById('lightboxModal');
      this.img = document.getElementById('lightboxImg');
      this.title = document.getElementById('lightboxTitle');
      this.caption = document.getElementById('lightboxCaption');
      this.counter = document.getElementById('lightboxCounter');

      if (!this.modal || !this.img) return;

      // Bind click events on memory cards
      const memoryCards = document.querySelectorAll('.memory-card');
      memoryCards.forEach((card, index) => {
        card.addEventListener('click', () => this.open(index));
      });

      // Controls
      const closeBtn = document.getElementById('lightboxClose');
      const prevBtn = document.getElementById('lightboxPrev');
      const nextBtn = document.getElementById('lightboxNext');

      if (closeBtn) closeBtn.addEventListener('click', () => this.close());
      if (prevBtn) prevBtn.addEventListener('click', (e) => { e.stopPropagation(); this.prev(); });
      if (nextBtn) nextBtn.addEventListener('click', (e) => { e.stopPropagation(); this.next(); });

      // Backdrop click to close
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal || e.target.classList.contains('lightbox-content')) {
          this.close();
        }
      });

      // Keyboard navigation
      document.addEventListener('keydown', (e) => {
        if (!this.modal.classList.contains('active')) return;
        if (e.key === 'Escape') this.close();
        if (e.key === 'ArrowLeft') this.prev();
        if (e.key === 'ArrowRight') this.next();
      });

      // Mobile Swipe Gestures
      this.modal.addEventListener('touchstart', (e) => {
        this.touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      this.modal.addEventListener('touchend', (e) => {
        this.touchEndX = e.changedTouches[0].screenX;
        this.handleSwipe();
      }, { passive: true });
    },

    handleSwipe() {
      const diff = this.touchEndX - this.touchStartX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) this.prev();
        else this.next();
      }
    },

    open(index) {
      if (!this.memories.length || index < 0 || index >= this.memories.length) return;

      this.currentIndex = index;
      const mem = this.memories[this.currentIndex];

      if (this.img) this.img.src = mem.image;
      if (this.title) this.title.textContent = mem.title;
      if (this.caption) this.caption.textContent = mem.caption;
      if (this.counter) this.counter.textContent = `${this.currentIndex + 1} / ${this.memories.length}`;

      this.modal.classList.add('active');
      document.body.style.overflow = 'hidden';

      // Confetti burst on opening full photo
      const rect = this.modal.getBoundingClientRect();
      ParticleSystem.confettiBurst(rect.width / 2, rect.height / 2, 30);
    },

    close() {
      if (!this.modal) return;
      this.modal.classList.remove('active');
      document.body.style.overflow = '';
    },

    prev() {
      this.currentIndex = (this.currentIndex - 1 + this.memories.length) % this.memories.length;
      this.open(this.currentIndex);
    },

    next() {
      this.currentIndex = (this.currentIndex + 1) % this.memories.length;
      this.open(this.currentIndex);
    }
  };

  // ─── Friendship Band Ceremony ─────────────────────────────────────
  const bandCeremony = {
    totalBands: 0,
    tiedCount: 0,

    init(count) {
      this.totalBands = count;
      this.tiedCount = 0;

      const bandCards = document.querySelectorAll('.band-card');
      bandCards.forEach(card => {
        card.addEventListener('click', (e) => this.tieBand(card, e));
      });
    },

    tieBand(cardEl, event) {
      if (cardEl.classList.contains('tied')) return;

      cardEl.classList.add('tied');
      this.tiedCount++;

      const badgeText = cardEl.getAttribute('data-badge');
      const badgeContainer = cardEl.querySelector('.band-badge');
      if (badgeContainer) {
        badgeContainer.textContent = "✓ Tied!";
      }

      const unlockedBadges = document.getElementById('unlockedBadges');
      if (unlockedBadges && badgeText) {
        const badgeEl = document.createElement('div');
        badgeEl.className = 'badge-item';
        badgeEl.textContent = `Unlocked: ${badgeText}`;
        unlockedBadges.appendChild(badgeEl);
      }

      const progressFill = document.getElementById('progressFill');
      const statusText = document.getElementById('statusText');
      const percent = (this.tiedCount / this.totalBands) * 100;
      
      if (progressFill) progressFill.style.width = `${percent}%`;
      if (statusText) {
        statusText.textContent = `${this.tiedCount} / ${this.totalBands} Bands Tied — ${Math.round(percent)}% Bonded!`;
      }

      const rect = cardEl.getBoundingClientRect();
      ParticleSystem.confettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 45);

      if (this.tiedCount >= this.totalBands) {
        setTimeout(() => this.onCeremonyComplete(), 500);
      }
    },

    onCeremonyComplete() {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      ParticleSystem.confettiBurst(centerX, centerY, 350);
      setTimeout(() => {
        ParticleSystem.confettiBurst(centerX * 0.6, centerY * 0.7, 180);
        ParticleSystem.confettiBurst(centerX * 1.4, centerY * 0.7, 180);
      }, 350);

      const trophyCard = document.getElementById('trophyCard');
      if (trophyCard) {
        trophyCard.classList.add('revealed');
      }

      const statusText = document.getElementById('statusText');
      if (statusText) statusText.textContent = "🎉 100% BONDED — FRIENDSHIP SEALED FOREVER!";
    }
  };

  // ─── Vibe Check / Inside Joke Generator ────────────────────────────
  const vibeGenerator = {
    jokes: [],
    currentIndex: -1,

    init(jokesList) {
      this.jokes = jokesList || [];
      const vibeBtn = document.getElementById('vibeBtn');
      if (vibeBtn) {
        vibeBtn.addEventListener('click', () => this.nextJoke());
      }
    },

    nextJoke() {
      if (!this.jokes.length) return;

      const vibeText = document.getElementById('vibeText');
      const vibeBtn = document.getElementById('vibeBtn');
      if (!vibeText) return;

      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * this.jokes.length);
      } while (nextIndex === this.currentIndex && this.jokes.length > 1);

      this.currentIndex = nextIndex;

      vibeText.classList.add('flip');

      setTimeout(() => {
        vibeText.textContent = this.jokes[this.currentIndex];
        vibeText.classList.remove('flip');
      }, 250);

      if (vibeBtn) {
        const rect = vibeBtn.getBoundingClientRect();
        ParticleSystem.confettiBurst(rect.left + rect.width / 2, rect.top, 25);
      }
    }
  };

  // ─── Sound Toggle ──────────────────────────────────────────────────
  const sound = {
    audio: null,
    isPlaying: false,
    toggleBtn: null,

    init(musicPath) {
      if (!musicPath) return;

      this.toggleBtn = document.getElementById('soundToggle');
      if (!this.toggleBtn) return;

      this.audio = new Audio(musicPath);
      this.audio.loop = true;
      this.audio.volume = 0.35;

      this.toggleBtn.classList.add('visible');
      this.toggleBtn.addEventListener('click', () => this.toggle());
    },

    toggle() {
      const onIcon = document.getElementById('soundOnPath');
      const offIcon = document.getElementById('soundOffPath');

      if (this.isPlaying) {
        this.audio.pause();
        this.isPlaying = false;
        if (onIcon) onIcon.style.display = 'none';
        if (offIcon) offIcon.style.display = 'block';
      } else {
        this.audio.play().catch(() => {
          console.log('Audio play blocked by browser policy.');
        });
        this.isPlaying = true;
        if (onIcon) onIcon.style.display = 'block';
        if (offIcon) offIcon.style.display = 'none';
      }
    }
  };

  return {
    initCursor: () => cursor.init(),
    initHeroParallax: () => heroParallax.init(),
    initCarousel: () => carousel.init(),
    initLightbox: (memories) => lightbox.init(memories),
    initBandCeremony: (count) => bandCeremony.init(count),
    initVibeGenerator: (jokes) => vibeGenerator.init(jokes),
    initSound: (path) => sound.init(path),
  };
})();
