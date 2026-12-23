// The walking chapters: hero powers, animals, rats, key trees, doors and Key herself.
import { THREE, INK, U, MAT, P, moved, merge, inked, G } from './toon.js';
import { makeChar, pose, keyParts, crownParts } from './models.js';
import { buildJungle, buildCastle, LOCKS, ROOMS, RATS, roomAt, symbolTexture, hex, SPOTS } from './world.js';
import { FX } from './fx.js';
import { sfx, buzz, music } from './audio.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), hyp = Math.hypot, TAU = Math.PI * 2;
const angTo = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const HEROES = {
  lampy: { name: 'Lampy', spd: 6.3, cd: .62, range: 9.5, spCd: 5, c: '#ffcb2b', atk: 'Lightning', sp: 'Cloud', lines: ['Lightning splashes and burns', 'Cloud absorbs 1 hit, recharges in 5 s'] },
  angel: { name: 'Angel', spd: 6.2, cd: .42, range: 11, spCd: 3, c: '#fff3c9', atk: 'Crowns', sp: 'Wings', lines: ['Throws crowns that hit hard', 'Hold to fold his wings into a shield'] },
  flyer: { name: 'Flyer', spd: 7.3, cd: .4, range: 3.1, spCd: 1.5, c: '#ff9fc8', atk: 'Tails', sp: 'Wind', lines: ['Tails hit like spikes up close', 'Blows wind from a distance. No shield, but fast'] },
};
export const DIFF = {
  easy: { hp: 20, dmg: .5, ehp: .65, spd: .8, tel: 1.35, tok: 1, auto: true }, normal: { hp: 12, dmg: 1, ehp: 1, spd: 1, tel: 1, tok: 2 }, hard: { hp: 8, dmg: 1, ehp: 1.3, spd: 1.12, tel: .8, tok: 3 },
};
const FOE = {
  cheetah: { hp: 34, spd: 7.2, dmg: 2, near: 6.2, tel: .55, rest: 1.3, say: 'growl' }, gorilla: { hp: 85, spd: 3.3, dmg: 3, near: 2.9, tel: .85, rest: 1.3, say: 'roar', heavy: 1 },
  ratA: { hp: 38, spd: 5.5, dmg: 1, near: 3.2, tel: .45, rest: 1.1, say: 'squeak' }, ratB: { hp: 62, spd: 5.7, dmg: 2, near: 3.6, tel: .5, rest: 1.2, say: 'squeak' }, ratC: { hp: 130, spd: 5.8, dmg: 3, near: 6, tel: .5, rest: 1.1, say: 'squeak', heavy: .6 },
  key: { hp: 880, spd: 4, dmg: 3, near: 9, tel: .5, rest: 1, heavy: 1 },
};
let geoKey, geoCrown, geoHeart, shadowG;
const crown = () => geoCrown ||= merge(crownParts(1.15));
const keyG = {}; const keyGeo = c => keyG[c] ||= merge(moved(keyParts(c, 1), [0, .35, 0]));
const heart = () => geoHeart ||= merge([P(G.sph, 0xff4f6d, [-.2, .1, 0], [0, 0, 0], .26), P(G.sph, 0xff4f6d, [.2, .1, 0], [0, 0, 0], .26), P(G.cone, 0xff4f6d, [0, -.18, 0], [Math.PI, 0, 0], [.4, .55, .24])]);

export class Walk {
  constructor(ctx, kind) {
    this.ctx = ctx; this.kind = kind; this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(kind === 'jungle' ? 0x2f6b2a : 0x8fd8ff);
    this.place = kind === 'jungle' ? buildJungle() : buildCastle(); this.scene.add(this.place.group); this.fx = new FX(this.scene);
    this.scene.add(new THREE.HemisphereLight(0xffffff, kind === 'jungle' ? 0xc8e0a8 : 0xffe0b0, 1.55));
    const l = this.sun = new THREE.DirectionalLight(0xfff2dd, 2.3); l.castShadow = true; l.shadow.mapSize.set(1024, 1024); Object.assign(l.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 60 }); l.shadow.bias = -.002; l.shadow.normalBias = .05; this.scene.add(l, l.target);
    this.cam = new THREE.OrthographicCamera(-10, 10, 6, -6, .1, 120); this.look = V(); this.foes = []; this.shots = []; this.items = []; this.t = 0; this.H = null; this.view = 5.9;
  }
  resize(w, h) { const v = w > h ? this.view : this.view * Math.min(1.7, h / w * .95), a = w / h; Object.assign(this.cam, { left: -v * a, right: v * a, top: v, bottom: -v }); this.cam.updateProjectionMatrix(); this.px = h / (2 * v); }
  start(chapter) {
    const { ctx } = this, D = DIFF[ctx.save.diff], p = this.place; this.chapter = chapter;
    for (const e of this.foes) this.scene.remove(e.c.root, e.bar); for (const s of this.shots) this.scene.remove(s.m); for (const i of this.items) this.scene.remove(i.m); this.foes = []; this.shots = []; this.items = []; this.fx.clear();
    if (this.H) this.scene.remove(this.H.c.root);
    const c = makeChar(ctx.save.hero), h = this.H = { c, type: ctx.save.hero, d: HEROES[ctx.save.hero], pos: V(), vel: V(), yaw: .785, hp: D.hp, max: D.hp, inv: 0, cd: 0, sp: 0, atk: 0, kick: 0, wind: 0, stam: 1, cloud: true, land: V(), coy: 0, st: {}, buf: 0, knock: V(), shield: false, keys: new Set() };
    c.root.scale.setScalar(ctx.save.hero === 'lampy' ? .8 : .9); this.scene.add(c.root); this.D = D; this.boss = null; this.wave = 0; this.sleep = 0; this.over = false; this.token = 0;
    if (this.kind === 'jungle') {
      (ctx.save.stars || []).forEach(i => p.stars[i].got = true); p.stars.forEach((s, i) => { if (!(ctx.save.stars || []).includes(i)) s.got = false; });
      const s = SPOTS.village; h.pos.set(s[0], 0, s[1]); if (chapter === 'village') { this.sleep = 3.2; h.pos.y = .75; } else { const k = ctx.save.check || [s[0] + 3, s[1] - 1]; h.pos.set(k[0], 0, k[1]); } p.shipSolid.on = true;
      this.nests = []; const kinds = ['c', 'c', 'g', 'cc', 'g', 'cg', 'cc', 'gc', 'g', 'ccc', 'gg', 'cgc'];
      p.riverPts.forEach((pts, r) => { for (let k = 24; k < pts.length - 12; k += 34) { const q = pts[k]; if (Math.abs(q.x) > 70 || Math.abs(q.z) > 70 || hyp(q.x - s[0], q.z - s[1]) < 24) continue; this.nests.push({ x: q.x, z: q.z, k: kinds[(r * 4 + (k / 34 | 0)) % (r ? 12 : 5)], cool: 0 }); } });
      p.stars.forEach((st, i) => { if (st.got) return; let b = null, bd = 1e9; for (const r of p.riverPts) for (const q of r) { const d = hyp(q.x - st.x, q.z - st.z); if (d < bd) { bd = d; b = q; } } this.nests.push({ x: b.x, z: b.z, gx: st.x, gz: st.z, R: 11, k: ['gc', 'cgc', 'gcg'][i], cool: 0 }); });
      music('jungle');
    } else {
      const op = ctx.save.open || [], cl = this.cleared = new Set(ctx.save.cleared || []); p.doors.forEach(d => { d.open = op.includes(d.id); d.k = d.open ? 1 : 0; d.box.on = !d.open; }); p.trees.forEach(t => { t.kicks = 0; });
      h.pos.set(0, 0, 13); h.yaw = Math.PI; if (chapter === 'throne') { h.pos.set(0, 0, -34); p.doors.forEach(d => { d.open = true; d.k = 1; d.box.on = false; }); Object.keys(RATS).forEach(r => cl.add(r)); }
      this.ratsLeft = Object.entries(RATS).reduce((a, [r, s]) => a + (cl.has(r) ? 0 : s.length), 0); this.entered = new Set(cl); this.say1 = {}; music('castle');
    }
    h.land.copy(h.pos); this.look.copy(h.pos); this.camera(1); ctx.ui.hud(this);
  }
  // --- helpers
  spawn(type, x, z, how = 'pop') {
    const f = FOE[type], c = makeChar(type), hp = f.hp * this.D.ehp; this.scene.add(c.root);
    const bar = new THREE.Group(), bk = new THREE.Mesh(G.box, new THREE.MeshBasicMaterial({ color: INK })), fg = new THREE.Mesh(G.box, new THREE.MeshBasicMaterial({ color: 0xff4438 })); bk.scale.set(1.3, .22, .02); fg.scale.set(1.2, .12, .02); fg.position.z = .02; bar.add(bk, fg); bar.visible = false; this.scene.add(bar);
    const e = { type, f, c, bar, fg, pos: V(x, 0, z), vel: V(), yaw: Math.random() * 6, hp, max: hp, s: 'chase', t: 0, wait: .5 + Math.random() * .8, st: {}, burn: 0, stun: 0, kn: V(), r: c.r * .8, y: 0, strafe: Math.random() < .5 ? 1 : -1, room: this.kind === 'castle' ? roomAt(x, z) : '' };
    if (type === 'ratC') c.root.scale.setScalar(1.2); if (type === 'key') { c.root.scale.setScalar(1.45); e.r = 1; }
    if (how === 'river') { e.s = 'emerge'; const h = this.H.pos, d = hyp(h.x - x, h.z - z) || 1; let k = 3.4; const nx = (h.x - x) / d, nz = (h.z - z) / d; while (k < 7 && (this.place.water(x + nx * k, z + nz * k) < .5 || this.place.blocked(x + nx * k, z + nz * k, .5))) k += .5; e.from = V(x, 0, z); e.to = V(x + nx * k, 0, z + nz * k); e.yaw = Math.atan2(nx, nz); this.fx.puff(V(x, .1, z), 10, 0xdff6ff, .4, 3.5, { up: 6 }); this.fx.ring(V(x, 0, z), 2, 0xffffff, .5); sfx('splash'); }
    else this.fx.puff(V(x, .7, z), 9, 0xffffff, .5, 3); sfx(f.say); this.foes.push(e); return e;
  }
  near(x, z, r) { return this.foes.filter(e => e.hp > 0 && e.s !== 'emerge' && !e.hide && hyp(e.pos.x - x, e.pos.z - z) < r + e.r); }
  hit(e, dmg, kx = 0, kz = 0, burn = false) {
    if (e.hp <= 0 || e.s === 'emerge') return; const { fx } = this, at = V(e.pos.x, e.y + e.c.h * .6, e.pos.z);
    if (e.immune) { fx.word('NOPE', at, '#cfd6e6', .7); sfx('block'); return; }
    if (e.tired) dmg *= 1.6; e.hp -= dmg; e.c.flash(); e.bar.visible = e.type !== 'key'; const k = 1 - (e.f.heavy || 0); e.kn.x += kx * k; e.kn.z += kz * k; if (burn) e.burn = 3; if (dmg > 5) { fx.puff(at, 3, 0xffffff, .28, 4); sfx('hit'); }
    if (e.hp <= 0) this.kill(e);
  }
  kill(e) {
    const { fx, ctx } = this, at = V(e.pos.x, e.y + .8, e.pos.z); fx.puff(at, 12, 0xffffff, .6, 5); fx.puff(at, 5, e.type === 'ratA' ? 0xff8a66 : e.type === 'cheetah' ? 0xffb93a : 0x6a5f80, .45, 4); fx.word('POOF', at, '#ffffff', 1.1); fx.ring(at, 2, 0xffffff); sfx('poof'); fx.stop = .05; buzz(18); this.scene.remove(e.c.root, e.bar); e.dead = true; ctx.stats.foes++;
    if (Math.random() < (this.H.hp < this.H.max * .5 ? .5 : .16)) this.drop('heart', at);
    if (e.type.startsWith('rat') && e.type !== 'ratC' && !e.extra) { this.ratsLeft--; const left = this.foes.some(o => o !== e && o.hp > 0 && o.home === e.home && !o.extra); if (!left && e.home) { this.cleared.add(e.home); ctx.save.cleared = [...this.cleared]; ctx.persist(); } ctx.ui.goal(this); }
    if (e.type === 'ratC' && this.foes.every(o => o === e || o.type !== 'ratC' || o.hp <= 0)) this.keyFights();
    if (e.type === 'key') this.win();
  }
  drop(kind, at, id) { const c = kind === 'heart' ? heart() : keyGeo(kind === 'gold' ? 0xffc62e : id === 'throne' ? 0x6a4fa0 : LOCKS[id].c), m = inked(c); m.scale.setScalar(kind === 'gold' ? .8 : 1.15); this.scene.add(m); const a = Math.random() * 6.283; this.items.push({ kind, id, m, pos: V(at.x, at.y, at.z), v: V(Math.cos(a) * 2.4, 5, Math.sin(a) * 2.4), t: 0 }); }
  hurt(dmg, from, opt = {}) {
    const h = this.H, { fx, ctx } = this; if (h.inv > 0 || this.over || this.sleep > 0) return false; const at = V(h.pos.x, h.pos.y + 1, h.pos.z), dx = h.pos.x - from.x, dz = h.pos.z - from.z, d = hyp(dx, dz) || 1;
    if (h.shield && !opt.raw) { h.stam = Math.max(0, h.stam - .12 * dmg); fx.word('CLANG', at, '#ffc62e'); fx.ring(at, 1.8, 0xffe08a); sfx('block'); buzz(12); h.inv = .25; h.knock.set(dx / d * 4, 0, dz / d * 4); return false; }
    if (h.type === 'lampy' && h.cloud && !opt.raw) { h.cloud = false; h.sp = 5; h.inv = .7; fx.puff(at, 14, 0xe8f8ff, .5, 4); fx.word('PUFF', at, '#8fe4ff'); sfx('block'); sfx('poof'); buzz(15); return false; }
    let n = Math.max(1, Math.round(dmg * this.D.dmg)); if (opt.raw) n = Math.min(n, h.hp - 1); h.hp -= n; // water never takes the last half heart
    ctx.stats.hits++; h.inv = 1.05; h.knock.set(dx / d * 9, 0, dz / d * 9); h.c.flash(true); fx.word('OUCH', at, '#ff6a5a'); fx.shake = .35; fx.stop = .06; sfx('ouch'); buzz([30, 30, 30]); ctx.ui.hearts(h); ctx.ui.redFlash(); if (h.hp <= 0) this.die(); return true;
  }
  die() { if (this.over) return; this.over = true; const p = this.H.pos; this.fx.puff(V(p.x, 1, p.z), 14, 0xffffff, .6, 4); this.H.c.root.visible = false; sfx('lose'); this.ctx.stats.deaths++; this.ctx.persist(); setTimeout(() => this.ctx.ui.dead(), 900); }
  target(range, aim) { const h = this.H; let best = null, bs = 1e9; for (const e of this.foes) { if (e.hp <= 0 || e.s === 'emerge' || e.immune && this.foes.length > 1) continue; const d = hyp(e.pos.x - h.pos.x, e.pos.z - h.pos.z) - e.r; if (d > range || !this.clear(h.pos, e.pos)) continue; const a = Math.abs(angTo(aim ?? h.yaw, Math.atan2(e.pos.x - h.pos.x, e.pos.z - h.pos.z))); if (aim != null && a > .5) continue; const s = d + a * (aim != null ? 9 : 1.6); if (s < bs) { bs = s; best = e; } } return best; }
  clear(a, b) { if (this.kind !== 'castle') return true; const d = hyp(b.x - a.x, b.z - a.z), n = Math.ceil(d / .7); for (let i = 1; i < n; i++) { const x = a.x + (b.x - a.x) * i / n, z = a.z + (b.z - a.z) * i / n; for (const q of this.place.boxes) if (q.on && x > q.x0 && x < q.x1 && z > q.z0 && z < q.z1) return false; } return true; }

  // --- hero
  attack(inp) {
    const h = this.H, { fx } = this, tree = this.nearTree(); if (tree && !this.near(h.pos.x, h.pos.z, 4).length) return this.kick(tree);
    h.cd = h.d.cd; h.atk = .22; const e = this.target(h.d.range + (h.type === 'flyer' ? 1 : 0), inp.aim); if (e) h.yaw = Math.atan2(e.pos.x - h.pos.x, e.pos.z - h.pos.z); else if (inp.aim != null) h.yaw = inp.aim; const dx = Math.sin(h.yaw), dz = Math.cos(h.yaw);
    if (h.type === 'lampy') {
      sfx('zap'); buzz(8); const a = V(h.pos.x, h.pos.y + 2.2, h.pos.z); let b = e ? V(e.pos.x, e.y + e.c.h * .5, e.pos.z) : V(h.pos.x + dx * 6, .1, h.pos.z + dz * 6); if (!e && !this.clear(h.pos, b)) { for (let k = 5; k > 0; k--) { b = V(h.pos.x + dx * k, .6, h.pos.z + dz * k); if (this.clear(h.pos, b)) break; } }
      fx.bolt(a, b, .17); fx.bolt(a, b, .08, .9); fx.ring(V(b.x, .05, b.z), 2.4, 0x8fe4ff, .3); fx.puff(b, 5, 0xfff3a0, .3, 4); fx.bit(b, 5, [0xffe04a, 0x8fe4ff], .14, 6); if (e) { fx.word('ZAP', b, '#8fe4ff', .8); }
      for (const q of this.near(b.x, b.z, 2.3)) this.hit(q, q === e ? 17 : 10, dx * 3, dz * 3, true);
    } else if (h.type === 'angel') { sfx('crown'); const m = inked(crown()); this.scene.add(m); this.shots.push({ m, k: 'crown', pos: V(h.pos.x + dx * .7, h.pos.y + 1.1, h.pos.z + dz * .7), v: V(dx * 17, 0, dz * 17), life: .72, hit: new Set(), ty: e ? e.y + e.c.h * .5 : null }); }
    else { sfx('spike'); for (let i = -3; i <= 3; i++) { const a = h.yaw + i * .27, o = V(h.pos.x + Math.sin(a) * .6, h.pos.y + .8, h.pos.z + Math.cos(a) * .6), L = 3.2 - Math.abs(i) * .12; fx.bar(o, V(h.pos.x + Math.sin(a) * L, h.pos.y + .8, h.pos.z + Math.cos(a) * L), .17, i % 2 ? 0xb79bff : 0xffffff, .16); }
      let any = 0; for (const q of this.near(h.pos.x, h.pos.z, 3.1)) if (Math.abs(angTo(h.yaw, Math.atan2(q.pos.x - h.pos.x, q.pos.z - h.pos.z))) < 1.75 && this.clear(h.pos, q.pos)) { this.hit(q, 18, dx * 6, dz * 6); any = 1; } if (any) { fx.word(['STAB', 'SPIKE', 'TCHAK'][Math.random() * 3 | 0], V(h.pos.x + dx * 2, 1.2, h.pos.z + dz * 2), '#d3c2ff', .8); fx.stop = Math.max(fx.stop, .03); buzz(10); } }
  }
  blow(inp) {
    const h = this.H, { fx } = this; h.sp = h.d.spCd; h.wind = .4; const e = this.target(10, inp.aim); if (e) h.yaw = Math.atan2(e.pos.x - h.pos.x, e.pos.z - h.pos.z); else if (inp.aim != null) h.yaw = inp.aim; const dx = Math.sin(h.yaw), dz = Math.cos(h.yaw); sfx('wind'); buzz(14);
    for (let i = 0; i < 16; i++) { const a = h.yaw + (Math.random() - .5) * .9, k = 11 + Math.random() * 6; fx.puffs.add({ p: V(h.pos.x + dx, h.pos.y + .5 + Math.random(), h.pos.z + dz), v: V(Math.sin(a) * k, .5, Math.cos(a) * k), life: .55, s: .2 + Math.random() * .3, c: i % 3 ? 0xffffff : 0xd3c2ff, grow: true, drag: .8, flat: .5 }); }
    for (const q of this.near(h.pos.x, h.pos.z, 9.5)) { const a = Math.atan2(q.pos.x - h.pos.x, q.pos.z - h.pos.z); if (Math.abs(angTo(h.yaw, a)) > .62 || !this.clear(h.pos, q.pos)) continue; this.hit(q, 13, Math.sin(a) * 15, Math.cos(a) * 15); if (q.hp > 0 && !q.immune && q.type !== 'key') { q.stun = .9; if (q.s === 'tel') this.free(q); q.s = 'chase'; } }
    for (const s of this.shots) if (s.k === 'key' && hyp(s.pos.x - h.pos.x, s.pos.z - h.pos.z) < 6) { s.dud = true; }
  }
  nearTree() { if (this.kind !== 'castle') return null; const p = this.H.pos; return this.place.trees.find(t => hyp(t.x - p.x, t.z - p.z) < 2.3); }
  kick(t) {
    const h = this.H, { fx } = this; h.cd = .5; h.kick = .28; h.yaw = Math.atan2(t.x - h.pos.x, t.z - h.pos.z); t.shake = 1; t.kicks++; const at = V(t.x + (h.pos.x - t.x) * .3, 2.6, t.z + (h.pos.z - t.z) * .3); sfx('kick'); buzz(20); fx.shake = .2; fx.word('BONK', V(t.x, 2, t.z), '#ffd83a'); fx.puff(at, 7, 0x7be05a, .22, 4);
    const door = this.place.doors.find(d => d.id === t.id), need = !door.open && !h.keys.has(t.id) && !this.items.some(i => i.id === t.id);
    if (need) this.drop('door', at, t.id); else if (t.kicks < 7) this.drop(t.kicks % 3 === 0 && h.hp < h.max ? 'heart' : 'gold', at); else fx.word('EMPTY', V(t.x, 3.4, t.z), '#ffffff', .7);
  }
  step(dt, inp) {
    const { fx, place: p } = this, h = this.H; if (fx.stop > 0) { fx.stop -= dt; dt *= .12; } this.t += dt; p.update(dt); fx.step(dt); this.inp = inp;
    if (p.smoke && Math.random() < dt * 5) { const s = p.smoke[Math.random() * 3 | 0]; if (hyp(s.x - h.pos.x, s.z - h.pos.z) < 26) fx.puffs.add({ p: V(s.x + Math.random() - .5, 1.4, s.z + Math.random() - .5), v: V(.4, 1.6, -.4), life: 2, s: .55, c: 0x5a5058, grow: true }); }
    if (!this.over) this.hero(dt, inp); for (const e of this.foes) if (!e.dead) this.foe(e, dt); this.foes = this.foes.filter(e => !e.dead); this.projectiles(dt); this.pickups(dt); if (!this.over) this.kind === 'jungle' ? this.jungle(dt) : this.castle(dt);
    this.camera(dt); if (!this.over) this.ctx.stats.time += dt;
  }
  hero(dt, inp) {
    const h = this.H, p = this.place, { fx } = this, up = k => { h[k] = Math.max(0, h[k] - dt); }; ['inv', 'cd', 'atk', 'kick', 'wind', 'buf'].forEach(up); const was = h.sp; up('sp'); if (h.type === 'lampy' && !h.cloud && h.sp <= 0) { h.cloud = true; sfx('cloud'); fx.puff(V(h.pos.x, .3, h.pos.z), 6, 0xe8f8ff, .3, 2); }
    if (this.sleep > 0) { this.sleep -= dt; h.c.root.position.set(h.pos.x, .75, h.pos.z); h.c.root.rotation.set(-1.35 * Math.min(1, this.sleep), .785, 0, 'YXZ'); pose(h.c, dt, { sleep: this.sleep > .9, cloud: h.cloud }); if (this.sleep <= 0) { h.vy = 6; h.pos.x += 0; h.air = true; h.c.root.rotation.set(0, 0, 0); this.ctx.ui.wake?.(); } return; }
    let mx = (inp.x - inp.y) * .7071, mz = (-inp.x - inp.y) * .7071, m = hyp(mx, mz); if (m > 1) { mx /= m; mz /= m; m = 1; }
    const wants = h.type === 'angel' && inp.sp && h.stam > 0 && !h.tuck; if (wants && !h.shield) sfx('paper'); h.shield = wants; if (h.type === 'angel') { h.stam = Math.max(0, Math.min(1, h.stam + (h.shield ? -dt / 3.4 : dt / 2.4))); if (h.stam <= 0) h.tuck = true; if (h.tuck && (h.stam > .45 && !inp.sp)) h.tuck = false; }
    const sp = h.d.spd * (h.shield ? .4 : 1) * (h.air ? 1.04 : 1), k = 1 - Math.exp(-dt * (h.air ? 6 : 16)); h.vel.x += (mx * sp - h.vel.x) * k; h.vel.z += (mz * sp - h.vel.z) * k;
    if (m > .12) h.yaw += angTo(h.yaw, inp.aim != null && inp.fire ? inp.aim : Math.atan2(mx, mz)) * Math.min(1, dt * 15);
    if (inp.jump) { h.buf = .14; inp.jump = false; } const wd = p.water(h.pos.x, h.pos.z);
    if (this.D.auto && !h.air && m > .5 && wd < .6 && wd > -.3 && p.water(h.pos.x + mx * 1, h.pos.z + mz * 1) < -.1) h.buf = .1;
    if (h.buf > 0 && !h.air) { h.vy = 8.6; h.air = true; h.buf = 0; sfx('jump'); fx.puff(V(h.pos.x, .1, h.pos.z), 5, 0xffffff, .2, 2.5); }
    h.pos.x += (h.vel.x + h.knock.x) * dt; h.pos.z += (h.vel.z + h.knock.z) * dt; h.knock.multiplyScalar(Math.exp(-7 * dt)); const low = h.pos.y < 1.2; if (low || this.kind === 'castle') p.solve(h.pos, .45);
    h.st.glide = false; if (h.air) { const gl = h.type === 'flyer' && inp.hold && h.vy < 0; h.st.glide = gl; h.vy -= (gl ? 5.5 : 20.5) * dt; if (gl) h.vy = Math.max(h.vy, -2.2); h.pos.y += h.vy * dt; if (h.pos.y <= 0 && p.water(h.pos.x, h.pos.z) > -.3) { h.pos.y = 0; h.air = false; sfx('land'); fx.puff(V(h.pos.x, .05, h.pos.z), 4, 0xfff3d8, .2, 2.5); } }
    const w2 = p.water(h.pos.x, h.pos.z); if (!h.air) { if (w2 < -.22) { h.coy += dt; if (h.coy > .1) { h.air = true; h.vy = -3; } } else { h.coy = 0; if (w2 > .9) h.land.copy(h.pos); } }
    if (h.pos.y < -.9) { sfx('splash'); fx.puff(V(h.pos.x, .1, h.pos.z), 12, 0xdff6ff, .4, 3.5, { up: 7 }); fx.word('SPLASH', V(h.pos.x, .6, h.pos.z), '#8fe4ff', 1.1); h.pos.copy(h.land); h.pos.y = 2.2; h.vy = 0; h.air = true; h.vel.set(0, 0, 0); h.knock.set(0, 0, 0); h.inv = 0; this.hurt(1, h.land, { raw: true }); h.knock.set(0, 0, 0); }
    if (inp.fire && h.cd <= 0 && !h.shield) this.attack(inp); if (inp.sp && h.type === 'flyer' && h.sp <= 0) this.blow(inp);
    const c = h.c; c.root.position.copy(h.pos); c.root.rotation.y = h.yaw; Object.assign(h.st, { move: Math.min(1, hyp(h.vel.x, h.vel.z) / sp), air: h.air, atk: h.atk > 0 ? h.atk / .22 : 0, kick: h.kick > 0 ? 1 : 0, wind: h.wind > 0, shield: h.shield, cloud: h.cloud }); pose(c, dt, h.st); c.root.visible = !(h.inv > 0 && h.inv < .95 && (this.t * 16 | 0) % 2);
  }
  // --- enemies
  take(e) { if (this.token >= this.D.tok) return false; this.token++; e.tk = true; return true; }
  free(e) { if (e.tk) { e.tk = false; this.token--; } }
  foe(e, dt) {
    const h = this.H, { fx, D } = this, p = this.place, f = e.f, st = e.st; e.t += dt; e.wait -= dt; st.tel = st.atk = st.fk = st.air = false; st.move = 0;
    if (e.burn > 0) { const b = Math.ceil(e.burn); e.burn -= dt; if (Math.random() < dt * 14) fx.puffs.add({ p: V(e.pos.x + (Math.random() - .5) * e.r * 1.6, e.y + .4 + Math.random() * e.c.h * .7, e.pos.z + (Math.random() - .5) * e.r * 1.6), v: V(0, 2.2, 0), life: .4, s: .22, c: Math.random() < .5 ? 0xff8c2b : 0xffe04a, grow: true }); if (Math.ceil(e.burn) < b) { this.hit(e, 4); if (e.dead) { this.free(e); return; } } }
    let dx = h.pos.x - e.pos.x, dz = h.pos.z - e.pos.z, d = hyp(dx, dz) || 1; const face = Math.atan2(dx, dz); let vx = 0, vz = 0, y = 0;
    if (e.type === 'key') return this.key(e, dt, d, face);
    if (e.s === 'emerge') { const k = Math.min(1, e.t / .75); e.pos.lerpVectors(e.from, e.to, k); y = Math.sin(k * 3.14) * 3 - (1 - k) * 1.4 * (k < .2 ? 1 : 0); st.air = true; if (k >= 1) { e.s = 'chase'; e.t = 0; e.wait = .5; fx.puff(V(e.pos.x, .1, e.pos.z), 6, 0xfff3d8, .3, 3); if (e.type === 'gorilla') { fx.shake = .2; sfx('land'); } } }
    else if (e.stun > 0) { e.stun -= dt; }
    else if (e.s === 'chase') {
      let tx = dx, tz = dz; const sees = this.clear(e.pos, h.pos); if (!sees) { const q = this.path(e); if (q) { tx = q[0] - e.pos.x; tz = q[1] - e.pos.z; } else { tx = tz = 0; } }
      const l = hyp(tx, tz) || 1, far = d > (e.wait > 0 || this.token >= D.tok ? f.near * .95 + 1.2 : f.near * .8); let ax = tx / l, az = tz / l; if (sees && !far) { const s = e.strafe * .55; [ax, az] = [ax * (d < f.near * .55 ? -.7 : 0) - az * s, az * (d < f.near * .55 ? -.7 : 0) + ax * s]; } if (l < .3) ax = az = 0;
      const sp = f.spd * D.spd; vx = ax * sp; vz = az * sp; st.move = Math.min(1, hyp(ax, az)); e.yaw += angTo(e.yaw, sees ? face : Math.atan2(ax, az)) * Math.min(1, dt * 9);
      if (sees && d < f.near && e.wait <= 0 && !this.over && this.sleep <= 0 && this.take(e)) { e.s = 'tel'; e.t = 0; e.yaw = face; sfx('tel'); const T = f.tel * D.tel; e.T = T; if (e.type === 'gorilla') fx.mark(e.pos.x + Math.sin(face) * 1.7, e.pos.z + Math.cos(face) * 1.7, 2.7, T + .1); else if (e.type === 'cheetah' || e.type === 'ratC') { for (let i = 1; i <= 4; i++) fx.mark(e.pos.x + Math.sin(face) * i * 1.75, e.pos.z + Math.cos(face) * i * 1.75, .8, T + .1); } else fx.mark(e.pos.x + Math.sin(face) * 2, e.pos.z + Math.cos(face) * 2, e.type === 'ratA' ? 1.7 : 2.1, T + .1); }
    } else if (e.s === 'tel') { st.tel = true; if (e.t > e.T) { e.s = 'act'; e.t = 0; e.hitD = false; if (e.type === 'gorilla') { const x = e.pos.x + Math.sin(e.yaw) * 1.7, z = e.pos.z + Math.cos(e.yaw) * 1.7; fx.boom(V(x, .2, z), 2.4, 0xc9a27a); fx.word('SLAM', V(x, 1, z), '#ffd83a', 1.2); sfx('slam'); if (hyp(h.pos.x - x, h.pos.z - z) < 3 && h.pos.y < 1.1) this.hurt(f.dmg, V(x, 0, z)); } else sfx(e.type === 'cheetah' ? 'growl' : 'spike'); } }
    else if (e.s === 'act') {
      const s = Math.sin(e.yaw), c = Math.cos(e.yaw); let L = .3, reach = 1.2; st.atk = true;
      if (e.type === 'cheetah') { L = .5; vx = s * 15; vz = c * 15; y = Math.sin(e.t / L * 3.14) * .9; st.air = true; reach = 1.05; } if (e.type === 'ratC') { L = .46; vx = s * 15; vz = c * 15; y = Math.sin(e.t / L * 3.14) * 1.1; st.fk = true; reach = 1.15; } if (e.type === 'ratA') { L = .3; vx = s * 10; vz = c * 10; reach = 1.5; } if (e.type === 'ratB') { L = .8; vx = Math.sin(face) * 6.6; vz = Math.cos(face) * 6.6; e.yaw = face; reach = 1.7; } if (e.type === 'gorilla') { L = .4; reach = 0; }
      if (reach && !e.hitD && d < reach + .3 && h.pos.y < y + 1.5 && this.clear(e.pos, h.pos)) { e.hitD = true; if (!this.hurt(f.dmg, e.pos) && h.shield) { e.stun = .7; e.kn.set(-s * 8, 0, -c * 8); } } if (e.t > L) { e.s = 'rest'; e.t = 0; this.free(e); }
    } else if (e.s === 'rest') { st.move = 0; if (e.t > f.rest * (.7 + Math.random() * .1) / D.spd) { e.s = 'chase'; e.wait = (.4 + Math.random() * 1.1) / D.spd; e.strafe *= -1; } }
    if (e.s !== 'emerge') { for (const o of this.foes) if (o !== e && !o.dead) { const ox = e.pos.x - o.pos.x, oz = e.pos.z - o.pos.z, q = hyp(ox, oz), m = e.r + o.r; if (q < m && q > .01) { e.pos.x += ox / q * (m - q) * .4; e.pos.z += oz / q * (m - q) * .4; } }
      e.pos.x += (vx + e.kn.x) * dt; e.pos.z += (vz + e.kn.z) * dt; e.kn.multiplyScalar(Math.exp(-6 * dt)); const b4x = e.pos.x, b4z = e.pos.z; if (p.solve(e.pos, e.r * .7) && e.s === 'chase' && st.move) { const g = e.strafe * f.spd * dt * .8; e.pos.x += -dz / d * g; e.pos.z += dx / d * g; }
      const over = p.water(e.pos.x, e.pos.z); e.hop = THREE.MathUtils.lerp(e.hop || 0, over < .3 ? 1.1 : 0, Math.min(1, dt * 11)); y += e.hop; if (over < .1) st.air = true; if (y < .05 && over < -.2) y = .3; }
    if (e.stun > 0 && this.t % .3 < dt) fx.puffs.add({ p: V(e.pos.x + (Math.random() - .5), e.c.h + .3, e.pos.z + (Math.random() - .5)), v: V(0, .5, 0), life: .3, s: .13, c: 0xffe04a });
    e.y = y; this.placeFoe(e, dt); if (d > 44 && this.kind === 'jungle') { this.free(e); e.dead = true; this.scene.remove(e.c.root, e.bar); }
  }
  placeFoe(e, dt) { e.c.root.position.set(e.pos.x, e.y, e.pos.z); e.c.root.rotation.y = e.yaw; pose(e.c, dt, e.st); if (e.dead) this.free(e); if (e.bar.visible) { e.bar.position.set(e.pos.x, e.y + e.c.h * (e.type === 'ratC' ? 1.2 : 1) + .5, e.pos.z); e.bar.quaternion.copy(this.cam.quaternion); const k = Math.max(.01, e.hp / e.max); e.fg.scale.x = 1.2 * k; e.fg.position.x = -.6 * (1 - k); } }
  path(e, to = this.H.pos) { const a = roomAt(e.pos.x, e.pos.z), b = roomAt(to.x, to.z); if (!a || !b || a === b) return a ? [to.x, to.z] : [e.pos.x * .9, e.pos.z]; const LK = { gate: ['garden', 'hall1'], red: ['hall1', 'L1'], blue: ['hall1', 'R1'], green: ['hall1', 'hall2'], purple: ['hall2', 'L2'], orange: ['hall2', 'R2'], throne: ['hall2', 'throne'] };
    const seen = new Set([a]); let q = [[a, null]]; while (q.length) { const n = []; for (const [r, first] of q) for (const d of this.place.doors) { if (!d.open) continue; const l = LK[d.id], i = l.indexOf(r); if (i < 0 || seen.has(l[1 - i])) continue; const f = first || d; if (l[1 - i] === b) { const on = f.v ? Math.abs(e.pos.z - f.z) < .8 : Math.abs(e.pos.x - f.x) < .8, dir = f.v ? Math.sign(e.pos.x - f.x) : Math.sign(e.pos.z - f.z); return on ? (f.v ? [f.x - dir * 1.6, f.z] : [f.x, f.z - dir * 1.6]) : (f.v ? [f.x + dir * 1.3, f.z] : [f.x, f.z + dir * 1.3]); } seen.add(l[1 - i]); n.push([l[1 - i], f]); } q = n; } return null; }

  // --- Key
  throneRoom() {
    this.ctx.save.chapter = 'throne'; this.ctx.persist(); this.boss = this.spawn('key', 0, -62.2); const k = this.boss; k.immune = true; k.s = 'sit'; k.y = 1.75; k.yaw = 0; k.wait = 3; [[-4, -52], [0, -50], [4, -52]].forEach(([x, z]) => { const r = this.spawn('ratC', x, z); r.wait = 1.6; }); music('boss'); sfx('laugh');
    this.ctx.ui.say('Key', "Ha ha ha! You'll never get past the triplets!", 'key'); this.ctx.ui.goal(this); const d = this.place.doors.find(d => d.id === 'throne'); d.open = false; d.box.on = true;
  }
  keyFights() { const k = this.boss; if (!k) return; k.immune = false; k.s = 'jump'; k.t = 0; k.from = V(0, 0, -62.2); k.to = V(0, 0, -53); this.place.throneSolid.on = true; sfx('laugh'); this.ctx.ui.say('Key', 'Fine! Then I will lock you up myself!', 'key'); this.ctx.ui.boss(1); this.ctx.ui.goal(this); this.drop('heart', V(-3, 1, -52)); this.drop('heart', V(3, 1, -52)); }
  lob(e, x, z, dur = 1, r = 1.9, big = 1) { x = Math.max(-17, Math.min(17, x)); z = Math.max(-65, Math.min(-37, z)); const T = dur * this.D.tel, m = inked(keyGeo(0xffc62e)); m.scale.setScalar(1.3 * big); this.scene.add(m); this.fx.mark(x, z, r, T); this.shots.push({ m, k: 'key', a: V(e.pos.x, e.y + 3, e.pos.z), b: V(x, .3, z), pos: V(e.pos.x, e.y + 3, e.pos.z), t: 0, T, r, big }); }
  key(e, dt, d, face) {
    const h = this.H, { fx, D } = this, st = e.st; e.yaw += angTo(e.yaw, face) * Math.min(1, dt * 6); st.fly = 0; st.cast = false; const ph = e.hp / e.max > .66 ? 0 : e.hp / e.max > .33 ? 1 : 2;
    if (e.s === 'sit') { if (e.wait <= 0 && !this.over) { e.wait = 3.4 / D.spd; this.lob(e, h.pos.x, h.pos.z, 1.3); e.a = .3; sfx('torp'); } }
    else if (e.s === 'jump') { const k = Math.min(1, e.t / .8); e.pos.lerpVectors(e.from, e.to, k); e.y = 1.75 * (1 - k) + Math.sin(k * 3.14) * 3.4; if (k >= 1) { e.s = 'roam'; e.t = 0; e.wait = .6; e.n = e.n || 0; e.y = 0; sfx('slam'); fx.boom(V(e.pos.x, .1, e.pos.z), 2.6, 0xffc62e); if (d < 2.6 && h.pos.y < 1) this.hurt(2, e.pos); } }
    else if (e.s === 'roam') { e.tired = false; e.y = THREE.MathUtils.lerp(e.y, .9 + Math.sin(e.c.t * 3) * .2, dt * 4); st.fly = .1; const s = 3.6 * D.spd * (1 + ph * .2), k = d < 5 ? -1 : d > 10 ? .8 : 0; e.pos.x += (Math.sin(face) * k + Math.cos(face) * e.strafe * .7) * s * dt; e.pos.z += (Math.cos(face) * k - Math.sin(face) * e.strafe * .7) * s * dt; st.move = .4; if (Math.random() < dt * .4) e.strafe *= -1; if (e.wait <= 0 && !this.over) { e.s = 'cast'; e.t = 0; e.shots = 0; e.pat = e.n % 4; sfx('tel'); } }
    else if (e.s === 'cast') {
      st.cast = true; e.y = THREE.MathUtils.lerp(e.y, 1.1, dt * 5); const pr = i => { const lead = .35; return [h.pos.x + h.vel.x * lead, h.pos.z + h.vel.z * lead]; }; let gap = .34, n = 3 + ph;
      if (e.pat === 1) { n = 1; gap = .5; } if (e.pat === 2) { n = 7 + ph * 3; gap = .13; } if (e.pat === 3) { n = 1; gap = .7; }
      if (e.shots < n && e.t > (e.shots + 1) * gap / D.spd) { e.a = .22; e.shots++; sfx('crown'); const [x, z] = pr();
        if (e.pat === 0) this.lob(e, x, z, .95); else if (e.pat === 1) { const m = 5 + ph; for (let i = 0; i < m; i++) { const a = face + (i - (m - 1) / 2) * .34; this.lob(e, e.pos.x + Math.sin(a) * Math.max(4, d), e.pos.z + Math.cos(a) * Math.max(4, d), 1.05, 1.7); } if (ph) for (let i = 0; i < 6; i++) { const a = i * 1.047; this.lob(e, e.pos.x + Math.sin(a) * 2.6, e.pos.z + Math.cos(a) * 2.6, 1.5, 1.5); } }
        else if (e.pat === 2) this.lob(e, h.pos.x + (Math.random() - .5) * 11, h.pos.z + (Math.random() - .5) * 11, 1.15, 1.7); else { this.lob(e, x, z, 1.55, 3.6 + ph * .4, 2.6); fx.word('GIANT KEY', V(e.pos.x, e.y + 3.4, e.pos.z), '#ffc62e', 1.5); } }
      if (e.shots >= n && e.t > n * gap / D.spd + .4) { e.n++; e.s = e.n % 3 === 0 ? 'tired' : 'roam'; e.t = 0; e.wait = (1.1 - ph * .25) / D.spd; if (e.s === 'tired') { fx.word('PHEW', V(e.pos.x, 3.6, e.pos.z), '#ffffff', 1.1); } }
    } else if (e.s === 'tired') { e.tired = true; e.y = THREE.MathUtils.lerp(e.y, 0, dt * 8); if (this.t % .25 < dt) fx.puffs.add({ p: V(e.pos.x + Math.random() - .5, 4.2, e.pos.z + Math.random() - .5), v: V(0, .6, 0), life: .4, s: .16, c: 0xffe04a }); if (e.t > 3.2 / D.spd) { e.s = 'roam'; e.wait = .5; } }
    if (!e.immune) { const was = e.ph || 0; if (ph > was) { e.ph = ph; sfx('laugh'); this.ctx.ui.say('Key', ph === 1 ? 'Guards! Get in here!' : 'NOW I AM ANGRY!', 'key'); for (let i = 0; i < ph + 1; i++) { const H = this.place.holes.filter(q => q[1] < -37), q = H[Math.random() * H.length | 0]; this.spawn(ph === 1 ? 'ratA' : 'ratB', q[0], q[1]).extra = true; } } this.ctx.ui.boss(e.hp / e.max); if (e.s !== 'jump') { e.pos.x = Math.max(-14, Math.min(14, e.pos.x)); e.pos.z = Math.max(-58.5, Math.min(-41, e.pos.z)); } e.pos.x += e.kn.x * dt; e.pos.z += e.kn.z * dt; e.kn.multiplyScalar(Math.exp(-6 * dt)); }
    e.a = Math.max(0, (e.a || 0) - dt); st.atk = e.a > 0 ? 1 : 0; this.placeFoe(e, dt);
  }
  win() { this.over = true; for (const e of this.foes) if (e.type !== 'key' && !e.dead) { this.fx.puff(V(e.pos.x, 1, e.pos.z), 8); this.scene.remove(e.c.root, e.bar); e.dead = true; } const p = this.boss.pos; this.fx.boom(V(p.x, 1.5, p.z), 4, 0xffc62e); for (let i = 0; i < 26; i++) this.fx.bits.add({ p: V(p.x, 2, p.z), v: V((Math.random() - .5) * 12, 6 + Math.random() * 7, (Math.random() - .5) * 12), g: 16, life: 2, s: .25, c: 0xffc62e, spin: 8, floor: true }); this.fx.word('YOU WIN', V(p.x, 3, p.z), '#ffd83a', 2.2); this.ctx.ui.boss(null); music(null); sfx('boom'); sfx('win'); buzz([60, 40, 60, 40, 120]); this.H.inv = 99; setTimeout(() => this.ctx.ui.win(), 2600); }

  projectiles(dt) {
    const h = this.H, { fx } = this; for (const s of this.shots) {
      if (s.k === 'crown') { s.life -= dt; s.pos.addScaledVector(s.v, dt); if (s.ty != null) s.pos.y += (s.ty - s.pos.y) * Math.min(1, dt * 9); s.m.position.copy(s.pos); s.m.rotation.y += dt * 18; s.m.rotation.x = .3; for (const e of this.near(s.pos.x, s.pos.z, .55)) if (!s.hit.has(e)) { s.hit.add(e); const v = s.v; this.hit(e, s.hit.size > 1 ? 13 : 19, v.x * .3, v.z * .3); fx.word(['BONK', 'CLONK', 'POW'][Math.random() * 3 | 0], s.pos, '#ffc62e', .7); if (s.hit.size > 1 || e.type === 'key') s.life = 0; }
        for (const q of this.place.boxes) if (q.on && s.pos.x > q.x0 && s.pos.x < q.x1 && s.pos.z > q.z0 && s.pos.z < q.z1) s.life = 0; if (s.life <= 0) { s.dead = true; fx.bit(s.pos, 4, 0xffc62e, .14, 4); } }
      else { s.t += dt; const k = Math.min(1, s.t / s.T); s.pos.lerpVectors(s.a, s.b, k); s.pos.y += Math.sin(k * 3.14) * (3 + s.big); s.m.position.copy(s.pos); s.m.rotation.set(s.t * 9, 0, s.t * 7); if (k >= 1) { s.dead = true; if (s.dud) fx.puff(s.b, 6, 0xffffff, .4, 3); else { fx.boom(s.b, s.r, 0xffa53c); sfx('boom'); if (s.big > 1) fx.word('KABOOM', s.b, '#ff8c2b', 1.5); if (!this.over && hyp(h.pos.x - s.b.x, h.pos.z - s.b.z) < s.r + .25 && h.pos.y < 1.6) this.hurt(s.big > 1 ? 4 : 2, s.b); } } }
      if (s.dead) this.scene.remove(s.m); } this.shots = this.shots.filter(s => !s.dead);
  }
  pickups(dt) {
    const h = this.H, { fx, ctx } = this; for (const i of this.items) { i.t += dt; i.v.y -= 16 * dt; i.pos.addScaledVector(i.v, dt); if (i.pos.y < .75) { i.pos.y = .75; i.v.y = Math.abs(i.v.y) > 2 ? -i.v.y * .45 : 0; i.v.x *= .6; i.v.z *= .6; } this.place.solve(i.pos, .4); const d = hyp(i.pos.x - h.pos.x, i.pos.z - h.pos.z); if (i.t > .45 && d < 2.8 && !this.over) { i.pos.x += (h.pos.x - i.pos.x) * dt * 9; i.pos.z += (h.pos.z - i.pos.z) * dt * 9; } i.m.position.set(i.pos.x, i.pos.y + Math.sin(this.t * 4) * .1, i.pos.z); i.m.rotation.y = this.t * 2.6;
      if (i.t > .45 && d < 1.1 && !this.over) { i.dead = true; this.scene.remove(i.m); if (i.kind === 'heart') { h.hp = Math.min(h.max, h.hp + 3); sfx('heart'); ctx.ui.hearts(h); fx.puff(i.pos, 5, 0xff8aa0, .25, 2.5); } else if (i.kind === 'gold') { ctx.stats.keys++; sfx('key'); ctx.ui.goal(this); } else { h.keys.add(i.id); sfx('star'); buzz(25); fx.word('KEY!', i.pos, hex(LOCKS[i.id].c === 0x2b2233 ? 0xd9b8ff : LOCKS[i.id].c), 1.2); ctx.ui.goal(this); } }
      if (i.kind === 'heart' && i.t > 25) { i.dead = true; this.scene.remove(i.m); } } this.items = this.items.filter(i => !i.dead);
  }
  // --- chapter rules
  jungle(dt) {
    const h = this.H, p = this.place, { ctx, fx } = this; for (const n of this.nests) { n.cool -= dt; if (n.cool > 0 || this.foes.length > 5) continue; if (hyp((n.gx ?? n.x) - h.pos.x, (n.gz ?? n.z) - h.pos.z) < (n.R || 8.5)) { n.cool = 75; [...n.k].forEach((c, i) => this.spawn(c === 'c' ? 'cheetah' : 'gorilla', n.x + i * .8, n.z + i * .5, 'river')); if (!ctx.save.seen) { ctx.save.seen = 1; ctx.ui.tip('They jump out of the river! Keep moving and watch the red circles.'); } } }
    p.stars.forEach((s, i) => { if (!s.got && hyp(s.x - h.pos.x, s.z - h.pos.z) < 2.1) { s.got = true; ctx.save.stars = [...(ctx.save.stars || []), i]; ctx.save.chapter = 'jungle'; ctx.persist(); h.hp = h.max; ctx.ui.hearts(h); sfx('star'); buzz([20, 30, 40]); fx.puff(V(s.x, 1.8, s.z), 14, 0xffe04a, .4, 5); fx.word('STAR!', V(s.x, 2.4, s.z), '#ffe04a', 1.4); ctx.save.check = [h.pos.x, h.pos.z]; ctx.persist(); const n = 3 - ctx.save.stars.length; ctx.ui.goal(this); ctx.ui.tip(n ? `Star battery found. ${n} to go.` : ctx.ui.guided() ? 'All 3 batteries! Follow the arrow to the spaceship.' : 'All 3 batteries! Now find the spaceship.'); } });
    const sd = hyp(SPOTS.ship[0] - h.pos.x, SPOTS.ship[1] - h.pos.z); if (sd < 3.6) { if ((ctx.save.stars || []).length >= 3) { this.over = true; h.inv = 99; sfx('star'); ctx.ui.boarding(); } else if (!this.told || this.t - this.told > 6) { this.told = this.t; ctx.ui.tip(`The spaceship needs ${3 - (ctx.save.stars || []).length} more star batteries.`); } }
  }
  goalPoint() { const h = this.H.pos, s = this.ctx.save; if (this.kind === 'jungle') { const l = this.place.stars.filter(q => !q.got); if (!l.length) return SPOTS.ship; l.sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z)); return [l[0].x, l[0].z]; }
    const it = this.items.find(i => i.kind === 'door'); if (it) return [it.pos.x, it.pos.z]; if (this.boss) return null; const order = ['gate', 'blue', 'red', 'green', 'orange', 'purple', 'throne'], d = order.map(i => this.place.doors.find(q => q.id === i)).find(q => !q.open); if (!d) return this.path({ pos: h }, { x: 0, z: -46 }); if (this.H.keys.has(d.id)) return [d.x, d.z]; const t = this.place.trees.filter(q => q.id === d.id).sort((a, b) => hyp(a.x - h.x, a.z - h.z) - hyp(b.x - h.x, b.z - h.z))[0]; return this.path({ pos: h }, t) || [t.x, t.z]; }
  castle(dt) {
    const h = this.H, p = this.place, { ctx } = this, r = roomAt(h.pos.x, h.pos.z);
    for (const d of p.doors) { if (d.open) continue; if (this.boss && d.id === 'throne') continue; const q = hyp(d.x - h.pos.x, d.z - h.pos.z); if (q > 2.5) continue; const L = LOCKS[d.id];
      if (h.keys.has(d.id) && (d.id !== 'throne' || this.ratsLeft <= 0)) { d.open = true; d.box.on = false; h.keys.delete(d.id); sfx('door'); buzz(30); this.fx.puff(V(d.x, 1, d.z), 10, 0xffe08a, .4, 3); this.fx.word('CLICK', V(d.x, 2.4, d.z), '#ffffff', 1); ctx.save.open = p.doors.filter(o => o.open).map(o => o.id); ctx.persist(); ctx.ui.goal(this); }
      else if (!(this.t - (this.say1[d.id] ?? -9) < 5)) { this.say1[d.id] = this.t; ctx.ui.tip(h.keys.has(d.id) ? `Key's bodyguards hold this door. Beat ${this.ratsLeft} more.` : `Locked. Find the ${L.s} ${L.n} key: kick the trees!`); } }
    if (r && RATS[r] && !this.entered.has(r)) { this.entered.add(r); const b = ROOMS.find(q => q[0] === r), H = p.holes.filter(q => q[0] > b[1] && q[0] < b[3] && q[1] > b[2] && q[1] < b[4]).sort(() => Math.random() - .5); [...RATS[r]].forEach((c, i) => { const q = H[i % H.length] || [(b[1] + b[3]) / 2, (b[2] + b[4]) / 2]; const e = this.spawn('rat' + c, q[0] + (i >= H.length ? .8 : 0), q[1]); e.home = r; e.wait = .8 + i * .4; }); if (!ctx.save.seenR) { ctx.save.seenR = 1; ctx.ui.tip("Key's bodyguards! Red rats have swords, black ones nunchucks."); } }
    if (r === 'throne' && !this.boss && h.pos.z < -38.4) this.throneRoom();
  }
  camera(dt) {
    const h = this.H, t = V(h.pos.x + h.vel.x * .22, 0, h.pos.z + h.vel.z * .22); if (this.boss && !this.over) { t.x += (this.boss.pos.x - t.x) * .42; t.z += (this.boss.pos.z - t.z) * .42; } this.look.lerp(t, dt >= 1 ? 1 : 1 - Math.exp(-dt * 6)); const s = this.fx.shake, l = this.look, sx = (Math.random() - .5) * s, sz = (Math.random() - .5) * s;
    this.cam.position.set(l.x + 30 + sx, 33 + 1, l.z + 30 + sz); this.cam.lookAt(l.x + sx, 1, l.z + sz); this.cam.updateMatrixWorld(); this.sun.position.set(l.x + 6, 26, l.z + 15); this.sun.target.position.set(l.x, 0, l.z);
  }
  render(r) {
    const s = r.getDrawingBufferSize(new THREE.Vector2()), p = V(this.H.pos.x, this.H.pos.y + 1, this.H.pos.z).project(this.cam); U.uHero.value.set((p.x + 1) / 2 * s.x, (p.y + 1) / 2 * s.y, (p.z + 1) / 2 - .012); U.uFadeR.value = s.y * .3; U.uPersp.value = 0; U.uW.value = .034; r.render(this.scene, this.cam);
  }
}
