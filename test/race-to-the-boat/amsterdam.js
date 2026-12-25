/* ==========================================================================
   amsterdam.js: the course of Race to the Plane.
   De Gooyer windmill → canal belt → flower market → Magere Brug → Schiphol,
   then up the steps and off. Same units as race.js, which passes its building
   blocks in as `k`. Everything here is drawn in code.
   ========================================================================== */
export const TEXT = {
  "r.story": { en: "{a} and {b} have a plane to catch! It's 23:50 on New Year's Eve and their flight leaves Schiphol at midnight. Run across Amsterdam, and mind the bikes!" },
  "r.hStomp": { en: "stomp on pigeons, cheeses and bikes" },
  "r.hLangos": { en: "an oliebol gives an extra heart" },
  "r.flag": { en: "🚩 Flag! +{n} 🧇" },
  "r.best": { en: "Record: {n} stroopwafels 🧇" },
  "r.winH": { en: "Gelukkig Nieuwjaar! 🎆" },
  "r.winT": { en: "{a} and {b} caught the flight with {m} min {s} s to spare and {c} stroopwafels in hand." },
  "r.overT": { en: "Amsterdam bikes don't brake. Try again — tip: gift boxes sometimes hide an oliebol." },
  "r.sec0": { en: "De Gooyer Windmill" }, "r.sec1": { en: "Canal Belt" },
  "r.sec2": { en: "Flower Market" }, "r.sec3": { en: "Skinny Bridge" },
  "r.sec4": { en: "Schiphol Airport" },
};
export const LOOK = {
  icons: ["🌬️", "🚲", "🌷", "🌉", "✈️"], cake: "🧇", life: "🧆", year: "Gelukkig<br>Nieuwjaar", best: "race-best-amsterdam",
  sky: [[0, "#04122b"], [0.35, "#0f3260"], [0.56, "#3d5f92"], [0.7, "#c07f6a"], [1, "#f4ad6c"]], fog: 0x34507e, water: 0x17506b,
  sides: ["#86503f", "#9a5443", "#a9714c", "#a3a7b4", "#7a86ab"], tram: [0xf4f7ff, 0x2458b8, 0x16305f], flag: [0xae1c28, 0xffffff, 0x21468b], carpet: 0xff7a1a,
};

export function amsterdam(k) {
  const { THREE, G, M, glow, mesh, bake, canvasTex, sign, prop, R, world, facing, lamp, tree, put, garland, stone, white, darkM, wood, red, goldM, copper } = k;
  const ORANGE = M(0xff7a1a, { roughness: 0.45 }), CREAM = M(0xfff6e2, { roughness: 0.5 }), TULIPS = [0xe8274b, 0xffc21f, 0xff7eb6, 0x9b4dd6, 0xff7a1a, 0xfff6ea].map((c) => M(c, { roughness: 0.45 })), LEAF = M(0x2f9a55);
  const wb = M(0xf6f8ff, { roughness: 0.55 });
  const turning = [];
  // a bar between two points of a group
  function bar(g, m, a, b, r = 0.05, shadow = true) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), o = mesh(g, G.cyl, m, 0, 0, 0, r, A.distanceTo(B), r, shadow);
    o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); return o;
  }
  // build once, merge, then hand out copies that share the geometry
  const proto = (make) => { let p; return () => { if (!p) { p = new THREE.Group(); make(p); bake(p); } return p.clone(); }; };

  /* ---------------------------------------------------- canal houses */
  const E = 0.8, half = {
    step: [[0.5, E], [0.38, E], [0.38, 0.85], [0.27, 0.85], [0.27, 0.9], [0.17, 0.9], [0.17, 0.95], [0.08, 0.95], [0.08, 1]],
    neck: [[0.5, E], [0.42, 0.805], [0.3, 0.83], [0.22, 0.87], [0.2, 0.95], [0.24, 0.955], [0.0, 1]],
    bell: [[0.5, E], [0.46, 0.83], [0.36, 0.85], [0.26, 0.88], [0.2, 0.93], [0.17, 0.965], [0.1, 0.99], [0, 1]],
    spout: [[0.5, E], [0.12, 0.955], [0.12, 1]],
    flat: [[0.5, 0.9], [0.5, 0.94]],
  };
  const outline = (t) => { const h = half[t]; return [[-0.5, 0], [0.5, 0], ...h, ...h.slice().reverse().filter(([x]) => x > 0).map(([x, y]) => [-x, y])]; };
  const fronts = {};
  function front(type) {
    if (fronts[type]) return fronts[type];
    const s = new THREE.Shape(); outline(type).forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
    const g = new THREE.ShapeGeometry(s), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) + 0.5, p.getY(i));
    return (fronts[type] = g);
  }
  const KINDS = [["step", "#a2452f", "#f6efe0"], ["neck", "#3f3a44", "#f6efe0"], ["bell", "#b9694a", "#fff6e6"], ["flat", "#6d2f2b", "#f1e6d0"], ["spout", "#8a6a4c", "#f6efe0"], ["neck", "#7f3a30", "#fff6e6"], ["step", "#50606e", "#f6efe0"], ["bell", "#d8c49c", "#ffffff"]];
  const SKIN = KINDS.map(([type, wall, trim], n) => {
    const W = 384, H = 1024, wins = []; let q = n * 31 + 5; const r = () => (q = (q * 48271) % 2147483647) / 2147483647;
    for (let f = 0; f < 4; f++) for (let c = 0; c < 3; c++) wins.push([38 + c * 113, H - 372 - f * 158, 82, 112 - f * 8, r() < 0.62, r()]);
    wins.push([158, H - 905, 68, 66, n % 2 === 0, 0.5]);
    const trace = (g) => { g.beginPath(); outline(type).forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"]((x + 0.5) * W, H - y * H)); g.closePath(); };
    const map = canvasTex(W, H, (g) => {
      g.fillStyle = wall; g.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y += 12) { g.fillStyle = "rgba(0,0,0,.16)"; g.fillRect(0, y, W, 2); for (let x = (y / 12 % 2) * 14; x < W; x += 28) { g.fillRect(x, y, 2, 12); if (r() < 0.3) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,.07)" : "rgba(0,0,0,.09)"; g.fillRect(x + 2, y + 2, 26, 10); g.fillStyle = "rgba(0,0,0,.16)"; } } }
      if (type === "flat") { g.fillStyle = trim; g.fillRect(0, H * 0.06, W, 44); g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(0, H * 0.06 + 44, W, 9); g.fillStyle = trim; for (let x = 12; x < W; x += 40) g.fillRect(x, H * 0.06 + 44, 16, 24); }
      for (const [x, y, w, h, lit, v] of wins) {
        g.fillStyle = trim; g.fillRect(x - 9, y - 9, w + 18, h + 18); g.fillRect(x - 14, y + h + 6, w + 28, 9); const s = g.createLinearGradient(0, y, 0, y + h); if (lit) { s.addColorStop(0, "#ffe2a0"); s.addColorStop(1, "#f2a64a"); } else { s.addColorStop(0, "#5b7096"); s.addColorStop(1, "#24304c"); } g.fillStyle = s; g.fillRect(x, y, w, h);
        if (lit && v > 0.6) { g.fillStyle = "rgba(200,60,60,.55)"; g.fillRect(x, y, 14, h); g.fillRect(x + w - 14, y, 14, h); }
        g.fillStyle = trim; g.fillRect(x + w / 2 - 3, y, 6, h); g.fillRect(x, y + h * 0.4, w, 6);
      }
      g.fillStyle = trim; g.fillRect(0, H - 224, W, 12); g.fillRect(40, H - 196, 84, 196); g.fillRect(150, H - 196, 200, 130); g.fillStyle = ["#1f5b45", "#16305f", "#7c1f2b", "#2b2b33"][n % 4]; g.fillRect(50, H - 160, 64, 160); g.fillStyle = "#ffd48a"; g.fillRect(50, H - 188, 64, 22); g.fillRect(160, H - 186, 180, 110); g.fillStyle = trim; g.fillRect(246, H - 186, 8, 110); g.fillStyle = "#f2c14e"; g.fillRect(100, H - 84, 7, 7);
      trace(g); g.strokeStyle = trim; g.lineWidth = 26; g.lineJoin = "round"; g.stroke();
    });
    const lit = canvasTex(W, H, (g) => { g.fillStyle = "#000"; g.fillRect(0, 0, W, H); g.fillStyle = "#e89a48"; for (const [x, y, w, h, on] of wins) if (on) { g.fillRect(x, y, w / 2 - 3, h); g.fillRect(x + w / 2 + 3, y, w / 2 - 3, h); } g.fillRect(50, H - 188, 64, 22); g.fillRect(160, H - 186, 180, 110); });
    return { type, wall: M(new THREE.Color(wall).getHex()), skin: new THREE.MeshStandardMaterial({ map, emissiveMap: lit, emissive: 0xffffff, emissiveIntensity: 0.95, roughness: 0.9 }) };
  });
  const roofGeo = (() => { const s = new THREE.Shape(); s.moveTo(-0.5, 0); s.lineTo(0.5, 0); s.lineTo(0, 1); return new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }).translate(0, 0, -1); })();
  function canalHouse(parent, w, h, n) {        // faces +z, stands on y = 0
    const { type, wall, skin } = SKIN[n % SKIN.length]; mesh(parent, front(type), skin, 0, 0, 0, w, h, 1);
    mesh(parent, G.box, wall, 0, h * E / 2, -2.55, w - 0.06, h * E, 5); if (type !== "flat") mesh(parent, roofGeo, M(0x4a3038), 0, h * E - 0.02, -0.08, w, h * 0.15, 5);
    const top = { step: [0.2, 1], neck: [0.12, 0.985], bell: [0.2, 0.99], spout: [0.26, 1], flat: [1.04, 0.94] }[type]; mesh(parent, G.rbox, white, 0, h * top[1] + 0.03, -0.1, w * top[0], 0.2, 0.5);
    if (type === "step") for (const [x, y, q] of [[0.44, E, 0.12], [0.325, 0.85, 0.11], [0.22, 0.9, 0.1], [0.125, 0.95, 0.09]]) for (const s of [-1, 1]) mesh(parent, G.rbox, white, s * x * w, y * h + 0.03, -0.1, q * w, 0.16, 0.5);
    mesh(parent, G.rbox, darkM, 0, h * 0.925, 0.5, 0.16, 0.18, 1.1); mesh(parent, G.low, darkM, 0, h * 0.925 - 0.22, 0.95, 0.08, 0.14, 0.08, false);      // the hoisting beam
    mesh(parent, G.rbox, stone, -w * 0.286, 0.16, 0.4, w * 0.26, 0.32, 0.8);
  }
  function row_(d0, d1, x = -13.6) { let d = d0, n = Math.abs(Math.round(d0)); while (d < d1 - 3) { const w = 3.5 + R() * 1.1; canalHouse(facing(x, -0.5, d + w / 2), w, 9.4 + R() * 2.8, n += 1 + Math.floor(R() * 3)); d += w + 0.05; } }

  /* ------------------------------------------------------ small things */
  function bikeOn(g, color, x = 0, y = 0, z = 0) {        // side view in the x-y plane, 1.9 long
    const c = M(color, { roughness: 0.35 }), P = (a, b) => [x + a, y + b, z];
    for (const s of [-0.58, 0.58]) { mesh(g, wheel, darkM, x + s, y + 0.36, z, 0.36, 0.36, 0.36); for (let i = 0; i < 3; i++) { const a = i * 1.047; bar(g, M(0xd8e2f8), P(s - Math.cos(a) * 0.34, 0.36 - Math.sin(a) * 0.34), P(s + Math.cos(a) * 0.34, 0.36 + Math.sin(a) * 0.34), 0.012, false); } }
    for (const [a, b] of [[[-0.58, 0.36], [-0.05, 0.34]], [[-0.05, 0.34], [-0.2, 0.86]], [[-0.58, 0.36], [-0.18, 0.76]], [[-0.05, 0.34], [0.42, 0.8]], [[-0.18, 0.76], [0.4, 0.86]], [[0.58, 0.36], [0.38, 1.02]]]) bar(g, c, P(...a), P(...b), 0.038);
    mesh(g, G.rbox, M(0x6a3d22), x - 0.22, y + 0.92, z, 0.34, 0.1, 0.2); bar(g, darkM, [x + 0.36, y + 1.04, z - 0.24], [x + 0.36, y + 1.04, z + 0.24], 0.03); mesh(g, G.low, glow(0xfff0b8, 4), x + 0.56, y + 0.84, z, 0.08, 0.08, 0.08, false); mesh(g, G.low, glow(0xff3344, 3), x - 0.92, y + 0.6, z, 0.05, 0.05, 0.05, false);
  }
  const wheel = new THREE.TorusGeometry(1, 0.13, 7, 24);
  const parked = (d, n = 1, x = -5.75) => { for (let i = 0; i < n; i++) { const g = facing(x + (i % 2) * 0.25, -0.42, d + i * 1.5); g.rotation.x = 0; bikeOn(g, [0x2458b8, 0xff7a1a, 0x2fa566, 0xe8274b, 0x222a3c][(Math.round(d) + i) % 5]); } };
  function tulips(parent, x, y, z, w, dep, c, n = 12) { for (let i = 0; i < n; i++) { const a = x + (R() - 0.5) * w, b = z + (R() - 0.5) * dep, h = 0.3 + R() * 0.16; mesh(parent, G.box, LEAF, a, y + h / 2, b, 0.03, h, 0.03, false); mesh(parent, G.low, TULIPS[c % 6], a, y + h + 0.06, b, 0.085, 0.13, 0.085, false); } }
  function planter(d, c, x = -6.3) { const g = facing(x, -0.5, d); mesh(g, G.rbox, wood, 0, 0.25, 0, 1.7, 0.5, 0.7); tulips(g, 0, 0.45, 0, 1.4, 0.45, c, 14); }
  function houseboat(d, c) { const g = facing(-3.9, k.WATER, d); mesh(g, G.rbox, M(c, { roughness: 0.5 }), 0, 0.25, 0, 7, 0.8, 1.9); mesh(g, G.rbox, CREAM, 0, 0.95, -0.1, 5.2, 0.9, 1.5); mesh(g, G.rbox, M(0x3a4250), 0, 1.45, -0.1, 5.5, 0.18, 1.7); for (let i = -2; i <= 2; i++) mesh(g, G.rbox, glow(0xffd48a, 1.5), i * 0.95, 0.98, 0.67, 0.6, 0.42, 0.06, false); }
  function flowerStall(d, n) {
    const g = facing(-7.8, -0.5, d), c = [ORANGE, M(0x2458b8), M(0x2a8a55), red][n % 4]; for (const p of [-2.2, 2.2]) for (const z of [-0.9, 1]) mesh(g, G.rbox, CREAM, p, 1.6, z, 0.14, 3.2, 0.14); mesh(g, G.box, glow(0xffb455, 0.85), 0, 1.9, -0.95, 4.4, 2.2, 0.06, false);
    for (let i = 0; i < 8; i++) { const m = i % 2 ? CREAM : c; mesh(g, G.rbox, m, -2.1 + i * 0.6, 3.35, 0.6, 0.6, 0.14, 2.5).rotation.x = 0.3; mesh(g, G.sph, m, -2.1 + i * 0.6, 2.95, 1.78, 0.3, 0.2, 0.06, false); }
    for (let t = 0; t < 3; t++) { const y = 1.25 - t * 0.42, z = -0.1 + t * 0.6; mesh(g, G.rbox, wood, 0, y - 0.25, z, 4.2, 0.4, 0.56); for (let i = 0; i < 5; i++) { if (n % 4 === 3) { cheeseWheel(g, -1.7 + i * 0.85, y + 0.1, z, 0.34, 0.34); mesh(g, G.cyl, (i + t) % 2 ? red : CREAM, -1.7 + i * 0.85, y + 0.1, z, 0.343, 0.1, 0.343, false); continue; } if (n % 4 === 2) { const o = oliebol(); o.position.set(-1.7 + i * 0.85, y, z); o.scale.setScalar(0.62); g.add(o); continue; } mesh(g, G.cyl, M(0x8fa6c4, { metalness: 0.5, roughness: 0.35 }), -1.7 + i * 0.85, y + 0.08, z, 0.26, 0.32, 0.26, false); tulips(g, -1.7 + i * 0.85, y + 0.14, z, 0.4, 0.34, i + t + n, 6); } }
    const b = prop("bear" + (4 + n % 3)); b.position.set(0.4, 1.75, -0.55); b.scale.setScalar(0.9); g.add(b); for (let i = 0; i < 6; i++) mesh(g, G.low, glow(k.LIGHTS[i % 4], 2.8), -1.9 + i * 0.76, 2.72, 1.85, 0.09, 0.11, 0.09, false);
    sign(g, ["TULPEN", "BLOEMEN", "OLIEBOLLEN", "KAAS"][n % 4], 3.2, 0.72, 0, 4.25, 0.9, ["#8a2f0a", "#13204a", "#5a2413", "#6b4a00"][n % 4], "#ffe3a0");
  }
  const clogs = (d) => { const g = facing(-7.6, -0.5, d); for (const s of [-1, 1]) { mesh(g, G.sph, M(0xffc21f, { roughness: 0.35 }), 0.1, 0.42, s * 0.55, 1.35, 0.46, 0.46); mesh(g, G.sph, M(0xffc21f, { roughness: 0.35 }), 1.25, 0.62, s * 0.55, 0.34, 0.4, 0.3); mesh(g, G.sph, M(0x5a3a12), -0.5, 0.76, s * 0.55, 0.62, 0.2, 0.32, false); mesh(g, G.sph, red, 0.75, 0.78, s * 0.55, 0.22, 0.12, 0.2, false); } };
  const cheeseTex = canvasTex(256, 256, (g) => { g.fillStyle = "#ffc93c"; g.fillRect(0, 0, 256, 256); g.fillStyle = "#e29a1c"; for (const [x, y, r] of [[60, 80, 12], [190, 60, 9], [205, 180, 13], [70, 195, 9]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.fillStyle = "#c8202f"; g.beginPath(); g.arc(128, 128, 66, 0, 7); g.fill(); g.strokeStyle = "#fff4e0"; g.lineWidth = 6; g.stroke(); g.fillStyle = "#fff4e0"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 36px 'Baloo 2',sans-serif"; g.fillText("GOUDA", 128, 132); });
  const cheeseSide = M(0xffbf2e, { roughness: 0.4 }), cheeseFace = new THREE.MeshStandardMaterial({ map: cheeseTex, roughness: 0.45 });
  const wheelGeo = new THREE.SphereGeometry(1, 28, 14); { const p = wheelGeo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, Math.sign(p.getY(i)) * Math.min(1, Math.abs(p.getY(i)) * 1.5)); wheelGeo.computeVertexNormals(); }
  function cheeseWheel(g, x, y, z, r, th) { mesh(g, wheelGeo, cheeseSide, x, y, z, r, th / 2, r); }     // axis = y

  /* ------------------------------------------- things that move or are eaten */
  const waffleM = new THREE.MeshStandardMaterial({ roughness: 0.55, map: canvasTex(128, 128, (g) => { g.fillStyle = "#d98f3e"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#a35f1e"; for (let i = 0; i < 128; i += 16) { g.fillRect(i, 0, 5, 128); g.fillRect(0, i, 128, 5); } g.fillStyle = "rgba(255,230,170,.35)"; for (let i = 5; i < 128; i += 16) for (let j = 5; j < 128; j += 16) g.fillRect(i, j, 11, 3); }) });
  const waffle = proto((g) => { for (const s of [-1, 1]) mesh(g, G.cyl, waffleM, 0, 0, s * 0.055, 0.36, 0.07, 0.36).rotation.x = Math.PI / 2; mesh(g, G.cyl, M(0x7a3a0c, { roughness: 0.2 }), 0, 0, 0, 0.375, 0.06, 0.375, false).rotation.x = Math.PI / 2; });
  const oliebol = proto((g) => { for (const [x, y, z, r] of [[-0.24, 0.1, 0, 0.29], [0.24, 0.1, 0.03, 0.28], [0, 0.4, 0, 0.3]]) { mesh(g, G.sph, M(0xa9601f, { roughness: 0.7 }), x, y, z, r, r * 0.92, r); mesh(g, G.dome, M(0xfff8ee, { roughness: 1 }), x, y + 0.05, z, r * 0.9, r * 0.92, r * 0.9, false); for (let i = 0; i < 4; i++) mesh(g, G.low, M(0x4a2412), x + Math.cos(i * 1.7) * r * 0.86, y - 0.02, z + Math.sin(i * 1.7) * r * 0.86, 0.045, 0.045, 0.045, false); } });
  const cheeseBall = proto((g) => { const w = new THREE.Group(); w.rotation.z = Math.PI / 2; g.add(w); cheeseWheel(w, 0, 0, 0, 0.44, 0.6); for (const s of [-1, 1]) { const f = mesh(w, new THREE.CircleGeometry(0.36, 28), cheeseFace, 0, s * 0.304, 0, 1, 1, 1, false); f.rotation.x = -s * Math.PI / 2; } });
  const cheeseEyes = proto((g) => { for (const s of [-1, 1]) { mesh(g, G.sph, M(0xffffff, { roughness: 0.2 }), s * 0.14, 0.62, 0.36, 0.13, 0.15, 0.1); mesh(g, G.sph, M(0x140b08, { roughness: 0.15 }), s * 0.13, 0.61, 0.43, 0.075, 0.09, 0.055, false); mesh(g, G.low, glow(0xffffff, 1.4), s * 0.13 + 0.03, 0.65, 0.48, 0.022, 0.026, 0.014, false); const b = mesh(g, G.rbox, M(0x7a4a00), s * 0.15, 0.79, 0.4, 0.24, 0.05, 0.07, false); b.rotation.z = s * 0.4; } });
  const bikeProto = proto((g) => { const q = new THREE.Group(); q.rotation.y = -Math.PI / 2; g.add(q); bikeOn(q, 0xff7a1a); mesh(q, G.rbox, M(0xb98a4a), 0.72, 0.78, 0, 0.34, 0.26, 0.36); for (const [x, z, c] of [[0.66, 0.08, 0], [0.76, -0.08, 2], [0.8, 0.09, 1]]) mesh(q, G.low, TULIPS[c], x, 1.0, z, 0.075, 0.11, 0.075, false); });
  const make = {
    cake: () => waffle(), life: () => { const g = oliebol(); g.scale.setScalar(0.95); return g; },
    snowball: () => { const g = cheeseEyes(), ball = cheeseBall(); ball.position.y = 0.44; g.add(ball); g.userData = { ball }; return g; },
    bike: (pigeon) => { const g = new THREE.Group(), b = pigeon(); b.scale.setScalar(0.8); b.position.set(0, 0.86, -0.2); g.add(bikeProto(), b); g.userData = { wings: b.userData.wings }; return g; },
    mover: (g, len, mv) => {        // a barge on the water, or a lifting leaf of the bridge
      const lamps = (y) => { for (const s of [-1, 1]) mesh(g, G.low, glow(0xffc24e, 3), 1.24, y, s * len * 0.36, 0.11, 0.11, 0.11, false); };
      if (mv.axis === "y") { mesh(g, G.rbox, CREAM, 0, -0.26, 0, 2.3, 0.42, len); mesh(g, G.rbox, wood, 0, -0.08, 0, 2.2, 0.16, len - 0.06); mesh(g, G.rbox, ORANGE, 1.16, -0.28, 0, 0.06, 0.16, len * 0.92, false); for (const s of [-1, 1]) mesh(g, G.cyl, M(0x59627f, { metalness: 0.6, roughness: 0.35 }), 0, -3, s * len * 0.3, 0.2, 5.4, 0.2); lamps(-0.28); return; }
      const h = mv.y + 2; mesh(g, G.rbox, M(0x2458b8, { roughness: 0.4 }), 0, -0.24 - h / 2, 0, 2.3, h, len); mesh(g, G.rbox, ORANGE, 0, -0.3, 0, 2.42, 0.13, len + 0.1); mesh(g, G.rbox, wood, 0, -0.11, 0, 2.2, 0.2, len - 0.1); lamps(-0.55); for (const s of [-1, 1]) mesh(g, G.cyl, darkM, 1.2, -0.95, s * len * 0.2, 0.24, 0.14, 0.24, false).rotation.z = Math.PI / 2;
    },
  };

  /* --------------------------------------------------------- the course */
  function build() {
    const { section, prom, ground, crate, spring, slab, mover, row, cakes, arc, enemy, sections } = k, deco = () => k.deco();
    function hump(d) {        // an arched canal bridge, 8 long
      [0.45, 0.85, 1.15, 0.85, 0.45].forEach((y, i) => ground(d + [0, 1.4, 2.8, 5.2, 6.6][i], d + [1.4, 2.8, 5.2, 6.6, 8][i], y, 1 + y));
      const g = facing(-2.75, 0, d + 4), pts = []; for (let i = 0; i <= 12; i++) { const a = i / 12; pts.push([-4.2 + a * 8.4, 1 + Math.sin(a * Math.PI) * 1.1, 0]); }
      for (let i = 0; i < 12; i++) { bar(g, darkM, pts[i], pts[i + 1], 0.06); if (i) { mesh(g, G.box, darkM, pts[i][0], pts[i][1] - 0.5, 0, 0.05, 1, 0.05, false); mesh(g, G.low, glow(0xffd48a, 3), pts[i][0], pts[i][1] + 0.12, 0, 0.09, 0.09, 0.09, false); } }
      const front = facing(2.12, -1.6, d + 4); for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14; mesh(front, G.low, glow(0xffd48a, 3), Math.cos(a) * 3.1, Math.sin(a) * 1.75, 0, 0.085, 0.085, 0.085, false); }
    }

    /* 0 · De Gooyer windmill, by the IJ */
    section(0); prom(-30, 57);
    ground(-16, 21.6); cakes(4, 3); row(8.4, "GBG"); enemy("pigeon", 13.6, 1.9); crate(17, 1, "barrel"); crate(18.03, 2, "barrel"); cakes(17, 2, 1.7, 1.03, 1);
    slab(23.4, 26.6, 1.1); slab(28.2, 31.4, 2.1); cakes(24, 3, 1.9, 1); cakes(28.8, 3, 2.9, 1); arc(31.8, 34.6, 2.6, 0.6, 3);
    ground(33.6, 56); enemy("bike", 40.2, 2.3, 0.8); row(37.4, "BGB", 1); row(41, "GG", -1, 2.15); spring(45.4); slab(48, 53, 4.5); cakes(48.6, 4, 5.3, 1.1); row(49.8, "GG", 0, 6.65); enemy("pigeon", 50.6, 2.2, 1.2);
    for (let d = -10; d < 56; d += 10) lamp(d); row_(-14, 12, -15); row_(38, 56, -15); tree(33, -8, 1.2); tree(36, -9.5, 0.9); planter(14, 2); planter(34, 4); parked(4, 3); parked(29.5, 3); clogs(47);
    { const g = facing(-13, -0.5, 24), brick = M(0x9a5443), th = M(0x54402f), oct = new THREE.CylinderGeometry(0.62, 1, 1, 8).toNonIndexed(); oct.computeVertexNormals();     // the windmill
      const oct2 = new THREE.CylinderGeometry(0.93, 1, 1, 8).toNonIndexed(); oct2.computeVertexNormals(); mesh(g, oct2, brick, 0, 2.2, 0, 3.9, 4.4, 3.9); mesh(g, G.cyl, wood, 0, 4.5, 0, 5, 0.22, 5); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832; mesh(g, G.box, wb, Math.cos(a) * 4.85, 5.05, Math.sin(a) * 4.85, 0.09, 0.9, 0.09, false); if (i % 2) mesh(g, G.low, glow(k.LIGHTS[(i >> 1) % 4], 2.8), Math.cos(a) * 4.85, 5.6, Math.sin(a) * 4.85, 0.12, 0.12, 0.12, false); }
      mesh(g, G.ring, wb, 0, 5.45, 0, 4.85, 1, 4.85, false); mesh(g, oct, th, 0, 8.2, 0, 3.3, 7.4, 3.3); mesh(g, G.cyl, wb, 0, 11.85, 0, 2.2, 0.3, 2.2); mesh(g, G.sph, th, 0, 12.4, -0.1, 2.1, 1.7, 2.4); mesh(g, G.rbox, M(0x1f5b45), 0, 1.15, 3.5, 1.5, 2.3, 0.5); for (const [x, y, z] of [[-2, 1.9, 3.12], [2, 1.9, 3.12], [0, 7.2, 2.72], [0, 9.8, 2.05]]) { mesh(g, G.rbox, wb, x, y, z, 0.95, 1.15, 0.2); mesh(g, G.rbox, glow(0xffd48a, 1.7), x, y, z + 0.1, 0.65, 0.85, 0.12, false); }
      mesh(g, G.cyl, darkM, 0, 12.3, 2.9, 0.28, 2, 0.28).rotation.x = Math.PI / 2;
      const s = new THREE.Group(); for (let i = 0; i < 4; i++) { const a = new THREE.Group(); a.rotation.z = i * Math.PI / 2; s.add(a); mesh(a, G.rbox, M(0x6a4528), 0, 3.3, 0, 0.26, 6.8, 0.2); mesh(a, G.box, CREAM, 0.72, 3.9, -0.03, 1.1, 5.1, 0.04); for (let j = 0; j < 8; j++) mesh(a, G.box, M(0x6a4528), 0.68, 1.5 + j * 0.69, 0.03, 1.3, 0.07, 0.07, false); mesh(a, G.box, M(0x6a4528), 1.3, 3.9, 0.03, 0.07, 5.1, 0.07, false); for (let j = 0; j < 9; j++) mesh(a, G.low, glow(0xffdc9a, 3), 0, 0.9 + j * 0.7, 0.16, 0.09, 0.09, 0.09, false); }
      mesh(s, G.sph, goldM, 0, 0, 0.15, 0.4, 0.4, 0.3); bake(s); s.position.set(-9, 11.8, -24); s.rotation.y = Math.PI / 2; k.live.add(s); turning.push(s); }

    /* 1 · Canal belt */
    section(56); prom(57, 112);
    ground(56, 63); cakes(58.4, 3); hump(63); arc(63.8, 70.2, 1.6, 1.1, 5); ground(71, 79.4); row(73, "GBG", 0); enemy("bike", 76.4, 1.9, 1);
    mover(80.3, 82.9, 0, "z", 0.4, 1.1); cakes(81, 2, 1, 1.2); ground(83.9, 95.4); spring(86.8); row(89.2, "BGB"); row(89.2, "GG", -1, 5.3); enemy("snowball", 92.4, 1.8, 1.4);
    hump(95.4); arc(96.2, 102.6, 1.6, 1.1, 5); enemy("pigeon", 99.4, 0.8, 1.4, 1.15); ground(103.4, 113); enemy("bike", 108.2, 2.8, 1.2); cakes(106, 3, 2.6, 1.2);
    row_(57, 113); for (const [d, c] of [[60, 0x2458b8], [77, 0x2a8a55], [90, 0x9a3c2c], [108, 0x222a3c]]) houseboat(d, c); for (let d = 59; d < 112; d += 10) lamp(d); parked(61, 2); parked(73.6, 3); parked(86, 2); parked(104, 3); tree(71.5, -8.4, 1); tree(101, -8.2, 1.1); planter(83.6, 0); planter(98, 4); planter(92, 3);

    /* 2 · Flower market */
    section(112); prom(112, 174);
    ground(113, 126.4); cakes(114.6, 2); [1, 2, 3, 2, 1].forEach((h, i) => crate(117.4 + i * 1.03, h, "cheese")); arc(117.4, 121.52, 1.8, 2.1, 5); 
    slab(127.4, 131.2, 1); slab(132.2, 135.2, 2.5); slab(136.8, 139.8, 1.3); cakes(128.3, 3, 1.8, 1); cakes(132.7, 3, 3.3, 1); cakes(137.3, 3, 2.1, 1);
    ground(141, 157.8); row(143, "BGBGB", 3); enemy("bike", 146.8, 2.3, 1); spring(150.6); row(153, "GG", -1, 5.3); enemy("pigeon", 153.6, 1, 1.3); slab(159, 163.4, 1); cakes(159.6, 4, 1.8, 1); ground(164.6, 174); enemy("snowball", 169, 2.6, 1.6); cakes(166, 3); row(168, "GB");
    for (let i = 0; i < 10; i++) if (i !== 5) flowerStall(115.5 + i * 6, i); row_(113, 174, -17); for (let i = 0; i < 5; i++) garland(113 + i * 12, 125 + i * 12, -5.4, 6.4); for (let i = 0; i < 6; i++) mesh(deco(), G.cyl, darkM, -5.4, 2.8, -(113 + i * 12), 0.06, 7.2, 0.06); for (let i = 0; i < 6; i++) planter(118.5 + i * 10, i, -5.9);
    { const g = facing(-9, -0.5, 145.5); mesh(g, G.cyl, wood, 0, 0.35, 0, 2.2, 0.7, 2.2); mesh(g, G.cyl, LEAF, 0, 2.6, 0, 0.22, 4.2, 0.22); for (const s of [-1, 1]) mesh(g, G.sph, LEAF, s * 0.9, 1.9, 0, 0.36, 1.5, 0.2).rotation.z = -s * 0.5; for (let i = 0; i < 6; i++) { const a = i * 1.0472; mesh(g, G.sph, i % 2 ? TULIPS[0] : M(0xff4d62, { roughness: 0.4 }), Math.cos(a) * 0.6, 5.9, Math.sin(a) * 0.6, 0.85, 1.5, 0.85); } tulips(g, 0, 0.6, 0.6, 3, 1.6, 1, 26); }      // one enormous tulip

    /* 3 · Magere Brug */
    section(174); const deep = 1.5;
    ground(174, 184, 0, deep); enemy("pigeon", 179.4, 2.2, 1.2); cakes(176, 3); mover(185, 189, 0.5, "y", 0.5, 1.1); mover(190.2, 194, 0.5, "y", 0.5, -1.1); cakes(186.3, 1, 2.6); cakes(191.4, 1, 2.6);
    ground(194.9, 206.4, 0, deep); row(197, "GBG", 0); enemy("bike", 200, 3, 1.3); spring(204.8); arc(205.8, 210.6, 4, 1.8, 5); ground(209.2, 219.4, 0, deep); crate(212, 1, "cheese"); crate(213.03, 2, "cheese"); cakes(212, 2, 1.8, 1.03, 1); enemy("snowball", 216.2, 1.4, 1.4);
    mover(220.7, 224.5, 0.3, "z", 0.5, 1); cakes(221.8, 2, 1.4, 1.2); mover(225.9, 229, 0.6, "y", 0.6, 1); cakes(227.2, 1, 2.8); ground(230.2, 238, 0, deep); row(232.4, "GB"); enemy("pigeon", 235, 1.6, 1.4);
    for (const d of [178, 199, 214, 234]) mesh(deco(), G.rbox, k.SIDES[3], -0.2, -5, -d, 3.2, 8, 1.6);
    for (const [d, s] of [[186.6, 1], [226.4, -1]]) {        // the two white lifting frames, with their balance beams
      const g = facing(-4, 0, d); for (const x of [-1.7, 1.7]) for (const z of [-1.3, 0.8]) { mesh(g, G.rbox, wb, x, 2.7, z, 0.34, 8.6, 0.34); mesh(g, G.rbox, white, x, 7.1, z, 0.5, 0.2, 0.5); }
      for (const z of [-1.3, 0.8]) { mesh(g, G.rbox, wb, 0, 6.7, z, 4.2, 0.36, 0.36); mesh(g, G.rbox, wb, 0, 4.6, z, 3.5, 0.22, 0.22); bar(g, wb, [-1.6, 4.7, z], [1.6, 6.6, z], 0.09); bar(g, wb, [1.6, 4.7, z], [-1.6, 6.6, z], 0.09); bar(g, wb, [-s * 5.4, 9.2, z], [s * 7, 6.1, z], 0.2); bar(g, darkM, [s * 6.8, 6.1, z], [s * 6.8, 0.6, z], 0.05); for (let i = 0; i <= 22; i++) { const a = i / 22; mesh(g, G.low, glow(0xffdc9a, 3.4), s * (-5.4 + a * 12.4), 9.2 - a * 3.1 + 0.26, z + 0.1, 0.1, 0.1, 0.1, false); } }
      mesh(g, G.rbox, wb, -s * 5, 9.1, -0.25, 1.3, 1, 2.6); for (let i = 0; i <= 9; i++) for (const x of [-1.7, 1.7]) mesh(g, G.low, glow(0xffdc9a, 3.4), x, 0.4 + i * 0.66, 1.02, 0.09, 0.09, 0.09, false); for (let i = 1; i < 8; i++) mesh(g, G.low, glow(0xffdc9a, 3.4), -1.7 + i * 0.425, 6.95, 1.02, 0.09, 0.09, 0.09, false);
    }
    for (let d = 174; d < 238; d += 2) { mesh(deco(), G.box, wb, -3.1, 0.35, -d, 0.1, 1.5, 0.1, false); if (d % 4 === 0) mesh(deco(), G.low, glow(0xffdc9a, 3.2), -3.1, 1.2, -d, 0.1, 0.1, 0.1, false); } for (const y of [0.45, 1]) mesh(deco(), G.box, wb, -3.1, y, -206, 0.08, 0.1, 64, false);
    for (let d = 176; d < 238; d += 6) { mesh(deco(), G.cyl, wood, -2.6, -2, -d, 0.2, 3.6, 0.2); }
    { const c = picture(3072, 1024, 120, 40, skyline); c.position.y = 17.5; facing(-95, -2, 206).add(c); }

    /* 4 · Schiphol */
    section(238); prom(238, 291);
    ground(238, 253.6); cakes(240, 2); crate(242.4, 1, "suitcase"); row(245, "BGGB", 1); enemy("bike", 247.6, 2.8, 1.3); spring(251.8); slab(254.6, 259, 4.3); cakes(255.2, 4, 5.1, 1); row(256.4, "G", -1, 6.5);
    ground(255.6, 261.4); ground(263.8, 291); enemy("snowball", 267.6, 1.6, 1.4); for (let i = 0; i < 4; i++) crate(271 + i * 1.02, i + 1, "suitcase"); cakes(271, 4, 1.8, 1.02, 1); k.flag(278);
    { const g = facing(-17, -0.5, 256), glass = new THREE.MeshStandardMaterial({ color: 0x9fd0e8, emissive: 0x2f7ea6, emissiveIntensity: 0.55, roughness: 0.08, metalness: 0.6 });
      mesh(g, G.box, glass, 0, 3.4, 0, 34, 6.6, 8); for (let i = -8; i <= 8; i++) mesh(g, G.rbox, M(0xf4f7ff), i * 2.12, 3.4, 4.05, 0.16, 6.6, 0.3); mesh(g, G.rbox, M(0xf4f7ff), 0, 3.4, 4.05, 34, 0.16, 0.26); for (let i = 0; i < 16; i++) if (i % 4 !== 1) mesh(g, G.rbox, glow(0xffdca0, 1.3), -15.9 + i * 2.12, i % 2 ? 1.6 : 5, 4.02, 1.6, 1.5, 0.05, false);
      mesh(g, G.rbox, M(0xf4f7ff), 0, 7, 0.8, 36, 0.6, 11); mesh(g, G.rbox, white, 0, 7.4, 0.8, 36, 0.4, 11); sign(g, "SCHIPHOL AMSTERDAM ✈", 16, 1.6, 0, 8.8, 4.6, "#ffc81e", "#14161f", 0.75); for (const q of [-6, 6]) mesh(g, G.cyl, darkM, q, 7.8, 4.4, 0.1, 1.4, 0.1); }
    { const g = facing(-20, -0.5, 279); mesh(g, G.cyl, M(0xd6def2), 0, 7, 0, 1.1, 14, 1.1); mesh(g, G.cyl, M(0xf4f7ff), 0, 13.6, 0, 2.7, 0.5, 2.7); mesh(g, G.cyl, glow(0x7fe0ff, 1.4), 0, 14.7, 0, 2.3, 1.6, 2.3); mesh(g, G.cyl, white, 0, 15.7, 0, 2.8, 0.45, 2.8); mesh(g, G.cyl, darkM, 0, 17.2, 0, 0.09, 3, 0.09); mesh(g, G.low, glow(0xff3355, 5), 0, 18.8, 0, 0.25, 0.25, 0.25, false); }
    for (let d = 241; d < 290; d += 10) lamp(d); planter(246, 4); planter(265, 0); parked(243, 2); sign(facing(-6.2, 3.4, 284), "GATE B12  00:00", 4.6, 0.9, 0, 0, 0, "#ffc81e", "#14161f", 0.9); for (const x of [282, 286]) mesh(deco(), G.cyl, darkM, -6.3, 1.5, -x, 0.07, 4, 0.07);
    {   // apron and runway, wide enough for the take-off
      const tar = M(0x3a404e, { roughness: 0.9 }), L = 190, mid = -(291 + L / 2); mesh(deco(), G.box, tar, -19, -1.04, mid, 54, 2, L, false); mesh(deco(), G.box, M(0xf0c63a), 5.6, -0.02, mid, 0.16, 0.05, L, false);
      for (let d = 294; d < 480; d += 6) { mesh(deco(), G.box, CREAM, -11, -0.02, -d, 0.28, 0.05, 3, false); mesh(deco(), G.low, glow(d % 12 ? 0x5cc8ff : 0xffc24e, 3.4), 6.6, 0.12, -d, 0.12, 0.14, 0.12, false); mesh(deco(), G.low, glow(0x5cc8ff, 3.4), -17, 0.12, -d, 0.14, 0.16, 0.14, false); }
      mesh(deco(), G.box, M(0x24452f, { roughness: 1 }), -96, -0.9, -(272 + 130), 101, 0.8, 260, false);
    }
    steps(290.4, 294.6, 1.75);
    const P = new THREE.Group(); P.position.set(-88, -1.5, 0); world.add(P); world.userData.parliament = P; P.visible = false;
    for (const d of [326, 442]) { const a = picture(3072, 768, 116, 29, airfield); a.rotation.y = Math.PI / 2; a.position.set(0, 13.5, -d); P.add(a); }

    // far roofs
    const far = new THREE.Group(); world.add(far); world.userData.far = far;
    { const a = picture(3072, 1152, 116, 43.5, station); a.rotation.y = Math.PI / 2; a.position.set(-88, 18, -14); far.add(a); }
    for (let d = 70, n = 0; d < 172; n++) { const w = 5 + R() * 1.6, h = 14 + R() * 6, g = new THREE.Group(); g.position.set(-44, -1, -d); g.rotation.y = Math.PI / 2; far.add(g); mesh(g, front(SKIN[n * 3 % 8].type), SKIN[n * 3 % 8].skin, 0, 0, 0, w, h, 1, false); if (n % 9 === 4) { mesh(g, G.box, M(0x9a5443), 0, h, -4, 3, 12, 3, false); mesh(g, G.box, stone, 0, h + 7.5, -4, 2.3, 4, 2.3, false); mesh(g, G.cyl, copper, 0, h + 11, -4, 1, 3, 1, false); mesh(g, G.sph, M(0x3f7ed6), 0, h + 13.2, -4, 1.2, 1.4, 1.2, false); mesh(g, G.cone, goldM, 0, h + 15.6, -4, 0.3, 3, 0.3, false); mesh(g, G.sph, glow(0xffe9b8, 1.6), 0, h + 7.6, -2.8, 0.8, 0.8, 0.1, false); } d += w + 0.1; }
  }

  /* ---------------------------------------------- far pictures, on canvas */
  function picture(W, H, w, h, draw) { return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: canvasTex(W, H, draw), transparent: true, alphaTest: 0.02, fog: false })); }
  const lit = (g, x, y, w, h, on = true) => { g.fillStyle = on ? "#ffcf7a" : "#3b4a72"; g.fillRect(x, y, w, h); };
  function spire(g, x, base, w, top, c) {        // brick tower with a crowned lantern, like the Westertoren
    const h = base - top; g.fillStyle = c; g.fillRect(x - w / 2, base - h * 0.55, w, h * 0.55); g.fillStyle = "#c9b48c"; g.fillRect(x - w * 0.58, base - h * 0.57, w * 1.16, 12); g.fillRect(x - w * 0.36, base - h * 0.74, w * 0.72, h * 0.17); g.fillRect(x - w * 0.42, base - h * 0.75, w * 0.84, 9); g.fillRect(x - w * 0.24, base - h * 0.86, w * 0.48, h * 0.11);
    lit(g, x - w * 0.2, base - h * 0.71, w * 0.14, h * 0.1); lit(g, x + w * 0.06, base - h * 0.71, w * 0.14, h * 0.1); g.fillStyle = "#4f86c9"; g.beginPath(); g.ellipse(x, base - h * 0.875, w * 0.26, h * 0.045, 0, 0, 7); g.fill(); g.strokeStyle = "#f2c14e"; g.lineWidth = 6; g.beginPath(); g.moveTo(x, base - h * 0.9); g.lineTo(x, top); g.stroke();
    g.fillStyle = "#fff0c4"; g.beginPath(); g.arc(x, base - h * 0.48, w * 0.27, 0, 7); g.fill(); g.strokeStyle = "#4a2a20"; g.lineWidth = 4; g.beginPath(); g.moveTo(x, base - h * 0.48); g.lineTo(x, base - h * 0.48 - w * 0.2); g.moveTo(x, base - h * 0.48); g.lineTo(x + w * 0.12, base - h * 0.48 - w * 0.1); g.stroke();
  }
  function skyline(g, W, H) {
    const base = H - 40; let q = 11; const r = () => (q = (q * 48271) % 2147483647) / 2147483647, cols = ["#6b3329", "#3c3a4a", "#83503d", "#57302e", "#716150", "#46536a"];
    spire(g, 760, base, 120, 40, "#7a4436"); spire(g, 2330, base, 96, 200, "#6f4a3c");
    for (let x = 0, n = 0; x < W; n++) { const w = 74 + r() * 34, h = 330 + r() * 150, t = ["step", "neck", "bell", "spout", "flat"][Math.floor(r() * 5)]; g.beginPath(); outline(t).forEach(([a, b], i) => g[i ? "lineTo" : "moveTo"](x + (a + 0.5) * w, base - b * h)); g.closePath(); g.fillStyle = cols[n % 6]; g.fill(); g.strokeStyle = "#d9cdb4"; g.lineWidth = 4; g.stroke(); for (let f = 0; f < 5; f++) for (let c = 0; c < 3; c++) lit(g, x + w * (0.13 + c * 0.28), base - h * (0.72 - f * 0.145), w * 0.17, h * 0.085, r() < 0.55); x += w + 1; }
    g.fillStyle = "#2b2436"; g.fillRect(0, base, W, 40); for (let x = 20; x < W; x += 64) { g.fillStyle = "#ffdc9a"; g.beginPath(); g.arc(x, base - 4, 7, 0, 7); g.fill(); }
  }
  function airfield(g, W, H) {        // piers, hangars and parked tails in the distance
    const base = H - 50; for (const [x, w, h] of [[60, 640, 150], [820, 460, 210], [1400, 760, 150], [2280, 520, 220]]) { const hangar = h > 160; g.fillStyle = hangar ? "#4b5878" : "#5d6c92"; if (hangar) { g.beginPath(); g.ellipse(x + w / 2, base, w / 2, h, 0, Math.PI, 0); g.fill(); g.fillStyle = "#ffd48a"; g.fillRect(x + w * 0.22, base - h * 0.55, w * 0.56, h * 0.55); g.fillStyle = "#4b5878"; for (let i = 1; i < 6; i++) g.fillRect(x + w * (0.22 + i * 0.093), base - h * 0.55, 6, h); } else { g.fillRect(x, base - h, w, h); g.fillStyle = "#e9eefb"; g.fillRect(x - 10, base - h - 12, w + 20, 14); for (let i = 0; i < w / 40 - 1; i++) lit(g, x + 14 + i * 40, base - h + 24, 28, 54, i % 5 !== 2); } }
    ["#ff7a1a", "#39a7e8", "#e8274b", "#2fa566", "#ff7a1a", "#ffc21f"].forEach((c, i) => { const x = 180 + i * 500; g.fillStyle = "#eef2fc"; g.beginPath(); g.ellipse(x, base - 48, 130, 24, 0, 0, 7); g.fill(); g.fillStyle = c; g.beginPath(); g.moveTo(x - 120, base - 56); g.lineTo(x - 150, base - 140); g.lineTo(x - 112, base - 140); g.lineTo(x - 66, base - 60); g.fill(); g.fillStyle = "#2b3350"; for (let q = -80; q < 100; q += 18) g.fillRect(x + q, base - 56, 9, 9); });
    g.fillStyle = "#1c2f2c"; g.fillRect(0, base, W, 50); for (let x = 20; x < W; x += 74) { g.fillStyle = x % 3 ? "#7fd0ff" : "#ffdc9a"; g.beginPath(); g.arc(x, base - 2, 7, 0, 7); g.fill(); }
  }
  function station(g, W, H) {
    const base = H - 60, brick = "#8d4636", trim = "#e2cfa4", mid = W / 2;
    const wall = (x, w, h) => { g.fillStyle = brick; g.fillRect(x, base - h, w, h); g.fillStyle = trim; for (let y = 0; y < h; y += 118) g.fillRect(x, base - y - 8, w, 8); g.fillRect(x - 6, base - h - 12, w + 12, 14); };
    const arches = (x, w, y, h, n) => { const s = w / n; for (let i = 0; i < n; i++) { const a = x + s * (i + 0.22), b = s * 0.56; g.fillStyle = trim; g.beginPath(); g.roundRect(a - 6, y - 6, b + 12, h + 12, [b / 2 + 6, b / 2 + 6, 0, 0]); g.fill(); const f = g.createLinearGradient(0, y, 0, y + h); f.addColorStop(0, "#ffe6a8"); f.addColorStop(1, "#f0a24c"); g.fillStyle = f; g.beginPath(); g.roundRect(a, y, b, h, [b / 2, b / 2, 0, 0]); g.fill(); g.fillStyle = trim; g.fillRect(a + b / 2 - 2, y, 4, h); } };
    const roof = (x, w, h, y) => { g.fillStyle = "#46486a"; g.beginPath(); g.moveTo(x - 8, y); g.lineTo(x + w * 0.1, y - h); g.lineTo(x + w * 0.9, y - h); g.lineTo(x + w + 8, y); g.fill(); g.fillStyle = "#6d7196"; g.fillRect(x + w * 0.1, y - h - 6, w * 0.8, 12); };
    for (const s of [-1, 1]) { const x = s < 0 ? 40 : mid + 420, w = mid - 460; roof(x, w, 110, base - 330); wall(x, w, 330); arches(x + 10, w - 20, base - 290, 100, 15); arches(x + 10, w - 20, base - 160, 140, 15); const e = s < 0 ? 40 : W - 240; roof(e, 200, 150, base - 430); wall(e, 200, 430); arches(e + 10, 180, base - 390, 110, 3); arches(e + 10, 180, base - 240, 190, 2); }
    roof(mid - 420, 840, 170, base - 500); wall(mid - 420, 840, 500); arches(mid - 180, 360, base - 250, 230, 3); arches(mid - 180, 360, base - 440, 120, 5); g.fillStyle = brick; g.beginPath(); g.moveTo(mid - 220, base - 500); g.lineTo(mid, base - 690); g.lineTo(mid + 220, base - 500); g.fill(); g.strokeStyle = trim; g.lineWidth = 12; g.stroke(); g.fillStyle = "#f2c14e"; g.beginPath(); g.arc(mid, base - 565, 38, 0, 7); g.fill();
    for (const s of [-1, 1]) {        // the two clock towers
      const x = mid + s * 310, w = 170; g.fillStyle = brick; g.fillRect(x - w / 2, base - 820, w, 820); g.fillStyle = trim; for (const y of [120, 330, 540, 600, 820]) g.fillRect(x - w / 2 - 6, base - y - 10, w + 12, 13); arches(x - 70, 140, base - 300, 130, 2); arches(x - 70, 140, base - 510, 130, 2); g.fillStyle = trim; g.beginPath(); g.arc(x, base - 705, 72, 0, 7); g.fill(); g.fillStyle = "#fff3cf"; g.beginPath(); g.arc(x, base - 705, 60, 0, 7); g.fill();
      g.strokeStyle = "#2b2030"; g.lineWidth = 8; g.beginPath(); g.moveTo(x, base - 705); g.lineTo(x, base - 757); g.moveTo(x, base - 705); g.lineTo(x - 5, base - 740); g.stroke(); g.fillStyle = "#46486a"; g.beginPath(); g.moveTo(x - w / 2 - 8, base - 830); g.lineTo(x - 26, base - 985); g.lineTo(x + 26, base - 985); g.lineTo(x + w / 2 + 8, base - 830); g.fill(); g.strokeStyle = "#f2c14e"; g.lineWidth = 7; g.beginPath(); g.moveTo(x, base - 985); g.lineTo(x, base - 1050); g.stroke();
    }
    g.fillStyle = "#2b2436"; g.fillRect(0, base, W, 60); for (let x = 20; x < W; x += 74) { g.fillStyle = "#ffdc9a"; g.beginPath(); g.arc(x, base - 4, 8, 0, 7); g.fill(); }
  }

  /* --------------------------------------------- the plane they catch */
  const FY = 2.75, FR = 1.75;        // height and radius of the fuselage; local +x = nose, +z = the camera
  function plane(g, door, sill) {
    const hull = M(0xffffff, { roughness: 0.25 }), sky = M(0x39a7e8, { roughness: 0.28 }), grey = M(0xd5deF2, { roughness: 0.3 });
    const prof = [[0, -10.5], [0.35, -10.2], [0.8, -8.6], [1.35, -6.4], [1.68, -4.4], [FR, -2.5], [FR, 6], [1.66, 7.4], [1.35, 8.8], [0.8, 9.8], [0.35, 10.2], [0, 10.35]];
    const skin = (r, a, b) => { const o = new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x * r, y)), 40, a, b).toNonIndexed(); o.computeVertexNormals(); return o.rotateZ(-Math.PI / 2); };
    const body = mesh(g, skin(1, 0, Math.PI * 2), hull, 0, FY, 0), top = mesh(g, skin(1.012, Math.PI + 0.35, Math.PI - 0.7), sky, 0, FY, 0); for (const o of [body, top]) o.material.side = THREE.DoubleSide;
    { const s = new THREE.Shape(); s.moveTo(-10.6, 0); s.lineTo(-11.6, 4); s.lineTo(-9.7, 4); s.lineTo(-6.4, 0); mesh(g, new THREE.ExtrudeGeometry(s, { depth: 0.26, bevelEnabled: false }), ORANGE, 0, FY + 0.9, -0.13); }
    mesh(g, G.cyl, CREAM, -9.75, FY + 3.3, 0.16, 0.62, 0.06, 0.62, false).rotation.x = Math.PI / 2; mesh(g, G.cyl, waffleM, -9.75, FY + 3.3, 0.2, 0.52, 0.06, 0.52, false).rotation.x = Math.PI / 2;
    for (const z of [-1, 1]) { mesh(g, G.rbox, grey, -9.2, FY + 0.5, z * 1.5, 1.5, 0.14, 2.6).rotation.y = z * 0.35; mesh(g, G.rbox, grey, 3.2, FY - 1.05, z * 4, 2.9, 0.22, 6.6).rotation.y = z * 0.32; const q = 4.1, zz = z * 3.6; mesh(g, G.cyl, sky, q, FY - 1.75, zz, 0.68, 2.1, 0.68).rotation.z = Math.PI / 2; mesh(g, G.cyl, hull, q + 1.05, FY - 1.75, zz, 0.74, 0.3, 0.74).rotation.z = Math.PI / 2; mesh(g, G.cyl, darkM, q + 1.22, FY - 1.75, zz, 0.56, 0.06, 0.56, false).rotation.z = Math.PI / 2; mesh(g, G.low, glow(z > 0 ? 0x4fe08d : 0xff3355, 4), 2.2, FY - 1, z * 7.2, 0.13, 0.13, 0.13, false); }
    for (const [x, z] of [[8, 0], [1.2, 1.2], [1.2, -1.2]]) { mesh(g, G.cyl, grey, x, 0.9, z, 0.1, 1.2, 0.1); for (const s of [-0.18, 0.18]) mesh(g, G.cyl, darkM, x, 0.42, z + s, 0.42, 0.22, 0.42).rotation.x = Math.PI / 2; }
    for (let i = 0; i < 6; i++) mesh(g, G.rbox, glow(0xffe2a0, 1.5), 3 + i * 0.75, FY + 0.35, FR * 0.985, 0.4, 0.52, 0.1, false); for (let i = 0; i < 3; i++) mesh(g, G.rbox, glow(0xffe2a0, 1.5), door - 1.6 - i * 0.7, FY + 0.35, FR * [0.985, 0.97, 0.94][i], 0.36, 0.48, 0.1, false);
    mesh(g, G.rbox, M(0x1d2c55, { roughness: 0.08, metalness: 0.4 }), 8.75, FY + 0.72, 0.6, 1, 0.42, 0.9, false).rotation.set(0, 0.45, -0.4);
    mesh(g, G.rbox, ORANGE, door, sill + 0.86, FR * 0.93, 1.3, 1.9, 0.22, false); mesh(g, G.rbox, glow(0xffdca0, 1.2), door, sill + 0.8, FR * 0.96, 1.02, 1.62, 0.24, false);
    sign(g, "STROOPWAFEL AIR", 5.4, 0.62, 5.1, FY - 0.42, FR + 0.04, "#ffffff", "#ff7a1a", 0.55);
  }
  // the steps stay behind on the apron; faces are the two passengers at their windows
  function faces(g, door) {
    const load = new THREE.TextureLoader(); [0, 1].forEach((i) => { const x = door + 1.75 + i * 1.75, y = FY + 0.32, z = FR + 0.02; const w = (r, m, dz) => { const o = mesh(g, new THREE.CircleGeometry(r, 36), m, x, y, z + dz, 1, 1, 1, false); return o; }; w(0.82, M(0xff7a1a), 0); w(0.72, glow(0xffdca0, 0.9), 0.02);
      const tx = load.load(new URL("assets/img/hedgehog/" + i + "-face.webp", import.meta.url).href); tx.colorSpace = THREE.SRGBColorSpace; const f = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: 0.05, toneMapped: true })); f.position.set(x, y, z + 0.06); f.userData = { face: true, y }; g.add(f); });
  }
  function steps(d0, d1, h) { const n = 8, g = facing(0.55, 0, d0), w = d1 - d0; for (let i = 0; i < n; i++) mesh(g, G.rbox, i % 2 ? CREAM : ORANGE, (i + 0.5) * w / n, (i + 1) * h / n - 0.12, 0, w / n + 0.06, 0.2, 1.3); for (const z of [-0.6]) bar(g, darkM, [0, 1, z], [w, h + 1, z], 0.05); bar(g, darkM, [0.3, 0, 0], [w, h - 0.2, 0], 0.12); mesh(g, G.rbox, CREAM, w + 0.35, h - 0.12, -0.1, 1.2, 0.2, 1.5); mesh(g, G.cyl, darkM, w + 0.3, h / 2 - 0.1, 0, 0.12, h, 0.12); }

  return { build, make, plane, faces, crate: (g, i, last) => { cheeseWheel(g, 0, 0, 0, 0.56, 0.98); mesh(g, G.cyl, red, 0, 0, 0, 0.565, 0.3, 0.565, false); }, tick: (dt) => turning.forEach((s) => { s.rotateZ(-dt * 0.55); }) };
}
