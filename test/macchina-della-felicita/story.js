// The eight panels of the comic, in order. set() places everybody, run() plays the scene.
import { Merlina, Gnammy, Frisky, Bacon, Machine, Bulb, fry } from './actors.js';
import { THREE, P, INK, build, ring, shape, slab, ball } from './ink.js';
import { scene, resto, door, TRUNK, burst } from './world.js';
const FRY = ['#ffd23f', '#ffe27a'], CRUMB = ['#c98a48', '#7a3a24', '#e3a862'], PARTY = ['#ff6fa3', '#ffd23f', '#5cc6ef', '#79c553', '#b07cf0', '#ffffff'];
export function makeStory(c) {
  const { tw, wait, E, camTo, shot, caption, bubble, touch, sfx, audio } = c;
  const all = [], add = (a, s = 1) => { scene.add(a.root); a.size = s; all.push(a); return a; };
  const m1 = add(Merlina()), g2 = add(Gnammy()), f3 = add(Frisky()), m4 = add(Merlina()), g4 = add(Gnammy()), f4 = add(Frisky()), F = add(Frisky()), M = add(Merlina()), N = add(Gnammy()), B = add(Bacon());
  const mac = Machine(); mac.g.position.set(154.3, 0, -1.7); scene.add(mac.g); const bulb = Bulb(); scene.add(bulb.g);
  const bait = fry(1.35, .22); scene.add(bait); const dream = new THREE.Group(), dm = Machine(); // thought cloud
  dream.add(build([P(slab(shape(ring([[-2.1, 0], [-2, .8], [-1.2, 1.1], [-.6, 1.6], [.4, 1.5], [1.1, 1.25], [1.9, .95], [2.1, .1], [1.8, -.7], [.9, -.95], [0, -1.15], [-1, -.95], [-1.8, -.75]])), .2, .1, 3), '#ffffff'), P(ball(.24), '#ffffff', -.5, -1.65, 0), P(ball(.15), '#ffffff', -.75, -2.15, 0)])); dm.g.scale.setScalar(.36); dm.g.position.set(-.1, -.62, .35); dm.sh.visible = false; dream.add(dm.g); scene.add(dream);
  const dotsG = Array.from({ length: 12 }, () => { const d = build([P(ball(.1, 10, 8), INK)], { outline: false }); d.visible = false; scene.add(d); return d; });
  let flying = 0; // flying: height of the machine, 0 on the ground
  const walk = async (a, x, v = 4.5, e = E.lin) => { const x0 = a.root.position.x, d = Math.abs(x - x0) / v; a.walk = 1; a.turn = Math.sign(x - x0) * .5; let s = 0; await tw(d, (k, r) => { a.root.position.x = x0 + (x - x0) * k; if (r * d * 3.5 > s) { s++; sfx.step(); } }, e); a.walk = 0; a.turn = 0; };
  const hop = async (a, h = 1, d = .5, snd = true) => { const y = a.y; a.boing(-3); if (snd) sfx.boing(); await tw(d, (k, r) => { a.y = y + Math.sin(r * Math.PI) * h; }, E.lin); a.y = y; a.boing(-5); };
  const leap = (a, x, y, z, h, d, f) => { const p = a.root.position, x0 = p.x, y0 = a.y, z0 = p.z; a.boing(4); return tw(d, (k, r) => { p.x = x0 + (x - x0) * k; p.z = z0 + (z - z0) * k; a.y = y0 + (y - y0) * k + Math.sin(r * Math.PI) * h; f && f(k, r); }, E.lin).then(() => a.boing(-6)); };
  const roll = async (a, x, turns, d) => { const x0 = a.root.position.x; a.pose('up'); for (const l of [a.leg.l, a.leg.r]) l.visible = false; await tw(.15, k => { a.y = -.5 * k; }); await tw(d, k => { a.root.position.x = x0 + (x - x0) * k; a.spin.rotation.z = -turns * 6.2832 * k; }, E.io); a.spin.rotation.z = 0; for (const l of [a.leg.l, a.leg.r]) l.visible = true; a.y = 0; a.boing(5); };
  const party = async (as, n = 99) => { for (let i = 0; i < n; i++) { as.forEach((a, j) => wait(j * .11).then(() => hop(a, .55, .42, false))); await wait(1.1); } };
  const jolt = async (a, d) => { a.jolt = 1; await wait(d); a.jolt = 0; };
  const land = a => { if (a.root.parent !== scene) scene.add(a.root); };
  const trio = () => { for (const a of [F, M, N]) { land(a); a.reset(); } F.at(138.7, 0, .1); M.at(141, 0, .5); N.at(143.2, 0, 0); };
  const base = () => { flying = 0; mac.power = 0; mac.glow = .45; mac.jets.visible = false; mac.fork.visible = false; mac.g.visible = true; mac.fly.rotation.z = 0; mac.fly.position.y = 2.1; mac.rash.forEach(r => { r.visible = true; }); mac.rg.visible = true; bulb.g.visible = false; bait.visible = false; dotsG.forEach(d => { d.visible = false; }); B.reset(); B.root.visible = true; };
  const lying = () => { B.at(151.4, .62, 1.1); B.tilt = Math.PI / 2; B.shadow.visible = false; B.look('out').pose('wide'); };
  const S = [
  { x: 5, mood: 'triste', shot: { x: 0, y: 1.45, z: 0, w: 4.4, h: 3.9, yaw: 0, pitch: .05 },
    set() { m1.reset().at(0); m1.look('hungry'); m1.root.scale.z = .05; door.rotation.y = 0; tw(.9, k => { m1.root.scale.z = .05 + .95 * k; }, E.back, { delay: .9 }); },
    async run() {
      caption('una mattina la uova merlina aveva fame', 'Una mattina la uova Merlina aveva fame.'); camTo({ yaw: -.42, pitch: .12, w: 5.4, h: 4.6, y: 1.7 }, 2.2); await wait(1.5);
      let hungry = true; (async () => { while (hungry) { m1.pose('belly').look('sad'); sfx.grumble(); await jolt(m1, .65); m1.look('hungry'); await wait(1.1); m1.pose('rest'); await wait(1.6); } })();
      await touch(m1.root, [0, 1.4, .4]); hungry = false; m1.jolt = 0; m1.look('smile').pose('up'); audio.mood('sole'); await hop(m1, .9); m1.pose('rest');
      caption('quindi andava al ristorante A', 'Quindi andava al ristorante A.'); camTo({ x: 14.2, y: 2.9, z: -1, w: 8.6, h: 7.2, yaw: -.24, pitch: .1 }, 3.2); await walk(m1, 14.6, 4.4, E.io);
      sfx.ding(); tw(.8, k => { door.rotation.y = -1.25 * k; }, E.back); m1.look('joy').pose('up'); await hop(m1, .8); burst(14.6, 3.2, .3, 16, FRY, { v: 3, s: .8 }); c.done(); party([m1], 2);
    } },
  { x: 48, mood: 'sole', shot: { x: 42, y: 1.75, z: 0, w: 5.2, h: 4.4, yaw: .3, pitch: .09 },
    set() { g2.reset().at(42); g2.pose('wave').look('grin'); },
    async run() {
      caption('quella stessa mattina gnammy2 il4 biscotto', 'Quella stessa mattina Gnammy il biscotto'); await hop(g2, .7); let w = true; (async () => { while (w) { g2.pose('up'); await wait(.45); g2.pose('wave'); await wait(.9); if (w) await hop(g2, .35, .4, false); } })();
      await touch(g2.root, [0, 1.8, .3]); w = false; g2.look('joy'); caption('voleva fare una gita al3 parco2 x trovare la felicita3', 'voleva fare una gita al parco per trovare la felicità.');
      await hop(g2, .8); camTo({ x: 53.6, y: 2.7, z: -.6, w: 8, h: 6.6, yaw: -.2, pitch: .09 }, 2.3); sfx.up(); burst(42.4, .4, .4, 14, CRUMB, { v: 3 }); await roll(g2, 54, 3, 2); burst(54, .5, .4, 18, CRUMB, { v: 4 }); g2.look('joy').pose('up'); await hop(g2, 1.2, .6); g2.look('grin').pose('wide'); c.done(); await party([g2], 3); g2.pose('wave');
    } },
  { x: 77, mood: 'sole', shot: { x: 76.7, y: 3.1, z: 0, w: 12.6, h: 7.6, yaw: .2, pitch: .1 },
    set() { f3.reset().at(81.6, 0, .7); f3.look('smile'); },
    async run() {
      caption('frisky era al3 parco2 a giocare allo scivolo elefante', "Frisky era al parco a giocare allo scivolo. (Elefante)"); await hop(f3, .5);
      for (let i = 0; i < 3; i++) {
        await touch(i ? f3.root : f3.root, [0, 1.6, .4]); f3.look('smile').pose('up'); f3.turn = -.5; sfx.up(); await leap(f3, 73.1, 2.68, .75, 1.9, .75); f3.turn = 0; await wait(.12);
        const z0 = f3.root.position.z; await tw(.16, k => { f3.root.position.z = z0 - .42 * k; f3.tilt = .12 * k; }, E.in); sfx.bonk(); c.shake(.9); f3.sv = -11; f3.look('dizzy'); burst(73, 5.6, .8, 12, FRY, { v: 4, up: 2 }); await wait(.42);
        if (i === 0) caption('ma era2 troppo alto per entrarci', 'Ma era troppo alto per entrarci.');
        f3.pose('up'); sfx.slide(); const pts = [[73.1, 2.68], ...TRUNK.map(p => [p[0], p[1] + .05]), [81.6, 0]], n = pts.length - 1; f3.turn = .4; await tw(1.05, k => { const q = Math.min(n - .001, k * n), a = q | 0, u = q - a; f3.root.position.x = pts[a][0] + (pts[a + 1][0] - pts[a][0]) * u; f3.y = pts[a][1] + (pts[a + 1][1] - pts[a][1]) * u; f3.root.position.z = .35 + .35 * k; f3.tilt = -.55 * Math.sin(k * Math.PI); }, k => k * k * (1.6 - .6 * k)); f3.turn = f3.tilt = 0; f3.boing(-7); sfx.boing(); burst(81.6, .2, .8, 8, ['#d9e0d6', '#ffffff'], { v: 2.5, up: 1 }); f3.look('worried').pose('rest'); await wait(.25);
      }
      audio.mood('triste'); camTo({ x: 80.9, y: 1.9, z: .3, w: 5.6, h: 4.6, yaw: -.2 }, 1.5); await wait(.5); f3.look('cry').pose('eyes'); sfx.cry(); c.done();
      for (let i = 0; i < 40; i++) { f3.jolt = .5; burst(f3.root.position.x + (i % 2 ? .45 : -.45), 1.2, 1.3, 2, ['#6cc4ec'], { v: 1.2, up: 1, s: .7 }); await wait(.4); f3.jolt = 0; await wait(.35); }
    } },
  { x: 111, mood: 'sole', shot: { x: 111, y: 1.9, z: 0, w: 6.2, h: 5, yaw: 0, pitch: .1 },
    set() { m4.reset().at(111, 0, .3); m4.look('hungry'); f4.reset().at(97, 0, .1); f4.look('worried'); g4.reset().at(125, 0, .1); dream.visible = false; },
    async run() {
      caption('merlina2 gnammy2 e frisky2 si incontravano per2 strada', 'Merlina, Gnammy e Frisky si incontravano per strada,'); await touch(m4.root, [0, 1.4, .4]);
      m4.look('oh').pose('call'); sfx.talk(3); camTo({ x: 111, y: 2.5, w: 9, h: 6.2, yaw: -.12 }, 1.5); await hop(m4, .5); await Promise.all([walk(f4, 108.2, 5.2), roll(g4, 113.9, -3, 2)]); m4.look('joy'); f4.look('joy'); g4.look('joy'); [m4, f4, g4].forEach(a => a.pose('up')); sfx.yay(); hop(f4, .8); hop(g4, .8); await hop(m4, 1); burst(111, 3.4, .5, 26, [...FRY, ...CRUMB, '#ffffff'], { v: 5 }); await wait(.9);
      [m4, f4].forEach(a => a.pose('rest').look('smile')); g4.look('grin').pose('wave'); caption('e2 decidono di andare alla macchina della felicita3 che gnammy3 gia cercava', 'e decidono di andare alla macchina della felicità che Gnammy già cercava.');
      dream.visible = true; dream.position.set(112.9, 5.5, 0); dream.scale.setScalar(.01); dm.glow = 1; sfx.idea(); camTo({ y: 3.3, h: 7.8, w: 9 }, 1); tw(.7, k => { dream.scale.setScalar(Math.max(.01, k)); }, E.back); await wait(1); await touch(dream, [0, .1, .4]);
      sfx.yay(); tw(.3, k => { dream.scale.setScalar(Math.max(.01, 1 - k)); }, E.in).then(() => { dream.visible = false; }); burst(113, 6, .4, 24, PARTY, { v: 5, up: 1 }); [m4, f4, g4].forEach(a => a.pose('wide').look(a === g4 ? 'grin' : 'smile')); await wait(.35); camTo({ x: 119.5, y: 2.4, h: 6.2, yaw: .16 }, 3); c.done(); await Promise.all([walk(f4, 116.7, 2.9), walk(m4, 119.5, 2.9), walk(g4, 122.4, 2.9)]); [m4, f4, g4].forEach(a => a.pose('up').look('joy')); party([f4, m4, g4], 4);
    } },
  { x: 150, mood: 'festa', shot: { x: 148.6, y: 2.8, z: 0, w: 12.4, h: 7, yaw: -.3, pitch: .12 },
    set() { base(); trio(); F.at(134.7, 0, .1); M.at(137, 0, .5); N.at(139.2, 0, 0); B.root.visible = false; B.at(154.5, 0, -4); },
    async run() {
      caption('la3 hanno trovata', "L'hanno trovata,"); await Promise.all([walk(F, 138.7), walk(M, 141), walk(N, 143.2)]); mac.glow = 1; [F, M, N].forEach(a => a.look('joy').pose('up')); sfx.yay(); let ok = true; (async () => { while (ok) await party([F, M, N], 1); })();
      camTo({ x: 153.2, y: 3.1, z: -1, w: 8.4, h: 6.6, yaw: -.2 }, 1.6); await touch(mac.g, [-.3, 2.6, 1]); ok = false; audio.mood('bullo'); B.root.visible = true; B.look('laugh').pose('up'); sfx.up(); await leap(B, 149.9, 0, .5, 4.6, .8); sfx.stomp(); c.shake(1.3); burst(149.9, .2, .7, 20, ['#d9e0d6', '#ffffff', '#c8161d'], { v: 5, up: 1 }); [F, M, N].forEach(a => a.pose('rest')); F.look('worried'); M.look('oh'); N.look('oh');
      camTo({ x: 151.6, y: 3, z: -.3, w: 8.6, h: 7, yaw: -.1 }, 1); caption('ma2 il2 bacon lha trovata2 prima', "ma il Bacon l'ha trovata prima!", true); await wait(1.3); B.pose('wide'); bubble(B.root, [0, 3.7, .2], 'esaudisci i miei desideri', 'Esaudisci i miei desideri!', { breaks: [0, 2] }); sfx.talk(9, true); await jolt(B, 1); B.pose('hips');
      await touch(B.root, [0, 2, .4]); B.look('laugh').pose('up'); for (let i = 0; i < 3; i++) { sfx.laugh(); await hop(B, .5, .36, false); sfx.stomp(); c.shake(.8); } B.pose('hips').look('smirk'); M.look('sad'); N.look('angry'); F.look('angry'); c.done();
    } },
  { x: 150, mood: 'bullo', shot: { x: 150.2, y: 2.6, z: 0, w: 6.4, h: 6, yaw: .22, pitch: .08 },
    set() { base(); trio(); F.look('angry'); M.look('sad'); N.look('angry'); B.at(149.9, 0, .7); B.look('smirk').pose('hips'); bulb.set(false); },
    async run() {
      caption('il3 bacon2 era3 il4 bullo della2 scuola', 'Il Bacon era il bullo della scuola.'); let bad = true; (async () => { while (bad) { await walk(B, 152, 2.4); await wait(.2); await walk(B, 149.4, 2.4); B.look('laugh'); sfx.laugh(); await jolt(B, .7); B.look('smirk'); } })();
      await wait(3.6); M.look('angry'); camTo({ x: 141.3, y: 3.3, z: 0, w: 8, h: 7.6, yaw: -.16 }, 1.7); await wait(1.1); bulb.g.visible = true; bulb.g.scale.setScalar(1); tw(1.1, k => { bulb.g.position.set(141.2, 12 - 6.5 * k, .6); }, E.bounce).then(() => sfx.pop()); await wait(1); await touch(bulb.g, [0, .2, .3], { delay: .2 });
      bulb.set(true); sfx.idea(); audio.mood('sole'); tw(.5, k => { bulb.g.scale.setScalar(.7 + .3 * k); }, E.back); caption('MA avevano un piano', 'Ma avevano un piano.'); F.look('smile'); M.look('smile'); N.look('grin'); [F, M, N].forEach((a, i) => { a.pose('up'); wait(i * .1).then(() => hop(a, .7, .5, !i)); }); await wait(1); F.turn = .5; N.turn = -.5; F.pose('call'); N.pose('call'); sfx.talk(5); c.done(); await wait(1.4); [F, M, N].forEach(a => { a.turn = 0; a.pose('rest'); });
    } },
  { x: 150, mood: 'bullo', shot: { x: 144.9, y: 3, z: 0, w: 14.6, h: 7.6, yaw: -.2, pitch: .1 },
    set() { base(); trio(); M.look('smile'); N.look('grin'); F.look('smile').pose('throwR'); F.at(142.6, 0, .9); N.at(140.3, 0, .2); M.at(138, 0, .5); B.at(150.6, 0, .9); B.look('smirk').pose('hips'); bait.visible = true; bait.position.set(143.75, 3.05, 1.2); bait.rotation.set(0, 0, .3); },
    async run() {
      caption('frisky3 getta una3 delle sue patatine come esca', 'Frisky getta una delle sue patatine come esca.'); await wait(.5);
      const sx = 143.75, sy = 3.05, land = k => 147.6 + k * 1.1, path = (r, k) => [sx + (land(k) - sx) * r, sy + (.15 - sy) * r * r + Math.sin(r * Math.PI) * (2 + k * 1.5)];
      let pw = .5; const p = new Promise(res => { let n = -1; touch(F.root, [1.1, 3.1, .4], { pull: true }).then(() => res()); c.setSling({
        pull(dx, dy) { const d = Math.hypot(dx, dy), k = Math.min(1, d / 150); pw = k; if (d < 8) return; F.tilt = .28 * k; bait.position.set(sx - .8 * k, sy - .45 * k, 1.2); F.sq = -.12 * k; if ((k * 9 | 0) !== n) { n = k * 9 | 0; sfx.stretch(k); } dotsG.forEach((o, i) => { const q = path((i + 1) / 13, k); o.visible = true; o.position.set(q[0], q[1], 1.2); o.scale.setScalar(1.15 - i * .05); }); },
        let(m) { if (m < 14) pw = .5; c.setSling(null); dotsG.forEach(o => { o.visible = false; }); res(); } }); });
      await p; c.calmHint(); F.tilt = -.2; F.sv = 7; F.pose('wave'); sfx.throw(); const bx = bait.position.x, by = bait.position.y; camTo({ x: 147.6, y: 2.8, w: 9.4, h: 6.6, yaw: .1 }, 1.3);
      await tw(1.05, k => { const q = path(k, pw), b = Math.max(0, 1 - k * 6); bait.position.set(q[0] + (bx - sx) * b, q[1] + (by - sy) * b, 1.3); bait.rotation.z = .3 - k * 12.9; }, E.lin); F.tilt = 0; sfx.tap(); const lx = land(pw); await tw(.3, (k, r) => { bait.position.y = .15 + Math.sin(r * Math.PI) * .5; }, E.lin); bait.rotation.z = Math.PI / 2; bait.position.set(lx, .14, 1.3);
      B.look('yum').pose('up'); sfx.pop(); await hop(B, .7); await wait(.3); B.pose('wide'); await walk(B, lx + .45, 3.4, E.in);
      B.look('oh').pose('up'); sfx.slip(); c.shake(.5); camTo({ x: 149.2, y: 2.9, w: 8.4, h: 6.4, yaw: -.06 }, .9); const x0 = B.root.position.x, fx = bait.position.x; tw(.7, k => { bait.position.x = fx - 1.2 * k; bait.rotation.z = Math.PI / 2 + k * 9.42; bait.position.y = .14 + Math.sin(k * Math.PI) * 1.2; }, E.lin); B.shadow.visible = false;
      await tw(1.25, (k, r) => { B.root.position.x = x0 + (151.4 - x0) * r; B.y = .62 * r + Math.sin(r * Math.PI) * 3.1; B.tilt = r * (Math.PI * 2.5); }, k => k < .5 ? k * 1.1 : .55 + (k - .5) * .9); lying(); B.sv = -6; sfx.thud(); c.shake(1.8); burst(149.6, .2, 1.3, 26, ['#d9e0d6', '#ffffff', '#ffe6d4'], { v: 6, up: 1 }); bubble(B.root, [-2, 1.5, .3], 'aah', 'Aah!', { life: 2.6 });
      audio.mood('festa'); [F, M, N].forEach(a => a.look('joy').pose('up')); await wait(.9); sfx.yay(); camTo({ x: 145, y: 2.9, w: 14, h: 7.4, yaw: -.16 }, 1.5); c.done(); party([F, M, N], 60);
    } },
  { x: 150, mood: 'festa', shot: { x: 149.8, y: 2.9, z: 0, w: 12.6, h: 7.2, yaw: .16, pitch: .11 },
    set() { base(); trio(); F.at(142.6, 0, .9); N.at(140.3, 0, .2); M.at(138, 0, .5); [F, M, N].forEach(a => a.look('joy')); lying(); },
    async run() {
      caption('I tre amici desiderano un2 mondo felice per3 tutti', 'I tre amici desiderano un mondo felice per tutti.');
      const ride = async (a, x0, x, y, z, s) => { await walk(a, x0, 6.5); const fp = mac.g.position; a.pose('up'); sfx.boing(); a.shadow.visible = false; await leap(a, fp.x + x, 2.1 + y, fp.z + z, 2.4, .7, k => { a.root.scale.setScalar(1 + (s - 1) * k); }); mac.fly.add(a.root); a.at(x, y, z); a.boing(-5); burst(fp.x + x, 2.3 + y, fp.z + z + .5, 6, FRY, { v: 2, up: 1, s: .7 }); };
      camTo({ x: 151.6, w: 10.6, h: 7.6, y: 3.3 }, 2); await Promise.all([ride(F, 150.2, -1.75, .2, .95, .74), wait(.25).then(() => ride(N, 150, -.75, 1.78, -.1, .72)), wait(.5).then(() => ride(M, 151, 2.15, .32, .15, .8))]); [F, M, N].forEach(a => a.pose('hold').look(a === N ? 'grin' : 'smile'));
      camTo({ x: 153.9, y: 3.6, z: -1, w: 8.2, h: 7, yaw: -.1 }, 1.1);
      let q = 0; while (q < 1) { await touch(mac.g, [-.1, 1.6, 1], { delay: q ? .9 : .3, press: true }); q += .3; do { q += .022; mac.power = Math.min(1, q); mac.glow = .5 + q * .9; sfx.charge(Math.min(1, q)); c.shake(.25 + q * .4); await wait(.05); } while (c.held && q < 1); }
      [F, M, N].forEach(a => a.look('joy').pose('up')); sfx.bloom(); mac.power = .3; const mp = c.toScreen(...c.where(mac.g, [0, 2.4, 0])), sky = [mp[0] / innerWidth, 1 - mp[1] / innerHeight]; c.sky(sky); tw(5, k => { c.flood(190 * k * k * k + 26 * k, 3.4 * Math.min(1, k * 1.7)); }, E.lin, { own: -1, key: 'flood' });
      burst(154, 3, 0, 60, PARTY, { v: 9, up: 6, g: 5, life: 3 }); mac.jets.visible = true; (async () => { for (let i = 0; i < 9; i++) { burst(149 + Math.random() * 9, 11, .5, 9, PARTY, { v: 3, up: 0, g: 3, life: 4 }); await wait(.5); } })(); camTo({ x: 153.6, y: 5.3, z: -1, w: 11, h: 9.6, yaw: .14, pitch: .06 }, 3.4); await tw(3, k => { flying = k; }, E.io); mac.glow = .8; (async () => party([F, N], 200))();
      await wait(1); caption('merlina3 mangia il5 bacon3', '(Merlina mangia il Bacon)'); M.look('oh'); sfx.up(); const bp = B.root.position; const x0 = bp.x, y0 = B.y, z0 = bp.z; B.look('oh');
      await tw(1, (k, r) => { const t = c.where(mac.fork, [.3, 2.2, 0]); bp.x = x0 + (t[0] - x0) * k; bp.z = z0 + (t[2] - z0) * k; B.y = y0 + (t[1] - y0) * k + Math.sin(r * Math.PI) * 2.4; B.tilt = Math.PI / 2 + k * 12.3; B.root.scale.setScalar(1 - .45 * k); }, E.out); B.root.visible = false; mac.fork.visible = true; mac.fork.scale.setScalar(.85); sfx.pop(); { const t = c.where(mac.fork, [.3, 2.2, .3]); burst(t[0], t[1], t[2], 20, ['#ee6b66', '#ffe6d4', '#ffffff'], { v: 4, up: 1 }); } M.look('joy'); camTo({ x: 155.2, y: 7.2, z: -1, w: 7.6, h: 7.2, yaw: .05 }, 1.5); M.pose('hold');
      for (let i = 2; i >= 0; i--) { await touch(mac.fork, [.2 + i * .12, 1.5 + i * .5, .3], { delay: .3 }); await tw(.2, k => { mac.fork.rotation.z = .12 - .62 * k; mac.fork.position.x = 1.05 + .25 * k; }, E.in); mac.rash[i].visible = false; sfx.crunch(); M.look('chew'); M.sv = -6; { const t = c.where(M.root, [-.1, 1.3, .7]); burst(t[0], t[1], t[2], 12, ['#ee6b66', '#ffe6d4'], { v: 3, up: 1.5, s: .7 }); } tw(.5, k => { mac.fork.rotation.z = -.5 + .62 * k; mac.fork.position.x = 1.3 - .25 * k; }, E.back); await wait(.3); sfx.crunch(); M.boing(-4); await wait(.35); M.look('joy'); }
      bubble(M.root, [.2, 2.25, .2], 'buono', 'Buono!'); sfx.talk(3); M.pose('up'); sfx.yay(); burst(154, 9, 0, 50, PARTY, { v: 8, up: 4, g: 4, life: 3.5 }); await wait(1.4); camTo({ x: 154, y: 4.7, w: 9.6, h: 10.4, yaw: -.12 }, 1.6); await wait(1.7); c.finish();
    } } ];
  for (const s of [...S].reverse()) s.set();
  return { scenes: S,
    poke(a) { if (a === B && a.tilt > 1) { a.sv -= 6; return sfx.grumble(); } sfx.boing(); a.boing(7); },
    update(dt, t) {
      for (const a of all) { const near = a.root.parent !== scene || Math.abs(a.root.position.x - shot.x) < 45; if (a.root.parent === scene && a !== B) a.root.visible = near; if (near) a.update(dt, t); }
      resto.visible = true; mac.g.visible = Math.abs(154 - shot.x) < 60; mac.update(t); if (dream.visible) { dm.update(t); dream.rotation.z = Math.sin(t * 1.6) * .03; }
      mac.fly.position.y = 2.1 + flying * 3.1 + Math.sin(t * 1.7) * .16 * flying; mac.fly.rotation.z = Math.sin(t * 1.2) * .035 * flying; mac.g.rotation.y = Math.sin(t * .7) * .12 * flying;
      if (mac.fork.visible && !mac.fork.userData.i) { mac.fork.userData.i = 1; mac.fork.position.set(1.05, .95, .75); mac.fork.rotation.z = .12; } if (!mac.fork.visible) { mac.fork.userData.i = 0; mac.fork.position.set(1.05, .95, .75); }
      if (bulb.g.visible) { bulb.g.rotation.z = Math.sin(t * 2.2) * .1; bulb.rays.children.forEach((r, i) => r.scale.setScalar(.85 + .25 * Math.sin(t * 9 + i))); }
    } };
}
