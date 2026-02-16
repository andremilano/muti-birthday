/* ============================================================
   reveal.js — Intersection Observer scroll-reveal
   ============================================================ */

const Reveal = (() => {

  function init() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }

  return { init };
})();
