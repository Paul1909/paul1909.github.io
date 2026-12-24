// Imagynary — App Shell, Controls, Persistence, Wake Lock & Share Button
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All games in the repo share one localStorage, so every key gets this app's prefix.
const APP = 'imagynary';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};

const installed = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;

// Share helpers (adapted from resources/share.js)
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
let recap = null;
let lastEndStats = null;

async function share(isEndScreen = false) {
  const s = isEndScreen ? lastEndStats : null;
  const text = s
    ? (s.won
      ? `I beat Key in Imagynary as ${s.heroName} with ${s.score} pts! Your turn: ${GAME_URL}`
      : `I scored ${s.score} pts in Imagynary as ${s.heroName} (Act ${s.actReached})! Your turn: ${GAME_URL}`)
    : `Play Imagynary — a 3D isometric kawaii anime adventure! ${GAME_URL}`;
  const blob = (isEndScreen && recap) ? await recap.catch(() => null) : null;
  const file = blob && new File([blob], 'imagynary-recap.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Imagynary', text, url: GAME_URL });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text);
}

function sharePanel(file, text) {
  document.querySelector('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file);
  const d = document.createElement('dialog');
  d.id = 'sharePanel';
  d.setAttribute('aria-label', 'Share');
  d.innerHTML = `<header><h2>Share</h2><button type="button" data-a="close" aria-label="Close">✕</button></header>
    ${src ? `<img src="${src}" alt="Imagynary recap card">` : ''}
    <textarea readonly rows="3" aria-label="Text to share"></textarea>
    <div>${src ? '<button type="button" data-a="img">Copy picture</button>' : ''}<button type="button" data-a="txt">Copy text + link</button>${src ? '<button type="button" data-a="save">Download picture</button>' : ''}${navigator.share ? '<button type="button" data-a="more">More…</button>' : ''}</div>
    <p role="status">${src ? 'Copy the picture and paste it (Ctrl+V, ⌘V on a Mac) into a chat or an email. Then do the same with the text and link.' : 'Copy the text and paste it into a chat or an email.'}</p>`;
  const box = d.querySelector('textarea');
  const say = t => { d.querySelector('[role=status]').textContent = t; };
  box.value = text;
  const save = () => {
    const a = document.createElement('a');
    a.href = src;
    a.download = file.name;
    document.body.append(a);
    a.click();
    a.remove();
  };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Picture copied. Now paste it into your chat.'); } catch { save(); say("The picture can't be copied here, so it was downloaded."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Text and link copied.'); } catch { box.select(); say('Text selected: press Ctrl+C to copy it.'); }
    if (a === 'save') { save(); say('Picture downloaded.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Imagynary', text, url: GAME_URL }); } catch {}
  };
  document.body.append(d);
  d.showModal();
  d.querySelector('div button').focus();
}

function buildRecap(stats) {
  return new Promise(resolve => {
    const c = document.createElement('canvas');
    c.width = 1080;
    c.height = 680;
    const ctx = c.getContext('2d');

    const g = ctx.createLinearGradient(0, 0, 1080, 680);
    g.addColorStop(0, '#171033');
    g.addColorStop(0.55, '#2b1b5e');
    g.addColorStop(1, '#471e63');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1080, 680);

    // Decorative gold border
    ctx.strokeStyle = '#ffd43b';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(26, 26, 1028, 628, 32);
    ctx.stroke();

    // Title
    ctx.fillStyle = '#ffd43b';
    ctx.font = '900 58px system-ui, -apple-system, sans-serif';
    ctx.fillText('IMAGYNARY', 68, 118);

    ctx.fillStyle = stats.won ? '#5ce68a' : '#ff85b3';
    ctx.font = '800 32px system-ui, -apple-system, sans-serif';
    ctx.fillText(stats.won ? 'KEY DEFEATED — VILLAGE AVENGED!' : `REACHED ACT ${stats.actReached}`, 68, 168);

    // Hero Portrait on right
    const pCanvas = document.createElement('canvas');
    pCanvas.width = 260;
    pCanvas.height = 260;
    window.ImagynaryArt.renderPortrait(pCanvas, stats.heroId);
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(740, 120, 260, 260, 28);
    ctx.clip();
    ctx.drawImage(pCanvas, 740, 120);
    ctx.restore();
    ctx.strokeStyle = '#ffd43b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(740, 120, 260, 260, 28);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 28px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(stats.heroName, 870, 422);
    ctx.textAlign = 'left';

    // Stats cards
    const boxes = [
      ['SCORE', `${stats.score} pts`],
      ['TIME', `${stats.timeSec}s`],
      ['FOES', `${stats.enemiesDefeated}`],
    ];
    boxes.forEach(([lbl, val], i) => {
      const bx = 68 + i * 212;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.beginPath();
      ctx.roundRect(bx, 236, 194, 150, 20);
      ctx.fill();
      ctx.fillStyle = '#b9b0d9';
      ctx.font = '700 20px system-ui, -apple-system, sans-serif';
      ctx.fillText(lbl, bx + 22, 278);
      ctx.fillStyle = '#ffd43b';
      ctx.font = '900 38px system-ui, -apple-system, sans-serif';
      ctx.fillText(val, bx + 22, 344);
    });

    // Bottom URL
    ctx.fillStyle = '#b9b0d9';
    ctx.font = '600 24px system-ui, -apple-system, sans-serif';
    ctx.fillText(GAME_URL, 68, 608);

    c.toBlob(b => resolve(b), 'image/png');
  });
}

// ---------------------------------------------------------------------------
// UI Wiring
// ---------------------------------------------------------------------------
(() => {
  const SFX = window.ImagynaryAudio;
  const Art = window.ImagynaryArt;
  const canvas = document.getElementById('gameCanvas');

  // Restore saved preferences & progress
  let selectedHero = store.get('hero', 'lampy');
  let selectedAct = 1;
  let maxActUnlocked = store.get('maxAct', 1);
  let bestScore = store.get('bestScore', 0);
  SFX.setMuted(store.get('muted', false));
  SFX.setVibration(store.get('vib', true));

  // Render crisp character portraits
  Art.renderPortrait(document.getElementById('portraitLampy'), 'lampy');
  Art.renderPortrait(document.getElementById('portraitAngel'), 'angel');
  Art.renderPortrait(document.getElementById('portraitFlyer'), 'flyer');
  Art.renderPortrait(document.getElementById('portraitKey'), 'key');

  const titleScreen = document.getElementById('titleScreen');
  const storyScreen = document.getElementById('storyScreen');
  const pauseScreen = document.getElementById('pauseScreen');
  const endScreen = document.getElementById('endScreen');
  const hud = document.getElementById('hud');

  const muteBtn = document.getElementById('muteBtn');
  const vibBtn = document.getElementById('vibBtn');
  const bestScoreNote = document.getElementById('bestScoreNote');
  const bossBarWrap = document.getElementById('bossBarWrap');
  const bossBarLabel = document.getElementById('bossBarLabel');
  const bossBarFill = document.getElementById('bossBarFill');

  function syncSettingsUI() {
    muteBtn.textContent = SFX.isMuted() ? '🔇' : '🔊';
    vibBtn.textContent = SFX.isVibration() ? '📳' : '📴';
    bestScoreNote.textContent = `Best Score: ${bestScore} · Controls: WASD/Stick, Z/Attack, X/Special, Space/Jump`;
    document.querySelectorAll('#heroGrid .hero-card').forEach(el => {
      el.classList.toggle('selected', el.dataset.hero === selectedHero);
    });
    document.querySelectorAll('#actRow .act-pill').forEach(el => {
      const a = Number(el.dataset.act);
      const unlocked = a <= maxActUnlocked;
      el.disabled = !unlocked;
      const names = { 1: 'Act 1: Jungle', 2: 'Act 2: Spaceship', 3: 'Act 3: Golden Castle' };
      el.textContent = unlocked ? names[a] : `${names[a]} 🔒`;
      el.classList.toggle('selected', a === selectedAct);
    });
  }
  syncSettingsUI();

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Wake Lock while playing
  let wakeLock = null;
  async function requestWakeLock() {
    if (!('wakeLock' in navigator)) return;
    try { wakeLock = await navigator.wakeLock.request('screen'); } catch {}
  }
  function releaseWakeLock() {
    if (wakeLock) { wakeLock.release().catch(() => {}); wakeLock = null; }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && game.running && !game.paused) requestWakeLock();
  });

  // Game instance
  const game = new window.ImagynaryGame(canvas, {
    onUnlockAct(actNum) {
      if (actNum > maxActUnlocked) {
        maxActUnlocked = actNum;
        store.set('maxAct', maxActUnlocked);
        syncSettingsUI();
      }
    },
    onHudUpdate(st) {
      document.getElementById('hudHero').textContent = `${st.heroName} · Act ${st.act}`;
      document.getElementById('hudHpText').textContent = `${st.hp}/${st.maxHp}`;
      document.getElementById('hudHpBar').style.width = `${Math.max(0, (st.hp / st.maxHp) * 100)}%`;
      document.getElementById('hudExtra').textContent = st.extra;
      document.getElementById('hudScore').textContent = `${st.score} pts`;
      document.getElementById('btnPrimary').textContent = st.primaryLabel;
      document.getElementById('btnSecondary').textContent = st.secondaryLabel;
      document.getElementById('btnJump').style.visibility = st.showJump ? 'visible' : 'hidden';

      if (st.bossActive) {
        bossBarWrap.classList.add('active');
        bossBarLabel.textContent = `KEY — CASTLE VILLAIN (${st.bossHp}/${st.bossMaxHp})`;
        bossBarFill.style.width = `${(st.bossHp / st.bossMaxHp) * 100}%`;
      } else if (st.act === 2) {
        bossBarWrap.classList.add('active');
        bossBarLabel.textContent = 'FLIGHT TO GOLDEN CASTLE';
        bossBarFill.style.width = `${Math.round(st.spaceProgress * 100)}%`;
      } else {
        bossBarWrap.classList.remove('active');
      }
    },
    onVictory(stats) { showEndScreen(stats); },
    onGameOver(stats) { showEndScreen(stats); },
  });

  function showOnly(el) {
    [titleScreen, storyScreen, pauseScreen, endScreen].forEach(s => s.classList.remove('active'));
    if (el) el.classList.add('active');
  }

  function showEndScreen(stats) {
    releaseWakeLock();
    lastEndStats = stats;
    if (stats.score > bestScore) {
      bestScore = stats.score;
      store.set('bestScore', bestScore);
    }
    recap = buildRecap(stats);
    hud.classList.remove('active');
    document.getElementById('endTitle').textContent = stats.won ? 'VICTORY!' : 'DEFEATED!';
    document.getElementById('endSubtitle').textContent = stats.won
      ? `${stats.heroName} defeated Key and avenged the village!`
      : `${stats.heroName} fell in Act ${stats.actReached}. Try again!`;
    document.getElementById('endScore').textContent = stats.score;
    document.getElementById('endTime').textContent = `${stats.timeSec}s`;
    document.getElementById('endFoes').textContent = stats.enemiesDefeated;
    showOnly(endScreen);
    syncSettingsUI();
  }

  function beginPlay(actNum) {
    SFX.unlock();
    showOnly(null);
    hud.classList.add('active');
    requestWakeLock();
    // Push history state so Android back gesture pauses instead of closing app
    try { history.pushState({ imagynaryPlaying: true }, ''); } catch {}
    game.start(selectedHero, actNum);
  }

  // Title controls
  document.getElementById('heroGrid').addEventListener('click', e => {
    const btn = e.target.closest('.hero-card');
    if (!btn) return;
    SFX.unlock(); SFX.click();
    selectedHero = btn.dataset.hero;
    store.set('hero', selectedHero);
    syncSettingsUI();
  });

  document.getElementById('actRow').addEventListener('click', e => {
    const btn = e.target.closest('.act-pill');
    if (!btn || btn.disabled) return;
    SFX.unlock(); SFX.click();
    selectedAct = Number(btn.dataset.act);
    syncSettingsUI();
  });

  muteBtn.addEventListener('click', () => {
    SFX.setMuted(!SFX.isMuted());
    store.set('muted', SFX.isMuted());
    syncSettingsUI();
    if (!SFX.isMuted()) SFX.click();
  });

  vibBtn.addEventListener('click', () => {
    SFX.setVibration(!SFX.isVibration());
    store.set('vib', SFX.isVibration());
    syncSettingsUI();
    SFX.click();
  });

  document.getElementById('titleShareBtn').addEventListener('click', () => share(false));
  document.getElementById('endShareBtn').addEventListener('click', () => share(true));

  document.getElementById('startBtn').addEventListener('click', () => {
    SFX.unlock(); SFX.click();
    if (selectedAct === 1) showOnly(storyScreen);
    else beginPlay(selectedAct);
  });

  document.getElementById('storyBackBtn').addEventListener('click', () => { SFX.click(); showOnly(titleScreen); });
  document.getElementById('storyGoBtn').addEventListener('click', () => { SFX.click(); beginPlay(1); });

  function pauseGame() {
    if (!game.running || game.paused) return;
    game.setPaused(true);
    releaseWakeLock();
    showOnly(pauseScreen);
  }
  function resumeGame() {
    if (!game.running || !game.paused) return;
    showOnly(null);
    game.setPaused(false);
    requestWakeLock();
  }

  document.getElementById('pauseBtn').addEventListener('click', () => { SFX.click(); pauseGame(); });
  document.getElementById('resumeBtn').addEventListener('click', () => { SFX.click(); resumeGame(); });
  document.getElementById('restartActBtn').addEventListener('click', () => {
    SFX.click();
    showOnly(null);
    game.setPaused(false);
    game.loadAct(game.act);
    requestWakeLock();
  });
  document.getElementById('quitBtn').addEventListener('click', () => {
    SFX.click();
    game.stop();
    releaseWakeLock();
    hud.classList.remove('active');
    showOnly(titleScreen);
    syncSettingsUI();
  });

  document.getElementById('endRetryBtn').addEventListener('click', () => {
    SFX.click();
    beginPlay(lastEndStats && !lastEndStats.won ? lastEndStats.actReached : 1);
  });
  document.getElementById('endTitleBtn').addEventListener('click', () => {
    SFX.click();
    showOnly(titleScreen);
    syncSettingsUI();
  });

  // Android back gesture pauses instead of exiting
  window.addEventListener('popstate', () => {
    if (game.running && !game.paused) pauseGame();
  });

  // Keyboard bindings
  window.addEventListener('keydown', e => {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      if (game.running) e.preventDefault();
    }
    if (e.code === 'Escape' || e.code === 'KeyP') {
      if (game.running) {
        if (game.paused) resumeGame();
        else pauseGame();
      }
      return;
    }
    game.keys[e.code] = true;
  });
  window.addEventListener('keyup', e => { game.keys[e.code] = false; });

  // Touch Virtual Joystick
  const joyZone = document.getElementById('joyZone');
  const joyKnob = document.getElementById('joyKnob');
  let joyPointerId = null;

  function updateJoy(clientX, clientY) {
    const rect = joyZone.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.38;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const d = Math.hypot(dx, dy);
    if (d > maxR) { dx = (dx / d) * maxR; dy = (dy / d) * maxR; }
    joyKnob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    game.joy.x = dx / maxR;
    game.joy.y = dy / maxR;
  }

  joyZone.addEventListener('pointerdown', e => {
    SFX.unlock();
    joyPointerId = e.pointerId;
    joyZone.setPointerCapture(e.pointerId);
    game.joy.active = true;
    updateJoy(e.clientX, e.clientY);
  });
  joyZone.addEventListener('pointermove', e => {
    if (e.pointerId !== joyPointerId) return;
    updateJoy(e.clientX, e.clientY);
  });
  function releaseJoy(e) {
    if (e.pointerId !== joyPointerId) return;
    joyPointerId = null;
    game.joy.active = false;
    game.joy.x = 0;
    game.joy.y = 0;
    joyKnob.style.transform = 'translate(-50%, -50%)';
  }
  joyZone.addEventListener('pointerup', releaseJoy);
  joyZone.addEventListener('pointercancel', releaseJoy);

  // Touch Action Buttons
  function bindHold(el, key) {
    el.addEventListener('pointerdown', e => {
      SFX.unlock();
      el.setPointerCapture(e.pointerId);
      game.btn[key] = true;
    });
    const off = () => { game.btn[key] = false; };
    el.addEventListener('pointerup', off);
    el.addEventListener('pointercancel', off);
  }
  bindHold(document.getElementById('btnPrimary'), 'primary');
  bindHold(document.getElementById('btnSecondary'), 'secondary');
  bindHold(document.getElementById('btnJump'), 'jump');
})();
