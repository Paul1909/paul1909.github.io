/* Tic-Tac-Toe engine: Classic & Infinity (3-mark) rules + 3-level AI.
   Pure logic, no DOM dependencies. */
(function (root) {
  'use strict';

  const LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
    [0, 4, 8], [2, 4, 6],            // diagonals
  ];

  function createState(mode, firstPlayer) {
    return {
      mode: mode === 'infinity' ? 'infinity' : 'classic',
      board: [0, 0, 0, 0, 0, 0, 0, 0, 0], // 0 = empty, 1 = X, 2 = O
      queues: { 1: [], 2: [] },           // oldest -> newest indices per player
      turn: firstPlayer === 2 ? 2 : 1,
      winner: 0,                          // 0 = none, 1 = X, 2 = O, 3 = draw
      winLine: null,                      // [a, b, c] or null
      winLineIdx: -1,
      moves: 0,
      lastMove: -1,
      lastVanished: -1,
    };
  }

  function cloneState(s) {
    return {
      mode: s.mode,
      board: s.board.slice(),
      queues: { 1: s.queues[1].slice(), 2: s.queues[2].slice() },
      turn: s.turn,
      winner: s.winner,
      winLine: s.winLine ? s.winLine.slice() : null,
      winLineIdx: s.winLineIdx,
      moves: s.moves,
      lastMove: s.lastMove,
      lastVanished: s.lastVanished,
    };
  }

  function findWinner(board) {
    for (let i = 0; i < LINES.length; i++) {
      const [a, b, c] = LINES[i];
      const v = board[a];
      if (v && v === board[b] && v === board[c]) {
        return { winner: v, line: LINES[i], lineIdx: i };
      }
    }
    return null;
  }

  function getExpiringCell(state, player) {
    const p = player || state.turn;
    if (state.mode !== 'infinity' || state.winner !== 0) return -1;
    const q = state.queues[p];
    return q.length >= 3 ? q[0] : -1;
  }

  function legalMoves(state) {
    if (state.winner !== 0) return [];
    const out = [];
    for (let i = 0; i < 9; i++) {
      if (state.board[i] === 0) out.push(i);
    }
    return out;
  }

  function applyMove(state, idx) {
    if (state.winner !== 0 || idx < 0 || idx > 8 || state.board[idx] !== 0) {
      return null;
    }
    const next = cloneState(state);
    const p = next.turn;
    let vanished = -1;

    if (next.mode === 'infinity' && next.queues[p].length >= 3) {
      vanished = next.queues[p].shift();
      next.board[vanished] = 0;
    }

    next.board[idx] = p;
    next.queues[p].push(idx);
    next.moves += 1;
    next.lastMove = idx;
    next.lastVanished = vanished;

    const hit = findWinner(next.board);
    if (hit) {
      next.winner = hit.winner;
      next.winLine = hit.line.slice();
      next.winLineIdx = hit.lineIdx;
    } else if (next.mode === 'classic' && next.board.every(v => v !== 0)) {
      next.winner = 3;
    } else {
      next.turn = p === 1 ? 2 : 1;
    }
    return next;
  }

  // ---------- AI helpers ----------

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function findImmediateWins(state, player) {
    const wins = [];
    const savedTurn = state.turn;
    for (let i = 0; i < 9; i++) {
      if (state.board[i] !== 0) continue;
      const probe = cloneState(state);
      probe.turn = player;
      const after = applyMove(probe, i);
      if (after && after.winner === player) wins.push(i);
    }
    state.turn = savedTurn;
    return wins;
  }

  // Classic exact minimax with memoization (wins faster, loses slower).
  const classicMemo = new Map();

  function classicKey(board, turn) {
    let k = turn;
    for (let i = 0; i < 9; i++) k = k * 3 + board[i];
    return k;
  }

  function classicNegamax(board, turn, depth) {
    const hit = findWinner(board);
    if (hit) {
      return hit.winner === turn ? (100 - depth) : -(100 - depth);
    }
    let full = true;
    for (let i = 0; i < 9; i++) {
      if (board[i] === 0) { full = false; break; }
    }
    if (full) return 0;

    const key = classicKey(board, turn) * 16 + depth;
    const cached = classicMemo.get(key);
    if (cached !== undefined) return cached;

    let best = -999;
    const opp = turn === 1 ? 2 : 1;
    for (let i = 0; i < 9; i++) {
      if (board[i] !== 0) continue;
      board[i] = turn;
      const score = -classicNegamax(board, opp, depth + 1);
      board[i] = 0;
      if (score > best) best = score;
    }
    classicMemo.set(key, best);
    return best;
  }

  function bestClassicMoves(state) {
    const board = state.board.slice();
    const p = state.turn;
    const opp = p === 1 ? 2 : 1;
    let bestScore = -999;
    let bestList = [];
    for (let i = 0; i < 9; i++) {
      if (board[i] !== 0) continue;
      board[i] = p;
      let score;
      const hit = findWinner(board);
      if (hit && hit.winner === p) {
        score = 100;
      } else if (board.every(v => v !== 0)) {
        score = 0;
      } else {
        score = -classicNegamax(board, opp, 1);
      }
      board[i] = 0;
      if (score > bestScore) {
        bestScore = score;
        bestList = [i];
      } else if (score === bestScore) {
        bestList.push(i);
      }
    }
    return bestList;
  }

  // Infinity (3-mark) depth-limited alpha-beta negamax with path cycle check.
  function infStateKey(q1, q2, turn) {
    return `${turn}|${q1.join(',')}|${q2.join(',')}`;
  }

  function evaluateInfinity(board, q1, q2, turn) {
    const opp = turn === 1 ? 2 : 1;
    const myOld = (turn === 1 ? q1 : q2).length >= 3 ? (turn === 1 ? q1[0] : q2[0]) : -1;
    const oppOld = (opp === 1 ? q1 : q2).length >= 3 ? (opp === 1 ? q1[0] : q2[0]) : -1;

    let score = 0;
    if (board[4] === turn) score += myOld === 4 ? 2 : 8;
    else if (board[4] === opp) score -= oppOld === 4 ? 2 : 8;

    for (let i = 0; i < LINES.length; i++) {
      const [a, b, c] = LINES[i];
      let myC = 0, oppC = 0, myPersist = 0, oppPersist = 0;
      for (const idx of LINES[i]) {
        if (board[idx] === turn) {
          myC++;
          if (idx !== myOld) myPersist++;
        } else if (board[idx] === opp) {
          oppC++;
          if (idx !== oppOld) oppPersist++;
        }
      }
      if (myC > 0 && oppC === 0) {
        if (myPersist === 2) score += 28;
        else if (myC === 2) score += 10;
        else if (myPersist === 1) score += 4;
      } else if (oppC > 0 && myC === 0) {
        if (oppPersist === 2) score -= 24;
        else if (oppC === 2) score -= 8;
        else if (oppPersist === 1) score -= 3;
      }
    }
    return score;
  }

  function infNegamax(board, q1, q2, turn, depth, maxDepth, alpha, beta, path) {
    const hit = findWinner(board);
    if (hit) {
      return hit.winner === turn ? (1000 - depth * 10) : -(1000 - depth * 10);
    }
    if (depth >= maxDepth) {
      return evaluateInfinity(board, q1, q2, turn);
    }

    const key = infStateKey(q1, q2, turn);
    if (path.has(key)) return 0; // repetition = neutral cycle
    path.add(key);

    const opp = turn === 1 ? 2 : 1;
    const myQ = turn === 1 ? q1 : q2;
    let best = -9999;

    // Move ordering: center, corners, edges
    const order = [4, 0, 2, 6, 8, 1, 3, 5, 7];
    for (let k = 0; k < 9; k++) {
      const i = order[k];
      if (board[i] !== 0) continue;

      let removed = -1;
      if (myQ.length >= 3) {
        removed = myQ.shift();
        board[removed] = 0;
      }
      board[i] = turn;
      myQ.push(i);

      const val = -infNegamax(board, q1, q2, opp, depth + 1, maxDepth, -beta, -alpha, path);

      myQ.pop();
      board[i] = 0;
      if (removed !== -1) {
        myQ.unshift(removed);
        board[removed] = turn;
      }

      if (val > best) best = val;
      if (best > alpha) alpha = best;
      if (alpha >= beta) break;
    }

    path.delete(key);
    return best;
  }

  function bestInfinityMoves(state, maxDepth) {
    const board = state.board.slice();
    const q1 = state.queues[1].slice();
    const q2 = state.queues[2].slice();
    const p = state.turn;
    const opp = p === 1 ? 2 : 1;
    const myQ = p === 1 ? q1 : q2;
    const path = new Set([infStateKey(q1, q2, p)]);

    let bestScore = -9999;
    let bestList = [];
    const order = [4, 0, 2, 6, 8, 1, 3, 5, 7];

    for (let k = 0; k < 9; k++) {
      const i = order[k];
      if (board[i] !== 0) continue;

      let removed = -1;
      if (myQ.length >= 3) {
        removed = myQ.shift();
        board[removed] = 0;
      }
      board[i] = p;
      myQ.push(i);

      const hit = findWinner(board);
      const val = hit && hit.winner === p
        ? 1000
        : -infNegamax(board, q1, q2, opp, 1, maxDepth, -9999, 9999, path);

      myQ.pop();
      board[i] = 0;
      if (removed !== -1) {
        myQ.unshift(removed);
        board[removed] = p;
      }

      if (val > bestScore) {
        bestScore = val;
        bestList = [i];
      } else if (val === bestScore) {
        bestList.push(i);
      }
    }
    return bestList;
  }

  function chooseBotMove(state, difficulty) {
    const moves = legalMoves(state);
    if (!moves.length) return -1;
    if (moves.length === 1) return moves[0];

    const me = state.turn;
    const opp = me === 1 ? 2 : 1;
    const level = difficulty || 'unbeatable';

    // Immediate win check
    const myWins = findImmediateWins(state, me);
    if (myWins.length) {
      if (level !== 'easy' || Math.random() < 0.65) {
        return pickRandom(myWins);
      }
    }

    if (level === 'easy') {
      const oppWins = findImmediateWins(state, opp);
      if (oppWins.length && Math.random() < 0.35) {
        return pickRandom(oppWins);
      }
      return pickRandom(moves);
    }

    if (level === 'medium') {
      // Always block immediate opponent wins
      const oppWins = findImmediateWins(state, opp);
      if (oppWins.length) return pickRandom(oppWins);

      // 55% optimal tactical play, 45% playful heuristic/random
      if (Math.random() < 0.55) {
        const best = state.mode === 'infinity'
          ? bestInfinityMoves(state, 4)
          : bestClassicMoves(state);
        return pickRandom(best);
      }
      const prefer = moves.filter(m => m === 4 || m === 0 || m === 2 || m === 6 || m === 8);
      return pickRandom(prefer.length && Math.random() < 0.7 ? prefer : moves);
    }

    // Unbeatable / Hard
    if (state.mode === 'classic') {
      // Instant opening book for empty board to save work and add variety
      if (state.moves === 0) return pickRandom([0, 2, 4, 6, 8]);
      return pickRandom(bestClassicMoves(state));
    } else {
      if (state.moves === 0) return pickRandom([4, 0, 2, 6, 8]);
      return pickRandom(bestInfinityMoves(state, 7));
    }
  }

  const api = {
    LINES,
    createState,
    cloneState,
    findWinner,
    getExpiringCell,
    legalMoves,
    applyMove,
    chooseBotMove,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.TTTEngine = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
