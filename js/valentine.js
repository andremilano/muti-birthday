/* ============================================================
   valentine.js — Yes/No button logic & celebration overlay
   ============================================================ */

const Valentine = (() => {
  let noClickCount = 0;

  function init(cfg) {
    // Seed the "No" button initial label
    const btnNo = document.getElementById('btnNo');
    if (btnNo) btnNo.textContent = cfg.btnNoLabel;

    // Populate celebration overlay from config
    const celHearts = document.querySelector('#celebration .cel-hearts');
    const celTitle  = document.querySelector('#celebration h2');
    const celMsg    = document.querySelector('#celebration p');
    const celBtn    = document.querySelector('#celebration .btn-yes');

    if (celHearts) celHearts.textContent  = cfg.celebration.emoji;
    if (celTitle)  celTitle.textContent   = cfg.celebration.title;
    if (celMsg)    celMsg.textContent     = cfg.celebration.message;
    if (celBtn)    celBtn.textContent     = cfg.celebration.btnLabel;
  }

  /* Move the No button around the container */
  function moveNo(noMessages) {
    const btn       = document.getElementById('btnNo');
    const container = document.getElementById('btnGroup');
    if (!btn || !container) return;

    const maxX = container.offsetWidth  - btn.offsetWidth;
    const newX = Math.random() * maxX;
    const newY = (Math.random() - 0.5) * 120;

    btn.style.left = newX + 'px';
    btn.style.top  = newY + 'px';

    noClickCount++;
    btn.textContent = noMessages[Math.min(noClickCount, noMessages.length - 1)];
    btn.style.fontSize = Math.max(0.6, 1.1 - noClickCount * 0.08) + 'rem';
    if (noClickCount >= 8) btn.style.opacity = '0.2';
  }

  /* Show celebration screen */
  function sayYes(confettiCfg) {
    Music.init();
    Confetti.burst(window.innerWidth / 2, window.innerHeight / 2, confettiCfg);
    setTimeout(() => Confetti.burst(window.innerWidth / 2, window.innerHeight / 2, confettiCfg), 300);

    const cel = document.getElementById('celebration');
    cel.style.opacity    = '0';
    cel.style.transition = 'opacity 0.6s';
    cel.style.display    = 'flex';
    setTimeout(() => { cel.style.opacity = '1'; }, 10);
  }

  /* Close celebration and scroll to RSVP */
  function closeCelebration() {
    const cel = document.getElementById('celebration');
    cel.style.opacity = '0';
    setTimeout(() => { cel.style.display = 'none'; }, 600);
    document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' });
  }

  /* Scroll to the valentine section */
  function scrollToValentine() {
    document.getElementById('valentine')?.scrollIntoView({ behavior: 'smooth' });
  }

  return { init, moveNo, sayYes, closeCelebration, scrollToValentine };
})();
