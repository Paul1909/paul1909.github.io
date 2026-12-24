// Kawaii Maker art 5/5: poses, and putting a character together. K.svg(character, options) returns SVG markup.
// ---------- poses: [upper, lower] angles for [left, right], measured from straight down, + is outward ----------
// f = arm in front of the head, lift = off the ground, rot = body tilt, hd = head tilt, e/m/b = eyes, mouth, brows for this pose
const POSES = {
  stand: { a: [[24, 10], [24, 10]], l: [[5, 0], [5, 0]], anim: 'bob' }, wave: { a: [[24, 10], [80, 150]], reach: 1.22, f: [0, 1], l: [[5, 0], [5, 0]], hd: 5, anim: 'wave', m: 'open' }, cheer: { a: [[80, 148], [80, 148]], reach: 1.22, f: [1, 1], l: [[34, -24], [34, -24]], lift: 34, anim: 'jump', e: 'happy', m: 'laugh' }, dance: { a: [[80, 152], [62, -46]], reach: 1.2, f: [1, 0], l: [[6, 0], [44, 10]], rot: -6, hd: 9, anim: 'sway', m: 'open', deco: 'notes' }, sing: { a: [[100, 130], [52, -150]], f: [0, 1], l: [[6, 0], [14, 0]], hd: -7, item: 'mic', m: 'laugh', e: 'happy', deco: 'notes', anim: 'sway' },
  sit: { a: [[26, -6], [26, -6]], l: [[74, 66], [74, 66]], sit: 1, anim: 'bob' }, sleep: { a: [[30, -40], [30, -40]], f: [1, 1], l: [[74, 66], [74, 66]], sit: 1, hd: 11, e: 'closed', m: 'tiny', deco: 'zzz', anim: 'breathe' }, hero: { a: [[62, -52], [62, -52]], l: [[18, 6], [18, 6]], anim: 'bob', b: 'angry' }, point: { a: [[62, -52], [96, 100]], l: [[12, 4], [6, 0]], anim: 'bob', m: 'grin' }, run: { a: [[62, 120], [40, -70]], l: [[52, 74], [36, -50]], rot: 7, lift: 8, anim: 'run', m: 'open' }, kungfu: { a: [[98, 92], [58, -128]], f: [0, 1], l: [[4, 0], [84, 92]], rot: -5, anim: 'bob', b: 'angry' }, ballet: { a: [[84, 170], [84, 170]], reach: 1.45, f: [1, 1], l: [[1, 0], [46, -64]], anim: 'sway', e: 'closed' },
  think: { a: [[30, -78], [44, -152]], f: [1, 1], l: [[5, 0], [5, 0]], hd: -7, anim: 'bob', deco: 'idea', m: 'smirk' }, hug: { a: [[86, 96], [86, 96]], l: [[8, 2], [8, 2]], anim: 'sway', m: 'open', e: 'happy', deco: 'hearts' }, love: { a: [[44, -104], [44, -104]], f: [1, 1], l: [[4, -4], [4, -4]], anim: 'bob', deco: 'heart' }, shy: { a: [[56, -168], [56, -168]], f: [1, 1], l: [[0, -14], [0, -14]], hd: 6, e: 'happy', anim: 'sway', deco: 'hearts' }, surprise: { a: [[78, 152], [78, 152]], reach: 1.2, l: [[20, -10], [20, -10]], lift: 14, anim: 'shake', m: 'o', deco: 'bang' }, cry: { a: [[56, -166], [56, -166]], f: [1, 1], l: [[2, -10], [2, -10]], hd: 4, e: 'teary', m: 'sad', b: 'worried', anim: 'shake' },
};
const Z = 'M0 0H16L0 18H16';
const DECO = {
  zzz: () => L(Z, 5) + G('translate(24 -28) scale(1.35)', L(Z, 5)), notes: () => L('M0 0V-30L22 -36V-6', 5) + E(-5, 1, 8, 6, OL, 0) + E(17, -5, 8, 6, OL, 0), hearts: () => P(heartD(0, 0, 13), '#ff6b81', 4) + P(heartD(24, -28, 9), '#ff9ec4', 3.5),
  idea: () => C(4, -18, 17, '#ffe08a', 4.5) + R(-3, -4, 14, 11, 3, '#b9c3d0', 4) + L('M4 -44V-50M-20 -34L-25 -38M28 -34L33 -38', 4), bang: () => P('M-5 -36H9L5 -8H-1Z', '#ff6b81', 4) + C(2, 4, 6, '#ff6b81', 4),
};

const K = (() => {
  // ---------- defaults ----------
  const BASE = {
    h: 45, w: 40, hs: 50, head: 'round', skin: '#ffdcc2', earS: 50, eyes: 'sparkle', eyeC: '#7a5a46', eyeC2: '', eyeS: 50, eyeD: 50, eyeY: 50, eyeT: 50, lash: 0, brow: 'none', browC: '#7a4f38', browS: 50, browD: 50, browY: 50, browT: 50, nose: 'none', noseC: '#f58ca0', noseS: 50, noseY: 50,
    mouth: 'smile', mouthS: 50, mouthY: 50, cheek: 'blush', cheekC: '#ffa9b8', beard: 'none', beardC: '#7a4f38', mole: 0, fringe: 'none', hair: 'none', hairC: '#8a5a3c', top: 'none', topC: '#7fc4ff', bot: 'none', botC: '#6d86c9', full: 'none', fullC: '#ff9ec4', shoes: 'none', shoesC: '#ff6b81', hat: 'none', hatC: '#ff6b81', glasses: 'none', glassesC: '#4a4458', neck: 'none', neckC: '#ff6b81', back: 'none', backC: '#7fc4ff', hold: 'none', pose: 'stand', bg: 'peach', name: '',
  };
  function make(kind, type, sex = 'f') {
    const f = sex === 'f';
    if (kind === 'person') { const hc = f ? '#8a5a3c' : '#6b4634'; return { ...BASE, kind, type: 'person', sex, lash: f ? 2 : 0, brow: f ? 'soft' : 'thick', browS: 44, nose: 'curve', fringe: f ? 'side' : 'peek', hair: f ? 'long' : 'none', hairC: hc, browC: hc, beardC: hc, top: f ? 'heart' : 'star', topC: f ? '#ffb0c8' : '#7fc4ff', bot: f ? 'pleated' : 'shorts', botC: f ? '#8f9bff' : '#6d86c9', shoes: 'sneakers', shoesC: f ? '#ff8fab' : '#ff9a45', w: 32 }; }
    if (kind === 'object') { const o = OBJECTS[type]; return { ...BASE, kind, type, c1: o.k[0], c2: o.k[1], limbC: OL, h: 62, w: 62 }; }
    const { n, ...r } = ANIMALS[type];
    const back = { butterfly: r.c2, dragon: r.c3, bat: dk(r.c1, .15), ladybird: '#f0504e', shell: r.c3 }[r.back];
    return { ...BASE, kind: 'animal', type, sex, lash: f ? 2 : 0, earIn: '#ffb9c6', earC: '', paw: '', limb: 'c1', body: 'c1', whisk: 0, belly: '', foot: '', bodyPat: '', hat: f ? 'sidebow' : 'none', ...r, ...(back ? { backC: back } : {}) };
  }

  // ---------- head ----------
  const HEADS = { round: [92, 80, .6, .56, 8], chubby: [98, 78, .66, .68, 18], oval: [84, 86, .6, .5, 4], pointy: [90, 84, .42, .26, 0], heart: [94, 82, .4, .36, -8], square: [90, 80, .8, .74, 8], wide: [102, 74, .62, .6, 8], pear: [88, 82, .74, .74, 22] };
  const headPath = (rx, ry, k, j, sy) => `M0 ${-ry}C${rx * .6} ${-ry} ${rx} ${-ry * .56 + sy} ${rx} ${sy}C${rx} ${sy + (ry - sy) * k} ${rx * j} ${ry} 0 ${ry}C${-rx * j} ${ry} ${-rx} ${sy + (ry - sy) * k} ${-rx} ${sy}C${-rx} ${-ry * .56 + sy} ${-rx * .6} ${-ry} 0 ${-ry}Z`;
  const LIGHT = '#fff4ee', lineOn = c => lum(c) < .39 && !LINE ? LIGHT : OL;

  function face(ch, pose, under, opt) {
    const e = opt.eyes || pose.e || ch.eyes, br = pose.b && ch.brow !== 'none' ? pose.b : ch.brow, mo = opt.mouth || pose.m || ch.mouth, mz = opt.mz || {}, man = ch.kind === 'person', dark = !man && lum(under) < .39 && !LINE, line = man ? OL : lineOn(under), mLine = man ? OL : lineOn(opt.mUnder || under);
    const frog = opt.eyeUp, ex = 36 + ff(ch.eyeD) * 17 + (frog ? 20 : 0), ey = 4 - ff(ch.eyeY) * 20 - (frog ? 74 : 0), es = 1.02 + ff(ch.eyeS) * .38;
    let s = CHEEKS[ch.cheek] ? [-1, 1].map(d => G(`translate(${d * 62} 35)`, CHEEKS[ch.cheek](ch.cheekC))).join('') : '';
    if (ch.whisk) s += both(L('M62 30L104 22M62 40L104 42', 2.8, line));
    const relit = g => dark ? g.replaceAll(`stroke="${OL}"`, `stroke="${line}"`) : g;
    const eye = d => {
      const kind = e === 'wink' ? (d < 0 ? 'sparkle' : 'happy') : EYES[e] ? e : 'sparkle', solid = !lineEyes[kind], big = kind === 'big';
      let g = EYES[kind](d > 0 && ch.eyeC2 ? ch.eyeC2 : ch.eyeC);
      if (!solid) g = relit(g);
      if (d < 0 && mirrorEyes[kind]) g = G('scale(-1 1)', g);
      return `<g transform="translate(${d * ex} ${ey}) rotate(${-d * ff(ch.eyeT) * 18}) scale(${es})">${dark && solid ? E(0, 0, big ? 24 : 18.5, big ? 24 : 21.5, lt(under, .6), 0) : ''}<g class="blink">${g}</g>${ch.lash && !['heart', 'star', 'button', 'squeeze'].includes(kind) ? G(`scale(${d} 1)`, relit(lashes(ch.lash))) : ''}</g>`;
    };
    s += eye(-1) + eye(1);
    let brows = ''; if (br !== 'none' && BROWS[br]) { const by = ey - 31 * Math.max(.9, es) - ff(ch.browY) * 13, bx = ex + 1 + ff(ch.browD) * 14; brows = [-1, 1].map(d => G(`translate(${d * bx} ${by}) scale(${d} 1) rotate(${ff(ch.browT) * -24}) scale(${1 + ff(ch.browS) * .45})`, BROWS[br](ch.fringe !== 'none' ? dk(ch.browC, lum(ch.browC) < .3 ? .75 : .42) : ch.browC))).join(''); }
    const tint = petNose[ch.nose] || (ch.nose === 'round' && ch.kind === 'animal');
    if (!mz.own && ch.nose !== 'none' && NOSES[ch.nose]) s += G(`translate(0 ${25 - ff(ch.noseY) * 13}) scale(${1.05 + ff(ch.noseS) * .5})`, NOSES[ch.nose](tint ? ch.noseC : under, mLine));
    if (!mz.nm) s += G(`translate(0 ${43 + (mz.my || 0) - ff(ch.mouthY) * 13}) scale(${1 + ff(ch.mouthS) * .45})`, (MOUTHS[mo] || MOUTHS.smile)(mLine));
    if (ch.mole) { const [x, y] = [[30, 50], [-34, 54], [54, 22]][ch.mole - 1]; s += C(x, y, 2.8, OL, 0); }
    if (ch.glasses !== 'none' && GLASSES[ch.glasses]) s += G(`translate(0 ${ey + 2})`, GLASSES[ch.glasses](ch.glassesC, ex));
    // on dark skin the features use a deeper ink, so they stay clear
    return [s, brows].map(x => man && !LINE && lum(under) < .5 ? x.replaceAll(OL, '#2a171c') : x);
  }

  // ---------- limbs are thick curved lines: [start, bend, end] ----------
  const pt = p => p.map(n => n.toFixed(1)).join(' '), qd = p => `M${pt(p[0])}Q${pt(p[1])} ${pt(p[2])}`, lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const part = (p, t) => { const a = lerp(p[0], p[1], t), b = lerp(p[1], p[2], t); return [p[0], a, lerp(a, b, t)]; };
  const limb = (p, w, c) => L(qd(p), w + 5) + (LINE ? `<path d="${qd(p)}" fill="none" stroke="#ffffff" stroke-width="${w - 5}" stroke-linecap="round"/>` : L(qd(p), w - 5, c));
  const cloth = (p, t, w, c) => { // a sleeve or trouser leg with a flat cuff
    const len = dist(p[0], p[1]) + dist(p[1], p[2]) || 1, line = (q, ww, cc) => `<path d="${qd(q)}" fill="none" stroke="${cc}" stroke-width="${ww}"/>`;
    return C(n1(p[0][0]), n1(p[0][1]), w / 2, c) + line(part(p, t), w + 5, LINE ? INK : OL) + line(part(p, Math.max(.05, t - 5 / len)), w - 5, col(c)) + `<circle cx="${p[0][0]}" cy="${p[0][1]}" r="${w / 2 - 2.5}" fill="${col(c)}"/>`;
  };
  const joint = (x, y, s, [a1, a2], u) => { const r = Math.PI / 180, p1 = [x + s * Math.sin(a1 * r) * u, y + Math.cos(a1 * r) * u]; return [[x, y], p1, [p1[0] + s * Math.sin(a2 * r) * u, p1[1] + Math.cos(a2 * r) * u]]; };
  // a group that CSS can turn around the point x,y
  const anim = (x, y, cls, s) => `<g transform="translate(${n1(x)} ${n1(y)})"><g class="${cls}"><g transform="translate(${n1(-x)} ${n1(-y)})">${s}</g></g></g>`;
  const wrap = (pose, dy, s, sw) => (LINE ? '' : `<ellipse cx="0" cy="4" rx="${sw}" ry="9" fill="${OL}" opacity=".13"/>`) + `<g transform="translate(0 ${n1(dy)}) rotate(${pose.rot || 0})">${anim(0, -dy, 'body a-' + pose.anim, s)}</g>`;
  const at = (p, s) => G(`translate(${n1(p[0])} ${n1(p[1])})`, s);

  const holdPose = (ch, pose) => ch.hold !== 'none' && !(pose.f && pose.f[1]) && pose.a[1][1] < 60 ? { ...pose, a: [pose.a[0], [42, 112]], f: [pose.f ? pose.f[0] : 0, 1] } : pose;
  function being(ch, opt) {
    const an = ch.kind === 'animal', pose = holdPose(ch, POSES[ch.pose] || POSES.stand), h = ch.h / 100, w = ch.w / 100, k = v => ch[v] || ch.c1;
    const T = 56 + h * 46, Lg = 26 + h * 62, tw = 25 + w * 15, bw = 31 + w * 40, lw = 19 + w * 15, hy = -Lg, ny = hy - T, wy = hy - T * .2, b = { tw, bw, ny, hy, wy };
    const main = an ? ch.c1 : ch.skin, bodyC = an ? k(ch.body) : ch.skin, limbC = an ? k(ch.limb) : ch.skin, pawC = an && ch.paw ? k(ch.paw) : limbC;
    const torso = `M${-tw} ${ny}C${-tw - 5} ${ny + 14} ${-bw} ${hy - T * .55} ${-bw} ${hy - 16}Q${-bw} ${hy + 8} 0 ${hy + 9}Q${bw} ${hy + 8} ${bw} ${hy - 16}C${bw} ${hy - T * .55} ${tw + 5} ${ny + 14} ${tw} ${ny}Q0 ${ny - 12} ${-tw} ${ny}Z`, ring = P(torso, 'none');
    // a whole outfit replaces top and bottom
    const F = ch.full !== 'none' ? FULLS[ch.full] : null, top = F || (ch.top !== 'none' ? TOPS[ch.top] : null), bot = F || (ch.bot !== 'none' ? BOTTOMS[ch.bot] : null);
    const tcol = F ? ch.fullC : ch.topC, bcol = F ? ch.fullC : ch.botC, tC = top && (top.tc ? top.tc(tcol) : tcol), sC = top && (top.sc ? top.sc(tcol) : tcol), lC = bot && (bot.lc ? bot.lc(bcol) : F ? tC : bcol);
    // legs
    const u = pose.sit ? Math.max(Lg / 2 + 2, 26) : Lg / 2 + 2, legs = [-1, 1].map((s, i) => joint(s * bw * .48, hy - 2, s, pose.l[i], u)), lowest = Math.max(...legs.map(p => p[2][1]), hy + 6), dy = -lowest - 8 - (pose.lift || 0), foot = ch.foot || pawC, shoe = SHOES[ch.shoes], tall = ['boots', 'wellies', 'skates'].includes(ch.shoes);
    const legG = legs.map((p, i) => {
      const s = i ? 1 : -1, ang = pose.sit ? -s * 62 : Math.max(-50, Math.min(50, -s * pose.l[i][1] * .8));
      const f = `<g transform="translate(${n1(p[2][0])} ${n1(p[2][1] - 2)}) rotate(${ang}) scale(${n1(s * (.84 + w * .28) * 100) / 100} ${.84 + w * .22})">${shoe ? shoe(ch.shoesC, foot) : P('M-13 -12Q0 -18 10 -12Q26 -10 27 3Q27 12 16 12H-12Q-18 0 -13 -12Z', foot, 4.5) + (an ? L('M12 3V9M20 2V8', 2.6, dk(foot, .35)) : '')}</g>`;
      let cl = '';
      if (bot && bot.l) {
        cl = cloth(p, bot.l >= 1 ? .94 : bot.l, lw + (bot.thin ? 2 : bot.puff || bot.fat ? 13 : 8), lC) + (bot.stripe ? L(qd(part(p, .8)), 3.4, W2) : '');
        if (bot.cuff) { const q = part(p, .82)[2]; cl += L(`M${n1(q[0] - lw / 2 - 2)} ${n1(q[1])}h${n1(lw + 4)}`, 9, W2); }
      }
      // the leg stops inside the shoe, so it never pokes out below the sole
      return limb(part(p, .8), lw, ch.foot || limbC) + (tall ? cl + f : f + cl);
    }).join('');
    // arms
    const ua = (27 + h * 11 + w * 3) * (pose.reach || 1), item = ch.hold !== 'none' ? ch.hold : pose.item, hand = F && F.gloves ? lt(ch.fullC, .55) : pawC;
    const arms = [-1, 1].map((s, i) => {
      const p = joint(s * (tw - 1), ny + 15, s, pose.a[i], ua), end = p[2];
      let g = (item && i ? at(end, HOLDS[item]()) : '') + limb(p, lw - 1, limbC) + C(n1(end[0]), n1(end[1]), lw / 2 + 1.5, hand, 4.5);
      if (hand === limbC) g += LINE ? `<path d="${qd(p)}" fill="none" stroke="#ffffff" stroke-width="${lw - 6}" stroke-linecap="round"/>` : L(qd(p), lw - 6, limbC);
      if (top && top.s) { g += cloth(p, Math.min(top.s, .86), lw + (top.puff || top.fat ? 12 : 6), sC); if (top.cuff) { const q = part(p, .82)[2]; g += C(n1(q[0]), n1(q[1]), lw / 2 + 3, W2, 4); } }
      return { fr: !!(pose.f && pose.f[i]), s: anim(p[0][0], p[0][1], `arm${i ? 'R' : 'L'} a-${pose.anim}`, g) };
    });
    // torso and clothes
    let body = P(torso, bodyC);
    if (an) body += clip(torso, E(0, (ny + hy) / 2 + 10, bw * .66, T * .5, ch.belly || (ch.body === 'c2' ? lt(ch.c2, .5) : ch.c2), 0) + bodyMarks(ch.bodyPat || ch.pat, ch, b)) + ring;
    if (top) body += P(torso, tC) + (top.d ? clip(torso, top.d(tcol, b)) + ring : '');
    if (bot && bot.l) { const id = 'k' + (++uid); body += `<clipPath id="${id}"><rect x="-140" y="${wy}" width="280" height="200"/></clipPath><g clip-path="url(#${id})">${F && lC === tC ? '' : P(torso, lC) + (bot.d && !F ? bot.d(lC, b) : '')}</g>` + (F && lC === tC ? '' : L(`M${-bw + 1} ${wy}H${bw - 1}`, 4.5)); }
    if (bot && bot.skirt) {
      const [fl, len] = bot.skirt, y2 = len > 900 ? (pose.sit ? hy + 18 : -12) : hy + len, sw = bw + fl, c = F ? tC : bcol, my = (wy + y2) / 2;
      const hem = bot.zig ? [0, 1, 2, 3, 4, 5].map(i => `L${sw - (i + .5) * sw / 3} ${y2 + 14}L${sw - (i + 1) * sw / 3} ${y2}`).join('') : `Q${sw * .5} ${y2 + 16} 0 ${y2 + 13}Q${-sw * .5} ${y2 + 16} ${-sw} ${y2}`;
      const sd = `M${-bw * .96} ${wy}Q0 ${wy + 6} ${bw * .96} ${wy}Q${bw + fl * .4} ${my - 4} ${sw} ${y2}${hem}Q${-bw - fl * .4} ${my - 4} ${-bw * .96} ${wy}Z`;
      body += P(sd, c) + (bot.pl ? L([-.55, -.18, .18, .55].map(t => `M${t * bw} ${wy + 7}L${t * sw * 1.1} ${y2 + 7}`).join(''), 3, dk(c, .25)) : '') + (bot.lay ? L(`M${-bw - fl * .4} ${my + 2}Q0 ${my + 14} ${bw + fl * .4} ${my + 2}`, 5, W2) : '') + (bot.sk ? clip(sd, bot.sk(b, c)) + P(sd, 'none') : '');
    }
    if (bot && bot.tutu) body += P(scallop(0, hy - 2, bw + 24, 15, 14), lt(bcol, .55)) + P(scallop(0, hy - 9, bw + 14, 11, 12), lt(bcol, .25));
    if (top && top.o) body += top.o(tcol, b);
    if (ch.back === 'backpack') body += both(L(`M${tw * .72} ${ny + 4}Q${bw * .8} ${ny + 24} ${bw * .84} ${wy - 6}`, 8, dk(ch.backC, .1)));
    if (ch.neck !== 'none') body += NECKS[ch.neck](ch.neckC, b);
    // behind the body
    const back = ch.back !== 'none' ? ch.back : F && F.back, tx = bw * .55;
    let bk = an && TAILS[ch.tail] ? anim(tx, hy - 8, 'tail', at([tx, hy - 8], TAILS[ch.tail]({ c1: k(ch.body === 'c3' ? 'c3' : 'c1'), c2: ch.c2, c3: ch.c3 }))) : '';
    if (F && F.cape && !back) bk += BACKS.cape(ch, b, RED);
    if (back) bk += anim(0, ny + 20, 'wings', BACKS[back](ch, b, ch.backC));
    if (top && top.hood) bk += hood(tC, b);
    // head
    const [rx0, ry, kk, j, sy] = HEADS[ch.head] || HEADS.round, rx = rx0 + (w - .4) * 12, hs = .98 + ff(ch.hs) * .17, hp = headPath(rx, ry, kk, j, sy), cy = ny - ry * hs + 15, es = 1 + ff(ch.earS) * .4, earId = an ? ch.ear : 'human';
    const pal = { c1: main, c2: ch.c2, c3: ch.c3, in: ch.earIn }, fit = s => s ? G(`scale(${(rx / 92).toFixed(3)} ${(ry / 80).toFixed(3)})`, s) : '';
    const ears = fit(both(G(`translate(62 -40) scale(${es}) translate(-62 40)`, (EARS[earId] || EARS.none)(an && ch.earC ? { ...pal, c1: k(ch.earC) } : pal))));
    const mz = an ? MUZZLES[ch.muz] || MUZZLES.none : {}, pat = an && ch.pat !== 'none' ? clip(hp, fit(HEADPAT[ch.pat](pal))) + P(hp, 'none') : '';
    const eyeUnder = !an ? ch.skin : ['panda', 'raccoon', 'sloth', 'badger'].includes(ch.pat) ? ch.c3 : mz.under ? ch.c2 : ch.c1, mUnder = !an ? ch.skin : ch.pat === 'points' ? ch.c3 : mz.c || ['mask', 'husky', 'tux', 'brows', 'blaze', 'sloth'].includes(ch.pat) ? ch.c2 : ch.c1;
    const uni = ch.horn === 'unicorn', beard = ch.beard !== 'none' ? fit(BEARDS[ch.beard](an ? (lum(ch.c2) > .97 ? ch.c3 : ch.c2) : ch.beardC, main)) : '';
    const [faceG, browG] = face(ch, pose, eyeUnder, { ...opt, mz, mUnder, eyeUp: an && ch.ear === 'frog' });
    const headG = (an && !uni ? fit(HORNS[ch.horn](pal)) : '') + (an ? fit(XB[ch.xt](pal)) : '') + (frontEar[earId] ? '' : ears) + P(hp, main) + pat + (frontEar[earId] ? ears : '') + (mz.d ? mz.d(ch) : '') + beard
      + faceG + (an && XF[ch.xt] ? fit(XF[ch.xt](pal)) : '') + fit(FRINGES[ch.fringe](ch.hairC)) + (['emo'].includes(ch.fringe) ? '' : browG) + (an && uni ? fit(HORNS.unicorn()) : '') + fit(HATS[ch.hat](ch.hatC))
      + (F && F.helmet ? `<circle cx="0" cy="-4" r="${rx + 26}" fill="#cfeaff" fill-opacity="${LINE ? 0 : .25}"${st(6)}/>` + GL('M-88 -40Q-68 -84 -26 -98Q-60 -70 -74 -30Z', .7) : '');
    const ht = `translate(0 ${n1(cy)}) rotate(${pose.hd || 0}) scale(${hs.toFixed(3)})`, hc = 'head a-' + pose.anim, headA = anim(0, ny + 4, hc, G(ht, headG)), hairA = ch.hair !== 'none' ? anim(0, ny + 4, hc, G(ht, fit(HBACKS[ch.hair](ch.hairC)))) : '';
    const armStr = f => arms.filter(a => a.fr === f).map(a => a.s).join('');
    const dx = rx * hs + 8, deco = opt.still || !pose.deco ? '' : pose.deco === 'heart' ? P(heartD(0, ny + 40, 19), '#ff6b81', 4.5) : anim(dx, cy - 62, 'deco', at([dx, cy - 62], DECO[pose.deco]()));
    return { svg: wrap(pose, dy, bk + hairA + armStr(false) + (pose.sit ? body + legG : legG + body) + headA + armStr(true) + deco, bw + 34 - (pose.lift ? 14 : 0)), headY: cy + dy, top: cy + dy - 100 };
  }

  const SCREENS = { tv: 1, computer: 1, laptop: 1, phone: 1, robot: 1, washer: 1, camera: 1, clock: 1 };   // the face sits on a light screen
  function object(ch, opt) {
    const o = OBJECTS[ch.type] || OBJECTS.rock, pose = POSES[ch.pose] || POSES.stand, h = ch.h / 100, w = ch.w / 100, sx = .86 + w * .36, sy = .84 + h * .34, Lg = 24 + h * 32, lw = 15 + w * 5, c = ch.limbC || OL, ink = c === OL;
    const legs = [-1, 1].map((s, i) => joint(s * Math.max(o.lx, 9) * sx, 0, s, pose.l[i], pose.sit ? 20 : Lg / 2)), lowest = Math.max(...legs.map(p => p[2][1]), pose.sit ? 8 : 0), oy = -o.b * sy + 6, dy = -lowest - 8 - (pose.lift || 0), shoe = SHOES[ch.shoes];
    const stick = (p, ww) => ink ? L(qd(p), ww - 6) : limb(p, ww, c);
    const legG = legs.map((p, i) => { const s = i ? 1 : -1; return stick(p, lw) + `<g transform="translate(${n1(p[2][0])} ${n1(p[2][1] - 1)}) rotate(${pose.sit ? -s * 50 : 0}) scale(${s * .86} .86)">${shoe ? shoe(ch.shoesC, ink ? W2 : c) : P('M-12 -10Q0 -16 10 -10Q26 -8 26 4Q26 12 16 12H-11Q-16 0 -12 -10Z', ink ? OL : dk(c, .1), 4)}</g>`; }).join('');
    const item = ch.hold !== 'none' ? ch.hold : pose.item, arms = [-1, 1].map((s, i) => {
      const p = joint(s * (o.ax - 6) * sx, oy + o.ay * sy, s, pose.a[i], 25 + h * 6);
      return { fr: !!(pose.f && pose.f[i]), s: anim(p[0][0], p[0][1], `arm${i ? 'R' : 'L'} a-${pose.anim}`, (item && i ? at(p[2], HOLDS[item]()) : '') + stick(p, lw - 1) + C(n1(p[2][0]), n1(p[2][1]), 9.5, ink ? W2 : c, 4)) };
    });
    const [fx, fy, fs] = o.f, under = SCREENS[ch.type] ? ch.c2 : ch.type === 'mushroom' || ch.type === 'spoon' ? ch.c2 : ch.c1, sit = (y, s) => G(`translate(${fx * .7} ${o.t + y}) scale(.78)`, s);
    const shape = `<g transform="translate(0 ${n1(oy)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})">${ch.hair !== 'none' ? sit(64, HBACKS[ch.hair](ch.hairC)) : ''}${o.d(ch.c1, ch.c2)}${ch.fringe !== 'none' ? sit(64, FRINGES[ch.fringe](ch.hairC)) : ''}<g transform="translate(${fx} ${fy}) scale(${n1(fs * 112) / 100})">${face(ch, pose, under, opt).join('')}</g>${ch.hat !== 'none' ? sit(56, HATS[ch.hat](ch.hatC)) : ''}</g>`;
    const neckY = oy + Math.min(fy + 62 * fs, o.b - 26) * sy, neck = ch.neck !== 'none' ? G(`translate(${n1(fx * sx)} ${n1(neckY)}) scale(.85)`, NECKS[ch.neck](ch.neckC, { tw: 26, bw: 32, ny: -14, hy: 50 })) : '';
    const bk = ch.back !== 'none' ? anim(0, oy, 'wings', G('scale(1.4 1)', BACKS[ch.back](ch, { tw: 40, bw: 46, ny: oy - 20, hy: oy + 50 }, ch.backC))) : '';
    const deco = opt.still || !pose.deco ? '' : pose.deco === 'heart' ? P(heartD(0, neckY, 19), '#ff6b81', 4.5) : anim(100, oy + o.t * sy, 'deco', at([100, oy + o.t * sy + 6], DECO[pose.deco]())), armStr = f => arms.filter(a => a.fr === f).map(a => a.s).join('');
    return { svg: wrap(pose, dy, bk + armStr(false) + legG + anim(0, oy + o.b * sy, 'head a-' + pose.anim, shape) + neck + armStr(true) + deco, 78 * sx), headY: oy + dy + fy * sy, top: oy + dy + o.t * sy - 30 };
  }

  // opt: line = colouring page, eyes/mouth = short reaction, still = no hearts or notes, view = full | fit | head | body
  function render(ch, opt = {}) { LINE = !!opt.line; try { return ch.kind === 'object' ? object(ch, opt) : being(ch, opt); } finally { LINE = false; } }
  // full = the stage (height differences show), fit = thumbnails cropped to the character, head and body = close-ups
  function svg(ch, opt = {}) {
    const r = render(ch, opt), up = ch.kind === 'object' ? r.top - 34 : r.headY - 186, y = Math.min(-392, up), side = Math.max(292, 26 - up), v = opt.view === 'head' ? [-140, r.headY - 178, 280, 280] : opt.view === 'body' ? [-125, r.headY + 20, 250, Math.max(200, -r.headY)] : opt.view === 'fit' ? [-side / 2, 26 - side, side, side] : [-185, y, 370, 26 - y];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v.map(Math.round).join(' ')}"${opt.size ? ` width="${opt.size[0]}" height="${opt.size[1]}"` : ''} aria-hidden="true">${r.svg}</svg>`;
  }
  return { render, svg, make, BASE, HEADS };
})();
