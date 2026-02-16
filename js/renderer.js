/* ============================================================
   renderer.js — Builds HTML content from CONFIG
   Semua teks di halaman diisi dari config.js
   ============================================================ */

const Renderer = (() => {

  /* ── HERO ── */
  function renderHero(cfg) {
    const el = document.getElementById('hero');
    if (!el) return;
    el.querySelector('.envelope-hint').textContent  = cfg.envelopeHint;
    el.querySelector('.hero-title').textContent     = cfg.title;
    el.querySelector('.hero-sub').textContent       = cfg.subtitle;
    el.querySelector('.scroll-cta').textContent     = cfg.scrollCta;
  }

  /* ── VALENTINE ── */
  function renderValentine(cfg) {
    const el = document.getElementById('valentine');
    if (!el) return;
    el.querySelector('.valentine-question').textContent = cfg.question;
    el.querySelector('.valentine-sub').textContent      = cfg.subtext;
    el.querySelector('.btn-yes').textContent            = cfg.btnYesLabel;
    el.querySelector('.btn-no').textContent             = cfg.btnNoLabel;
  }

  /* ── COUNTDOWN ── */
  function renderCountdown(cfg) {
    const el = document.getElementById('countdown-sec');
    if (!el) return;
    el.querySelector('.section-label').textContent    = cfg.sectionLabel;
    el.querySelector('.countdown-title').textContent  = cfg.title;
    el.querySelector('.countdown-subtitle').textContent = cfg.subtitle;

    // Labels on cards
    const labels = el.querySelectorAll('.countdown-label');
    const keys   = ['days', 'hours', 'minutes', 'seconds'];
    labels.forEach((lbl, i) => { lbl.textContent = cfg.labels[keys[i]]; });
  }

  /* ── INVITATION ── */
  function renderInvitation(cfg) {
    const el = document.getElementById('invitation');
    if (!el) return;

    el.querySelector('.ornament').textContent              = cfg.ornament;
    el.querySelector('.invite-card-header h2').textContent = cfg.title;
    el.querySelector('.invite-card-header p').textContent  = cfg.subtitle;
    el.querySelector('.divider').textContent               = cfg.divider;

    const container = el.querySelector('.invite-details');
    if (!container) return;
    container.innerHTML = '';

    cfg.details.forEach(item => {
      container.insertAdjacentHTML('beforeend', `
        <div class="invite-detail">
          <div class="invite-icon">${item.icon}</div>
          <div class="invite-info">
            <label>${item.label}</label>
            <span>${item.value}</span>
          </div>
        </div>
      `);
    });
  }

  /* ── MAP ── */
  function renderMap(cfg) {
    const el = document.getElementById('map-sec');
    if (!el) return;
    el.querySelector('.section-label').textContent = cfg.sectionLabel;
    el.querySelector('.map-header h2').textContent = cfg.title;
    el.querySelector('.map-header p').textContent  = cfg.subtitle;
    el.querySelector('.map-overlay').textContent   = cfg.overlayText;

    const iframe = el.querySelector('iframe');
    if (iframe) iframe.src = cfg.embedUrl;
  }

  /* ── RSVP ── */
  function renderRsvp(cfg) {
    const el = document.getElementById('rsvp');
    if (!el) return;

    el.querySelector('.rsvp-card h2').textContent         = cfg.title;
    el.querySelector('.rsvp-card > p').textContent        = cfg.subtitle;
    el.querySelector('#rsvpName').placeholder             = cfg.namePlaceholder;
    el.querySelector('#rsvpMsg').placeholder              = cfg.msgPlaceholder;
    el.querySelector('.rsvp-submit').textContent          = cfg.submitLabel;
    el.querySelector('.rsvp-success-sub').textContent     = cfg.successSubtext;

    // Radio buttons from config.options
    const group = el.querySelector('.rsvp-radio-group');
    if (!group) return;
    group.innerHTML = '';
    cfg.options.forEach(opt => {
      group.insertAdjacentHTML('beforeend', `
        <button
          class="rsvp-radio-btn"
          id="btn-${opt.id}"
          data-attend="${opt.id}"
          onclick="Rsvp.setAttend('${opt.id}')">
          ${opt.emoji} ${opt.label}
        </button>
      `);
    });
  }

  /* ── MUSIC PLAYER LABEL ── */
  function renderMusicLabel(cfg) {
    const lbl = document.querySelector('.music-label');
    if (lbl) lbl.textContent = cfg.label;
  }

  /* ── FOOTER ── */
  function renderFooter(cfg) {
    const el = document.querySelector('footer');
    if (!el) return;
    // Replace ❤ with <span>❤</span>
    el.innerHTML = cfg.text.replace('❤', '<span>❤</span>');
  }

  /* ── PAGE TITLE ── */
  function renderMeta(cfg) {
    document.title = cfg.pageTitle;
    document.documentElement.lang = cfg.language;
  }

  /* ── Run all ── */
  function renderAll(C) {
    renderMeta(C.meta);
    renderHero(C.hero);
    renderValentine(C.valentine);
    renderCountdown(C.countdown);
    renderInvitation(C.invitation);
    renderMap(C.map);
    renderRsvp(C.rsvp);
    renderMusicLabel(C.music);
    renderFooter(C.footer);
  }

  return { renderAll };
})();
