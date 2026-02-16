/* ============================================================
   main.js — Application entry point
   Boots all modules after DOM is ready
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* 1. Render all text content from CONFIG */
  Renderer.renderAll(CONFIG);

  /* 2. Scroll-reveal observer */
  Reveal.init();

  /* 3. Background particle system + falling petals */
  Particles.init(CONFIG.particles);

  /* 4. Countdown timer */
  Countdown.init(CONFIG.countdown);

  /* 5. Valentine Yes/No logic */
  Valentine.init({
    btnNoLabel:  CONFIG.valentine.btnNoLabel,
    celebration: CONFIG.celebration,
  });

  /* 6. RSVP form */
  Rsvp.init(CONFIG.rsvp);

  /* 7. Music auto-start on first gesture */
  Music.bindAutoStart();

});

/* ─────────────────────────────────────────────────────
   GLOBAL EVENT HANDLERS
   (called from inline HTML onclick attributes)
───────────────────────────────────────────────────── */

function onToggleMusic() {
  Music.toggle();
}

function onScrollToValentine() {
  Valentine.scrollToValentine();
}

function onMoveNo() {
  Valentine.moveNo(CONFIG.valentine.noMessages);
}

function onSayYes() {
  Valentine.sayYes(CONFIG.confetti);
}

function onCloseCelebration() {
  Valentine.closeCelebration();
}

function onSetAttend(val) {
  Rsvp.setAttend(val);
}

function onSubmitRsvp() {
  Rsvp.submit(CONFIG.rsvp, CONFIG.confetti);
}
