// audio.js — tiny synthesized sounds, WebAudio only, no files: a soft tick when the gear
// seats and a three-note bell chime when midnight strikes. Silent until the player acts.
(function () {
  'use strict';

  let ctx = null;

  function audioCtx() {
    if (ctx) return ctx;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    } catch (e) {
      ctx = null;
    }
    return ctx;
  }

  // One short sine note, fading out: the building block for both sounds.
  function note(freq, when, dur, vol) {
    const ac = audioCtx();
    if (!ac) return;
    try {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, ac.currentTime + when);
      gain.gain.exponentialRampToValueAtTime(vol, ac.currentTime + when + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur);
      osc.connect(gain).connect(ac.destination);
      osc.start(ac.currentTime + when);
      osc.stop(ac.currentTime + when + dur + 0.05);
    } catch (e) { /* headless or blocked audio: the game stays silent, never broken */ }
  }

  // A low clock tick: two short clicks a beat apart.
  function tick() {
    note(180, 0, 0.12, 0.12);
    note(140, 0.18, 0.12, 0.1);
  }

  // Midnight chime: three bell notes, low to high, ringing out.
  function chime() {
    note(392, 0, 1.6, 0.22);
    note(523.25, 0.35, 1.6, 0.2);
    note(659.25, 0.7, 2.0, 0.2);
    note(784, 1.05, 2.2, 0.16);
  }

  window.PCAudio = { tick, chime };
})();
