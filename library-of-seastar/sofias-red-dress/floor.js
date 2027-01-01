import { THREE, PAPER } from './sdf.js';

// Paper floor with pencil-hatched shadows.
export function floor(scene, ground, blobs) {
  const fl = new THREE.Mesh(new THREE.CircleGeometry(160, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(...PAPER) })); fl.rotation.x = -Math.PI / 2; fl.position.y = ground; scene.add(fl);
  const S = 1536, W = 26, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), k = S / W; let s = 5; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  const hit = (X, Z) => blobs.some(([a, b, r, q = r]) => ((X - a) / r) ** 2 + ((Z - b) / q) ** 2 < 1);
  x.strokeStyle = '#3c3742'; x.lineCap = 'round';
  for (let i = -W; i < W; i += .1) { let on = null; const j = (R() - .5) * .12; for (let t = -W; t < W; t += .07) { const X = t, Z = t * .55 + i + j, h = Math.abs(X) < W / 2 && Math.abs(Z) < W / 2 && hit(X + (R() - .5) * .25, Z + (R() - .5) * .25);
    if (h && !on) on = [X, Z]; else if (!h && on) { if (Math.hypot(X - on[0], Z - on[1]) > .2) { x.globalAlpha = .2 + R() * .22; x.lineWidth = 1.6 + R() * 1.5; x.beginPath(); x.moveTo((on[0] + W / 2) * k, (on[1] + W / 2) * k); x.lineTo((X + W / 2) * k, (Z + W / 2) * k); x.stroke(); } on = null; } } }
  const flat = (map, w, h, px, pz) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(px, ground + .012, pz); m.renderOrder = -1; scene.add(m); return m; };
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; flat(t, W, W, 0, 0);
}
