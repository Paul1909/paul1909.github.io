// Reads a real cube with the camera: one shot per face, then sorts 54 samples into six colours.
const Scan = (() => {
  const $ = s => document.querySelector(s), box = $('#scan'), video = $('#scan video'), cells = $('#aim>div');
  const ORDER = [2, 1, 5, 4, 0, 3];                                  // F R B L U D
  const AROUND = { 2: [0, 1, 3, 4], 1: [0, 5, 3, 2], 5: [0, 4, 3, 1], 4: [0, 2, 3, 5], 0: [5, 1, 2, 4], 3: [2, 1, 5, 4] }; // top right bottom left
  cells.innerHTML = '<i></i>'.repeat(9); $('#dots').innerHTML = ORDER.map(f => `<i style="--c:${INK[f]}"></i>`).join('');
  const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
  let stream = null, step = 0, shots = [], timer = 0, finish = null;

  const lab = ([r, g, b]) => {
    const l = v => (v /= 255) > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92, f = t => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
    r = l(r); g = l(g); b = l(b); const x = f((.4124 * r + .3576 * g + .1805 * b) / .9505), y = f(.2126 * r + .7152 * g + .0722 * b), z = f((.0193 * r + .1192 * g + .9505 * b) / 1.089);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  };
  const far = (p, q) => Math.hypot((p[0] - q[0]) * .45, p[1] - q[1], p[2] - q[2]);
  function sample() {
    const vw = video.videoWidth, vh = video.videoHeight; if (!vw) return null;
    const r = video.getBoundingClientRect(), a = cells.getBoundingClientRect(), k = Math.max(r.width / vw, r.height / vh);
    const sx = vw / 2 + (a.left + a.width / 2 - r.left - r.width / 2) / k, sy = vh / 2 + (a.top + a.height / 2 - r.top - r.height / 2) / k, s = a.width / k;
    cv.width = cv.height = 90; cx.drawImage(video, sx - s / 2, sy - s / 2, s, s, 0, 0, 90, 90);
    const d = cx.getImageData(0, 0, 90, 90).data, out = [];
    for (let R = 0; R < 3; R++) for (let C = 0; C < 3; C++) {
      const ch = [[], [], []]; for (let y = 10; y < 20; y++) for (let x = 10; x < 20; x++) { const i = ((R * 30 + y) * 90 + C * 30 + x) * 4; ch.forEach((v, n) => v.push(d[i + n])); }
      out.push(ch.map(v => v.sort((p, q) => p - q)[50]));             // median shrugs off glare
    }
    return out;
  }
  // Each colour has exactly nine stickers and we know every centre, so match against those.
  function sort(faces) {
    const s = faces.flat().map(lab), ref = [0, 1, 2, 3, 4, 5].map(f => s[f * 9 + 4]), out = Array(54), cost = (i, f) => far(s[i], ref[f]);
    const room = Array(6).fill(8), todo = []; s.forEach((_, i) => { if (i % 9 === 4) out[i] = i / 9 | 0; else todo.push(i); });
    todo.flatMap(i => ref.map((_, f) => [cost(i, f), i, f])).sort((a, b) => a[0] - b[0]).forEach(([, i, f]) => { if (out[i] === undefined && room[f]) { out[i] = f; room[f]--; } });
    for (let again = true, n = 0; again && n < 60; n++) { again = false; for (const i of todo) for (const j of todo) if (out[i] !== out[j] && cost(i, out[j]) + cost(j, out[i]) + 1e-6 < cost(i, out[i]) + cost(j, out[j])) { [out[i], out[j]] = [out[j], out[i]]; again = true; } }
    return out;
  }
  // If the cube was held turned for some shots, look for the one way of turning them that makes a real cube.
  const TURN = [[0, 1, 2, 3, 4, 5, 6, 7, 8], [6, 3, 0, 7, 4, 1, 8, 5, 2], [8, 7, 6, 5, 4, 3, 2, 1, 0], [2, 5, 8, 1, 4, 7, 0, 3, 6]];
  function straighten(c) {
    const ok = x => Cube.check(Cube.letters(x)).ok; if (ok(c)) return c; let hit = null, least = 9;
    for (let k = 1; k < 4096; k++) { const t = [0, 1, 2, 3, 4, 5].map(f => k >> f * 2 & 3), n = t.filter(Boolean).length; if (n >= least) continue; const x = t.flatMap((q, f) => TURN[q].map(j => c[f * 9 + j])); if (ok(x)) { hit = x; least = n; } }
    return hit || c;
  }
  function draw() {
    const f = ORDER[step]; if (f === undefined) return;
    [...$('#dots').children].forEach((d, i) => { d.classList.toggle('done', !!shots[ORDER[i]]); d.classList.toggle('on', i === step); });
    box.querySelectorAll('#aim>b').forEach((b, i) => b.style.setProperty('--c', INK[AROUND[f][i]]));
    [...cells.children].forEach((c, i) => c.style.borderColor = i === 4 ? INK[f] : '');
    $('#shot').setAttribute('aria-label', 'Capture ' + ['white', 'red', 'green', 'yellow', 'orange', 'blue'][f] + ' face');
  }
  function live() { const s = sample(); if (s) [...cells.children].forEach((c, i) => c.style.setProperty('--c', `rgb(${s[i]})`)); }
  function close(result) { clearInterval(timer); stream?.getTracks().forEach(t => t.stop()); stream = null; box.hidden = true; const f = finish; finish = null; f?.(result); }
  $('#shot').onclick = () => { const s = sample(); if (!s) return; navigator.vibrate?.(15); shots[ORDER[step]] = s; step++; if (step < 6) draw(); else close(straighten(sort(shots))); };
  $('#cback').onclick = () => { if (step) { step--; shots[ORDER[step]] = null; draw(); } else history.back(); };
  $('#cx').onclick = () => history.back();
  async function open() {
    if (finish) return null;
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 1280 } }, audio: false });
    video.srcObject = stream; step = 0; shots = []; box.hidden = false; draw(); timer = setInterval(live, 160); video.play().catch(() => {});
    return new Promise(r => finish = r);
  }
  return { open, close, sort, straighten, get on() { return !box.hidden; } };
})();
