// The 3D cube: drawing, camera, arrows and touch. Knows places and colours, not rules.
const INK = ['#f5f5f1', '#d3122a', '#0a9a48', '#ffd208', '#ff6d0a', '#0b52c4']; // U R F D L B
const ACCENT = '#ff2d96', VIOLET = '#6a35e0';
const View = (() => {
  const T = THREE, V = (...a) => new T.Vector3(...a), $c = document.querySelector('#cube'), stage = $c.parentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = new T.WebGLRenderer({ canvas: $c, antialias: true, alpha: true });
  gl.outputColorSpace = T.SRGBColorSpace; gl.toneMapping = T.NoToneMapping;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .1, 100), root = new T.Group(), pivot = new T.Group();
  scene.add(root); root.add(pivot);
  const pm = new T.PMREMGenerator(gl); scene.environment = pm.fromScene(new T.RoomEnvironment(), .04).texture; scene.environmentIntensity = .5;
  const sun = new T.DirectionalLight('#fff', 1.5); sun.position.set(3, 7, 6); scene.add(sun);
  const side = new T.DirectionalLight('#fff', .8); side.position.set(7, 1, 1); scene.add(side);
  const back = new T.DirectionalLight('#fff', .9); back.position.set(-5, -3, -6); scene.add(back);

  // cubies and stickers
  const plastic = new T.MeshPhysicalMaterial({ color: '#131417', roughness: .42, clearcoat: .25 });
  const bodyG = new T.RoundedBoxGeometry(.985, .985, .985, 4, .11);
  const tile = (() => {
    const s = new T.Shape(), h = .4, r = .13;
    s.moveTo(-h + r, -h); s.lineTo(h - r, -h); s.quadraticCurveTo(h, -h, h, -h + r); s.lineTo(h, h - r); s.quadraticCurveTo(h, h, h - r, h);
    s.lineTo(-h + r, h); s.quadraticCurveTo(-h, h, -h, h - r); s.lineTo(-h, -h + r); s.quadraticCurveTo(-h, -h, -h + r, -h);
    return new T.ExtrudeGeometry(s, { depth: .012, bevelEnabled: true, bevelThickness: .022, bevelSize: .028, bevelSegments: 3, curveSegments: 6 });
  })();
  const mat = (color, o = {}) => new T.MeshPhysicalMaterial({ color, roughness: .32, clearcoat: .5, clearcoatRoughness: .2, ...o });
  const mats = INK.map(c => mat(c)), blank = mat('#3a3e44', { roughness: .8, clearcoat: 0 }), dim = mat('#747a82', { roughness: .8, clearcoat: 0 });
  const alarm = new T.MeshBasicMaterial({ color: ACCENT });
  const cubies = Cube.PIECES.map(p => { const g = new T.Group(); g.position.set(...p.p); g.add(new T.Mesh(bodyG, plastic)); g.userData.p = p.p; root.add(g); return g; });
  const zAxis = V(0, 0, 1);
  const tiles = Cube.PLACE.map((o, i) => {
    const m = new T.Mesh(tile, blank), n = V(...o.n);
    m.quaternion.setFromUnitVectors(zAxis, n); m.position.copy(n).multiplyScalar(.485); m.userData.i = i;
    cubies[Cube.pieceAt[i]].add(m); return m;
  });

  // letters over the centres, fixed in space
  const letters = [...Cube.FACES].map((f, k) => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const t = new T.CanvasTexture(c), m = new T.Mesh(new T.PlaneGeometry(.62, .62), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
    const draw = () => { x.clearRect(0, 0, 128, 128); x.fillStyle = '#fff'; x.font = '700 104px Rubik, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(f, 64, 72); t.needsUpdate = true; };
    draw(); document.fonts?.load('700 104px Rubik').then(() => { draw(); dirty = true; }).catch(() => {});
    const o = Cube.PLACE[k * 9 + 4]; m.position.set(...o.n).multiplyScalar(1.535);
    if (f === 'U') m.rotation.x = -Math.PI / 2; else if (f === 'D') m.rotation.x = Math.PI / 2;
    else m.rotation.y = { F: 0, R: Math.PI / 2, B: Math.PI, L: -Math.PI / 2 }[f];
    root.add(m); return m;
  });
  let showLetters = true;

  // soft shadow on the table
  const shade = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), g = x.createRadialGradient(128, 128, 20, 128, 128, 126);
    g.addColorStop(0, 'rgba(20,24,34,.5)'); g.addColorStop(.5, 'rgba(20,24,34,.2)'); g.addColorStop(1, 'rgba(20,24,34,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    const m = new T.Mesh(new T.PlaneGeometry(6.6, 6.6), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c), transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.y = -1.95; m.renderOrder = -2; scene.add(m); return m;
  })();

  let dirty = true, anim = null, spinT = 0;
  function paint(c, glow = []) {
    dirty = true; const bad = new Set(glow.map(i => Cube.pieceAt[i])); cubies.forEach((g, k) => g.children[0].material = bad.has(k) ? alarm : plastic);
    tiles.forEach((m, i) => m.material = c[i] === 'dim' ? dim : c[i] < 0 ? blank : mats[c[i]]);
    letters.forEach((m, k) => { const v = c[k * 9 + 4]; m.material.color.set([0, 3, 4].includes(v) ? '#15161a' : '#ffffff'); });
  }

  // ---- turning ----
  const axisV = [V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)];
  function grab(axis, layers) { cubies.forEach(g => { if (layers.includes(g.userData.p[axis])) pivot.add(g); }); if (layers.includes(0)) letters.forEach(m => m.visible = false); }
  function release() { [...pivot.children].forEach(g => root.add(g)); pivot.quaternion.identity(); letters.forEach(m => m.visible = showLetters); dirty = true; }
  const setAngle = (axis, a) => { pivot.quaternion.setFromAxisAngle(axisV[axis], a); dirty = true; };
  // Resolves true at the end of the turn; false if something else took over. The caller repaints.
  function sweep(axis, layers, from, to, ms, held) {
    cancel(!held); if (!held) grab(axis, layers);
    return new Promise(done => { anim = { axis, from, to, ms, t: 0, done }; dirty = true; });
  }
  const turn = (name, ms = 220) => { const m = Cube.move(name); return sweep(m.axis, m.layers, 0, m.turns * Math.PI / 2, ms * (Math.abs(m.turns) > 1 ? 1.4 : 1)); };
  function cancel(drop = true) { if (anim) { const a = anim; anim = null; a.done(false); } if (drop && pivot.children.length) release(); }

  // ---- arrows ----
  const marks = new T.Group(); root.add(marks);
  const clear = g => { g.traverse(o => o.geometry?.dispose()); g.clear(); dirty = true; };
  const pen = c => [new T.MeshBasicMaterial({ color: c }), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .22, depthTest: false, depthWrite: false })];
  const pens = { a: pen(ACCENT), v: pen(VIOLET) };
  function put(geo, pos, quat, p, into) { pens[p].forEach((m, k) => { const o = new T.Mesh(geo, m); if (pos) o.position.copy(pos); if (quat) o.quaternion.copy(quat); o.renderOrder = k ? 3 : 2; into.add(o); }); }
  function head(at, dir, size, p, into) { put(new T.ConeGeometry(size, size * 2.1, 20), at.clone().addScaledVector(dir, size * .7), new T.Quaternion().setFromUnitVectors(V(0, 1, 0), dir), p, into); }
  // ring arrow around the layer about to turn
  function arrow(name) {
    clear(marks); if (!name) return;
    const m = Cube.move(name), g = new T.Group(), sgn = Math.sign(m.turns), twice = Math.abs(m.turns) > 1;
    const off = m.layers.reduce((a, b) => a + b, 0) / m.layers.length, R = 2.32, n = 3, span = 1.45;
    const pt = a => V(Math.cos(a) * R, Math.sin(a) * R, 0);
    for (let k = 0; k < n; k++) {
      const a0 = k * Math.PI * 2 / n + .55, pts = []; for (let j = 0; j <= 16; j++) pts.push(pt((a0 + span * j / 16) * sgn));
      put(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 24, .065, 8), null, null, 'a', g);
      for (const q of twice ? [span, span - .32] : [span]) { const e = (a0 + q) * sgn; head(pt(e), V(-Math.sin(e), Math.cos(e), 0).multiplyScalar(sgn), .2, 'a', g); }
    }
    g.quaternion.setFromUnitVectors(zAxis, axisV[m.axis]); g.position.copy(axisV[m.axis]).multiplyScalar(off); marks.add(g);
  }
  // where pieces travel when a whole sequence runs
  function effect(e) {
    clear(marks); if (!e || e.touched.size > 8) return;
    const P = Cube.PIECES, out = k => { const v = V(...P[k].p); return v.multiplyScalar(P[k].kind === 'corner' ? 1.56 : 1.62); };
    const arc = (a, b, both, p) => {
      const mid = a.clone().add(b).multiplyScalar(.5); if (mid.length() < .3) mid.set(0, 1, .4);
      const ctl = mid.normalize().multiplyScalar(Math.max(a.length(), b.length()) * 1.32), full = new T.QuadraticBezierCurve3(a, ctl, b);
      const cut = []; for (let i = 0; i <= 20; i++) cut.push(full.getPoint((both ? .13 : .07) + (.87 - (both ? .13 : .07)) * i / 20));
      const c = new T.CatmullRomCurve3(cut); put(new T.TubeGeometry(c, 28, .05, 8), null, null, p, marks);
      head(c.getPoint(1), c.getTangent(1), .15, p, marks); if (both) head(c.getPoint(0), c.getTangent(0).negate(), .15, p, marks);
    };
    for (const c of e.cycles) { const p = P[c[0]].kind === 'corner' ? 'a' : 'v'; if (c.length === 2) arc(out(c[0]), out(c[1]), true, p); else c.forEach((k, i) => arc(out(k), out(c[(i + 1) % c.length]), false, p)); }
    for (const k of e.spot) {
      const d = V(...P[k].p).normalize(), q = new T.Quaternion().setFromUnitVectors(zAxis, d), at = out(k).multiplyScalar(1.03), pts = [];
      for (let j = 0; j <= 18; j++) { const a = j / 18 * 4.9; pts.push(V(Math.cos(a) * .4, Math.sin(a) * .4, 0).applyQuaternion(q).add(at)); }
      const c = new T.CatmullRomCurve3(pts), p = P[k].kind === 'corner' ? 'a' : 'v'; put(new T.TubeGeometry(c, 30, .05, 8), null, null, p, marks); head(c.getPoint(1), c.getTangent(1), .14, p, marks);
    }
  }

  // ---- camera ----
  const HOME = [.6, .5]; let th = HOME[0], ph = HOME[1], goal = null, vt = 0, vp = 0, dist = 11;
  function look(t = HOME[0], p = HOME[1]) { while (t - th > Math.PI) t -= 2 * Math.PI; while (t - th < -Math.PI) t += 2 * Math.PI; goal = [t, p]; vt = vp = 0; dirty = true; }
  const SIDE = { F: [.42, .42], R: [Math.PI / 2 + .3, .42], B: [Math.PI + .42, .42], L: [-Math.PI / 2 + .3, .42], U: [.28, 1.08], D: [.28, -1.08] };
  const lookAt = f => look(...SIDE[f]);
  function size() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    gl.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); gl.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    const half = Math.tan(cam.fov * Math.PI / 360); dist = 2.82 / Math.sin(Math.atan(half * Math.min(1, w / h))); dirty = true;
  }
  new ResizeObserver(size).observe(stage);

  // ---- confetti ----
  const N = 130, bits = new T.InstancedMesh(new T.PlaneGeometry(.2, .2), new T.MeshBasicMaterial({ side: T.DoubleSide }), N); bits.visible = false; bits.frustumCulled = false; scene.add(bits);
  let party = null; const mx = new T.Matrix4(), eu = new T.Euler(), qu = new T.Quaternion(), one = V(1, 1, 1);
  function cheer() {
    if (calm) return; spinT = 1;
    party = { t: 0, b: Array.from({ length: N }, (_, i) => { bits.setColorAt(i, new T.Color(INK[i % 6])); const a = Math.random() * 6.28, s = 2 + Math.random() * 4; return { p: V(0, 0, 0), v: V(Math.cos(a) * s, 3 + Math.random() * 6, Math.sin(a) * s), r: Math.random() * 6, w: 3 + Math.random() * 8 }; }) };
    bits.instanceColor.needsUpdate = true; bits.visible = true;
  }

  // ---- frame ----
  let last = 0; const ticks = [];
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, .05); last = now; ticks.forEach(f => f(dt));
    if (anim) {
      const a = anim; a.t += dt * 1000; const k = Math.min(1, a.t / Math.max(1, a.ms)), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
      setAngle(a.axis, a.from + (a.to - a.from) * e);
      if (k >= 1) { anim = null; release(); a.done(true); }
    }
    if (goal) { const k = calm ? 1 : 1 - Math.exp(-dt * 8); th += (goal[0] - th) * k; ph += (goal[1] - ph) * k; if (Math.abs(goal[0] - th) + Math.abs(goal[1] - ph) < .002) goal = null; dirty = true; }
    else if (Math.abs(vt) + Math.abs(vp) > .01) { th += vt * dt; ph = Math.max(-1.45, Math.min(1.45, ph + vp * dt)); const k = Math.exp(-dt * 5); vt *= k; vp *= k; dirty = true; }
    if (spinT > 0) { spinT = Math.max(0, spinT - dt / 1.3); root.rotation.y = (1 - (1 - spinT) ** 3) * -Math.PI * 2; if (!spinT) root.rotation.y = 0; dirty = true; }
    if (party) {
      party.t += dt; party.b.forEach((b, i) => { b.v.y -= 9 * dt; b.p.addScaledVector(b.v, dt); b.r += b.w * dt; bits.setMatrixAt(i, mx.compose(b.p, qu.setFromEuler(eu.set(b.r, b.r * .7, 0)), one)); });
      bits.instanceMatrix.needsUpdate = true; dirty = true; if (party.t > 2.6) { party = null; bits.visible = false; }
    }
    if (!dirty) return; dirty = false;
    cam.position.set(Math.sin(th) * Math.cos(ph), Math.sin(ph), Math.cos(th) * Math.cos(ph)).multiplyScalar(dist); cam.lookAt(0, 0, 0);
    shade.material.opacity = Math.max(0, Math.min(1, ph * 2.4 + .3)); gl.render(scene, cam);
  }

  // ---- touch ----
  const ray = new T.Raycaster(), on = { tap: null, twist: null, canTwist: () => false };
  const ndc = e => { const r = $c.getBoundingClientRect(); return new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); };
  function pick(e) { cam.updateMatrixWorld(); ray.setFromCamera(ndc(e), cam); const h = ray.intersectObjects(cubies, true)[0]; if (!h) return -1; if (h.object.userData.i !== undefined) return h.object.userData.i;
    const n = h.face.normal, p = h.object.parent.userData.p; let b = -1, d = .8; Cube.PLACE.forEach((o, i) => { if (o.p.join() === p.join()) { const v = o.n[0] * n.x + o.n[1] * n.y + o.n[2] * n.z; if (v > d) { d = v; b = i; } } }); return b; }
  const px = v => { const r = $c.getBoundingClientRect(), q = v.clone().project(cam); return new T.Vector2((q.x + 1) / 2 * r.width, (1 - q.y) / 2 * r.height); };
  let d = null;
  $c.addEventListener('pointerdown', e => {
    if (d) return; $c.setPointerCapture(e.pointerId); vt = vp = 0; goal = null;
    d = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, i: pick(e), mode: null, t: performance.now() };
  });
  $c.addEventListener('pointermove', e => {
    if (!d || e.pointerId !== d.id) return; const dx = e.clientX - d.x, dy = e.clientY - d.y, now = performance.now();
    if (!d.mode) {
      if (Math.hypot(dx, dy) < 9) return;
      if (d.i >= 0 && !anim && on.canTwist()) {
        const { p, n } = Cube.PLACE[d.i], P = V(...p).addScaledVector(V(...n), .5), N3 = V(...n); let best = null;
        for (const t of axisV) if (Math.abs(t.dot(N3)) < .5) { const s = px(P.clone().add(t)).sub(px(P)), l = s.length() || 1, k = (dx * s.x + dy * s.y) / l; if (!best || Math.abs(k) > Math.abs(best.k)) best = { t, s, l, k }; }
        const a = N3.clone().cross(best.t), axis = [a.x, a.y, a.z].findIndex(v => Math.abs(v) > .5), sg = [a.x, a.y, a.z][axis];
        d.mode = 'twist'; d.axis = axis; d.layer = p[axis]; d.f = (x, y) => sg * (x * best.s.x + y * best.s.y) / best.l / best.l / 1.2; grab(axis, [d.layer]);
        d.x = e.clientX; d.y = e.clientY; d.a = 0; d.v = 0;
      } else d.mode = 'orbit';
    }
    const mx = e.clientX - d.lx, my = e.clientY - d.ly, s = Math.max((now - d.t) / 1000, .004); d.lx = e.clientX; d.ly = e.clientY; d.t = now;
    if (d.mode === 'orbit') { const k = 5.2 / Math.min($c.clientWidth, $c.clientHeight); th -= mx * k; ph = Math.max(-1.45, Math.min(1.45, ph + my * k)); vt = vt * .5 - mx * k / s * .5; vp = vp * .5 + my * k / s * .5; dirty = true; }
    else { const a = d.f(e.clientX - d.x, e.clientY - d.y); d.v = d.v * .5 + (a - d.a) / s * .5; d.a = a; setAngle(d.axis, a); }
  });
  const up = async e => {
    if (!d || e.pointerId !== d.id) return; const g = d; d = null; const idle = performance.now() - g.t > 90; if (idle) vt = vp = 0;
    if (!g.mode) { if (e.type === 'pointerup' && g.i >= 0) on.tap?.(g.i); return; }
    if (g.mode !== 'twist') return;
    if (!pivot.children.length) return;
    let q = Math.round((g.a + Math.sign(g.a) * .28 + (idle ? 0 : Math.max(-.7, Math.min(.7, g.v * .12)))) / (Math.PI / 2)); if (e.type === 'pointercancel') q = 0;
    const done = sweep(g.axis, [g.layer], g.a, q * Math.PI / 2, 110, true); on.twist?.(Cube.nameOf(g.axis, g.layer, q), done);
  };
  $c.addEventListener('pointerup', up); $c.addEventListener('pointercancel', up);

  size(); requestAnimationFrame(frame);
  const still = () => { spinT = 0; root.rotation.y = 0; party = null; bits.visible = false; dirty = true; };
  return { paint, turn, cancel, still, arrow, effect, look, lookAt, cheer, on, ticks, setLetters(v) { showLetters = v; letters.forEach(m => m.visible = v); dirty = true; }, get busy() { return !!anim || pivot.children.length > 0; }, px, V };
})();
