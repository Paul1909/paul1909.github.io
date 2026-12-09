// Background worker: heavy solving and generating, so the page never freezes.
importScripts('solver.js');
const pack = a => a ? Array.from(a) : null;

self.onmessage = e => {
  const { id, cmd, args } = e.data;
  try {
    let out;
    if (cmd === 'solve') {
      const { w, h, rows, cols } = args;
      const r = NG.solve(w, h, rows, cols, { maxNodes: 60000, deadline: Date.now() + (args.ms || 15000) });
      out = { status: r.status, lineSolvable: r.lineSolvable, solution: pack(r.solution), diff: pack(r.diff), logic: pack(r.logic) };
    } else if (cmd === 'generate') {
      const { w, h, level, count, ms } = args;
      const list = [];
      for (let i = 0; i < (count || 1); i++) {
        const r = NG.generate(w, h, level, 0, ms || 10000);
        list.push({ grid: pack(r.grid), unique: r.unique });
        if (count > 1) self.postMessage({ id, progress: (i + 1) / count });
      }
      out = list;
    }
    self.postMessage({ id, ok: true, out });
  } catch (err) {
    self.postMessage({ id, ok: false, error: String(err && err.message || err) });
  }
};
