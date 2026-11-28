/* ==========================================================================
   LOADER.JS — Friendship Day Loading Screen
   ===========================================================================
   Displays branded loader while fonts and resources initialize, then fades
   out cleanly to trigger hero entrance animations.
   ========================================================================== */

const Loader = (() => {
  let loaderEl = null;
  let onCompleteCallback = null;

  function init(onComplete) {
    loaderEl = document.getElementById('loader');
    onCompleteCallback = onComplete;

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        setTimeout(dismiss, 700);
      });
    } else {
      setTimeout(dismiss, 1200);
    }
  }

  function dismiss() {
    if (!loaderEl) return;

    if (typeof gsap !== 'undefined') {
      gsap.to(loaderEl, {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.inOut',
        onComplete: () => {
          loaderEl.style.display = 'none';
          if (onCompleteCallback) onCompleteCallback();
        }
      });
    } else {
      loaderEl.classList.add('loaded');
      setTimeout(() => {
        loaderEl.style.display = 'none';
        if (onCompleteCallback) onCompleteCallback();
      }, 600);
    }
  }

  return { init };
})();
