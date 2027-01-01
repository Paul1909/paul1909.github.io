// The eight panels of the comic, in order. set() places everybody, run() plays the scene.
import { Chomey, Giga, Peletto, Ciquita, Snail, Pizza, Cloche, Bill, Bulb, items } from './actors.js';
import { THREE, P, INK, build, ring, shape, slab, ball, pen, rbox, word } from './ink.js';
import { WORDS } from './words.js';
import { scene, hotel, BALC, shelf, SPOT, oven, fire, castle, gate, burst } from './world.js';
const FLOUR = ['#ffffff', '#fff3d8', '#e9e6df'], RED = ['#e0281f', '#ff5a3d'], GOLD = ['#ffd321', '#ffb629', '#fff0a0'], CRUMB = ['#e8b15f', '#c98339', '#e0281f', '#ffd23f'], PAPERS = ['#d9e0d6', '#ffffff'], SMOKE = ['#4b4650', '#8b8790', '#c9c6cc'];
export function makeStory(c) {
  const { tw, wait, E, camTo, shot, caption, bubble, touch, sfx, audio } = c;
  const all = [], add = a => { scene.add(a.root); all.push(a); return a; };
  const Ca = add(Chomey()), Ga = add(Giga()), Pa = add(Peletto()), C = add(Chomey()), Gi = add(Giga()), Pe = add(Peletto()), Q = add(Ciquita()), Pd = add(Peletto()), Qd = add(Ciquita(true));
  const pz = Pizza(); scene.add(pz.g); let carrier = null, hotelUp = 0, baking = 0, flood = 0;
  const bulb = Bulb(); scene.add(bulb.g); const snail = Snail(), it = { lumaca: snail.g }; for (const k in items) it[k] = items[k](); for (const k in it) shelf.add(it[k]);
  const dream = new THREE.Group(); // thought cloud with the slice, as drawn
  dream.add(build([P(slab(shape(ring([[-1.5, 0], [-1.65, .75], [-1.15, 1.2], [-.75, 1.75], [.0, 1.85], [.55, 1.55], [1.2, 1.4], [1.6, .75], [1.6, .0], [1.2, -.65], [.5, -.85], [-.2, -.75], [-.9, -.75]])), .2, .1, 3), '#ffffff'), P(ball(.27), '#ffffff', -.9, -1.3, 0), P(ball(.2), '#ffffff', -1.25, -1.8, 0), P(ball(.13), '#ffffff', -1.5, -2.2, 0),
    P(slab(shape([[0, 1.3], [.62, -.25], [-.62, -.3]]), .08, .03, 1), '#f7a928', 0, .05, .24), P(pen([[-.66, -.34, 0], [0, -.38, .02], [.66, -.28, 0]], .13), '#c98339', 0, .05, .28), ...[[0, .6, .12], [-.2, .08, .13], [.22, .1, .12]].map(([x, y, r]) => P(slab(shape(ring([[r, 0], [0, r], [-r, 0], [0, -r]])), .04, .02, 1), '#e0281f', x, y + .05, .32))])); scene.add(dream);
  const cl = Cloche(); cl.g.position.set(151, 1.35, .1); scene.add(cl.g);
  const bill = Bill([[150.4, 1.7, 1.15], [150.0, 3.2, 1.2], [148.9, 4.15, 1.2], [147.3, 3.95, 1.2], [146.3, 2.8, 1.3], [145.2, 1.65, 1.5], [143.9, 1.5, 1.6], [142.8, 2.4, 1.6], [141.7, 2.9, 1.6], [140.6, 2.1, 1.6], [139.6, 1.4, 1.6]]); scene.add(bill.g);
  const sign = (k, w) => { const g = build([P(rbox(w + .5, .98, .12, .12), '#ffffff'), P(word(WORDS[k], w, .05), INK, 0, 0, .07)]); g.visible = false; scene.add(g); return g; }, nome = sign('peletto7', 2), povero = sign('povero', 2.2);
  const dotsG = Array.from({ length: 12 }, () => { const d = build([P(ball(.1, 10, 8), INK)], { outline: false }); d.visible = false; scene.add(d); return d; });

  const walk = async (a, x, v = 4.5, e = E.lin, z) => { const p = a.root.position, x0 = p.x, z0 = p.z, d = Math.max(.1, Math.hypot(x - x0, (z ?? z0) - z0) / v); a.walk = 1; a.turn = Math.sign(x - x0) * .5; let s = 0; await tw(d, (k, r) => { p.x = x0 + (x - x0) * k; if (z !== undefined) p.z = z0 + (z - z0) * k; if (r * d * 3.5 > s) { s++; sfx.step(); } }, e); a.walk = 0; a.turn = 0; };
  const hop = async (a, h = 1, d = .5, snd = true) => { const y = a.y; a.boing(-3); if (snd) sfx.boing(); await tw(d, (k, r) => { a.y = y + Math.sin(r * Math.PI) * h; }, E.lin); a.y = y; a.boing(-5); };
  const leap = (a, x, y, z, h, d, f) => { const p = a.root.position, x0 = p.x, y0 = a.y, z0 = p.z; a.boing(4); return tw(d, (k, r) => { p.x = x0 + (x - x0) * k; p.z = z0 + (z - z0) * k; a.y = y0 + (y - y0) * k + Math.sin(r * Math.PI) * h; f && f(k, r); }, E.lin).then(() => a.boing(-6)); };
  const party = async (as, n = 99) => { for (let i = 0; i < n; i++) { as.forEach((a, j) => wait(j * .11).then(() => hop(a, .5, .42, false))); await wait(1.1); } };
  const jolt = async (a, d) => { a.jolt = 1; await wait(d); a.jolt = 0; };
  const fly = (o, to, h, d, { spin = 0, s1, f } = {}) => { const p = o.position, a = p.clone(), q = o.rotation.z, s0 = o.scale.x; return tw(d, (k, r) => { const t = typeof to === 'function' ? to() : to; p.set(a.x + (t[0] - a.x) * k, a.y + (t[1] - a.y) * k + Math.sin(r * Math.PI) * h, a.z + (t[2] - a.z) * k); if (spin) o.rotation.z = q + spin * k; if (s1 !== undefined) o.scale.setScalar(s0 + (s1 - s0) * k); f && f(k, r); }, E.lin); };
  const sky = on => { const z = [[0, 0], [5, .32], [7.5, .55], [11, .85], [80, 3.4]][on], r0 = flood ? c.floodR() : [0, 0]; flood = on; return tw(on === 4 ? 2.6 : .9, k => c.flood(r0[0] + (z[0] - r0[0]) * k, r0[1] + (z[1] - r0[1]) * k), on === 4 ? E.in : E.io, { own: -1, key: 'flood' }); };
  const fall = (a, s, d = .5) => { a.shadow.visible = false; return tw(d, k => { a.tilt = s * Math.PI / 2 * k; a.y = .55 * k; }, E.bounce); };
  const mouthOf = a => c.where(a.fz, [a.mouth[0], a.mouth[1] * a.root.scale.y, a.mouth[2]]);
  const eat = async (a, i) => { const s = pz.slices[i]; scene.attach(s); sfx.pop(); a.look('oh'); await fly(s, () => { const m = mouthOf(a); return [m[0], m[1], m[2] + .25]; }, 1, .5, { s1: .55 }); for (let n = 0; n < 3; n++) { sfx.crunch(); a.look('chew'); a.boing(-4); const m = mouthOf(a); burst(m[0], m[1], m[2] + .3, 8, CRUMB, { v: 3, up: 1.5, s: .7 }); s.scale.setScalar(.38 - n * .18); await wait(.24); } s.visible = false; a.look('joy'); };
  const reset = () => { pz.g.visible = false; carrier = null; bulb.g.visible = dream.visible = false; baking = 0; fire.visible = false; dotsG.forEach(d => { d.visible = false; }); };
  const shelfUp = (gone = false) => { for (const k in it) { const o = it[k]; if (o.parent !== shelf) shelf.add(o); o.position.set(...SPOT[k]); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.visible = !gone; } };
  const front = () => { Ca.reset().at(-2, 0, -.3); Ga.reset().at(2.05, 0, -.5); Pa.reset().at(0, 0, 1); };
  const dine = () => { C.reset().at(54.7, 0, .2); Gi.reset().at(60.2, 0, .1); Pe.reset().at(53.3, 0, 1.6); };
  const onTable = () => { pz.full(); pz.g.position.set(57.4, 1.35, .2); };
  const S = [
  { x: 0, mood: 'sole', shot: { x: .05, y: 1.9, z: 0, w: 6.1, h: 4.9, yaw: 0, pitch: .06 },
    set() { front(); hotelUp = 0; dream.visible = false; Ca.pose('up'); Pa.pose('wide'); if (!c.seen) for (const a of [Ca, Ga, Pa]) a.root.scale.z = .05; for (const a of [Ca, Ga, Pa]) { const z = a.root.scale.z; tw(.9, k => { a.root.scale.z = z + (1 - z) * k; }, E.back, { delay: .9 }); } },
    async run() {
      caption('I tre amici', 'I tre amici'); await wait(.5); Ca.pose('rest'); Pa.pose('rest');
      const L = [{ a: Ca, o: [0, 1.5, .4], w: 'chomey', t: 'Chomey', u: [-.35, 2.95, 0], p: 'up' }, { a: Ga, o: [0, 2.3, .4], w: 'giga aran cio', t: 'Giga Arancio', u: [.1, 3.95, 0], p: 'monster' }, { a: Pa, o: [0, 1.2, .4], w: 'peletto_t', t: 'Peletto', u: [.1, 2.45, 0], p: 'wide' }], tags = [];
      while (L.length) { const i = await touch(L[0].a.root, L[0].o, { any: L.map(q => ({ obj: q.a.root, off: q.o })), delay: .35 }), q = L.splice(i, 1)[0]; q.a.look('joy').pose(q.p); tags.push(bubble(q.a.root, q.u, q.w, q.t, { cls: 'tag', breaks: [] })); if (q.a === Ga) { sfx.roar(); c.shake(.7); } else if (q.a === Ca) sfx.talk(5); else sfx.yay(); hop(q.a, .9); wait(1.1).then(() => q.a.pose('rest')); await wait(.3); }
      await wait(.9); tags.forEach(k => k()); caption('vivevano in un hotel', 'vivevano in un hotel.', true); [Ca, Ga, Pa].forEach(a => a.pose('rest')); await camTo({ y: 1.7, z: -3, w: 8.6, h: 7.6, pitch: .42 }, 1.5);
      await touch(hotel, [-.2, .3, -3.4]); sfx.whoosh(); sfx.flap(.1); sfx.flap(.25); camTo({ x: .2, y: 3.9, z: -3, w: 10, h: 9.4, yaw: -.12, pitch: .08 }, 1.5); await tw(.95, k => { hotelUp = k; }, E.back); sfx.stomp(); c.shake(1.2); burst(.2, .2, -2.6, 26, PAPERS, { v: 6, up: 1 }); [Ca, Ga, Pa].forEach(a => a.look('joy').pose('up')); await wait(.35);
      await Promise.all([[Ca, 0], [Pa, 1], [Ga, 2]].map(async ([a, i]) => { await wait(i * .28); sfx.up(); a.shadow.visible = false; await leap(a, hotel.position.x + BALC[i][0], BALC[i][1], hotel.position.z + 1.68, 2.2, .8, k => a.root.scale.setScalar(1 - (a === Ga ? .46 : .36) * k)); sfx.boing(); })); sfx.yay(); [Ca, Ga, Pa].forEach((a, i) => a.pose(i === 1 ? 'up' : 'wave')); burst(.2, 7.5, -2, 30, ['#ffffff', ...GOLD, '#ff82b4', '#86d957'], { v: 6, up: 3, g: 6, life: 2.4 }); c.done(); party([Ca, Pa, Ga], 60);
    } },
  { x: 2, mood: 'triste', shot: { x: .1, y: 2.9, z: 0, w: 7, h: 8.4, yaw: .1, pitch: .07 },
    set() { front(); hotelUp = 1; c.seen = true; dream.visible = false; [Ca, Ga, Pa].forEach(a => { a.look('hungry'); a.root.scale.z = 1; }); },
    async run() {
      caption('peletto voleva cucinare una pizza1 x tutti', 'Peletto voleva cucinare una pizza per tutti'); let h = true; (async () => { let i = 0; while (h) { const a = [Ga, Ca, Pa][i++ % 3]; a.pose('belly'); sfx.grumble(); await jolt(a, .6); await wait(.35); if (h) a.pose('rest'); } })();
      await touch(Pa.root, [0, 1.2, .4]); dream.visible = true; dream.position.set(1.55, 4.75, 1); dream.scale.setScalar(.01); Pa.pose('wide').look('oh'); sfx.idea(); camTo({ x: .4, y: 3, h: 8.6, w: 7.4 }, 1); tw(.7, k => dream.scale.setScalar(Math.max(.01, k)), E.back); await wait(.9); caption('perche avevano famissima esc', 'perché avevano famissima!', true);
      await touch(dream, [0, .5, .4], { delay: 1 }); h = false; audio.mood('cucina'); sfx.yay(); tw(.25, k => dream.scale.setScalar(Math.max(.01, 1 - k)), E.in).then(() => { dream.visible = false; }); burst(1.6, 5.2, 1, 34, CRUMB, { v: 6, up: 1 }); [Ca, Ga, Pa].forEach((a, i) => { a.jolt = 0; a.look('joy').pose('up'); wait(i * .1).then(() => hop(a, .9)); }); await wait(.9); c.done();
      camTo({ x: 6.5, y: 2.3, w: 7.4, h: 6, yaw: -.1 }, 2); await walk(Pa, 12.5, 6.5, E.io); party([Ca, Ga], 60);
    } },
  { x: 41, mood: 'cucina', shot: { x: 39.9, y: 2.75, z: 0, w: 9.3, h: 6.4, yaw: -.12, pitch: .12 },
    set() { reset(); dine(); Pe.at(36.5, 0, .9); Pe.look('panic'); shelfUp(); pz.raw(); pz.g.position.set(39.1, 1.33, .5); },
    async run() {
      caption('peletto2 fara un2 disastro', 'Peletto farà un disastro!'); await wait(.5); const T = [39.1, 1.5, .5];
      const left = ['farina', 'ketchup', 'miele', 'lumaca', 'zucchero'], mid = { farina: .6, ketchup: .5, miele: .5, lumaca: .3, zucchero: .4 };
      const act = {
        async farina(o) { await fly(o, [39.1, 3.6, .7], .8, .5, { spin: 2.5 }); for (let i = 0; i < 5; i++) { sfx.puff(); burst(38.7, 3.1, .9, 16, FLOUR, { v: 3, up: -1, g: 9, s: 1.3 }); await wait(.1); } c.shake(.5); burst(39, 1.7, .8, 50, FLOUR, { v: 8, up: 3, g: 3.5, life: 2, s: 1.5 }); sfx.puff(); const u = Pe.mat.uniforms.uDrain; tw(.25, k => { u.value = k; }); Pe.look('oh'); await tw(.3, k => o.scale.setScalar(Math.max(.01, 1 - k)), E.in); await wait(.5); Pe.boing(8); await jolt(Pe, .5); burst(36.5, 1.6, 1.2, 26, FLOUR, { v: 5, up: 3, g: 5 }); tw(.3, k => { u.value = 1 - k; }); },
        async ketchup(o) { await fly(o, [39.1, 3.4, .7], .8, .45, { spin: 3.1 }); for (let i = 0; i < 3; i++) { await tw(.12, k => { o.scale.set(1 + .3 * k, 1 - .35 * k, 1); }); sfx.splat(); burst(39.1, 2.3, .8, 14, RED, { v: 3, up: -2, s: .9 }); pz.top('ketchup'); c.shake(.35); await tw(.1, k => { o.scale.set(1.3 - .3 * k, .65 + .35 * k, 1); }); } burst(37.2, 1.9, 1.3, 16, RED, { v: 3, up: 1 }); Pe.boing(7); await fly(o, [33, 5, -2], 1.5, .5, { spin: 9 }); },
        async miele(o) { await fly(o, [39.1, 3.2, .7], .7, .5, { spin: 2.8 }); for (let i = 0; i < 6; i++) { burst(39.1 + (i % 3 - 1) * .4, 2.6, .7, 4, ['#ffc52e', '#ffe27a'], { v: .5, up: -.5, g: 5, s: 1.2 }); await wait(.1); } sfx.splat(); pz.top('miele'); await fly(o, [33.5, 4, -2], 1.5, .5, { spin: 7 }); },
        async lumaca(o) { sfx.talk(4); await fly(o, [41.2, 1.4, .8], 1, .4); sfx.boing(); await fly(o, [39.1, 1.49, .5], 2.2, .65, { spin: -6.2832 }); sfx.splat(); pz.g.visible && (pz.snail.g.visible = true); burst(39.1, 1.7, .6, 14, CRUMB, { v: 3, up: 2 }); },
        async zucchero(o) { await fly(o, [39.1, 3.8, .6], .6, .45, { spin: 3.2 }); sfx.tap(); for (let i = 0; i < 6; i++) { burst(39.1, 3.2, .7, 5, ['#ffffff'], { v: 2, up: 0, s: 1.2 }); sfx.tap(); await wait(.07); } pz.top('zucchero'); },
      };
      pz.slices.forEach(s => { s.tops.zucchero = s.tops.sugar; });
      while (left.length) {
        const i = await touch(it[left[0]], [0, mid[left[0]], .3], { any: left.map(k => ({ obj: it[k], off: [0, mid[k], .3] })), delay: .2 }), k = left.splice(i, 1)[0], o = it[k]; scene.attach(o); Pe.pose(left.length % 2 ? 'up' : 'offer'); Pe.turn = .35; await act[k](o); o.visible = false; Pe.look('panic'); pz.g.scale.set(1.12, 1.12, 1.12); tw(.3, q => pz.g.scale.setScalar(1.12 - .12 * q), E.back);
      }
      Pe.pose('up').look('joy'); Pe.turn = 0; sfx.boom(); c.shake(2); burst(39.1, 1.8, .6, 80, [...FLOUR, ...RED, ...GOLD], { v: 9, up: 5, life: 2 }); camTo({ x: 38.6, y: 2.2, w: 6.6, h: 5.4, yaw: .1, pitch: .34 }, 1.3); await hop(Pe, 1); await wait(.3); c.done(); party([Pe], 60);
    } },
  { x: 47, mood: 'cucina', shot: { x: 46.3, y: 2.6, z: 0, w: 7, h: 6.2, yaw: -.16, pitch: .1 },
    set() { reset(); dine(); Pe.at(43.9, 0, 1.3); Pe.look('grin'); shelfUp(true); pz.full(); pz.g.visible = false; fire.visible = true; baking = .12; },
    async run() {
      await wait(.3); let q = 0; while (q < 1) { await touch(oven, [0, 1.7, 1.1], { delay: q ? .8 : .2, press: true }); q += .22; do { q += .02; baking = .15 + q; sfx.charge(Math.min(1, q)); c.shake(.25 + q * .6); if (Math.random() < .3) burst(46.9, 5.2, -1.3, 3, SMOKE, { v: 1, up: 3, g: -1, life: 1.2 }); await wait(.05); } while (c.held && q < 1); }
      Pe.look('oh').pose('up'); sfx.boom(); c.shake(2.2); burst(46.9, 1.8, .2, 90, [...SMOKE, ...GOLD], { v: 10, up: 3, g: 4, life: 2 }); baking = .3; pz.g.visible = true; pz.g.position.set(46.9, 1.3, -.3); pz.g.scale.setScalar(.4); pz.steam.visible = false; pz.snail.g.rotation.x = -.95; caption('titolo pronta', 'Pizza-disastro pronta!');
      camTo({ x: 46.9, y: 1.6, z: 2.6, w: 3.3, h: 3.5, yaw: 0, pitch: 1.14 }, 1.5); await fly(pz.g, [46.9, 1.5, 2.6], 2.6, .9, { s1: 1, f: k => { pz.lay.rotation.z = k * 12.566; } }); pz.lay.rotation.z = 0; sfx.yay(); let sp = true; (async () => { while (sp) await tw(.05, () => { pz.lay.rotation.z += .006; }); })();
      await touch(pz.g, [0, .2, 0], { delay: .7 }); sp = false; pz.snail.g.rotation.x = 0; pz.steam.visible = true; caption('peletto3 offre la2 pizza3 ai suoi amici2', 'Peletto offre la pizza ai suoi amici.'); Pe.look('joy').pose('carry'); camTo({ x: 47, y: 2.3, z: .6, w: 6.4, h: 5.6, yaw: .14, pitch: .1 }, 1); sfx.up(); await fly(pz.g, () => [Pe.root.position.x, 2.68, Pe.root.position.z], 1.6, .7); sfx.boing(); Pe.boing(-7); carrier = Pe;
      camTo({ x: 56.6, y: 2.7, z: 0, w: 9, h: 6.4, yaw: -.1 }, 2.6); await walk(Pe, 53.3, 4, E.io, 1.6); [C, Gi].forEach(a => { a.look('joy').pose('up'); hop(a, .7); }); carrier = null; sfx.up(); await fly(pz.g, [57.4, 1.35, .2], 1.6, .7); sfx.stomp(); c.shake(.7); pz.lay.rotation.z = 0; burst(57.4, 1.6, .5, 16, CRUMB, { v: 4, up: 2 }); Pe.pose('wide').look('smile'); c.done(); party([C, Gi], 60);
    } },
  { x: 57.2, mood: 'triste', shot: { x: 56.8, y: 2.6, z: 0, w: 9.4, h: 6.2, yaw: .08, pitch: .16 },
    set() { reset(); dine(); onTable(); pz.lay.rotation.z = 0; C.look('hungry'); Gi.look('hungry'); Pe.look('panic'); },
    async run() {
      caption('gli amici3 di peletto4 dicono che la3 pizza_d e buona', 'Gli amici di Peletto dicono che la pizza-disastro è buona'); await wait(.4); C.turn = .5; Gi.turn = -.5;
      const order = [[Gi, 0], [C, 3], [Gi, 7], [C, 4], [Gi, 1], [C, 2]]; const bs = [];
      for (let i = 0; i < order.length; i++) {
        await touch(pz.g, [i % 2 ? -.5 : .5, .25, .3], { delay: .25 }); const [a, n] = order[i]; a.pose('offer'); await eat(a, n); a.pose('up'); hop(a, .6);
        if (i === 0) { audio.mood('cucina'); bs.push(bubble(Gi.root, [.1, 4, .2], 'che2 buona2 esc3', 'Che buona!', { breaks: [0], life: 3.4 })); sfx.talk(4, true); Pe.look('oh'); await wait(.5); }
        if (i === 1) { bubble(C.root, [.1, 2.9, .2], 'e_b davvero esc2 buonissima', 'È davvero buonissima!', { breaks: [0, 2], life: 3.6 }); sfx.talk(7); Pe.look('joy').pose('up'); hop(Pe, .7); await wait(.6); }
      }
      await wait(.3); caption('perche2 sono mostri', 'perché sono mostri!', true); camTo({ y: 2.9, w: 8.8, h: 5.8, yaw: -.12 }, .8); C.turn = Gi.turn = 0; for (let i = 0; i < 2; i++) { [C, Gi].forEach(a => { a.pose('monster').look('roar'); a.boing(8); jolt(a, .8); }); sfx.roar(); c.shake(1.8); if (!i) Pe.look('oh').pose('eyes'); await wait(1); } Pe.look('joy').pose('up'); C.look('joy'); Gi.look('joy'); sfx.yay(); c.done(); party([C, Gi, Pe], 60);
    } },
  { x: 57, mood: 'sole', shot: { x: 53.2, y: 2.9, z: .6, w: 5.2, h: 6, yaw: .2, pitch: .08 },
    set() { reset(); dine(); onTable(); pz.lay.rotation.z = 0; C.look('joy'); Gi.look('joy'); Pe.look('smile'); gate.rotation.y = 0; Q.reset().at(99.2, 0, -3); Q.hide = true; bulb.set(false); bulb.g.visible = true; bulb.g.position.set(53.3, 12, 1.6); tw(1.1, k => { bulb.g.position.y = 12 - 8.1 * k; }, E.bounce, { delay: 1 }); },
    async run() {
      await wait(.5); await touch(bulb.g, [0, .2, .3], { delay: .3 }); bulb.set(true); sfx.idea(); Pe.look('joy').pose('up'); hop(Pe, 1); caption('la4 pizza4 e4 cosi buona3 che3 la5 portano alla principessa ciquita', 'La pizza è così buona che la portano alla Principessa Ciquita.'); await wait(1.5);
      tw(.3, k => { bulb.g.position.y = 3.9 + k * 7; }, E.in).then(() => { bulb.g.visible = false; }); Pe.pose('carry'); sfx.up(); camTo({ x: 56.5, y: 2.6, z: 0, w: 9.4, h: 6.4, yaw: .05 }, 1); await fly(pz.g, () => [Pe.root.position.x, 2.68, Pe.root.position.z], 1.8, .75); sfx.boing(); carrier = Pe; Pe.boing(-7); audio.mood('festa');
      [C, Gi].forEach(a => a.pose('up')); await Promise.all([walk(C, 51, 6, E.io, 1.9), leap(Gi, 49, 0, 1.3, 2.6, .9)]);
      c.popUp(84); wait(2.6).then(() => { c.popUp(97); sfx.whoosh(); }); camTo({ x: 94.4, y: 3.5, z: -1, w: 11, h: 7.6, yaw: -.1, pitch: .09 }, 5, E.io, .25); await Promise.all([walk(Pe, 95, 8.6, E.io, .9), walk(C, 92.9, 8.6, E.io, 1.2), walk(Gi, 91, 8.6, E.io, .5)]); camTo({ x: 96.2, y: 3.7, w: 12, h: 8.2 }, 1);
      await touch(castle, [.55, 1.2, 1.5]); sfx.knock(); for (let i = 0; i < 3; i++) { tw(.1, k => { gate.rotation.y = -.05 * Math.sin(k * 3.14); }); await wait(.2); } [C, Gi, Pe].forEach(a => a.look('joy')); await wait(.4); c.done(); party([C, Gi], 60);
    } },
  { x: 97, mood: 'festa', shot: { x: 96.4, y: 3, z: 0, w: 11, h: 7, yaw: -.1, pitch: .1 },
    set() { reset(); C.reset().at(92.7, 0, 1.2); Gi.reset().at(91, 0, .2); Pe.reset().at(95, 0, .9); [C, Gi, Pe].forEach(a => a.look('joy')); Pe.pose('carry'); pz.full(); pz.lay.rotation.z = 0; carrier = Pe; gate.rotation.y = 0; Q.reset().at(99.2, 0, -3); Q.hide = true; Q.look('snob').pose('hips'); },
    async run() {
      caption('alla2 principessa2 ciquita2', 'Alla Principessa Ciquita'); sfx.fanfare(); Q.hide = false; tw(.7, k => { gate.rotation.y = -1.9 * k; }, E.back); await wait(.5); await walk(Q, 99.1, 3.4, E.io, .9); sfx.ding(); [C, Gi].forEach(a => a.pose('wide'));
      await touch(pz.g, [.2, .2, .5]); const s = pz.slices[0]; scene.attach(s); Q.pose('takeL'); sfx.pop(); const hand = () => c.where(Q.arm.l.lo, [0, 0, 0]).map((v, i) => v + [-.5, -.1, .25][i]);
      await fly(s, hand, 1.1, .7, { s1: .85 }); const hold = { on: true, k: .85 }; (async () => { while (hold.on) await tw(.02, () => { const p = Q.arm.l.lo.localToWorld(new THREE.Vector3(0, -.62, .18)); s.position.copy(p); s.rotation.set(-1.0, 0, 2.6 + Q.arm.l.rotation.z); }); })();
      await wait(.3); Q.pose('biteL').look('oh'); await wait(.45); sfx.crunch(); Q.look('chew'); { const m = mouthOf(Q); burst(m[0], m[1], m[2] + .2, 10, CRUMB, { v: 2, up: 1, s: .6 }); } camTo({ x: 98.2, y: 3, w: 6.2, h: 5.2 }, 1); [C, Gi, Pe].forEach(a => a.look('oh')); for (let i = 0; i < 3; i++) { await wait(.35); Q.boing(-2); sfx.tap(); }
      await wait(.35); audio.mood('bullo'); Q.look('yuck').pose('takeL'); sfx.yuck(); caption('la6 pizza5 non piace', 'la pizza non piace!', true); jolt(Q, .9); burst(98.9, 3, 1.4, 10, ['#8fcf5f', '#b7e08a'], { v: 2, up: 1, s: .7 }); Pe.look('panic'); C.look('zig'); Gi.look('gate'); await wait(.9); camTo({ x: 95.6, y: 3.1, w: 12.6, h: 7.2, yaw: .05 }, 1.1); await wait(.7);
      // pull her arm back and let the slice fly
      const from = () => { const p = s.position; return [p.x, p.y]; }, goal = k => [91, 3.1 + (k - .6) * .8], path = (r, k, f) => { const g = goal(k); return [f[0] + (g[0] - f[0]) * r, f[1] + (g[1] - f[1]) * r + Math.sin(r * Math.PI) * (1 + k * 1.9)]; }; let pw = .6;
      await new Promise(res => { let n = -1; touch(Q.root, [-.9, 2.3, .5], { pull: true, dir: 1 }).then(() => res()); c.setSling({
        pull(dx, dy) { const d = Math.hypot(dx, dy), k = Math.min(1, d / 150); pw = k; if (d < 8) return; Q.tilt = -.24 * k; Q.sq = -.1 * k; if ((k * 9 | 0) !== n) { n = k * 9 | 0; sfx.stretch(k); } const f = from(); dotsG.forEach((o, i) => { const q = path((i + 1) / 13, k, f); o.visible = true; o.position.set(q[0], q[1], .9); o.scale.setScalar(1.15 - i * .05); }); },
        let(m) { if (m < 14) pw = .6; c.setSling(null); dotsG.forEach(o => { o.visible = false; }); res(); } }); });
      c.calmHint(); hold.on = false; Q.tilt = .2; Q.sv = 6; Q.pose('offer'); sfx.throw(); const f = from(), z0 = s.position.z; await tw(.75, k => { const q = path(k, pw, f); s.position.set(q[0], q[1], z0 + (.7 - z0) * k); s.rotation.z += .28; s.rotation.x = -.5; }, E.lin); Q.tilt = 0;
      sfx.splat(); sfx.bonk(); c.shake(1.8); burst(91, 3.1, .8, 40, CRUMB, { v: 7, up: 3 }); Gi.look('dizzy').pose('up'); C.look('dizzy').pose('up'); fly(s, [95, 5, 1], 2, .55, { spin: 9 }).then(async () => { carrier = null; pz.g.position.set(Pe.root.position.x, 2.68, Pe.root.position.z); await fly(s, [95, 2.9, 1.3], 0, .2); sfx.splat(); s.visible = false; Pe.boing(-9); Pe.pose('wide').look('sad'); burst(95, 2.6, 1.3, 20, CRUMB, { v: 4, up: 2 }); await fly(pz.g, [96.6, .12, 2.2], 1.2, .6); pz.snail.g.rotation.y = 0; sfx.splat(); pz.steam.visible = false; burst(96.6, .3, 2.2, 24, CRUMB, { v: 5, up: 2 }); });
      fall(Gi, 1, .8); await wait(.25); await fall(C, -1, .7); sfx.thud(); c.shake(1.2); await wait(.7); Q.look('snob').pose('hips'); sfx.stomp(); Q.boing(-5); camTo({ x: 94.2, y: 2.8, w: 13.4, h: 6.8, yaw: -.06 }, 1.4); await wait(.5); c.done(); for (let i = 0; i < 40; i++) { await wait(1.4); jolt(Gi, .4); jolt(C, .4); sfx.grumble(); await wait(1.6); Pe.boing(3); }
    } },
  { x: 150, mood: 'sole', shot: { x: 149.6, y: 3.2, z: -1, w: 11, h: 7.6, yaw: -.14, pitch: .1 },
    set() { Pd.reset().at(141.4, 0, .9); Qd.reset().at(139.4, 0, 1.2); Pd.look('grin'); Qd.look('snob').pose('hips'); cl.dome.visible = true; cl.dome.position.set(0, .1, 0); cl.dome.rotation.z = 0; cl.rays.visible = false; bill.seg.forEach(s => { s.visible = false; s.home.y = s.y0; s.scale.setScalar(1); }); nome.visible = povero.visible = false; flood = 0; Pd.root.scale.setScalar(1); },
    async run() {
      caption('peletto6 per farsi perdonare porta la7 principessa3 al ristorante michelin', 'Peletto per farsi perdonare porta la Principessa al ristorante Michelin'); await Promise.all([walk(Pd, 148.3, 3.4, E.io, .5), (async () => { await walk(Qd, 149.4, 4, E.io, 2.3); await walk(Qd, 153.5, 4, E.out, .7); })()]); Qd.pose('hips'); Pd.pose('offer');
      await touch(cl.g, [0, .5, .9]); sfx.ding(); audio.mood('festa'); tw(.9, k => { cl.dome.position.set(1.5 * k, .1 + 6 * k, 0); cl.dome.rotation.z = -3 * k; }, E.out).then(() => { cl.dome.visible = false; }); cl.rays.visible = true; sfx.idea(); await wait(.5); const mp = c.toScreen(151, 1.6, 0); c.sky([mp[0] / innerWidth, 1 - mp[1] / innerHeight]); sfx.bloom(); sky(4); Qd.look('joy').pose('up'); hop(Qd, .7); Pd.look('joy').pose('up'); hop(Pd, .8); burst(151, 2, .6, 50, ['#ff6fa3', '#ffffff', ...GOLD, '#b07cf0'], { v: 8, up: 6, g: 5, life: 2.8 }); camTo({ w: 11.4, h: 8.4, y: 3.5, yaw: .08 }, 2.6); await wait(2.6); Qd.pose('kiss').look('kiss');
      caption('e5 peletto6 paga cosi2 tanto', 'e Peletto paga così tanto'); audio.mood('cucina'); sfx.ding(); Pd.look('oh').pose('wide'); let shown = 0; const print = async n => { for (; shown < n; shown++) { const s = bill.seg[shown]; s.visible = true; s.scale.setScalar(.01); tw(.25, k => s.scale.setScalar(Math.max(.01, k)), E.back); sfx.tap(); await wait(.045); } }; camTo({ x: 147.6, y: 2.9, z: 0, w: 9.6, h: 7, yaw: -.06 }, 1.4); await print(Math.ceil(bill.n * .18));
      const u = Pd.mat.uniforms.uDrain; for (let i = 0; i < 4; i++) {
        await touch(Pd.root, [0, 1.2, .5], { delay: .3 }); sfx.coin(); Pd.look(i < 1 ? 'panic' : 'sad').pose(i % 2 ? 'wide' : 'up'); hop(Pd, .5, .4, false); const a = u.value, s0 = Pd.root.scale.x; tw(.6, k => { u.value = a + ((i + 1) / 4 - a) * k; Pd.root.scale.setScalar(s0 - .045 * k); });
        for (let j = 0; j < 3; j++) burst(148.3, 1.7, 1.2, 12, GOLD, { v: 6, up: 6, life: 1.7, s: 1.2 }); c.shake(.5); sky(3 - i); await print(Math.ceil(bill.n * (.18 + .82 * (i + 1) / 4)));
      }
      audio.mood('triste'); await wait(.3); caption('da cambiare il suo nome in2', 'da cambiare il suo nome in'); Pd.look('poor').pose('rest'); nome.visible = true; nome.position.set(148.3, 2.95, .5); camTo({ x: 148.5, y: 2.6, z: 0, w: 5.8, h: 5.8, yaw: .1, pitch: .07 }, 1.7); tw(.5, k => nome.scale.setScalar(Math.max(.01, k)), E.back); sfx.pop(); bill.seg.forEach((s, i) => { const y = s.home.y; wait(.3 + i * .01).then(() => tw(.5, k => { s.home.y = y * (1 - k) + .1 * k; s.scale.y = 1 - .7 * k; }, E.bounce)).then(() => { s.visible = false; s.home.y = y; s.scale.y = 1; }); });
      await touch(Pd.root, [0, 1.2, .5], { delay: 1.1 }); povero.visible = true; nome.rotation.z = povero.rotation.z = 0; povero.scale.setScalar(1); sfx.up(); await tw(.45, k => { povero.position.set(148.2, 11 - 7.07 * k, .52); }, E.in); sfx.thud(); c.shake(2); Pd.boing(-9); tw(.5, k => { nome.position.y = 2.95 - .12 * Math.sin(k * 3.14); nome.rotation.z = -.05 * k; povero.rotation.z = .05 * k; }); burst(148.2, 3.8, .8, 26, PAPERS, { v: 6, up: 2 }); sfx.cry(); await wait(.8); camTo({ x: 148.3, y: innerHeight > innerWidth ? 1.5 : 2.2, w: 6.4, h: 6.4 }, 1.2); await wait(.9); c.finish(); for (let i = 0; i < 60; i++) { burst(148 + (i % 2) * .6, 1.5, 1.2, 2, ['#8fd6f5'], { v: 1.2, up: 1, s: .7 }); await wait(.8); }
    } } ];
  for (const s of [...S].reverse()) s.set(); c.seen = false; hotelUp = 0;
  return { scenes: S,
    poke(a) { sfx.boing(); a.boing(7); },
    update(dt, t) {
      for (const a of all) { const near = !a.hide && Math.abs(a.root.position.x - shot.x) < 40; a.root.visible = near; if (near) a.update(dt, t); }
      hotel.visible = Math.abs(shot.x) < 60; hotel.rotation.x = -Math.PI / 2 * (1 - hotelUp); hotel.scale.z = Math.max(.02, Math.min(1, hotelUp));
      if (carrier) { const p = carrier.root.position; pz.g.position.set(p.x, p.y + 2.68 * carrier.bod.scale.y, p.z + .05); pz.g.rotation.z = carrier.bod.rotation.z * 1.4; pz.g.scale.setScalar(1); } else pz.g.rotation.z = 0;
      if (pz.g.visible) pz.update(t); snail.update(t); if (dream.visible) dream.rotation.z = Math.sin(t * 1.6) * .03;
      fire.children.forEach((f, i) => { const k = f.userData.s * (.35 + baking * .8); f.scale.set(k * (1 + .1 * Math.sin(t * 9 + i)), k * (1 + .22 * Math.sin(t * 13 + i * 2)), 1); });
      if (Math.abs(150 - shot.x) < 40) { cl.g.visible = true; cl.snail.update(t); cl.rays.children.forEach((r, i) => r.scale.setScalar(.85 + .2 * Math.sin(t * 6 + i))); bill.update(t); } else cl.g.visible = false;
      if (bulb.g.visible) { bulb.g.rotation.z = Math.sin(t * 2.2) * .1; bulb.rays.children.forEach((r, i) => r.scale.setScalar(.85 + .25 * Math.sin(t * 9 + i))); }
    } };
}
