// "How it works": every number comes from the real calculation on the text in the box.
const Story = (() => {
  const $ = s => document.querySelector(s), enc = new TextEncoder();
  const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const hex2 = b => b.toString(16).padStart(2, '0'), bin8 = b => b.toString(2).padStart(8, '0'), n = x => x.toLocaleString('en');
  const names = 'abcdefgh', plural = (c, w) => `${n(c)} ${w}${c === 1 ? '' : 's'}`;
  let step = 0, stage = 0, fresh = false, text = 'hello', data, blk = 0, pick = 0, sel = 16, round = 0, flip = 0, timer = 0, digits = 3, job = 0;

  function prepare() {
    const bytes = enc.encode(text), padded = pad(bytes), count = padded.length / 64;
    blk = Math.min(blk, count - 1); flip = Math.min(flip, bytes.length - 1); pick = Math.min(pick, bytes.length - 1);
    const st = Uint32Array.from(H0);
    for (let i = 0; i < blk; i++) compress(st, padded, i * 64);
    const before = Array.from(st), log = [], w = schedule(padded, blk * 64);
    compress(st, padded, blk * 64, log);
    data = { bytes, padded, count, before, w, log, after: Array.from(st), hash: sha256(bytes) };
  }
  const arrow = d => `<svg viewBox="0 0 24 24"><path d="${d < 0 ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'}"/></svg>`;
  const blockNav = () => data.count < 2 ? '' : `<div class="bnav"><button class="ico" data-b="-1" aria-label="Previous tray" ${blk ? '' : 'disabled'}>${arrow(-1)}</button><span>Tray ${n(blk + 1)} of ${n(data.count)}</span><button class="ico" data-b="1" aria-label="Next tray" ${blk < data.count - 1 ? '' : 'disabled'}>${arrow(1)}</button></div>`;
  const tabs = l => `<div class="stg" role="group" aria-label="Parts of this step">${l.map((t, i) => `<button data-s="${i}" aria-pressed="${i === stage}">${t}</button>`).join('')}</div>`;
  const strip = (v, hot = () => false) => { let r = ''; for (let i = 0; i < 32; i++) if (v >>> (31 - i) & 1) r += `<rect x="${i + .08}" width=".84" height="1"${hot(i) ? ' class="hot"' : ''}/>`; else if (hot(i)) r += `<rect x="${i + .08}" width=".84" height="1" class="cold"/>`; return `<svg viewBox="0 0 32 1" preserveAspectRatio="none" aria-hidden="true">${r}</svg>`; };
  const row = (l, v, cls = '', hot) => `<div class="${cls}"><b class="m">${l}</b><span class="m">${hex8(v)}</span>${strip(v, hot)}</div>`;
  const sum = (rows, res) => `<div class="sum m">${rows.map(([l, v, t]) => `<b>${l}</b><span>${v}${t ? ` <em>${t}</em>` : ''}</span>`).join('')}<hr><b>${res[0]}</b><span>${res[1]}${res[2] ? ` <em>${res[2]}</em>` : ''}</span></div>`;
  const show = b => b === 32 ? '␣' : b === 10 ? '↵' : b > 32 && b < 127 ? String.fromCharCode(b) : '';
  const letters = (cur, attr, label = b => show(b) || b) => `<div class="lets m">${Array.from(data.bytes.slice(0, 24), (b, i) => `<button data-${attr}="${i}" aria-pressed="${i === cur}">${esc(String(label(b, i)))}</button>`).join('')}</div>`;
  const switches = (b, from, to, top) => { let h = ''; for (let i = from; i < to; i++) { const on = b >> (7 - i) & 1; h += `<div class="${on ? 'on' : ''}"><small>${1 << (top - (i - from))}</small><b>${on}</b></div>`; } return h; };
  const addUp = (v, top) => { const p = []; for (let i = top; i >= 0; i--) if (v >> i & 1) p.push(1 << i); return p.length ? p.join(' + ') : '0'; };

  // What each box of the tray holds: 0 message, 1 end mark, 2 zeros, 3 length.
  const part = k => k < data.bytes.length ? 0 : k === data.bytes.length ? 1 : k >= data.padded.length - 8 ? 3 : 2;
  function tray(upTo) {
    let c = 0; const o = blk * 64;
    return `<div class="g8 m">${Array.from(data.padded.slice(o, o + 64), (b, i) => { const p = part(o + i); if (p > upTo) return '<span class="no"></span>';
      const pop = fresh && p === upTo; return `<span class="${['', 'e', 'z', 'l'][p]}${pop ? ' pop' : ''}"${pop ? ` style="animation-delay:${Math.min(c++ * (upTo ? 18 : 90), 1100)}ms"` : ''}>${hex2(b)}<small>${p ? '' : esc(show(b))}</small></span>`; }).join('')}</div>`;
  }
  function roundSums() {
    const r = 0, [a, b, c, d, e, f, g, h] = data.log[r], W = data.w[r] >>> 0;
    const t1 = (h + F.S1(e) + F.ch(e, f, g) + K[r] + W) >>> 0, t2 = (F.S0(a) + F.maj(a, b, c)) >>> 0;
    return { r, a, b, c, d, e, f, g, h, W, t1, t2 };
  }

  const STEPS = [
    { t: 'The big picture', p: () => `<p>SHA-256 is a recipe that turns anything, short or long, into a fingerprint of 64 characters. The same input always gives the same fingerprint.</p><p>It has three parts: write the text as numbers, pack the numbers into trays of 64, then stir each tray 64 times.</p><p>Change the text above whenever you like. Every step uses your own text.</p>`,
      f: () => `<div class="flow"><button data-i="1"><small>Your text</small><b>${esc([...text].slice(0, 40).join(''))}${[...text].length > 40 ? '…' : ''}</b></button><button data-i="2"><small>As numbers</small><b class="m">${[...data.bytes.slice(0, 8)].join(' ')}${data.bytes.length > 8 ? ' …' : ''}</b></button><button data-i="4"><small>Packed into</small><b>${plural(data.count, 'tray')} of 64 boxes</b></button><button data-i="10"><small>Stirred</small><b>64 times${data.count > 1 ? ' per tray' : ''}</b></button><button data-i="12"><small>Fingerprint</small><b class="m hx">${data.hash}</b></button></div>` },

    { t: 'Letters become numbers', p: () => `<p>A computer can only store numbers, so every character has an agreed number. The letter h is always 104, on every computer.</p><p>Such a number goes from 0 to 255 and is called a <b>byte</b>. Characters like è or 🧵 need more than one.</p><p>A photo or a PDF is already a long list of bytes, so files skip this step.</p>`,
      f: () => { const s = [...text]; return `<div class="chips">${s.slice(0, 48).map(c => `<div><b>${c === ' ' ? '␣' : c === '\n' ? '↵' : esc(c)}</b>${[...enc.encode(c)].map(x => `<span class="m">${x}</span>`).join('')}</div>`).join('')}</div>${s.length > 48 ? `<p class="note">and ${plural(s.length - 48, 'more character')}</p>` : ''}`; } },

    { t: 'Numbers become switches', p: () => `<p>Inside the computer, a byte is a row of eight switches called <b>bits</b>. Each one is on (1) or off (0).</p><p>Each switch is worth twice the one to its right. Add up the ones that are on and you get the number back.</p><p>Tap another letter to see its switches.</p>`,
      f: () => { const b = data.bytes[pick]; return letters(pick, 'p') + `<div class="sw m">${switches(b, 0, 8, 7)}</div><p class="eq m">${addUp(b, 7)} = <b>${b}</b></p>`; } },

    { t: 'A shorter way to write them', p: () => { const b = data.bytes[pick]; return `<p>Eight ones and zeros are hard to read, so programmers use a short form called <b>hex</b>.</p><p>Cut the eight switches into two halves. Each half is worth 0 to 15 and gets one character: 0 to 9, then a for 10, b for 11, up to f for 15.</p><p>So <b>${b}</b>, <b class="m">${bin8(b)}</b> and <b class="m">${hex2(b)}</b> are the same number, written in three ways. From here on, the app uses the short one.</p>`; },
      f: () => { const b = data.bytes[pick], half = (v, from) => `<div><div class="sw m">${switches(b, from, from + 4, 3)}</div><p class="eq m">${addUp(v, 3)} = ${v}</p><div class="hexd m">${v.toString(16)}</div></div>`;
        return letters(pick, 'p') + `<div class="halves">${half(b >> 4, 0)}${half(b & 15, 4)}</div><p class="eq m">${show(b) ? esc(show(b)) + ' = ' : ''}${b} = <mark>${hex2(b)}</mark></p>`; } },

    { t: 'Fill a tray of 64 boxes', parts: ['Message', 'End mark', 'Zeros', 'Length'],
      p: () => { const L = data.bytes.length, z = data.padded.length - L - 9;
        return [`<p>SHA-256 can only work on a full tray of 64 boxes, with one byte in each. Your ${plural(L, 'byte')} ${L === 1 ? 'goes' : 'go'} in first${L === 1 ? '' : ', one after the other'}.</p><p>${data.count > 1 ? `That needs ${n(data.count)} trays. The last one has empty boxes left, and they have to be filled with something. That filling is called <b>padding</b>.` : `The other ${64 - L} boxes are still empty. They have to be filled with something, and that filling is called <b>padding</b>.`}</p><p>Your bytes don't turn into padding. They stay exactly as they are, and the padding goes behind them.</p>`,
          `<p>Right behind your message goes one extra byte: <b class="m">80</b>. In switches that is <b class="m">10000000</b>, a single 1 followed by zeros.</p><p>It always means the same thing: the message stops here. Without it, nobody could tell whether zeros at the end belong to your message or are only filling.</p>`,
          z ? `<p>Now ${z === 1 ? 'one box gets' : n(z) + ' boxes get'} <b class="m">00</b>. They carry no information and only take up space.</p><p>The last eight boxes stay free, because they have a special job.</p>` : `<p>Normally, empty boxes get <b class="m">00</b> here. Your message fits so exactly that none are left over.</p>`,
          `<p>The last eight boxes say how long your message was, counted in bits: ${n(L)} × 8 = <b>${n(L * 8)}</b>. In hex that is <b class="m">${(L * 8).toString(16)}</b>.</p><p>${data.count > 1 ? 'All trays are' : 'The tray is'} now full: your message, the end mark, ${z ? 'zeros, ' : ''}and the length. Packing is done and the stirring can start.</p>`][stage]; },
      f: () => tabs(STEPS[4].parts) + blockNav() + tray(stage) + `<ul class="key"><li style="--c:var(--tint)">Message</li><li style="--c:var(--accent)">End mark</li><li style="--c:var(--panel)">Zeros</li><li style="--c:var(--gold)">Length</li></ul>` },

    { t: 'Glue four boxes into a word', p: () => `<p>Stirring works on bigger pieces, so the boxes are joined in groups of four. Each group is called a <b>word</b>.</p><p>Nothing is calculated here. <span class="m">${Array.from(data.padded.slice(blk * 64, blk * 64 + 4), hex2).join(' ')}</span> is simply read as one long number, <b class="m">${hex8(data.w[0])}</b>.</p><p>64 boxes give 16 words, named W0 to W15.</p>`,
      f: () => blockNav() + `<div class="glue m">${Array.from({ length: 16 }, (_, i) => `<div><small>W${i}</small><div>${[0, 1, 2, 3].map(j => { const k = blk * 64 + i * 4 + j; return `<span class="${['', 'e', 'z', 'l'][part(k)]}">${hex2(data.padded[k])}</span>`; }).join('')}</div></div>`).join('')}</div>` },

    { t: 'Meet the three tools', parts: ['Rotate', 'Compare', 'Add'],
      p: () => [`<p>All the stirring is done with three simple moves. The first is <b>rotate</b>.</p><p>All 32 switches of a word move to the right, here by 7 places. The 7 that fall off the end come back in at the front.</p><p>Nothing is lost, only moved.</p>`,
        `<p>The second is <b>compare</b>, known as XOR. Put two words under each other and look at each pair of switches.</p><p>If they are the same, the result is 0. If they differ, the result is 1.</p>`,
        `<p>The third is ordinary <b>adding</b>, with one twist: a word only has room for 32 switches. If the sum is too big, the part that doesn't fit is thrown away.</p><p>A clock does the same. Ten o'clock plus five hours is three o'clock, and the three doesn't tell you where you started.</p>`][stage],
      f: () => { const A = data.w[0] >>> 0, B = H0[0], R = rotr(A, 7) >>> 0, X = (A ^ B) >>> 0, full = A + B, S = full >>> 0;
        return tabs(STEPS[6].parts) + [`<div class="regs wide">${row('Before', A, '', i => i > 24)}${row('After', R, '', i => i < 7)}</div><p class="note">The coloured switches are the 7 that travelled from the end to the front.</p>`,
          `<div class="regs wide">${row('One', A)}${row('Two', B)}${row('Result', X, 'new')}</div><p class="note">A filled square is a 1, an empty one is a 0.</p>`,
          `<div class="sum m"><b>One</b><span>${n(A)}</span><b>+ Two</b><span>${n(B)}</span><hr><b>Sum</b><span>${n(full)}</span><b>Limit</b><span>${n(2 ** 32)}</span><b>Result</b><span><mark>${n(S)}</mark></span></div><p class="note">${full >= 2 ** 32 ? 'The sum went over the limit, so the limit is taken off.' : 'This sum is below the limit, so nothing is thrown away this time.'}</p>`][stage]; } },

    { t: 'Stretch 16 words to 64', p: () => `<p>There will be 64 rounds of stirring and each needs its own word. We only have 16, so 48 more are made from them.</p><p>Each new word adds up four earlier ones. Two of those are scrambled first: three copies are moved by different amounts, then compared.</p><p>This spreads every letter of your text over many words. Tap a word to see its four parents.</p>`,
      f: () => { const w = data.w, from = sel > 15 ? [sel - 16, sel - 15, sel - 7, sel - 2] : [];
        const how = sel < 16 ? `<div class="sum m"><b>W${sel}</b><span>${hex8(w[sel])}</span></div><p class="note">One of the first 16, taken straight from the tray.</p>`
          : sum([[`W${sel - 16}`, hex8(w[sel - 16])], [`+ W${sel - 15}`, hex8(F.s0(w[sel - 15])), 'scrambled'], [`+ W${sel - 7}`, hex8(w[sel - 7])], [`+ W${sel - 2}`, hex8(F.s1(w[sel - 2])), 'scrambled']], [`W${sel}`, hex8(w[sel])]);
        return blockNav() + `<div class="how">${how}</div><div class="w m">${Array.from(w, (x, i) => `<button data-w="${i}" class="${i === sel ? 'sel' : from.includes(i) ? 'p' : i < 16 ? 'o' : ''}"><small>W${i}</small>${hex8(x)}</button>`).join('')}</div>`; } },

    { t: 'Set out eight bowls', p: () => `<p>The stirring happens in eight bowls, named a to h. Each holds one word.</p><p>They can't start empty, so they get fixed numbers that are the same for everybody: take the square root of 2, 3, 5 and so on, and keep the digits after the point.</p><p>Nothing about these numbers is secret. Square roots were chosen so everyone can check that nobody picked them as a trick.</p>`,
      f: () => `<table class="m"><tr><th></th><th>Square root</th><th>After the point, in hex</th></tr>${H0.map((h, i) => `<tr><td><b>${names[i]}</b></td><td>√${PRIMES[i]} = ${Math.floor(Math.sqrt(PRIMES[i]))}.<mark>${(Math.sqrt(PRIMES[i]) % 1).toFixed(8).slice(2)}</mark></td><td>${hex8(h)}</td></tr>`).join('')}</table>${blk ? `<p class="note">Tray ${n(blk + 1)} starts with the result of tray ${n(blk)} instead.</p>` : ''}` },

    { t: 'One round in slow motion', parts: ['Mix 1', 'Mix 2', 'Slide', 'Pour'],
      p: () => [`<p>First, five things are added together. Call the result <b>Mix 1</b>. This is where your text comes in, through the word W.</p><p>“e picks f or g” works switch by switch: where e is 1, take the switch from f. Where e is 0, take it from g.</p><p>K is a fixed number, a different one for each round.</p>`,
        `<p>Then a second, smaller sum: <b>Mix 2</b>. It uses only the bowls a, b and c.</p><p>“Vote” also works switch by switch: if at least two of the three are 1, the result is 1. Otherwise it's 0.</p>`,
        `<p>Now every bowl passes its content to the next one: a goes to b, b goes to c, and so on.</p><p>What was in h is not kept. It has already been added into Mix 1.</p>`,
        `<p>Last, the two mixes are poured in. Bowl a gets Mix 1 + Mix 2. Bowl e gets what came from d, plus Mix 1.</p><p>That's one full round. Only two bowls are new, but after a few rounds all eight have changed.</p>`][stage],
      f: () => { const q = roundSums(), now = data.log[q.r], next = data.log[q.r + 1], use = [[4, 5, 6, 7], [0, 1, 2]][stage];
        const head = tabs(STEPS[9].parts) + `<p class="rnd">Round ${q.r + 1} of 64</p>`;
        if (stage < 2) return head + `<div class="regs">${now.map((x, i) => row(names[i], x, use.includes(i) ? 'use' : 'dim')).join('')}</div>` + (stage ? sum([['a', hex8(F.S0(q.a)), 'scrambled'], ['+', hex8(F.maj(q.a, q.b, q.c)), 'a, b and c vote']], ['Mix 2', hex8(q.t2)])
          : sum([['h', hex8(q.h)], ['+ e', hex8(F.S1(q.e)), 'scrambled'], ['+', hex8(F.ch(q.e, q.f, q.g)), 'e picks f or g'], [`+ K${q.r}`, hex8(K[q.r]), 'fixed'], [`+ W${q.r}`, hex8(q.W), 'from your text']], ['Mix 1', hex8(q.t1)]));
        const slid = [null, ...now.slice(0, 7)];
        return head + `<div class="regs">${slid.map((x, i) => stage === 2 ? (i ? row(names[i], x, fresh ? 'drop' : '') : `<div><b class="m">a</b><span class="m">empty</span><svg viewBox="0 0 32 1"></svg></div>`) : row(names[i], next[i], i === 0 || i === 4 ? 'new' : 'dim')).join('')}</div>`
          + (stage === 2 ? `<p class="note">Each bowl now holds what the one above it had.</p>` : sum([['Mix 1', hex8(q.t1)], ['+ Mix 2', hex8(q.t2)]], ['a', hex8(next[0])]) + sum([['old d', hex8(q.d)], ['+ Mix 1', hex8(q.t1)]], ['e', hex8(next[4])])); } },

    { t: 'Now do it 64 times', p: () => `<p>The same four moves are repeated 64 times, each time with the next word W. Press play to watch.</p><p>The two coloured bowls are the new ones. Follow a pattern and you'll see it slide down one row per round, then disappear into the mix.</p>`,
      f: () => blockNav() + `<div class="play"><button class="ico" id="play" aria-label="Play"></button><input type="range" id="rnd" min="0" max="64" value="${round}" aria-label="Round"><span class="m" id="rn"></span></div><div id="regs"></div>`, after: () => { drawRound(); playIcon(); } },

    { t: 'Add the start back', p: () => `<p>After round 64, each bowl gets one last addition: the number it held before the stirring began.</p><p>A single round could be undone by someone who knows all the numbers. This last sum blocks that way back, because the contents of the bowls after round 64 are never shown.</p>${blk < data.count - 1 ? '<p>The sums are the starting numbers for the next tray.</p>' : ''}`,
      f: () => blockNav() + `<table class="m"><tr><th></th><th>Start</th><th>Round 64</th><th>Sum</th></tr>${data.before.map((x, i) => `<tr><td><b>${names[i]}</b></td><td>${hex8(x)}</td><td>${hex8(data.log[64][i])}</td><td><mark>${hex8(data.after[i])}</mark></td></tr>`).join('')}</table>` },

    { t: 'Read out the hash', p: () => `<p>${data.count > 1 ? `After all ${n(data.count)} trays, write` : 'Write'} the eight bowls one after the other and you have the hash: 8 words of 8 characters, 64 in total.</p><p>One letter or a two-hour film, the result always has this length.</p>`,
      f: () => `<div class="big m">${data.hash.match(/.{8}/g).map((h, i) => `<div><small>${names[i]}</small>${h}</div>`).join('')}</div><canvas id="mini" width="900" height="900" role="img" aria-label="The hash as cloth"></canvas><p class="note">The cloth shows the same hash as 256 switches, row by row. Blue thread on top is a 1, coloured thread on top is a 0.</p>`, after: () => weave($('#mini').getContext('2d'), data.hash, 0, 0, 900) },

    { t: 'Change one switch', p: () => `<p>Tap a letter to flip a single switch in it. About half of the 256 switches in the hash change, and you can't predict which ones.</p><p>That's what a hash is good for. If one byte of a download is damaged or changed, its hash looks completely different.</p>`,
      f: () => { const b2 = data.bytes.slice(); b2[flip] ^= 1; const h2 = sha256(b2); let c = 0, cells = '';
        for (let i = 0; i < 256; i++) { const g = h => parseInt(h[i >> 2], 16) >> (3 - i % 4) & 1, d = g(data.hash) !== g(h2); c += d; cells += `<rect x="${i % 16 + .06}" y="${(i >> 4) + .06}" width=".88" height=".88" fill="var(--${d ? 'accent' : 'tint'})"/>`; }
        return letters(flip, 'f', (b, i) => (show(b) || hex2(b)) + (i === flip ? ' → ' + (show(b ^ 1) || hex2(b ^ 1)) : '')) + `<div class="two"><svg class="dg" viewBox="0 0 16 16" role="img" aria-label="${c} of 256 switches changed">${cells}</svg><div><div class="pct">${c}</div><p style="margin:0">of 256 switches changed</p><p class="hx m">${data.hash}</p><p class="hx m">${h2}</p></div></div>`; } },

    { t: 'Try to go back', p: () => `<p>Your text can't be read back out of the hash. It isn't locked inside, so there's no key either. That's why SHA-256 is called a hash and not encryption.</p><p>All anyone can do is guess. Here the app tries 0, 1, 2, 3… until a hash begins like yours. Each extra character makes that 16 times harder.</p><p>Short passwords can still be guessed this way, so a plain SHA-256 is not a safe way to store them.</p>`,
      f: () => `<p style="margin:0 0 6px;font-weight:600">Characters to match</p><div class="lets m" id="digs">${[1, 2, 3, 4, 5].map(d => `<button data-d="${d}" aria-pressed="${d === digits}">${d}</button>`).join('')}<button class="pri" id="mine" style="font-family:Schibsted,sans-serif">Guess</button></div><p class="hx m" id="goal"></p><div class="pct m" id="tries">0</div><p style="margin:0">guesses</p><p class="hx m" id="found"></p><p class="note" id="far"></p>`, after: goal },
  ];

  const mark = (h, d) => `<mark>${h.slice(0, d)}</mark>${h.slice(d)}`;
  function goal() { $('#goal').innerHTML = mark(data.hash, digits); $('#tries').textContent = '0'; $('#found').textContent = ''; $('#far').textContent = `Expect about ${n(16 ** digits)}.`; }
  function stopMine() { job++; const b = $('#mine'); if (b) b.textContent = 'Guess'; }
  function mine() {
    if ($('#mine').textContent === 'Stop') return stopMine();
    const me = ++job, want = data.hash.slice(0, digits), t0 = performance.now(); let i = 0;
    goal(); $('#mine').textContent = 'Stop';
    (function run() {
      if (me !== job || !$('#tries')) return;
      const end = performance.now() + 14;
      while (performance.now() < end) for (let k = 0; k < 200; k++) {
        const h = sha256(enc.encode(String(i++)));
        if (h.startsWith(want)) {
          const rate = i / Math.max(.001, (performance.now() - t0) / 1000), yrs = Math.round(Math.log10(2 ** 256 / Math.max(rate, 1e5) / 3.156e7));
          $('#tries').textContent = n(i); $('#found').innerHTML = `“${i - 1}” gives ${mark(h, digits)}`;
          $('#far').innerHTML = `Matching all 64 characters at this pace: about 10<sup>${yrs}</sup> years.`;
          return stopMine();
        }
      }
      $('#tries').textContent = n(i); requestAnimationFrame(run);
    })();
  }

  function drawRound() {
    const s = data.log[round]; $('#rn').textContent = round ? `${round} / 64` : 'Start'; $('#rnd').value = round;
    $('#regs').innerHTML = `<div class="regs">${s.map((x, i) => row(names[i], x, round && (i === 0 || i === 4) ? 'new' : '')).join('')}</div><p class="note">${round ? `Round ${round} stirred in W${round - 1}, <span class="m">${hex8(data.w[round - 1])}</span>` : 'The eight starting numbers'}</p>`;
  }
  function playIcon() { const b = $('#play'); if (b) { b.innerHTML = `<svg viewBox="0 0 24 24"><path d="${timer ? 'M8 5v14M16 5v14' : 'M8 5l11 7-11 7z'}"/></svg>`; b.setAttribute('aria-label', timer ? 'Pause' : 'Play'); } }
  function stopPlay() { clearInterval(timer); timer = 0; playIcon(); }
  function play() {
    if (timer) return stopPlay();
    if (round === 64) round = 0;
    drawRound(); timer = setInterval(() => { if (round < 64) { round++; drawRound(); } if (round === 64) stopPlay(); }, 260); playIcon();
  }

  // On a phone, scroll past the header so text and picture fit on one screen.
  const top = () => scrollTo(0, innerWidth < 700 && (step || stage) ? $('#count').getBoundingClientRect().top + scrollY - 10 : 0);
  const last = () => (STEPS[step].parts?.length || 1) - 1;
  function draw() {
    stopPlay(); stopMine(); prepare();
    const s = STEPS[step];
    $('#count').textContent = `Step ${step + 1} of ${STEPS.length}`;
    $('#head').textContent = s.t; $('#txt').innerHTML = s.p(); $('#fig').innerHTML = s.f(); s.after?.(); fresh = false;
    document.querySelectorAll('#list button').forEach((b, i) => i === step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
    $('#prev').disabled = !step && !stage; $('#next').disabled = step === STEPS.length - 1;
  }
  // In the tray step, show the tray in which this part is added.
  function setStage(i) { stage = i; fresh = true; if (step === 4) { const L = enc.encode(text).length, c = Math.ceil((L + 9) / 64); blk = stage === 0 ? 0 : stage === 1 ? Math.floor(L / 64) : c - 1; } draw(); }
  function go(i, end) { step = Math.max(0, Math.min(STEPS.length - 1, i)); setStage(end ? last() : 0); top(); }
  // Next and Back walk through the parts of a step first.
  const forward = () => stage < last() ? (setStage(stage + 1), top()) : step < STEPS.length - 1 && go(step + 1);
  const back = () => stage ? (setStage(stage - 1), top()) : step && go(step - 1, true);

  $('#list').innerHTML = STEPS.map((s, i) => `<li><button data-i="${i}" aria-label="Step ${i + 1}: ${s.t}">${s.t}</button></li>`).join('');
  $('#list').onclick = e => { const b = e.target.closest('[data-i]'); if (b) go(+b.dataset.i); };
  $('#prev').onclick = back; $('#next').onclick = forward;
  $('#fig').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.i) go(+d.i);
    if (d.s) setStage(+d.s);
    if (d.b) { blk += +d.b; round = 0; draw(); }
    if (d.p) { pick = +d.p; draw(); }
    if (d.w) { sel = +d.w; draw(); }
    if (d.f) { flip = +d.f; draw(); }
    if (d.d) { digits = +d.d; draw(); }
    if (b.id === 'play') play();
    if (b.id === 'mine') mine();
  };
  $('#fig').oninput = e => { if (e.target.id === 'rnd') { stopPlay(); round = +e.target.value; drawRound(); } };
  addEventListener('keydown', e => { if ($('#story').hidden || /INPUT|TEXTAREA/.test(e.target.tagName) || document.querySelector('dialog[open]')) return; if (e.key === 'ArrowRight') forward(); if (e.key === 'ArrowLeft') back(); });
  return { open(t) { text = t || 'hello'; draw(); }, set(t) { text = t || 'hello'; blk = 0; setStage(stage); }, close() { stopPlay(); stopMine(); } };
})();
