/* ============================================================
   rsvp.js — RSVP form logic
   ============================================================ */

const Rsvp = (() => {
  let currentStatus = null;

  function init(cfg) {
    // Set default to first option
    currentStatus = cfg.options[0].id;
    _activateBtn(currentStatus);
  }

  function setAttend(val) {
    currentStatus = val;
    _activateBtn(val);
  }

  function submit(cfg, confettiCfg) {
    const nameEl = document.getElementById('rsvpName');
    const name   = nameEl?.value.trim();

    if (!name) {
      if (nameEl) {
        nameEl.focus();
        nameEl.style.borderColor = 'var(--rose)';
      }
      return;
    }

    // Build response message, replace {name} placeholder
    const template = cfg.responses[currentStatus] || '';
    const message  = template.replace('{name}', name);

    // Swap form → success
    const form    = document.getElementById('rsvpForm');
    const success = document.getElementById('rsvpSuccess');
    const msgEl   = document.getElementById('rsvpSuccessMsg');

    if (form)    form.style.display    = 'none';
    if (success) success.style.display = 'flex';
    if (msgEl)   msgEl.textContent     = message;

    // Confetti celebration
    Confetti.burst(window.innerWidth / 2, window.innerHeight * 0.7, confettiCfg);
  }

  function _activateBtn(val) {
    document.querySelectorAll('.rsvp-radio-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.attend === val);
    });
  }

  return { init, setAttend, submit };
})();
