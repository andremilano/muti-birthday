/* ============================================================
   particles.js — Canvas particle system & falling petals
   ============================================================ */

const Particles = (() => {
  const canvas     = document.getElementById('canvas');
  const ctx        = canvas.getContext('2d');
  let W, H, particleList = [];

  /* ── Resize handler ── */
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  /* ── Particle class ── */
  class Particle {
    constructor() { this.reset(true); }

    reset(init) {
      this.x     = Math.random() * W;
      this.y     = init ? Math.random() * H : H + 20;
      this.speed = 0.3 + Math.random() * 0.7;
      this.size  = 8  + Math.random() * 14;
      this.alpha = 0.1 + Math.random() * 0.3;
      this.drift = (Math.random() - 0.5) * 0.4;
      this.rot   = Math.random() * Math.PI * 2;
      this.rotS  = (Math.random() - 0.5) * 0.02;
      this.type  = Math.random() < 0.6 ? 'star' : 'heart';
      this.hue   = Math.random() < 0.5 ? '#e8a020' : '#f0c040';
    }

    _drawHeart() {
      const s = this.size / 10;
      ctx.beginPath();
      ctx.moveTo(0, -2 * s);
      ctx.bezierCurveTo( 5*s, -6*s,  10*s, -1*s, 0,  4*s);
      ctx.bezierCurveTo(-10*s, -1*s, -5*s, -6*s, 0, -2*s);
      ctx.fill();
    }

    _drawStar() {
      const outer = this.size / 2, inner = outer * 0.4;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? outer : inner;
        const a = (Math.PI / 5) * i - Math.PI / 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot);
      ctx.fillStyle = this.hue;
      this.type === 'heart' ? this._drawHeart() : this._drawStar();
      ctx.restore();
    }

    update() {
      this.y   -= this.speed;
      this.x   += this.drift;
      this.rot += this.rotS;
      if (this.y < -30) this.reset(false);
    }
  }

  /* ── Animation loop ── */
  function _loop() {
    ctx.clearRect(0, 0, W, H);
    particleList.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(_loop);
  }

  /* ── Falling petals ── */
  function _spawnPetal(chars, interval) {
    const petal = document.createElement('div');
    petal.className   = 'petal';
    petal.textContent = chars[Math.floor(Math.random() * chars.length)];
    petal.style.left  = Math.random() * 100 + 'vw';
    petal.style.top   = '-20px';
    const dur = 8 + Math.random() * 10;
    petal.style.animationDuration = dur + 's';
    petal.style.animationDelay   = '0s';
    petal.style.fontSize = (0.8 + Math.random() * 0.8) + 'rem';
    document.body.appendChild(petal);
    setTimeout(() => petal.remove(), dur * 1000);
  }

  /* ── Public init ── */
  function init(cfg) {
    resize();
    window.addEventListener('resize', resize);

    // Spawn background particles
    for (let i = 0; i < cfg.count; i++) particleList.push(new Particle());
    _loop();

    // Falling petals
    setInterval(() => _spawnPetal(cfg.petalChars), cfg.petalInterval);
    for (let i = 0; i < cfg.petalInitialBurst; i++) {
      setTimeout(() => _spawnPetal(cfg.petalChars), i * 300);
    }
  }

  return { init };
})();
