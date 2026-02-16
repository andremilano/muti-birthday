/* ============================================================
   countdown.js — Real-time countdown timer
   ============================================================ */

const Countdown = (() => {

  function _pad(n) {
    return String(n).padStart(2, '0');
  }

  function _animFlip(el, val) {
    if (el && el.textContent !== val) {
      el.classList.remove('flip');
      void el.offsetWidth;          // reflow trigger
      el.classList.add('flip');
      el.textContent = val;
    }
  }

  function init(cfg) {
    const target = new Date(cfg.targetDatetime);

    function tick() {
      const diff = target - new Date();

      if (diff <= 0) {
        const grid = document.getElementById('countdownGrid');
        if (grid) grid.innerHTML = `<p class="countdown-passed">${cfg.passedMessage}</p>`;
        return;
      }

      const days  = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins  = Math.floor((diff % 3600000)  / 60000);
      const secs  = Math.floor((diff % 60000)    / 1000);

      _animFlip(document.getElementById('cd-days'),  _pad(days));
      _animFlip(document.getElementById('cd-hours'), _pad(hours));
      _animFlip(document.getElementById('cd-mins'),  _pad(mins));
      _animFlip(document.getElementById('cd-secs'),  _pad(secs));
    }

    tick();
    setInterval(tick, 1000);
  }

  return { init };
})();
