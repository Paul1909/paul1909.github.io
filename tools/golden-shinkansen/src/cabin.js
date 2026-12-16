// What you see from your seat: the saloon of car 4 (two and three abreast, racks, trays, a bento on the table), and
// the driver's desk behind the windscreen.
import * as THREE from 'three';
import { material } from './gfx.js';
import { Kit, ONBOARD, CABIN } from './train.js';

const FLOOR = 1.28, W = 1.56, WALLTOP = 2.95, ROOF = 3.42, Z0 = -9.88, Z1 = 9.88, PITCH = 1.04;
const WIN_Y = 2.33, WIN_H = 0.33, WIN_W = 0.335;
export const ROW = PITCH;

// kinds: 0 plain, 1 cloth, 2 light, 3 wood-look, 4 glossy, 5 screen, 6 carpet
const CABIN_F = ONBOARD + /* glsl */`
varying vec3 vC, vP; varying float vK; uniform float uHz, uLight; uniform sampler2D uScreen;
void main(){
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 V = normalize(cameraPosition - vW), c = vC;
  int k = int(vK + .5);
  vec4 g = texture(uNoise, vP.xz * .9 + vP.y * .7);
  if (k == 1) { c *= .82 + .36 * texture(uNoise, vec2(vP.x + vP.z, vP.y) * 2.6).b; c *= 1. + .12 * step(.5, fract((vP.x + vP.z) * 14.)) * step(.5, fract(vP.y * 14.)); }
  if (k == 6) { float s = step(.36, abs(vP.x + .27)); c = mix(vec3(.05, .07, .115), vec3(.1, .09, .08), s) * (.75 + .5 * texture(uNoise, vP.xz * 3.).b) ; c = mix(c, vec3(.4, .26, .07), smoothstep(.012, .004, abs(abs(vP.x + .27) - .34))); }
  if (k == 3) c *= .8 + .4 * texture(uNoise, vec2(vP.z * .3, vP.x * 2.4 + vP.y * 2.)).g;
  float b = borePos(vW.z), hz = horizonVis(uHz);
  float sh = hz * (1. - b); sh = sh > .004 ? sh * shadowAt(vW, n) : 0.;
  // daylight through the windows falls off toward the aisle
  float win = smoothstep(2.2, .0, abs(abs(vP.x) - 1.5)) * smoothstep(3.6, 2.1, vP.y) * .5 + .24;
  vec3 day = (amb(vec3(sign(vP.x) * .6, .45, 0.)) * .8 + uHorS * .12) * win * (1. - b * .96);
  float side = .6 + .4 * max(dot(n, vec3(sign(vP.x), .25, 0.)), 0.);
  vec3 lampc = vec3(1., .9, .74) * uLight * (.55 + .45 * n.y * .5 + .2) * (.75 + .25 * smoothstep(1.3, 3., vP.y));
  float occ = mix(.45, 1., smoothstep(1.28, 1.9, vP.y));
  vec3 o = c * (uSunC * max(dot(n, uLDir), 0.) * sh / PI_ + day * side + lampc * occ + uSunC * uSunVis * hz * (1. - b) * .02);
  if (k == 4) { float fr = .04 + .6 * pow(1. - max(dot(n, V), 0.), 5.); o += (skyBase(normalize(vec3(reflect(-V, n).x, .25, reflect(-V, n).z))) * (1. - b) * .35 + .2 * uLight) * fr; }
  if (k == 2) o = vec3(1., .93, .8) * (.55 + 1.5 * uLight);
  if (k == 5) { vec2 q = vec2(vP.x / 1.1 * -.5 + .5, (vP.y - 2.98) / .17); o = texture(uScreen, q).rgb * 1.3; }
  gl_FragColor = vec4(o, 1.);
  /*OUT*/
}`;
const CABIN_V = 'attribute vec3 aCol; attribute float aKind; varying vec3 vC, vP; varying float vK; void main(){ vC = aCol; vK = aKind; place(position, normal); vP = position;\n#ifdef USE_INSTANCING\nvP = (instanceMatrix * vec4(position, 1.)).xyz;\n#endif\n}';

export function createCabin(train) {
  const car = train.vehicles[CABIN];
  const canvas = document.createElement('canvas'); canvas.width = 1024; canvas.height = 160;
  const screen = new THREE.CanvasTexture(canvas); screen.colorSpace = THREE.SRGBColorSpace;
  const u = { uHz: train.shared.uHz, uLight: { value: 0.3 }, uScreen: { value: screen } };
  const mat = material({ side: THREE.DoubleSide, uniforms: u, vs: CABIN_V, fs: CABIN_F });
  const group = new THREE.Group(); group.visible = false;

  // ---- shell
  const k = new Kit(), cream = [0.5, 0.47, 0.42], pale = [0.56, 0.545, 0.51], trim = [0.3, 0.29, 0.28];
  k.face([[-W, FLOOR, Z0], [W, FLOOR, Z0], [W, FLOOR, Z1], [-W, FLOOR, Z1]], [0, 1, 0], [0.1, 0.1, 0.1], 6);
  // each side wall is a grid with a hole for every window, and a bevelled frame round it
  const cols = [Z0];
  const first = Math.ceil(Z0 / PITCH + 0.5), last = Math.floor(Z1 / PITCH - 0.5);
  for (const s of [-1, 1]) {
    const x = s * W, xo = s * 1.655, n = [-s, 0, 0];
    const wall = (y0, z0, y1, z1, X0 = x, X1 = x) => k.face([[X0, y0, z0], [X1, y1, z0], [X1, y1, z1], [X0, y0, z1]], n, cream);
    k.face([[x, FLOOR, Z0], [x, 1.62, Z0], [x, 1.62, Z1], [x, FLOOR, Z1]], n, [0.4, 0.36, 0.31]);
    wall(1.62, Z0, WIN_Y - 0.4, Z1); wall(WIN_Y + 0.4, Z0, WALLTOP, Z1);
    let z = Z0;
    for (let i = first; i <= last; i++) {
      const c = i * PITCH, a = c - WIN_W, b = c + WIN_W;
      wall(WIN_Y - 0.4, z, WIN_Y + 0.4, a - 0.06); z = b + 0.06;
      // rounded opening: eight-sided frame from the panel to the pane
      const R = 0.13, o = [], q = [];
      const ring = (hw, hh, r, out) => { for (const [sx, sy, t0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let j = 0; j <= 3; j++) { const t = (t0 + j / 3) * Math.PI / 2; out.push([c + sx * (hw - r) + Math.cos(t) * r, WIN_Y + sy * (hh - r) + Math.sin(t) * r]); } };
      ring(WIN_W + 0.055, WIN_H + 0.06, R + 0.04, o); ring(WIN_W - 0.02, WIN_H - 0.015, R, q);
      for (let j = 0; j < o.length; j++) {
        const e = (j + 1) % o.length, mz = (o[j][0] + o[e][0]) / 2 - c, my = (o[j][1] + o[e][1]) / 2 - WIN_Y, l = Math.hypot(mz, my);
        k.face([[x, o[j][1], o[j][0]], [x, o[e][1], o[e][0]], [xo, q[e][1], q[e][0]], [xo, q[j][1], q[j][0]]], [-s * 0.5, -my / l * 0.8, -mz / l * 0.8], pale);
        // fill between the round opening and its square cell
        const sq = (p) => { const zc = Math.abs(p[0] - c) / (WIN_W + 0.06), yc = Math.abs(p[1] - WIN_Y) / 0.4, m = Math.max(zc, yc) || 1; return [c + (p[0] - c) / m, WIN_Y + (p[1] - WIN_Y) / m]; };
        const A = sq(o[j]), B = sq(o[e]);
        k.face([[x, o[j][1], o[j][0]], [x, o[e][1], o[e][0]], [x, B[1], B[0]], [x, A[1], A[0]]], n, cream);
        if (Math.abs(A[0] - B[0]) > 1e-4 && Math.abs(A[1] - B[1]) > 1e-4) {
          const cz = c + Math.sign(A[0] + B[0] - 2 * c) * (WIN_W + 0.06), cy = WIN_Y + Math.sign(A[1] + B[1] - 2 * WIN_Y) * 0.4;
          k.face([[x, A[1], A[0]], [x, B[1], B[0]], [x, cy, cz], [x, cy, cz]], n, cream);
        }
      }
      k.box(Math.min(x, x - s * 0.05), WIN_Y - 0.43, a, Math.max(x, x - s * 0.05), WIN_Y - 0.405, b, pale);   // a sill for your cup
      k.soft(x - s * 0.012, WIN_Y + 0.315, c, 0.02, 0.05, WIN_W * 1.8, 0.008, [0.8, 0.78, 0.72]);              // the blind, rolled up
    }
    wall(WIN_Y - 0.4, z, WIN_Y + 0.4, Z1);
    // outer skin above and below, so the sun only comes in through the panes
    k.face([[x, WALLTOP, Z0], [x, ROOF + 0.2, Z0], [x, ROOF + 0.2, Z1], [x, WALLTOP, Z1]], n, cream);
    // cove, rack and ceiling
    const arc = [[W, WALLTOP], [1.5, 3.12], [1.3, 3.27], [0.95, 3.36], [0.5, ROOF], [0, ROOF + 0.015]];
    for (let i = 0; i < arc.length - 1; i++) {
      const [xa, ya] = arc[i], [xb, yb] = arc[i + 1], l = Math.hypot(xb - xa, yb - ya);
      k.face([[s * xa, ya, Z0], [s * xb, yb, Z0], [s * xb, yb, Z1], [s * xa, ya, Z1]], [-s * (yb - ya) / l, -(xa - xb) / l, 0], pale);
    }
    k.box(Math.min(s * 0.86, s * 0.98), 3.335, Z0 + 0.2, Math.max(s * 0.86, s * 0.98), 3.35, Z1 - 0.2, pale, 2);
    k.box(Math.min(s * W, s * 1.06), 2.86, Z0, Math.max(s * W, s * 1.06), 2.885, Z1, [0.5, 0.5, 0.5], 4);
    k.box(Math.min(s * 1.08, s * 1.04), 2.84, Z0, Math.max(s * 1.08, s * 1.04), 2.92, Z1, [0.6, 0.6, 0.62], 4);
    for (let i = first; i <= last; i += 2) k.box(Math.min(s * W, s * 1.06), 2.8, (i + 0.5) * PITCH - 0.015, Math.max(s * W, s * 1.06), 2.862, (i + 0.5) * PITCH + 0.015, [0.45, 0.45, 0.46], 4);
    for (const [z0, d] of [[-7.6, 0.52], [-4.1, 0.6], [1.2, 0.5], [3.4, 0.62], [6.1, 0.5]]) k.soft(s * 1.3, 3.0, z0 * s, 0.36, 0.22, d, 0.05, s > 0 ? [0.3, 0.06, 0.05] : [0.08, 0.1, 0.12]);
  }
  for (const e of [-1, 1]) {
    const z = e < 0 ? Z0 : Z1, n = [0, 0, -e];
    k.face([[-W, FLOOR, z], [-0.7, FLOOR, z], [-0.7, ROOF, z], [-W, ROOF, z]], n, cream); k.face([[0.16, FLOOR, z], [W, FLOOR, z], [W, ROOF, z], [0.16, ROOF, z]], n, cream);
    k.face([[-0.7, 3.2 - 0.25, z], [0.16, 2.95, z], [0.16, ROOF, z], [-0.7, ROOF, z]], n, cream);
    k.face([[-0.7, FLOOR, z + e * 0.03], [0.16, FLOOR, z + e * 0.03], [0.16, 2.95, z + e * 0.03], [-0.7, 2.95, z + e * 0.03]], n, [0.33, 0.35, 0.38], 4);
    k.face([[-0.42, 1.9, z + e * 0.02], [-0.12, 1.9, z + e * 0.02], [-0.12, 2.6, z + e * 0.02], [-0.42, 2.6, z + e * 0.02]], n, [0.05, 0.06, 0.07], 4);
    k.face([[-0.55, 2.98, z - e * 0.012], [0.55, 2.98, z - e * 0.012], [0.55, 3.15, z - e * 0.012], [-0.55, 3.15, z - e * 0.012]], n, [0, 0, 0], 5);
  }
  const shell = new THREE.Mesh(k.geometry(), mat); shell.castShadow = true; group.add(shell);

  // the panes: a faint ghost of the lit saloon, strongest when it is dark outside
  const pane = new Kit();
  for (const s of [-1, 1]) pane.face([[s * 1.64, WIN_Y - 0.42, Z0], [s * 1.64, WIN_Y + 0.42, Z0], [s * 1.64, WIN_Y + 0.42, Z1], [s * 1.64, WIN_Y - 0.42, Z1]], [-s, 0, 0], pale);
  const glass = new THREE.Mesh(pane.geometry(), material({
    side: THREE.DoubleSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: u,
    vs: 'varying vec3 vP, vL; void main(){ vP = position; place(position, normal); vL = (vW - cameraPosition) * mat3(modelMatrix); }',
    fs: /* glsl */`uniform float uLight; varying vec3 vP, vL;
      void main(){
        vec3 d = normalize(vL); d.x = -d.x;
        float t = 3.1 / max(abs(d.x), .08), y = vP.y + d.y * t, z = vP.z + d.z * t;
        vec3 c = vec3(.46, .42, .35) * smoothstep(1.2, 2.6, y);
        c = mix(c, vec3(1.6, 1.45, 1.2), smoothstep(3.2, 3.3, y) * (1. - smoothstep(3.5, 3.7, y)));
        vec2 w = abs(vec2((fract(z / 1.04 + .5) - .5) * 1.04, y - 2.33)) - vec2(.22, .22);
        c *= 1. - .9 * smoothstep(.12, .09, length(max(w, 0.)));
        float ts = 1.1 / max(abs(d.x), .08), sy = vP.y + d.y * ts, sz = fract((vP.z + d.z * ts) / 1.04 + .1) - .5;
        c = mix(c, vec3(.03, .06, .16), smoothstep(.2, .16, abs(sz)) * smoothstep(2.56, 2.5, sy));
        float fr = .06 + .94 * pow(1. - abs(d.x), 5.);
        gl_FragColor = vec4(c * fr * uLight * 1.1, 1.);
        /*OUT*/
      }`,
  }));
  glass.renderOrder = 30; group.add(glass);

  // ---- seats: three on the +x side, two on the -x side, all facing forward
  const s = new Kit(), navy = [0.035, 0.075, 0.2], cloth = [0.8, 0.79, 0.75], grey = [0.16, 0.165, 0.18];
  s.soft(0, 1.69, 0.02, 0.43, 0.16, 0.48, 0.06, navy, 1);
  s.soft(0, 2.08, -0.27, 0.43, 0.76, 0.13, 0.055, navy, 1, -0.2);
  s.soft(0, 2.42, -0.35, 0.37, 0.2, 0.15, 0.055, navy, 1, -0.2);
  s.soft(0, 2.43, -0.333, 0.3, 0.2, 0.145, 0.05, cloth, 1, -0.2);
  for (const x of [-0.235, 0.235]) s.soft(x, 1.9, -0.06, 0.05, 0.05, 0.4, 0.02, grey, 4);
  s.box(-0.2, FLOOR, -0.14, 0.2, 1.6, 0.1, [0.1, 0.105, 0.115]);
  s.soft(0, 2.02, -0.375, 0.36, 0.26, 0.02, 0.009, [0.2, 0.2, 0.21], 4, -0.2);
  const rows = [], SX = [1.28, 0.8, 0.32, -0.86, -1.3];
  for (let i = first; i <= last; i++) for (const x of SX) rows.push([x, i * PITCH - 0.2]);
  const seats = new THREE.InstancedMesh(s.geometry(), mat, rows.length), m4 = new THREE.Matrix4();
  rows.forEach(([x, z], i) => seats.setMatrixAt(i, m4.makeTranslation(x, 0, z)));
  seats.castShadow = true; seats.frustumCulled = false; group.add(seats);

  // ---- lunch: the tray down, a bento, a bottle of tea
  const t = new Kit(), TX = 1.28, TZ = 1.27;
  t.soft(TX, 1.985, TZ, 0.4, 0.02, 0.27, 0.009, [0.34, 0.33, 0.32], 4);
  for (const x of [-0.17, 0.17]) t.beam([TX + x, 1.975, TZ + 0.1], [TX + x, 1.87, TZ + 0.3], 0.008, [0.4, 0.4, 0.4], 4);
  t.box(TX - 0.17, 1.996, TZ - 0.1, TX + 0.05, 2.035, TZ + 0.07, [0.02, 0.018, 0.018], 4);
  t.box(TX - 0.162, 2.03, TZ - 0.092, TX + 0.042, 2.037, TZ + 0.062, [0.3, 0.02, 0.015], 0);
  t.box(TX - 0.155, 2.036, TZ - 0.085, TX - 0.065, 2.046, TZ + 0.055, [0.82, 0.8, 0.74], 0);
  t.soft(TX - 0.11, 2.048, TZ - 0.015, 0.022, 0.014, 0.022, 0.006, [0.55, 0.03, 0.04]);
  for (const [x, z, c] of [[-0.03, -0.06, [0.78, 0.5, 0.07]], [-0.03, -0.02, [0.75, 0.22, 0.09]], [0.015, -0.05, [0.1, 0.28, 0.05]], [0.01, 0.02, [0.45, 0.2, 0.07]], [-0.035, 0.035, [0.75, 0.3, 0.18]]]) t.soft(TX + x, 2.045, TZ + z, 0.036, 0.022, 0.036, 0.009, c);
  t.beam([TX - 0.16, 2.048, TZ + 0.085], [TX + 0.05, 2.048, TZ + 0.075], 0.003, [0.55, 0.36, 0.18]); t.beam([TX - 0.16, 2.048, TZ + 0.095], [TX + 0.05, 2.048, TZ + 0.083], 0.003, [0.55, 0.36, 0.18]);
  t.soft(TX + 0.125, 2.08, TZ + 0.01, 0.062, 0.17, 0.062, 0.026, [0.16, 0.3, 0.06], 4); t.soft(TX + 0.125, 2.075, TZ + 0.01, 0.064, 0.085, 0.064, 0.027, [0.7, 0.74, 0.55]); t.soft(TX + 0.125, 2.177, TZ + 0.01, 0.034, 0.026, 0.034, 0.01, [0.8, 0.8, 0.78]);
  const lunch = new THREE.Mesh(t.geometry(), mat); lunch.castShadow = true; group.add(lunch);
  car.group.add(group);

  // ---------------------------------------------------------------- driver's desk, in the leading car
  const desk = new THREE.Group(); desk.visible = false;
  const dash = document.createElement('canvas'); dash.width = 1024; dash.height = 256;
  const dashTex = new THREE.CanvasTexture(dash); dashTex.colorSpace = THREE.SRGBColorSpace;
  const d = new Kit(), black = [0.028, 0.03, 0.034], frame = [0.06, 0.063, 0.07];
  // coaming, sloping panel, side consoles
  d.soft(0, 2.06, 5.95, 2.3, 0.12, 0.7, 0.05, black, 1); d.soft(0, 2.2, 5.86, 1.14, 0.34, 0.09, 0.04, black, 1, 0.3);
  d.soft(0, 1.98, 5.5, 2.2, 0.06, 0.5, 0.025, frame, 0);
  
  for (const x of [-1, 1]) d.soft(x * 1.08, 1.98, 4.7, 0.24, 0.4, 1.3, 0.05, frame);
  d.face([[-1.6, 0.6, 5.72], [1.6, 0.6, 5.72], [1.6, 2.1, 5.72], [-1.6, 2.1, 5.72]], [0, 0, -1], [0.07, 0.072, 0.08]); d.face([[-1.6, 1.0, 2], [1.6, 1.0, 2], [1.6, 1.0, 6], [-1.6, 1.0, 6]], [0, 1, 0], [0.05, 0.05, 0.055]);
  for (const s of [-1, 1]) d.face([[s * 1.6, 0.9, 2], [s * 1.6, 0.9, 6.6], [s * 1.6, 2.02, 6.6], [s * 1.6, 2.02, 2]], [-s, 0, 0], [0.09, 0.092, 0.1]);
  // throttle and brake
  for (const [x, c] of [[-0.86, [0.5, 0.5, 0.52]], [0.86, [0.4, 0.05, 0.04]]]) { d.beam([x, 1.98, 5.5], [x, 2.14, 5.44], 0.012, [0.5, 0.5, 0.5], 4); d.soft(x, 2.15, 5.435, 0.11, 0.035, 0.035, 0.015, c, 4); }
  // windscreen surround: pillars that follow the canopy, header and a centre wiper
  const rim = [];
  for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI; rim.push([Math.cos(a) * 1.5, 1.98 + Math.sin(a) ** 0.62 * 1.2, 6.1 - Math.sin(a) * 1.0]); }
  for (let i = 0; i < 24; i++) d.beam(rim[i], rim[i + 1], 0.055, black);
  for (let i = 0; i < 24; i++) { const a = rim[i], b = rim[i + 1]; d.face([a, b, [b[0] * 1.45, b[1] + 0.5, b[2] - 0.5], [a[0] * 1.45, a[1] + 0.5, a[2] - 0.5]], [0, -0.5, -0.8], [0.1, 0.1, 0.11]); }
  d.beam([-0.2, 2.2, 7.0], [0.75, 2.36, 6.8], 0.008, [0.02, 0.02, 0.02]);
  const deskMesh = new THREE.Mesh(d.geometry(), mat); desk.add(deskMesh);
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.265), new THREE.MeshBasicMaterial({ map: dashTex, toneMapped: false, side: THREE.DoubleSide }));
  panel.rotation.order = 'YXZ'; panel.rotation.set(-0.3, Math.PI, 0); panel.position.set(0, 2.215, 5.79);
  desk.add(panel);
  train.vehicles[0].group.add(desk);

  let shown = '', dashed = '';
  return {
    group, desk, uniforms: u,
    /** side -1: the pair of seats; +1: the three abreast, toward the sun */
    sit(side) { lunch.position.x = side > 0 ? 0 : -2.58; },
    show(mode) {
      group.visible = mode === 'seat'; desk.visible = mode === 'cab';
      car.body.layers[mode === 'seat' ? 'disable' : 'enable'](0); train.vehicles[0].body.layers[mode === 'cab' ? 'disable' : 'enable'](0);
      for (const e of car.extras) e.visible = mode !== 'seat';
    },
    /** The sign over the door: next stop, speed. */
    sign(text) {
      if (text === shown) return;
      shown = text;
      const c = canvas.getContext('2d');
      c.fillStyle = '#0a0806'; c.fillRect(0, 0, 1024, 160);
      c.fillStyle = '#ffb04a'; c.font = '600 92px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(text, 512, 84, 990);
      screen.needsUpdate = true;
    },
    instruments({ kmh, max, next, dist, clock }) {
      const key = `${kmh}|${next}|${dist}|${clock}`;
      if (key === dashed) return;
      dashed = key;
      const c = dash.getContext('2d');
      c.fillStyle = '#06090d'; c.fillRect(0, 0, 1024, 256);
      c.strokeStyle = '#1d2a36'; c.lineWidth = 4; for (const x of [8, 352, 696]) { c.strokeRect(x, 8, 320, 240); }
      c.textAlign = 'center'; c.fillStyle = '#e8f2fa'; c.font = '700 120px system-ui, sans-serif'; c.fillText(kmh, 512, 150);
      c.font = '500 30px system-ui, sans-serif'; c.fillStyle = '#7f95a8'; c.fillText('km/h', 512, 190);
      c.fillStyle = '#16222d'; c.fillRect(372, 212, 280, 14); c.fillStyle = '#f0b04a'; c.fillRect(372, 212, 280 * Math.min(1, kmh / max), 14);
      c.fillStyle = '#7f95a8'; c.fillText('NEXT', 168, 60); c.fillStyle = '#ffce7a'; c.font = '600 42px system-ui, sans-serif'; c.fillText(next, 168, 120, 300); c.fillStyle = '#e8f2fa'; c.fillText(dist, 168, 190);
      c.fillStyle = '#7f95a8'; c.font = '500 30px system-ui, sans-serif'; c.fillText('TIME', 856, 60); c.fillStyle = '#e8f2fa'; c.font = '600 72px system-ui, sans-serif'; c.fillText(clock, 856, 150);
      c.fillStyle = '#3ddc84'; c.beginPath(); c.arc(790, 208, 10, 0, 7); c.fill(); c.font = '500 26px system-ui, sans-serif'; c.fillText('ATC', 850, 217);
      dashTex.needsUpdate = true;
    },
  };
}
