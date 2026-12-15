// Original repeating instrumental loop, rendered locally with Web Audio.
const townMusic = (() => {
  const control = document.querySelector('#music-toggle');
  let enabled = true;
  let started = false;
  let context;
  let master;
  let timer;
  let nextBeat = 0;
  let beat = 0;
  let failed = false;
  let effectsEnabled = true;
  let effects;
  let effectNodes = new Set();
  const musicNodes = new Set();
  const clickNodes = new Set();
  const effectControl = document.createElement('button');
  effectControl.id = 'effects-toggle';
  effectControl.className = 'effects-toggle';
  effectControl.type = 'button';
  document.body.append(effectControl);
  // Each new visit starts with music enabled.

  const secondsPerBeat = 60 / 76;
  const chords = [
    [48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 57, 60], [43, 50, 55, 62],
    [48, 55, 59, 64], [45, 52, 60, 64], [41, 48, 57, 60], [43, 50, 59, 62],
  ];
  const melody = [
    [72, 0, 76, 74, 0, 72, 67, 0], [69, 0, 72, 0, 76, 72, 0, 0],
    [69, 0, 72, 74, 0, 72, 69, 0], [67, 0, 71, 74, 0, 71, 67, 0],
    [76, 0, 79, 76, 0, 74, 72, 0], [72, 0, 76, 0, 74, 72, 69, 0],
    [69, 0, 72, 0, 74, 72, 69, 0], [71, 0, 74, 71, 0, 67, 0, 0],
  ];

  function updateControl() {
    control.textContent = failed ? '音樂・點擊重試' : enabled ? started ? '音樂：開' : '音樂：開' : '音樂：關';
    control.setAttribute('aria-pressed', String(enabled && !failed));
    control.setAttribute('aria-label', enabled && !failed ? '關閉背景音樂' : '開啟背景音樂');
    effectControl.textContent = effectsEnabled ? '音效：開' : '音效：關';
    effectControl.setAttribute('aria-pressed', String(effectsEnabled));
    effectControl.setAttribute('aria-label', effectsEnabled ? '關閉互動音效' : '開啟互動音效');
  }

  function note(midi, at, duration, volume) {
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0, at);
    envelope.gain.linearRampToValueAtTime(volume, at + .035);
    envelope.gain.exponentialRampToValueAtTime(.0001, at + duration);
    envelope.connect(master);
    // A soft fundamental with a quiet octave gives a rounded, plucked timbre.
    let remaining = 2;
    for (const [octave, level] of [[0, 1], [12, .12]]) {
      const oscillator = context.createOscillator();
      const partial = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = 440 * 2 ** ((midi + octave - 69) / 12);
      partial.gain.value = level;
      oscillator.connect(partial);
      partial.connect(envelope);
      musicNodes.add(oscillator);
      oscillator.start(at);
      oscillator.stop(at + duration + .02);
      oscillator.onended = () => {
        musicNodes.delete(oscillator);
        oscillator.disconnect();
        partial.disconnect();
        remaining--;
        if (remaining === 0) envelope.disconnect();
      };
    }

  }

  function schedule() {
    if (!enabled || document.hidden || context.state !== 'running') return;
    while (nextBeat < context.currentTime + .18) {
      const phrase = Math.floor(beat / 8) % 8;
      const position = beat % 8;
      const chord = chords[phrase];
      note(chord[[0, 2, 1, 3][position % 4]], nextBeat, 2.4, .13);
      const pitch = melody[phrase][position];
      if (pitch) note(pitch, nextBeat + .025, 2.7, .14);
      nextBeat += secondsPerBeat;
      beat = (beat + 1) % 256;
    }
  }

  function applyVolume() {
    if (!context) return;
    master.gain.setValueAtTime(enabled ? .24 : 0, context.currentTime);
    effects.gain.setValueAtTime(effectsEnabled ? .32 : 0, context.currentTime);
    if (!enabled) {
      for (const node of musicNodes) { try { node.stop(); } catch {} }
      musicNodes.clear();
    }
  }
  async function sync() {
    clearInterval(timer);
    applyVolume();
    if ((!enabled && !effectsEnabled) || !started || document.hidden) {
      if (context?.state === 'running') await context.suspend();
      return;
    }
    try {
      if (!context) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) throw new Error('Audio unavailable');
        context = new Audio();
        master = context.createGain();
        master.gain.value = .24;
        master.connect(context.destination);
        effects = context.createGain();
        effects.gain.value = .32;
        effects.connect(context.destination);
        nextBeat = context.currentTime + .08;
      }
      applyVolume();
      await context.resume();
      if ((!enabled && !effectsEnabled) || document.hidden) { await context.suspend(); return; }
      master.gain.setValueAtTime(enabled ? .24 : 0, context.currentTime);
      effects.gain.setValueAtTime(effectsEnabled ? .32 : 0, context.currentTime);
      failed = false;
      nextBeat = Math.max(nextBeat, context.currentTime + .04);
      clearInterval(timer);
      schedule();
      timer = setInterval(schedule, 80);
    } catch {
      failed = true;
    }
    updateControl();
  }

  control.addEventListener('click', () => {
    enabled = failed ? true : !enabled;
    started = true;
    failed = false;
    updateControl();
    void sync();
    void playEffect('click');
  });
  effectControl.addEventListener('click', () => {
    effectsEnabled = !effectsEnabled;
    started = true;
    if (!effectsEnabled) { stopEffects(); for (const node of clickNodes) { try { node.stop(); } catch {} } }
    updateControl();
    void sync();
    if (effectsEnabled) void playEffect('click');
  });
  function stopEffects() {
    for (const node of effectNodes) { try { node.stop(); } catch {} }
    effectNodes.clear();
  }
  function tone(at, hz, endHz, duration, volume, noise = false, nodes = effectNodes) {
    const gain = context.createGain();
    let node;
    if (noise) {
      const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
      const data = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < data.length; i++) { last = (last + (Math.random() * 2 - 1) * .15) / 1.15; data[i] = last; }
      node = context.createBufferSource(); node.buffer = buffer;
    } else {
      node = context.createOscillator(); node.type = 'sine';
      node.frequency.setValueAtTime(hz, at);
      node.frequency.exponentialRampToValueAtTime(endHz, at + duration);
    }
    gain.gain.setValueAtTime(.0001, at);
    gain.gain.linearRampToValueAtTime(volume, at + .008);
    gain.gain.exponentialRampToValueAtTime(.0001, at + duration);
    node.connect(gain); gain.connect(effects);
    nodes.add(node);
    node.onended = () => { nodes.delete(node); node.disconnect(); gain.disconnect(); };
    node.start(at); node.stop(at + duration + .01);
  }
  async function playEffect(kind) {
    if (!effectsEnabled || document.hidden) return;
    started = true;
    await sync();
    if (!context || context.state !== 'running' || !effectsEnabled || document.hidden) return;
    const at = context.currentTime + .01;
    if (kind === 'eat') {
      for (let i = 0; i < 8; i++) {
        tone(at + i * .4, 260, 135, .11, .18);
        tone(at + i * .4 + .07, 0, 0, .12, .32, true);
      }
    } else if (kind === 'can') {
      tone(at, 720, 150, .12, .35);
      tone(at + .06, 0, 0, .25, .5, true);
    } else {
      tone(at, 650, 900, .075, .45, false, clickNodes);
    }
  }
  // Unlock audio on the first genuine interaction; never require an off/on cycle.
  document.addEventListener('pointerdown', event => {
    if (event.target.closest('#music-toggle, #effects-toggle')) return;
    if (!started) { started = true; void sync(); }
  }, { capture: true });
  document.addEventListener('keydown', event => {
    if (!['Enter', ' ', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    if (event.target.closest('#music-toggle, #effects-toggle')) return;
    if (!started) { started = true; void sync(); }
  }, { capture: true });
  document.addEventListener('click', event => {
    if (event.target.closest('button:not(#music-toggle):not(#effects-toggle)')) void playEffect('click');
  }, { capture: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopEffects(); void sync(); });
  window.addEventListener('pagehide', () => { clearInterval(timer); void context?.suspend(); });
  window.addEventListener('pageshow', () => { if (started) void sync(); });
  updateControl();
  return {
    effect: playEffect,
    stopEffects,
    start() {
      started = true;
      updateControl();
      void sync();
    },
  };
})();
