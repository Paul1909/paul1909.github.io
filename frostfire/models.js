/**
 * Frostfire ship add-ons, missile, and pickups.
 * Do not import three here — every export takes the THREE namespace first.
 * Geometries and materials are created once per THREE namespace and shared.
 *
 * addShipParts(THREE, body, mats) -> { missiles: [6] }
 *   mats: { red, dark, white, glass } from makeShip(). glass is unused.
 *   Missiles are children of `body` (so the 0.62 body scale applies).
 *   Order: outer-left, outer-right, middle-left, middle-right, inner-left, inner-right.
 *   Hide a missile (visible = false) to fire it; pylons stay on the wing.
 *   Each missile's exhaust is a Mesh named "flame" (shared material — flicker by scaling that mesh).
 *
 * makeMissile(THREE) -> Group
 *   Nose points -Z, body length 1.0 (flame extends past z = 0.5). World scale, not body scale.
 *
 * makePickup(THREE, 'energy' | 'missile' | 'health') -> Group
 *   About 2.4 units across, centred on the origin, icon facing +Z.
 *   group.userData.update = (t, dt) => { ... } spins and pulses. Does not move the root.
 */
const cache = new WeakMap();

function coneAlongZ(THREE, radius, height, segments, dir, openEnded) {
  const g = new THREE.ConeGeometry(radius, height, segments, 1, !!openEnded);
  g.rotateX(dir > 0 ? Math.PI / 2 : -Math.PI / 2);
  g.translate(0, 0, dir > 0 ? height / 2 : -height / 2);
  return g;
}

function cylAlongZ(THREE, radiusAtPositiveZ, radiusAtNegativeZ, height, segments) {
  const g = new THREE.CylinderGeometry(radiusAtPositiveZ, radiusAtNegativeZ, height, segments);
  g.rotateX(Math.PI / 2);
  return g;
}

function lib(THREE) {
  let L = cache.get(THREE);
  if (L) return L;

  const R = 0.12;
  L = {
    R,
    nose: coneAlongZ(THREE, R, 0.3, 8, -1, false),
    body: cylAlongZ(THREE, R * 0.94, R, 0.7, 8),
    band: cylAlongZ(THREE, R * 1.16, R * 1.16, 0.08, 8),
    finSide: new THREE.BoxGeometry(0.13, 0.028, 0.24),
    finVert: new THREE.BoxGeometry(0.028, 0.2, 0.24),
    flame: coneAlongZ(THREE, R * 0.92, 0.42, 8, 1, true),
    tailCap: cylAlongZ(THREE, 0.6, 0.6, 0.28, 16),
    tailBezel: new THREE.TorusGeometry(0.52, 0.045, 6, 18),
    tailGlow: new THREE.TorusGeometry(0.36, 0.05, 6, 16),
    pylon: new THREE.BoxGeometry(0.08, 1, 0.16),
    slab: new THREE.BoxGeometry(1, 1, 0.2),
    coin: new THREE.CircleGeometry(1.0, 16),
    ring: new THREE.TorusGeometry(1.02, 0.18, 7, 20),
    halo: new THREE.TorusGeometry(0.74, 0.045, 6, 18),
    white: new THREE.MeshStandardMaterial({ color: 0xf2f4f8, metalness: 0.2, roughness: 0.35 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x1b1f27, metalness: 0.8, roughness: 0.35 }),
    red: new THREE.MeshPhysicalMaterial({
      color: 0xd80c08, metalness: 0.3, roughness: 0.3,
      clearcoat: 1, clearcoatRoughness: 0.12, emissive: 0x4a0000,
    }),
    tip: new THREE.MeshBasicMaterial({ color: new THREE.Color(4.6, 1.15, 0.12) }),
    flameMat: new THREE.MeshBasicMaterial({
      color: new THREE.Color(2.6, 0.62, 0.08),
      transparent: true, opacity: 0.92,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }),
    tailGlowMat: new THREE.MeshBasicMaterial({ color: new THREE.Color(3.8, 1.2, 0.28) }),
    ink: new THREE.MeshBasicMaterial({ color: 0x10141c }),
    energy: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.25, 2.4, 3.6) }),
    energyHot: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 3.8, 4.4) }),
    health: new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 2.8, 0.55) }),
    healthHot: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 4.2, 1.7) }),
    missileHalo: new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 1.15, 0.2) }),
  };
  cache.set(THREE, L);
  return L;
}

function mark(mesh) {
  mesh.userData.addon = true;
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  return mesh;
}

/** Body length is 1.0 along Z: apex at z = -0.5, nozzle face at z = +0.5. Flame starts at the nozzle and points +Z. */
export function makeMissile(THREE) {
  const L = lib(THREE);
  const g = new THREE.Group();
  g.name = 'missile';

  const nose = mark(new THREE.Mesh(L.nose, L.tip));
  nose.name = 'nose';
  nose.position.z = -0.2;
  g.add(nose);

  const body = mark(new THREE.Mesh(L.body, L.white));
  body.name = 'body';
  body.position.z = 0.15;
  g.add(body);

  const band = mark(new THREE.Mesh(L.band, L.red));
  band.name = 'band';
  band.position.z = -0.02;
  g.add(band);

  const finZ = 0.3;
  for (const s of [-1, 1]) {
    const fin = mark(new THREE.Mesh(L.finSide, L.dark));
    fin.name = 'fin';
    fin.position.set(s * 0.145, 0, finZ);
    g.add(fin);
  }
  for (const s of [-1, 1]) {
    const fin = mark(new THREE.Mesh(L.finVert, L.dark));
    fin.name = 'fin';
    fin.position.set(0, s * 0.15, finZ);
    g.add(fin);
  }

  const flame = mark(new THREE.Mesh(L.flame, L.flameMat));
  flame.name = 'flame';
  flame.position.z = 0.5;
  flame.renderOrder = 2;
  g.add(flame);

  g.userData.bodyLength = 1;
  return g;
}

function chordCenter(x) {
  const ax = Math.abs(x);
  const zle = -1.4 + ((ax - 0.6) / 3.1) * 2.4;
  const zte = 2.3 - ((ax - 0.6) / 3.3) * 0.2;
  return (zle + zte) * 0.5;
}

export function addShipParts(THREE, body, mats) {
  if (!body || !mats?.dark || !mats?.white || !mats?.red) {
    throw new Error('addShipParts(THREE, body, mats) needs body and mats.dark, mats.white, mats.red');
  }
  const L = lib(THREE);

  // Fuselage lathe is open at z = +2.8 (radius 0.5, 0.36 tall after the 0.72 squash).
  // The cap sits just inside the wider station at z ≈ 2.7 so it backs the whole hole.
  // Plug is wider than the open ring (r 0.5 / 0.36) and sticks out past z = 2.8,
  // so the chase camera sees a lit metal plate instead of the dark inside of the tube.
  const cap = mark(new THREE.Mesh(L.tailCap, mats.dark));
  cap.name = 'tailCap';
  cap.scale.set(1, 0.78, 1);
  cap.position.set(0, 0, 2.78);
  body.add(cap);

  const bezel = mark(new THREE.Mesh(L.tailBezel, mats.dark));
  bezel.name = 'tailBezel';
  bezel.scale.set(1, 0.78, 1);
  bezel.position.set(0, 0, 2.94);
  body.add(bezel);

  const glow = mark(new THREE.Mesh(L.tailGlow, L.tailGlowMat));
  glow.name = 'tailGlow';
  glow.scale.set(1, 0.78, 1);
  glow.position.set(0, 0, 2.96);
  body.add(glow);

  // Between nacelle (x ≈ 1.0, radius 0.5) and wingtip cannon (x ≈ 3.8).
  const MISSILE_SCALE = 1.45;
  const MISSILE_Y = -0.54;
  const xs = [3.2, 2.55, 1.9];
  const slots = [
    'outer-left', 'outer-right',
    'middle-left', 'middle-right',
    'inner-left', 'inner-right',
  ];
  const missiles = [];
  let n = 0;
  for (const ax of xs) {
    for (const side of [-1, 1]) {
      const x = side * ax;
      const z = chordCenter(ax) - 0.18;
      const m = makeMissile(THREE);
      m.scale.setScalar(MISSILE_SCALE);
      m.position.set(x, MISSILE_Y, z);
      m.name = slots[n];
      m.userData.slot = slots[n];
      m.userData.index = n;
      m.traverse((o) => {
        if (!o.isMesh) return;
        if (o.material === L.white) o.material = mats.white;
        else if (o.material === L.dark) o.material = mats.dark;
        else if (o.material === L.red) o.material = mats.red;
        if (o.name === 'flame') o.scale.z = 0.22;
      });
      body.add(m);

      const bodyTop = MISSILE_Y + L.R * MISSILE_SCALE;
      const pylonTop = -0.02;
      const pylonBottom = bodyTop + 0.04;
      const pylon = mark(new THREE.Mesh(L.pylon, mats.dark));
      pylon.name = 'pylon';
      pylon.userData.slot = slots[n];
      pylon.scale.set(1, Math.max(0.08, pylonTop - pylonBottom), 1);
      pylon.position.set(x, (pylonTop + pylonBottom) * 0.5, z);
      body.add(pylon);

      missiles.push(m);
      n += 1;
    }
  }
  return { missiles };
}

function slab(THREE, L, w, h, x, y, rot, mat, z) {
  const m = mark(new THREE.Mesh(L.slab, mat));
  m.scale.set(w, h, 1);
  m.position.set(x, y, z);
  m.rotation.z = rot;
  return m;
}

function bolt(THREE, L, mat, z, width) {
  const g = new THREE.Group();
  const pts = [[0.28, 0.7], [-0.22, 0.16], [0.26, -0.02], [-0.34, -0.74]];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const len = Math.hypot(dx, dy);
    g.add(slab(THREE, L, width, len + width * 0.35, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(dx, dy), mat, z));
  }
  return g;
}

function pointNoseUp(THREE, missile, fan) {
  missile.quaternion.setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);
  const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), fan);
  missile.quaternion.premultiply(yaw);
}

function makeRing(THREE, L, haloMat) {
  const root = new THREE.Group();
  const coin = mark(new THREE.Mesh(L.coin, L.ink));
  coin.name = 'coin';
  coin.position.z = -0.06;
  root.add(coin);
  const ring = mark(new THREE.Mesh(L.ring, L.ink));
  ring.name = 'ring';
  root.add(ring);
  const halo = mark(new THREE.Mesh(L.halo, haloMat));
  halo.name = 'halo';
  halo.position.z = 0.04;
  root.add(halo);
  return { root, halo };
}

function bindSpin(root, glyph, halo) {
  const base = glyph.scale.x || 1;
  root.userData.update = (t) => {
    root.rotation.z = t * 0.65;
    const p = 1 + Math.sin(t * 4.6) * 0.08;
    glyph.scale.setScalar(base * p);
    if (halo) halo.scale.setScalar(1 + Math.sin(t * 4.6 + 0.8) * 0.06);
  };
}

export function makePickup(THREE, type) {
  const L = lib(THREE);
  let haloMat = L.energy;
  let glyph;

  if (type === 'energy') {
    glyph = new THREE.Group();
    glyph.name = 'glyph';
    glyph.add(bolt(THREE, L, L.energy, 0.12, 0.2));
    glyph.add(bolt(THREE, L, L.energyHot, 0.2, 0.07));
  } else if (type === 'missile') {
    haloMat = L.missileHalo;
    glyph = new THREE.Group();
    glyph.name = 'glyph';
    const layout = [[0, 0.2, 0], [-0.34, -0.18, 0.42], [0.34, -0.18, -0.42]];
    for (const [x, y, fan] of layout) {
      const m = makeMissile(THREE);
      m.scale.setScalar(0.52);
      pointNoseUp(THREE, m, fan);
      m.position.set(x, y, 0.16);
      const flame = m.getObjectByName('flame');
      if (flame) flame.scale.set(0.75, 0.75, 0.4);
      glyph.add(m);
    }
  } else if (type === 'health') {
    haloMat = L.health;
    glyph = new THREE.Group();
    glyph.name = 'glyph';
    const v = slab(THREE, L, 0.36, 1.48, 0, 0, 0, L.health, 0.12);
    const h = slab(THREE, L, 1.48, 0.36, 0, 0, 0, L.health, 0.12);
    const v2 = slab(THREE, L, 0.14, 1.56, 0, 0, 0, L.healthHot, 0.22);
    const h2 = slab(THREE, L, 1.56, 0.14, 0, 0, 0, L.healthHot, 0.22);
    glyph.add(v, h, v2, h2);
  } else {
    throw new Error("makePickup: type must be 'energy', 'missile', or 'health'");
  }

  const { root, halo } = makeRing(THREE, L, haloMat);
  root.add(glyph);
  root.name = 'pickup-' + type;
  root.userData.type = type;
  bindSpin(root, glyph, halo);
  return root;
}
