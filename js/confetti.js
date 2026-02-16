/* ============================================================
   confetti.js — Emoji confetti burst effect
   ============================================================ */

const Confetti = (() => {

  function burst(x, y, cfg) {
    const { emojis, count } = cfg;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        z-index: 999;
        font-size: ${1 + Math.random()}rem;
        transition: all 1.2s ease-out;
      `;
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      document.body.appendChild(el);

      // Trigger animation on next frame
      requestAnimationFrame(() => {
        el.style.left      = (x + (Math.random() - 0.5) * 300) + 'px';
        el.style.top       = (y - Math.random() * 300) + 'px';
        el.style.opacity   = '0';
        el.style.transform = `scale(${0.5 + Math.random()})`;
      });

      setTimeout(() => el.remove(), 1400);
    }
  }

  return { burst };
})();
