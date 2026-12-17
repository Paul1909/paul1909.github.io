/* Tic-Tac-Toe app: board rendering, animations, Web Audio, i18n, persistence, PWA. */
(function () {
  'use strict';

  const E = window.TTTEngine;
  const $ = id => document.getElementById(id);

  // ---------- Translations (EN / IT) ----------
  const COPY = {
    en: {
      title: 'Tic-Tac-Toe',
      classic: 'Classic',
      infinity: 'Infinity',
      infinityShort: 'Infinity ∞',
      vsBot: 'vs Bot',
      twoPlayers: '2 Players',
      you: 'You',
      bot: 'Bot',
      player1: 'Player 1',
      player2: 'Player 2',
      draws: 'Draws',
      moves: 'Moves',
      easy: 'Easy',
      medium: 'Medium',
      unbeatable: 'Unbeatable',
      yourTurn: 'Your turn',
      botThinking: 'Bot is thinking',
      turnOf: name => `${name}'s turn`,
      youWin: 'You win!',
      botWins: 'Bot wins!',
      playerWins: name => `${name} wins!`,
      drawResult: "It's a draw!",
      newRound: 'New round',
      playAgain: 'Play again',
      infIdle: 'Only 3 marks per player stay on the board — no draws!',
      infFade: who => `${who}'s faded mark vanishes on the next move`,
      settings: 'Settings',
      menuDesc: 'Play Classic 3×3 or Infinity mode where only 3 marks per player stay on the board.',
      opponent: 'Opponent',
      difficulty: 'Bot difficulty',
      playAs: 'Play as',
      goesFirst: 'goes first',
      goesSecond: 'goes second',
      mode: 'Mode',
      classicSub: 'traditional 3×3',
      infSub: '3 marks max, no draws',
      appearance: 'Appearance & language',
      dark: 'Dark',
      light: 'Light',
      resetScore: 'Reset score',
      done: 'Done',
      howToPlay: 'How to play',
      vibOn: 'Vibration: on',
      vibOff: 'Vibration: off',
      share: 'Share ↗',
      gotIt: 'Got it',
      scoreReset: 'Score reset',
      copied: 'Link copied!',
      shareText: "Play Tic-Tac-Toe on Paolo's Arcade 🕹️",
      cellAria: (r, c, v) => `Row ${r}, Column ${c}, ${v === 1 ? 'X' : v === 2 ? 'O' : 'empty'}`,
      rulesClassicHead: 'Classic mode',
      rulesClassic: [
        'Tap any empty square to place your mark (<b>X</b> or <b>O</b>).',
        'Line up <b>three in a row</b> horizontally, vertically, or diagonally to win.',
        'Starting player alternates automatically after each round.',
      ],
      rulesInfHead: 'Infinity mode ∞',
      rulesInf: [
        'Each player can only keep <b>3 marks</b> on the board at once.',
        'When you place a 4th mark, your <b>oldest mark disappears</b> (shown faded and dashed beforehand).',
        'The board never fills up, so <b>there are no draws</b> — every game ends in a win!',
      ],
      undoLabel: 'Undo',
      soundOn: 'Sound on',
      soundOff: 'Sound off',
      backLabel: "Back to Paolo's Arcade",
    },
    it: {
      title: 'Tris',
      classic: 'Classico',
      infinity: 'Infinito',
      infinityShort: 'Infinito ∞',
      vsBot: 'vs Bot',
      twoPlayers: '2 Giocatori',
      you: 'Tu',
      bot: 'Bot',
      player1: 'Giocatore 1',
      player2: 'Giocatore 2',
      draws: 'Pareggi',
      moves: 'Mosse',
      easy: 'Facile',
      medium: 'Medio',
      unbeatable: 'Imbattibile',
      yourTurn: 'Tocca a te',
      botThinking: 'Il bot sta pensando',
      turnOf: name => `Tocca a ${name}`,
      youWin: 'Hai vinto!',
      botWins: 'Vince il bot!',
      playerWins: name => `Vince ${name}!`,
      drawResult: 'Pareggio!',
      newRound: 'Nuova partita',
      playAgain: 'Rivincita',
      infIdle: 'Solo 3 segni a testa sul tabellone — niente pareggi!',
      infFade: who => `Il segno sbiadito di ${who} sparisce alla prossima mossa`,
      settings: 'Impostazioni',
      menuDesc: 'Gioca a Tris classico 3×3 oppure in modalità Infinito con solo 3 segni per giocatore.',
      opponent: 'Avversario',
      difficulty: 'Difficoltà bot',
      playAs: 'Gioca come',
      goesFirst: 'inizia per primo',
      goesSecond: 'gioca secondo',
      mode: 'Modalità',
      classicSub: '3×3 tradizionale',
      infSub: 'max 3 segni, niente pareggi',
      appearance: 'Aspetto e lingua',
      dark: 'Scuro',
      light: 'Chiaro',
      resetScore: 'Azzera punteggio',
      done: 'Fatto',
      howToPlay: 'Come si gioca',
      vibOn: 'Vibrazione: sì',
      vibOff: 'Vibrazione: no',
      share: 'Condividi ↗',
      gotIt: 'Capito',
      scoreReset: 'Punteggio azzerato',
      copied: 'Link copiato!',
      shareText: "Gioca a Tris su Paolo's Arcade 🕹️",
      cellAria: (r, c, v) => `Riga ${r}, Colonna ${c}, ${v === 1 ? 'X' : v === 2 ? 'O' : 'vuota'}`,
      rulesClassicHead: 'Modalità Classica',
      rulesClassic: [
        'Tocca una casella vuota per mettere il tuo segno (<b>X</b> o <b>O</b>).',
        'Allinea <b>tre segni di fila</b> in orizzontale, verticale o diagonale per vincere.',
        'Chi inizia si alterna automaticamente a ogni partita.',
      ],
      rulesInfHead: 'Modalità Infinito ∞',
      rulesInf: [
        'Ogni giocatore può tenere al massimo <b>3 segni</b> sul tabellone.',
        'Quando metti il 4° segno, il tuo <b>segno più vecchio sparisce</b> (lo vedi sbiadito e tratteggiato prima).',
        'La griglia non si riempie mai, quindi <b>non esistono pareggi</b>: vince sempre qualcuno!',
      ],
      undoLabel: 'Annulla',
      soundOn: 'Suoni attivi',
      soundOff: 'Suoni disattivati',
      backLabel: "Torna a Paolo's Arcade",
    },
  };

  // ---------- Persisted Settings & Score ----------
  function detectLang() {
    try {
      const fromUrl = new URLSearchParams(location.search).get('lang');
      if (COPY[fromUrl]) return fromUrl;
      const own = localStorage.getItem('tic-tac-toe:lang');
      if (COPY[own]) return own;
      const arcade = localStorage.getItem('arcade:lang');
      if (COPY[arcade]) return arcade;
      const phone = (navigator.languages || [navigator.language || '']).some(l => /^it\b/i.test(l));
      return phone ? 'it' : 'en';
    } catch (e) {
      return 'en';
    }
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? { ...fallback, ...JSON.parse(raw) } : { ...fallback };
    } catch (e) {
      return { ...fallback };
    }
  }

  const prefs = loadJson('tic-tac-toe:prefs', {
    opp: 'bot',           // 'bot' | 'friend'
    level: 'unbeatable',  // 'easy' | 'medium' | 'unbeatable'
    humanSide: 1,         // 1 (X) | 2 (O)
    mode: 'classic',      // 'classic' | 'infinity'
    sound: true,
    vib: true,
    theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  });

  const scores = loadJson('tic-tac-toe:scores', {
    classic_bot: { x: 0, o: 0, d: 0 },
    classic_friend: { x: 0, o: 0, d: 0 },
    infinity_bot: { x: 0, o: 0, d: 0 },
    infinity_friend: { x: 0, o: 0, d: 0 },
  });

  let lang = detectLang();
  const L = () => COPY[lang];

  function savePrefs() {
    try {
      localStorage.setItem('tic-tac-toe:prefs', JSON.stringify(prefs));
      localStorage.setItem('tic-tac-toe:theme', prefs.theme);
      localStorage.setItem('tic-tac-toe:lang', lang);
    } catch (e) {}
  }

  function saveScores() {
    try {
      localStorage.setItem('tic-tac-toe:scores', JSON.stringify(scores));
    } catch (e) {}
  }

  function scoreBucket() {
    const key = `${prefs.mode}_${prefs.opp}`;
    if (!scores[key]) scores[key] = { x: 0, o: 0, d: 0 };
    return scores[key];
  }

  // ---------- Web Audio Sound Engine ----------
  let audioCtx = null;

  function ensureAudio() {
    if (!prefs.sound) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, gainVal, delay, endFreq) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal || 0.12, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function sfxMove(player, vanished) {
    if (player === 1) {
      playTone(440, 0.08, 'triangle', 0.11, 0, 560);
      playTone(620, 0.07, 'sine', 0.07, 0.055, 520);
    } else {
      playTone(340, 0.13, 'sine', 0.12, 0, 480);
    }
    if (vanished !== -1) {
      playTone(260, 0.09, 'sine', 0.05, 0.02, 140);
    }
  }

  function sfxWin(isLossToBot) {
    if (isLossToBot) {
      playTone(330, 0.14, 'triangle', 0.1, 0);
      playTone(277, 0.16, 'triangle', 0.1, 0.11);
      playTone(220, 0.24, 'triangle', 0.1, 0.23);
    } else {
      playTone(523.25, 0.14, 'triangle', 0.11, 0);
      playTone(659.25, 0.14, 'triangle', 0.11, 0.09);
      playTone(783.99, 0.16, 'triangle', 0.12, 0.18);
      playTone(1046.5, 0.3, 'sine', 0.12, 0.28);
    }
  }

  function sfxDraw() {
    playTone(392, 0.14, 'sine', 0.09, 0);
    playTone(349.23, 0.2, 'sine', 0.09, 0.11);
  }

  function sfxUndo() {
    playTone(420, 0.08, 'sine', 0.07, 0, 290);
  }

  function vibrate(pattern) {
    if (!prefs.vib) return;
    try { navigator.vibrate && navigator.vibrate(pattern); } catch (e) {}
  }

  // ---------- Game State ----------
  let starter = 1;
  let state = E.createState(prefs.mode, starter);
  let history = [];
  let botTimer = null;
  let botThinking = false;
  let lastAnimatedIdx = -1;

  // ---------- DOM Construction ----------
  const boardEl = $('board');
  const strikeLine = $('strikeLine');
  const cells = [];

  for (let i = 0; i < 9; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cell empty';
    btn.id = `cell-${i}`;
    btn.dataset.idx = String(i);
    btn.setAttribute('role', 'gridcell');
    btn.addEventListener('click', () => handleCellTap(i));
    boardEl.appendChild(btn);
    cells.push(btn);
  }

  // Strike coordinates in 300x300 SVG space (centers at 46, 150, 254 — exact match for 10px gap grid)
  const CENTERS = [48, 150, 252];
  function cellCenter(idx) {
    return [CENTERS[idx % 3], CENTERS[Math.floor(idx / 3)]];
  }

  function markSvg(player) {
    if (player === 1) {
      return '<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true">' +
        '<path d="M14 14L50 50"/><path d="M50 14L14 50"/></svg>';
    }
    return '<svg class="glyph" viewBox="0 0 64 64" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="19" transform="rotate(-90 32 32)"/></svg>';
  }

  const SOUND_ON_SVG = '<svg viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.8a9 9 0 0 1 0 12.4"/></svg>';
  const SOUND_OFF_SVG = '<svg viewBox="0 0 24 24"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>';

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
  }

  // ---------- Helper Labels ----------
  function playerName(p) {
    if (prefs.opp === 'bot') {
      return p === prefs.humanSide ? L().you : L().bot;
    }
    return p === 1 ? L().player1 : L().player2;
  }

  function levelLabel(lvl) {
    return L()[lvl] || L().unbeatable;
  }

  function isBotTurn() {
    return prefs.opp === 'bot' && state.winner === 0 && state.turn !== prefs.humanSide;
  }

  // ---------- Theme & i18n ----------
  function applyTheme(t) {
    prefs.theme = t === 'light' ? 'light' : 'dark';
    if (prefs.theme === 'light') {
      document.documentElement.dataset.theme = 'light';
    } else {
      delete document.documentElement.dataset.theme;
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = prefs.theme === 'light' ? '#f4f1ea' : '#13161b';
    syncMenuActive();
  }

  function applyCopy() {
    const t = L();
    document.documentElement.lang = lang;
    document.title = `${t.title} · Paolo's Arcade`;
    $('appTitle').textContent = t.title;
    $('backBtn').setAttribute('aria-label', t.backLabel);
    $('undoBtn').setAttribute('aria-label', t.undoLabel);
    $('undoBtn').title = t.undoLabel;
    $('menuBtn').setAttribute('aria-label', t.settings);
    $('menuBtn').title = t.settings;

    $('qOppBot').textContent = t.vsBot;
    $('qOppFriend').textContent = t.twoPlayers;
    $('qModeClassic').textContent = t.classic;
    $('qModeInf').textContent = t.infinityShort;

    $('menuTitle').textContent = t.settings;
    $('menuDesc').textContent = t.menuDesc;
    $('lblOpp').textContent = t.opponent;
    $('mOppBot').textContent = t.vsBot;
    $('mOppFriend').textContent = t.twoPlayers;
    $('lblLevel').textContent = t.difficulty;
    $('mLvlEasy').textContent = t.easy;
    $('mLvlMed').textContent = t.medium;
    $('mLvlHard').textContent = t.unbeatable;
    $('lblSide').textContent = t.playAs;
    $('mSideX').innerHTML = `X <small>${t.goesFirst}</small>`;
    $('mSideO').innerHTML = `O <small>${t.goesSecond}</small>`;
    $('lblMode').textContent = t.mode;
    $('mModeClassic').innerHTML = `${t.classic} <small>${t.classicSub}</small>`;
    $('mModeInf').innerHTML = `${t.infinityShort} <small>${t.infSub}</small>`;
    $('lblPrefs').textContent = t.appearance;
    $('mThemeDark').textContent = t.dark;
    $('mThemeLight').textContent = t.light;
    $('resetScoreBtn').textContent = t.resetScore;
    $('doneMenuBtn').textContent = t.done;
    $('rulesBtn').textContent = t.howToPlay;
    $('vibBtn').textContent = prefs.vib ? t.vibOn : t.vibOff;
    $('shareBtn').textContent = t.share;

    $('rulesTitle').textContent = t.howToPlay;
    $('rulesClassicHead').textContent = t.rulesClassicHead;
    $('rulesClassicList').innerHTML = t.rulesClassic.map(s => `<li>${s}</li>`).join('');
    $('rulesInfHead').textContent = t.rulesInfHead;
    $('rulesInfList').innerHTML = t.rulesInf.map(s => `<li>${s}</li>`).join('');
    $('rulesOkBtn').textContent = t.gotIt;

    render();
  }

  function syncMenuActive() {
    const mark = (id, val) => {
      $(id).querySelectorAll('button').forEach(b => {
        b.classList.toggle('on', b.dataset.v === String(val));
      });
    };
    mark('segOpp', prefs.opp);
    mark('segLevel', prefs.level);
    mark('segSide', prefs.humanSide);
    mark('segMode', prefs.mode);
    mark('segTheme', prefs.theme);
    mark('segLang', lang);
    $('botOpts').style.display = prefs.opp === 'bot' ? '' : 'none';
    $('vibBtn').textContent = prefs.vib ? L().vibOn : L().vibOff;

    $('quickOpp').querySelectorAll('button').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.opp === prefs.opp));
    });
    $('quickMode').querySelectorAll('button').forEach(b => {
      b.setAttribute('aria-pressed', String(b.dataset.mode === prefs.mode));
    });
  }

  // ---------- Render ----------
  function bumpScore(el) {
    el.classList.remove('bump');
    void el.offsetWidth;
    el.classList.add('bump');
  }

  function renderStrike() {
    if (state.winLine) {
      const [a, , c] = state.winLine;
      const [x1, y1] = cellCenter(a);
      const [x2, y2] = cellCenter(c);
      // Extend slightly past cell centers for crisp visual strike
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      const pad = 18;
      const ux = dx / len;
      const uy = dy / len;
      const sx1 = x1 - ux * pad;
      const sy1 = y1 - uy * pad;
      const sx2 = x2 + ux * pad;
      const sy2 = y2 + uy * pad;
      const fullLen = Math.hypot(sx2 - sx1, sy2 - sy1);

      strikeLine.setAttribute('x1', sx1.toFixed(1));
      strikeLine.setAttribute('y1', sy1.toFixed(1));
      strikeLine.setAttribute('x2', sx2.toFixed(1));
      strikeLine.setAttribute('y2', sy2.toFixed(1));
      strikeLine.style.stroke = state.winner === 1 ? 'var(--x)' : 'var(--o)';
      strikeLine.style.strokeDasharray = String(fullLen);
      strikeLine.style.setProperty('--len', String(fullLen));
      if (!strikeLine.classList.contains('show')) {
        strikeLine.classList.remove('show');
        void strikeLine.getBoundingClientRect();
        strikeLine.classList.add('show');
      }
    } else {
      strikeLine.classList.remove('show');
    }
  }

  function render() {
    const t = L();
    syncMenuActive();

    // Header mode chip & sound icon
    const chip = $('modeChip');
    chip.textContent = prefs.mode === 'infinity' ? t.infinity : t.classic;
    chip.classList.toggle('infinity', prefs.mode === 'infinity');

    const soundBtn = $('soundBtn');
    soundBtn.innerHTML = prefs.sound ? SOUND_ON_SVG : SOUND_OFF_SVG;
    soundBtn.setAttribute('aria-label', prefs.sound ? t.soundOn : t.soundOff);
    soundBtn.title = prefs.sound ? t.soundOn : t.soundOff;

    $('undoBtn').disabled = history.length === 0 || botThinking;

    // Scoreboard
    const b = scoreBucket();
    $('nameX').textContent = playerName(1);
    $('nameO').textContent = playerName(2);
    $('subX').textContent = prefs.opp === 'bot' && prefs.humanSide !== 1 ? levelLabel(prefs.level) : 'X';
    $('subO').textContent = prefs.opp === 'bot' && prefs.humanSide !== 2 ? levelLabel(prefs.level) : 'O';
    $('scoreX').textContent = b.x;
    $('scoreO').textContent = b.o;

    if (prefs.mode === 'infinity') {
      $('drawsLbl').textContent = t.moves;
      $('scoreD').textContent = state.moves;
    } else {
      $('drawsLbl').textContent = t.draws;
      $('scoreD').textContent = b.d;
    }

    $('cardX').classList.toggle('active', state.winner === 0 ? state.turn === 1 : state.winner === 1);
    $('cardO').classList.toggle('active', state.winner === 0 ? state.turn === 2 : state.winner === 2);

    // Status message
    const statusEl = $('status');
    statusEl.className = 'status-bar';
    if (state.winner === 1 || state.winner === 2) {
      statusEl.classList.add(state.winner === 1 ? 'win-x' : 'win-o');
      if (prefs.opp === 'bot') {
        statusEl.textContent = state.winner === prefs.humanSide ? t.youWin : t.botWins;
      } else {
        statusEl.textContent = t.playerWins(playerName(state.winner));
      }
    } else if (state.winner === 3) {
      statusEl.classList.add('draw');
      statusEl.textContent = t.drawResult;
    } else if (botThinking) {
      statusEl.classList.add('thinking');
      statusEl.textContent = t.botThinking;
    } else {
      if (prefs.opp === 'bot' && state.turn === prefs.humanSide) {
        statusEl.textContent = t.yourTurn;
      } else {
        statusEl.textContent = t.turnOf(playerName(state.turn));
      }
    }

    // Board cells
    const expiring = E.getExpiringCell(state, state.turn);
    const winSet = state.winLine ? new Set(state.winLine) : null;
    boardEl.className = 'board ' + (state.winner === 0 && !botThinking ? (state.turn === 1 ? 'turn-x' : 'turn-o') : '');

    for (let i = 0; i < 9; i++) {
      const v = state.board[i];
      const cell = cells[i];
      const r = Math.floor(i / 3) + 1;
      const c = (i % 3) + 1;
      cell.setAttribute('aria-label', t.cellAria(r, c, v));

      const prevMark = cell.dataset.mark || '0';
      if (String(v) !== prevMark) {
        cell.dataset.mark = String(v);
        cell.innerHTML = v ? markSvg(v) : '';
        cell.classList.toggle('no-anim', v !== 0 && i !== lastAnimatedIdx);
      }

      cell.classList.toggle('empty', v === 0);
      cell.classList.toggle('mark-x', v === 1);
      cell.classList.toggle('mark-o', v === 2);
      cell.classList.toggle('expiring', i === expiring);
      cell.classList.toggle('win-cell', Boolean(winSet && winSet.has(i)));
      cell.classList.toggle('dimmed', Boolean(winSet && v !== 0 && !winSet.has(i)));
      cell.disabled = v !== 0 || state.winner !== 0 || botThinking;
    }

    renderStrike();

    // Infinity helper text
    const hintEl = $('infHint');
    if (prefs.mode === 'infinity') {
      if (expiring !== -1 && state.winner === 0) {
        hintEl.textContent = t.infFade(playerName(state.turn));
      } else {
        hintEl.textContent = t.infIdle;
      }
    } else {
      hintEl.textContent = '';
    }

    // Bottom bar
    const rematchBtn = $('rematchBtn');
    rematchBtn.className = 'btn primary' + (state.winner === 1 ? ' win-x' : state.winner === 2 ? ' win-o' : '');
    $('rematchTxt').textContent = state.winner !== 0 ? t.playAgain : t.newRound;

    const lvlBtn = $('levelQuickBtn');
    if (prefs.opp === 'bot') {
      lvlBtn.style.display = '';
      $('levelQuickTxt').textContent = levelLabel(prefs.level);
    } else {
      lvlBtn.style.display = 'none';
    }
  }

  // ---------- Gameplay Flow ----------
  function clearBotTimer() {
    if (botTimer) {
      clearTimeout(botTimer);
      botTimer = null;
    }
    botThinking = false;
  }

  function recordOutcome() {
    const b = scoreBucket();
    if (state.winner === 1) {
      b.x += 1;
      bumpScore($('scoreX'));
      sfxWin(prefs.opp === 'bot' && prefs.humanSide !== 1);
      vibrate([18, 40, 28]);
    } else if (state.winner === 2) {
      b.o += 1;
      bumpScore($('scoreO'));
      sfxWin(prefs.opp === 'bot' && prefs.humanSide !== 2);
      vibrate([18, 40, 28]);
    } else if (state.winner === 3) {
      b.d += 1;
      bumpScore($('scoreD'));
      sfxDraw();
      vibrate(20);
    }
    saveScores();
  }

  function commitMove(idx, pushHistory) {
    const mover = state.turn;
    const prev = E.cloneState(state);
    const next = E.applyMove(state, idx);
    if (!next) return false;
    if (pushHistory) history.push(prev);
    state = next;
    lastAnimatedIdx = idx;
    sfxMove(mover, next.lastVanished);
    vibrate(10);

    if (state.winner !== 0) {
      recordOutcome();
    }
    render();
    return true;
  }

  function scheduleBotIfNeeded() {
    clearBotTimer();
    if (!isBotTurn()) return;
    botThinking = true;
    render();
    const delay = state.moves === 0 ? 340 : 280 + Math.floor(Math.random() * 140);
    botTimer = setTimeout(() => {
      botTimer = null;
      botThinking = false;
      if (!isBotTurn()) { render(); return; }
      const move = E.chooseBotMove(state, prefs.level);
      if (move !== -1) commitMove(move, false);
    }, delay);
  }

  function handleCellTap(idx) {
    if (botThinking || state.winner !== 0) return;
    if (isBotTurn()) return;
    if (!commitMove(idx, true)) return;
    scheduleBotIfNeeded();
  }

  function startNewRound(alternateStarter) {
    clearBotTimer();
    if (alternateStarter) {
      starter = starter === 1 ? 2 : 1;
    } else {
      starter = 1;
    }
    state = E.createState(prefs.mode, starter);
    history = [];
    lastAnimatedIdx = -1;
    // Clear cell markers cleanly
    for (let i = 0; i < 9; i++) {
      cells[i].dataset.mark = '0';
      cells[i].innerHTML = '';
    }
    render();
    scheduleBotIfNeeded();
  }

  function undoMove() {
    if (!history.length || botThinking) return;
    clearBotTimer();
    const prev = history.pop();
    // If undoing after round ended, roll back score increment
    if (state.winner !== 0) {
      const b = scoreBucket();
      if (state.winner === 1 && b.x > 0) b.x--;
      else if (state.winner === 2 && b.o > 0) b.o--;
      else if (state.winner === 3 && b.d > 0) b.d--;
      saveScores();
    }
    state = prev;
    lastAnimatedIdx = -1;
    sfxUndo();
    vibrate(8);
    render();
  }

  // ---------- Event Wiring ----------
  $('undoBtn').addEventListener('click', undoMove);

  $('soundBtn').addEventListener('click', () => {
    prefs.sound = !prefs.sound;
    savePrefs();
    render();
    if (prefs.sound) playTone(540, 0.08, 'sine', 0.09);
  });

  $('rematchBtn').addEventListener('click', () => {
    startNewRound(state.moves > 0);
    vibrate(10);
  });

  // Cycle bot difficulty right from the bottom pill
  const LEVELS = ['easy', 'medium', 'unbeatable'];
  $('levelQuickBtn').addEventListener('click', () => {
    const idx = (LEVELS.indexOf(prefs.level) + 1) % LEVELS.length;
    prefs.level = LEVELS[idx];
    savePrefs();
    startNewRound(false);
    showToast(`${L().difficulty}: ${levelLabel(prefs.level)}`);
  });

  // Quick top pills
  $('quickOpp').addEventListener('click', e => {
    const btn = e.target.closest('button[data-opp]');
    if (!btn || btn.dataset.opp === prefs.opp) return;
    prefs.opp = btn.dataset.opp;
    savePrefs();
    startNewRound(false);
  });

  $('quickMode').addEventListener('click', e => {
    const btn = e.target.closest('button[data-mode]');
    if (!btn || btn.dataset.mode === prefs.mode) return;
    prefs.mode = btn.dataset.mode;
    savePrefs();
    startNewRound(false);
  });

  // Bottom sheets
  function openVeil(id) { $(id).classList.add('open'); }
  function closeVeil(id) { $(id).classList.remove('open'); }

  $('menuBtn').addEventListener('click', () => { syncMenuActive(); openVeil('menuVeil'); });
  $('closeMenuBtn').addEventListener('click', () => closeVeil('menuVeil'));
  $('doneMenuBtn').addEventListener('click', () => closeVeil('menuVeil'));
  $('menuVeil').addEventListener('click', e => { if (e.target === $('menuVeil')) closeVeil('menuVeil'); });

  $('rulesBtn').addEventListener('click', () => { closeVeil('menuVeil'); openVeil('rulesVeil'); });
  $('closeRulesBtn').addEventListener('click', () => closeVeil('rulesVeil'));
  $('rulesOkBtn').addEventListener('click', () => closeVeil('rulesVeil'));
  $('rulesVeil').addEventListener('click', e => { if (e.target === $('rulesVeil')) closeVeil('rulesVeil'); });

  $('segOpp').addEventListener('click', e => {
    const b = e.target.closest('button[data-v]');
    if (!b || b.dataset.v === prefs.opp) return;
    prefs.opp = b.dataset.v;
    savePrefs();
    startNewRound(false);
  });

  $('segLevel').addEventListener('click', e => {
    const b = e.target.closest('button[data-v]');
    if (!b || b.dataset.v === prefs.level) return;
    prefs.level = b.dataset.v;
    savePrefs();
    startNewRound(false);
  });

  $('segSide').addEventListener('click', e => {
    const b = e.target.closest('button[data-v]');
    if (!b) return;
    const v = Number(b.dataset.v);
    if (v === prefs.humanSide) return;
    prefs.humanSide = v;
    savePrefs();
    startNewRound(false);
  });

  $('segMode').addEventListener('click', e => {
    const b = e.target.closest('button[data-v]');
    if (!b || b.dataset.v === prefs.mode) return;
    prefs.mode = b.dataset.v;
    savePrefs();
    startNewRound(false);
  });

  $('segTheme').addEventListener('click', e => {
    const b = e.target.closest('button[data-v]');
    if (!b) return;
    applyTheme(b.dataset.v);
    savePrefs();
  });

  $('segLang').addEventListener('click', e => {
    const b = e.target.closest('button[data-v]');
    if (!b || b.dataset.v === lang) return;
    lang = b.dataset.v;
    savePrefs();
    applyCopy();
  });

  $('resetScoreBtn').addEventListener('click', () => {
    const b = scoreBucket();
    b.x = 0; b.o = 0; b.d = 0;
    saveScores();
    render();
    showToast(L().scoreReset);
  });

  $('vibBtn').addEventListener('click', () => {
    prefs.vib = !prefs.vib;
    savePrefs();
    syncMenuActive();
    if (prefs.vib) vibrate(15);
  });

  const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

  function openSharePanel(title, text, url) {
    const existing = document.querySelector('#sharePanel');
    if (existing) existing.close();
    const isIt = lang === 'it';
    const d = document.createElement('dialog');
    d.id = 'sharePanel';
    d.setAttribute('aria-label', isIt ? 'Condividi' : 'Share');
    const fullText = `${text}\n${url}`;
    d.innerHTML =
      `<header><h2>${isIt ? 'Condividi' : 'Share'}</h2>` +
      `<button type="button" class="ib" data-a="close" aria-label="${isIt ? 'Chiudi' : 'Close'}">` +
      `<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>` +
      `<textarea readonly rows="3" aria-label="${isIt ? 'Testo da condividere' : 'Text to share'}"></textarea>` +
      `<div class="sp-actions"><button type="button" data-a="txt">${isIt ? 'Copia testo + link' : 'Copy text + link'}</button>` +
      `${navigator.share ? `<button type="button" data-a="more">${isIt ? 'Altro…' : 'More…'}</button>` : ''}</div>` +
      `<p role="status">${isIt ? 'Copia il testo e incollalo in una chat o in una email.' : 'Copy the text and paste it into a chat or an email.'}</p>`;
    const box = d.querySelector('textarea');
    const say = msg => { d.querySelector('[role=status]').textContent = msg; };
    box.value = fullText;
    d.onclose = () => d.remove();
    d.onclick = async e => {
      if (e.target === d) return d.close();
      const act = e.target.closest('[data-a]')?.dataset.a;
      if (act === 'close') d.close();
      if (act === 'txt') {
        try {
          await navigator.clipboard.writeText(fullText);
          say(isIt ? 'Testo e link copiati.' : 'Text and link copied.');
        } catch (err) {
          box.select();
          say(isIt ? 'Testo selezionato: premi Ctrl+C per copiarlo.' : 'Text selected: press Ctrl+C to copy it.');
        }
      }
      if (act === 'more' && navigator.share) {
        try { await navigator.share({ title, text, url }); } catch (err) {}
      }
    };
    document.body.append(d);
    d.showModal();
    d.querySelector('.sp-actions button').focus();
  }

  $('shareBtn').addEventListener('click', async () => {
    const url = new URL('./', location.href).href.replace(/[?#].*$/, '');
    const title = L().title;
    const text = L().shareText;
    if (onComputer()) {
      closeVeil('menuVeil');
      return openSharePanel(title, text, url);
    }
    if (navigator.share) {
      try { await navigator.share({ title, text, url }); return; }
      catch (e) { if (e && e.name === 'AbortError') return; }
    }
    closeVeil('menuVeil');
    openSharePanel(title, text, url);
  });

  // Keyboard shortcuts: 1-9 to place, R for new round, Z for undo, Esc to close modals
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeVeil('menuVeil');
      closeVeil('rulesVeil');
      return;
    }
    if ($('menuVeil').classList.contains('open') || $('rulesVeil').classList.contains('open')) return;
    if (e.key >= '1' && e.key <= '9') {
      handleCellTap(Number(e.key) - 1);
    } else if (e.key === 'r' || e.key === 'R') {
      startNewRound(state.moves > 0);
    } else if ((e.key === 'z' || e.key === 'Z') && !e.ctrlKey && !e.metaKey) {
      undoMove();
    } else if (e.key === 'Enter' && state.winner !== 0) {
      startNewRound(true);
    }
  });

  // ---------- Init & Service Worker ----------
  applyTheme(prefs.theme);
  applyCopy();
  scheduleBotIfNeeded();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
})();
