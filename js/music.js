/* ============================================================
   music.js — Web Audio API romantic ambient player
   ============================================================ */

const Music = (() => {
  let audioCtx  = null;
  let gainNode  = null;
  let isPlaying = false;

  /* Build a soft romantic chord using oscillators */
  function _createMusic() {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    gainNode = audioCtx.createGain();
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 2);
    gainNode.connect(audioCtx.destination);

    // C major spread (festive, uplifting): C3 E3 G3 C4 E4
    const notes = [130.81, 164.81, 196.00, 261.63, 329.63];
    const vols  = [0.25, 0.20, 0.22, 0.15, 0.10];

    notes.forEach((freq, i) => {
      const osc    = audioCtx.createOscillator();
      const gain2  = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      // Gentle vibrato via LFO
      const lfo     = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.frequency.value = 3.5;
      lfoGain.gain.value  = 2;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      filter.type            = 'lowpass';
      filter.frequency.value = 800;

      gain2.gain.value = vols[i];

      osc.connect(filter);
      filter.connect(gain2);
      gain2.connect(gainNode);
      osc.start();
    });

    isPlaying = true;
  }

  /* ── Public API ── */
  function init() {
    if (!audioCtx) {
      _createMusic();
      _updateUI(true);
    }
  }

  function toggle() {
    if (!audioCtx) {
      _createMusic();
      _updateUI(true);
      return;
    }
    if (isPlaying) {
      gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.5);
      setTimeout(() => audioCtx.suspend(), 600);
      isPlaying = false;
      _updateUI(false);
    } else {
      audioCtx.resume();
      gainNode.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.5);
      isPlaying = true;
      _updateUI(true);
    }
  }

  function isActive() { return isPlaying; }

  function _updateUI(playing) {
    const icon  = document.getElementById('musicIcon');
    const waves = document.getElementById('musicWaves');
    if (icon)  icon.textContent = playing ? '🎶' : '🎵';
    if (waves) waves.classList.toggle('paused', !playing);
  }

  /* Auto-init on first user interaction (browsers require gesture) */
  function bindAutoStart() {
    function onInteract() {
      if (!audioCtx) {
        init();
        document.removeEventListener('click',  onInteract);
        window.removeEventListener('scroll', onInteract);
      }
    }
    document.addEventListener('click',  onInteract);
    window.addEventListener('scroll', onInteract, { once: true });
  }

  return { init, toggle, isActive, bindAutoStart };
})();
