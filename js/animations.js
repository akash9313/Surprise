/* ==========================================================================
   ANIMATIONS.JS — GSAP Scroll & Timeline Animations
   ===========================================================================
   All GSAP-powered animations for Friendship Day.
   Uses ScrollTrigger for scroll-based reveals with smooth easing.
   ========================================================================== */

const Animations = (() => {
  function init() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      console.warn('GSAP or ScrollTrigger not loaded. Animations disabled.');
      revealFallback();
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    animateHero();
    animateIntro();
    animateMemories();
    animateInteractive();
    animateVibe();
    animateWishes();
    animateClosing();
  }

  // ─── Hero Section ───────────────────────────────────────────────────
  function animateHero() {
    const badge = document.querySelector('.hero__badge');
    const letters = document.querySelectorAll('.hero__name .letter');
    const subtitle = document.querySelector('.hero__subtitle');
    const tags = document.querySelectorAll('.hero__tag');
    const scrollCue = document.getElementById('scrollCue');
    const shapes = document.querySelectorAll('.hero__shape');

    const tl = gsap.timeline({ delay: 0.2 });

    if (badge) {
      tl.to(badge, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
      });
    }

    tl.to(letters, {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      duration: 0.8,
      stagger: 0.05,
      ease: 'power3.out',
    }, '-=0.2');

    tl.to(subtitle, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.3');

    tl.to(tags, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.6,
      stagger: 0.1,
      ease: 'back.out(1.5)',
    }, '-=0.3');

    tl.to(scrollCue, {
      opacity: 1,
      duration: 0.6,
      ease: 'power2.out',
    }, '-=0.2');

    shapes.forEach((shape, i) => {
      const speed = (i + 1) * 80;
      gsap.to(shape, {
        y: -speed,
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        }
      });
    });

    gsap.to('#hero .section__container', {
      opacity: 0,
      y: -50,
      scrollTrigger: {
        trigger: '#hero',
        start: '60% top',
        end: 'bottom top',
        scrub: 1,
      }
    });

    gsap.to(scrollCue, {
      opacity: 0,
      scrollTrigger: {
        trigger: '#hero',
        start: '15% top',
        end: '30% top',
        scrub: 1,
      }
    });
  }

  // ─── Intro Section ─────────────────────────────────────────────────
  function animateIntro() {
    const lines = document.querySelectorAll('.intro__line');

    lines.forEach((line) => {
      gsap.to(line, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: line,
          start: 'top 82%',
          end: 'top 50%',
          toggleActions: 'play none none reverse',
        }
      });
    });
  }

  // ─── Memories Section ───────────────────────────────────────────────
  function animateMemories() {
    const title = document.querySelector('.memories__title');
    const subtitle = document.querySelector('.memories__subtitle');
    const cards = document.querySelectorAll('.memory-card');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#memories',
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      }
    });

    tl.to(title, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    tl.to(subtitle, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out',
    }, '-=0.4');

    cards.forEach((card, i) => {
      gsap.to(card, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        delay: i * 0.12,
        scrollTrigger: {
          trigger: '#memories',
          start: 'top 65%',
          toggleActions: 'play none none reverse',
        }
      });
    });
  }

  // ─── Interactive Band Ceremony Section ──────────────────────────────
  function animateInteractive() {
    const title = document.querySelector('.interactive__title');
    const subtitle = document.querySelector('.interactive__subtitle');
    const bands = document.querySelectorAll('.band-card');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#interactive',
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      }
    });

    tl.to(title, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    });

    tl.to(subtitle, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out',
    }, '-=0.4');

    bands.forEach((band, i) => {
      gsap.fromTo(band, 
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.4)',
          delay: i * 0.1,
          scrollTrigger: {
            trigger: '#interactive',
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });
  }

  // ─── Vibe Check Section ─────────────────────────────────────────────
  function animateVibe() {
    const vibeCard = document.querySelector('.vibe-card');
    if (!vibeCard) return;

    gsap.fromTo(vibeCard, 
      { opacity: 0, y: 50, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '#vibe',
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }

  // ─── Wishes Section ─────────────────────────────────────────────────
  function animateWishes() {
    const heading = document.querySelector('.wishes__heading');
    const lines = document.querySelectorAll('.wishes__line');

    gsap.to(heading, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#wishes',
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      }
    });

    lines.forEach((line) => {
      gsap.to(line, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: line,
          start: 'top 85%',
          end: 'top 55%',
          toggleActions: 'play none none reverse',
        }
      });
    });
  }

  // ─── Closing Section ───────────────────────────────────────────────
  function animateClosing() {
    const message = document.querySelector('.closing__message');
    const subtext = document.querySelector('.closing__subtext');
    const credit = document.querySelector('.closing__credit');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#closing',
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      }
    });

    tl.to(message, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
    });

    tl.to(subtext, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
    }, '-=0.5');

    tl.add(() => {
      if (credit) credit.classList.add('visible');
    }, '+=0.5');
  }

  // ─── Fallback (no GSAP) ────────────────────────────────────────────
  function revealFallback() {
    const hidden = document.querySelectorAll(
      '.hero__badge, .hero__name .letter, .hero__subtitle, .hero__tag, .intro__line, ' +
      '.memories__title, .memories__subtitle, .memory-card, ' +
      '.interactive__title, .interactive__subtitle, .band-card, ' +
      '.wishes__heading, .wishes__line, ' +
      '.closing__message, .closing__subtext, .hero__scroll-cue'
    );
    hidden.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.filter = 'none';
    });
  }

  return { init };
})();
