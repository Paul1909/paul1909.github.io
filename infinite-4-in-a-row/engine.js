// Infinite 4-in-a-row game rules + bot search. Shared by the page (app.js) and the bot worker (bot-worker.js).
// Board: 7 columns x 6 rows, row 0 is the bottom. Player 1 = Red, player 2 = Yellow.
(function (G) {
  'use strict';
  const COLS = 7, ROWS = 6, N = COLS * ROWS;
  const DIRS = [[0, 1], [1, 0], [1, 1], [1, -1]]; // [dRow, dCol]
  const ORDER = [3, 2, 4, 1, 5, 0, 6];

  function newState(mode, target, starter) {
    return {
      b: new Array(N).fill(0), h: new Array(COLS).fill(0),
      turn: starter || 1, score: [0, 0, 0], moves: 0, cleared: 0,
      mode: mode || 'classic', target: target || 3, winner: 0, winCells: null,
    };
  }
  function clone(s) {
    return { b: s.b.slice(), h: s.h.slice(), turn: s.turn, score: s.score.slice(), moves: s.moves,
      cleared: s.cleared, mode: s.mode, target: s.target, winner: s.winner, winCells: s.winCells };
  }
  const legal = s => ORDER.filter(c => s.h[c] < ROWS);

  // Cells of player p in a straight line through (r,c) along (dr,dc).
  function line(s, r, c, p, dr, dc) {
    const cells = [[r, c]];
    for (const k of [1, -1]) {
      let rr = r + dr * k, cc = c + dc * k;
      while (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS && s.b[rr * COLS + cc] === p) {
        cells.push([rr, cc]); rr += dr * k; cc += dc * k;
      }
    }
    return cells;
  }
  function linesThrough(s, r, c, p) {
    const out = [];
    for (const [dr, dc] of DIRS) { const l = line(s, r, c, p, dr, dc); if (l.length >= 4) out.push(l); }
    return out;
  }
  // Every run of 4+ on the board (used for Marathon chain reactions).
  function allLines(s) {
    const out = [];
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const p = s.b[r * COLS + c]; if (!p) continue;
      for (const [dr, dc] of DIRS) {
        const pr = r - dr, pc = c - dc;
        if (pr >= 0 && pr < ROWS && pc >= 0 && pc < COLS && s.b[pr * COLS + pc] === p) continue; // not the start of the run
        const cells = []; let rr = r, cc = c;
        while (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS && s.b[rr * COLS + cc] === p) { cells.push([rr, cc]); rr += dr; cc += dc; }
        if (cells.length >= 4) out.push({ p, cells });
      }
    }
    return out;
  }
  // Drop floating chips down; returns the moves so the page can animate them.
  function gravity(s) {
    const moves = [];
    for (let c = 0; c < COLS; c++) {
      let w = 0;
      for (let r = 0; r < ROWS; r++) {
        const p = s.b[r * COLS + c]; if (!p) continue;
        if (r !== w) { s.b[w * COLS + c] = p; s.b[r * COLS + c] = 0; moves.push({ c, from: r, to: w }); }
        w++;
      }
      s.h[c] = w;
    }
    return moves;
  }
  const bottomFull = s => s.h.every(x => x > 0);
  function drainBottom(s) {
    s.b.splice(0, COLS); for (let i = 0; i < COLS; i++) s.b.push(0);
    for (let c = 0; c < COLS; c++) s.h[c]--;
    s.cleared++;
  }

  // Play column c for the player to move. Mutates s, returns a list of events for the animation.
  function play(s, c) {
    const p = s.turn, r = s.h[c];
    if (s.winner || r >= ROWS) return null;
    s.b[r * COLS + c] = p; s.h[c]++; s.moves++;
    const ev = [{ t: 'drop', r, c, p }];
    if (s.mode === 'classic') {
      const ls = linesThrough(s, r, c, p);
      if (ls.length) {
        s.winner = p; s.winCells = [].concat(...ls);
        ev.push({ t: 'win', p, cells: s.winCells }); return ev;
      }
    } else {
      let ls = linesThrough(s, r, c, p).map(cells => ({ p, cells }));
      while (ls.length) {
        const cells = [];
        for (const l of ls) { s.score[l.p]++; for (const [rr, cc] of l.cells) { s.b[rr * COLS + cc] = 0; cells.push([rr, cc]); } }
        ev.push({ t: 'pop', lines: ls, cells, score: s.score.slice() });
        const mv = gravity(s);
        if (mv.length) ev.push({ t: 'fall', moves: mv });
        ls = allLines(s);
      }
      const w = s.score[p] >= s.target ? p : s.score[3 - p] >= s.target ? 3 - p : 0;
      if (w) { s.winner = w; ev.push({ t: 'win', p: w, cells: null }); return ev; }
    }
    if (bottomFull(s)) { ev.push({ t: 'drain', row: s.b.slice(0, COLS) }); drainBottom(s); }
    s.turn = 3 - p;
    return ev;
  }

  // ---------------- bot ----------------
  const WINDOWS = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) for (const [dr, dc] of DIRS) {
    const er = r + 3 * dr, ec = c + 3 * dc;
    if (er < 0 || er >= ROWS || ec < 0 || ec >= COLS) continue;
    const idx = [0, 1, 2, 3].map(k => (r + k * dr) * COLS + (c + k * dc));
    WINDOWS.push({ idx, low: Math.min(r, er) });
  }
  const WIN = 1e6;

  // Static score of a position from player p's view.
  function evaluate(s, p) {
    const o = 3 - p, b = s.b, h = s.h; let sc = 0;
    for (const w of WINDOWS) {
      let mp = 0, mo = 0, empty = -1;
      for (const i of w.idx) { const v = b[i]; if (v === p) mp++; else if (v === o) mo++; else empty = i; }
      if (mp && mo) continue;
      // Rows near the bottom will drain soon, so threats there are worth less.
      const wt = w.low === 0 ? 0.45 : w.low === 1 ? 0.8 : 1;
      const ready = empty >= 0 && Math.floor(empty / COLS) === h[empty % COLS]; // the gap can be filled right now
      if (mp === 3) sc += (ready ? 14 : 6) * wt;
      else if (mp === 2) sc += 2 * wt;
      else if (mo === 3) sc -= (ready ? 16 : 7) * wt;
      else if (mo === 2) sc -= 2 * wt;
    }
    for (let r = 0; r < ROWS; r++) {
      const v = b[r * COLS + 3]; if (v) sc += v === p ? 3 : -3;
      for (const cc of [2, 4]) { const u = b[r * COLS + cc]; if (u) sc += u === p ? 1 : -1; }
    }
    if (s.mode !== 'classic') sc += (s.score[p] - s.score[o]) * 400;
    return sc;
  }

  function choose(s0, level, rnd) {
    rnd = rnd || Math.random;
    const me = s0.turn, moves = legal(s0);
    if (moves.length === 1) return moves[0];
    const cfg = { easy: { depth: 2, ms: 200, noise: 30 }, medium: { depth: 5, ms: 400, noise: 6 }, hard: { depth: 14, ms: 900, noise: 2 } }[level] || { depth: 5, ms: 400, noise: 0 };
    const t0 = Date.now(); let nodes = 0, stop = false;
    const STOP = {};
    function negamax(s, depth, alpha, beta, ply) {
      if ((++nodes & 1023) === 0 && Date.now() - t0 > cfg.ms) throw STOP;
      const p = s.turn; let best = -Infinity;
      for (const c of legal(s)) {
        const ch = clone(s); play(ch, c);
        let v;
        if (ch.winner) v = ch.winner === p ? WIN - ply : -WIN + ply;
        else if (depth <= 1) v = evaluate(ch, p);
        else v = -negamax(ch, depth - 1, -beta, -alpha, ply + 1);
        if (v > best) best = v;
        if (v > alpha) alpha = v;
        if (alpha >= beta) break;
      }
      return best === -Infinity ? 0 : best;
    }
    // Easy: always grabs a win, misses some blocks and sometimes plays randomly.
    if (level === 'easy') {
      for (const c of moves) { const ch = clone(s0); play(ch, c); if (ch.winner === me) return c; }
      if (rnd() < 0.3) return moves[Math.floor(rnd() * moves.length)];
    }
    let order = moves.slice(), bestScores = null;
    for (let d = 1; d <= cfg.depth; d++) {
      const scores = {};
      try {
        for (const c of order) {
          const ch = clone(s0); play(ch, c);
          let v;
          if (ch.winner) v = ch.winner === me ? WIN : -WIN;
          else if (d === 1) v = evaluate(ch, me);
          else v = -negamax(ch, d - 1, -Infinity, Infinity, 1);
          scores[c] = v;
        }
      } catch (e) { if (e !== STOP) throw e; stop = true; }
      if (stop) break;
      bestScores = scores;
      order = moves.slice().sort((a, b) => scores[b] - scores[a]);
      if (scores[order[0]] >= WIN - 50) break; // forced win found
    }
    if (!bestScores) bestScores = Object.fromEntries(moves.map(c => [c, 0]));
    let pick = order[0], top = -Infinity;
    for (const c of moves) {
      const v = bestScores[c] + (Math.abs(bestScores[c]) < WIN / 2 ? (rnd() - 0.5) * 2 * cfg.noise : 0);
      if (v > top) { top = v; pick = c; }
    }
    return pick;
  }

  G.C4 = { COLS, ROWS, newState, clone, play, legal, choose, evaluate, allLines, bottomFull };
  if (typeof module !== 'undefined') module.exports = G.C4;
})(typeof self !== 'undefined' ? self : globalThis);
