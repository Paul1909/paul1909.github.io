// Procedural Web Audio API sound effects + optional haptics for Imagynary.
(() => {
  let ctx = null;
  let muted = false;
  let vibOn = true;

  function ensure() {
    if (muted) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, freqEnd, dur, type = 'triangle', vol = 0.14, delay = 0) {
    const ac = ensure();
    if (!ac) return;
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(30, freq), t0);
    if (freqEnd !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function noise(dur, vol = 0.12, cutoff = 1200, delay = 0) {
    const ac = ensure();
    if (!ac) return;
    const t0 = ac.currentTime + delay;
    const len = Math.max(1, Math.floor(ac.sampleRate * dur));
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource();
    src.buffer = buf;
    const flt = ac.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(cutoff, t0);
    const g = ac.createGain();
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(ac.destination);
    src.start(t0);
  }

  function buzz(ms) {
    if (vibOn && navigator.vibrate) {
      try { navigator.vibrate(ms); } catch {}
    }
  }

  const SFX = {
    unlock() { ensure(); },
    setMuted(v) { muted = !!v; },
    isMuted() { return muted; },
    setVibration(v) { vibOn = !!v; },
    isVibration() { return vibOn; },

    click() {
      tone(580, 760, 0.06, 'sine', 0.09);
    },
    jump() {
      tone(240, 560, 0.16, 'sine', 0.13);
      buzz(10);
    },
    splash() {
      noise(0.24, 0.16, 700);
      tone(190, 90, 0.2, 'sine', 0.1);
      buzz(20);
    },
    lightning() {
      tone(980, 260, 0.14, 'sawtooth', 0.11);
      noise(0.14, 0.13, 2400);
      buzz(12);
    },
    burnPop() {
      noise(0.16, 0.1, 1600);
      tone(420, 170, 0.14, 'sawtooth', 0.08);
    },
    crown() {
      tone(740, 1180, 0.11, 'triangle', 0.12);
      tone(1180, 880, 0.09, 'sine', 0.08, 0.04);
      buzz(10);
    },
    tailSpike() {
      noise(0.12, 0.16, 2600);
      tone(520, 210, 0.11, 'sawtooth', 0.11);
      buzz(14);
    },
    wind() {
      noise(0.28, 0.15, 900);
      tone(320, 620, 0.24, 'sine', 0.09);
      buzz(10);
    },
    shieldBlock() {
      tone(520, 920, 0.14, 'triangle', 0.14);
      tone(840, 1240, 0.12, 'sine', 0.1, 0.05);
      buzz(18);
    },
    cloudAbsorb() {
      tone(460, 820, 0.18, 'sine', 0.14);
      noise(0.16, 0.09, 1500);
      buzz(16);
    },
    hitEnemy() {
      tone(290, 140, 0.09, 'square', 0.09);
      buzz(10);
    },
    enemyDefeat() {
      tone(340, 680, 0.12, 'triangle', 0.11);
      tone(520, 880, 0.14, 'sine', 0.09, 0.06);
    },
    playerHurt() {
      tone(210, 85, 0.22, 'sawtooth', 0.16);
      noise(0.16, 0.12, 600);
      buzz(35);
    },
    heal() {
      tone(523, 659, 0.1, 'sine', 0.12);
      tone(659, 784, 0.12, 'sine', 0.12, 0.08);
      tone(784, 1046, 0.16, 'sine', 0.12, 0.16);
    },
    kickTree() {
      tone(150, 75, 0.12, 'triangle', 0.18);
      noise(0.14, 0.11, 1400, 0.03);
      buzz(20);
    },
    keyDrop() {
      tone(1046, 1318, 0.1, 'sine', 0.12);
      tone(1318, 1568, 0.16, 'triangle', 0.11, 0.08);
    },
    keyPickup() {
      tone(880, 1175, 0.09, 'triangle', 0.13);
      tone(1175, 1568, 0.14, 'sine', 0.13, 0.07);
      buzz(14);
    },
    doorUnlock() {
      tone(440, 554, 0.12, 'triangle', 0.14);
      tone(554, 659, 0.12, 'triangle', 0.14, 0.1);
      tone(659, 880, 0.24, 'triangle', 0.15, 0.2);
      buzz(25);
    },
    laser() {
      tone(1120, 340, 0.09, 'sawtooth', 0.08);
    },
    torpedo() {
      tone(260, 80, 0.34, 'sawtooth', 0.15);
      noise(0.32, 0.16, 520, 0.04);
      buzz(30);
    },
    explosion() {
      noise(0.38, 0.2, 420);
      tone(140, 42, 0.36, 'sawtooth', 0.15);
      buzz(35);
    },
    bossThrow() {
      tone(620, 290, 0.14, 'square', 0.1);
    },
    actClear() {
      const notes = [523, 659, 784, 1046];
      notes.forEach((n, i) => tone(n, n * 1.01, 0.18, 'triangle', 0.14, i * 0.11));
      buzz(25);
    },
    victory() {
      const notes = [523, 659, 784, 659, 784, 1046, 1318];
      notes.forEach((n, i) => tone(n, n * 1.01, 0.22, 'triangle', 0.15, i * 0.11));
      buzz(40);
    },
    gameOver() {
      const notes = [392, 349, 311, 261];
      notes.forEach((n, i) => tone(n, n * 0.96, 0.24, 'sawtooth', 0.11, i * 0.15));
    },
  };

  window.ImagynaryAudio = SFX;
})();
