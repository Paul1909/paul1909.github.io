// "How it works": every number comes from the real calculation on the text in the box.
const Story = (() => {
  const $ = s => document.querySelector(s), enc = new TextEncoder();
  const esc = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const hex2 = b => b.toString(16).padStart(2, '0'), n = x => x.toLocaleString('en');
  const names = 'abcdefgh';
  let step = 0, text = 'hello', data, blk = 0, sel = 16, round = 0, flip = 0, timer = 0, digits = 3, job = 0;

  function prepare() {
    const bytes = enc.encode(text), padded = pad(bytes), count = padded.length / 64;
    blk = Math.min(blk, count - 1); flip = Math.min(flip, bytes.length - 1);
    const st = Uint32Array.from(H0);
    for (let i = 0; i < blk; i++) compress(st, padded, i * 64);
    const before = Array.from(st), log = [], w = schedule(padded, blk * 64).map(x => x);
    compress(st, padded, blk * 64, log);
    data = { bytes, padded, count, before, w, log, after: Array.from(st), hash: sha256(bytes) };
  }
  const blockNav = () => data.count < 2 ? '' : `<div class="bnav"><button class="ico" data-b="-1" aria-label="Previous block" ${blk ? '' : 'disabled'}><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><span>Block ${n(blk + 1)} of ${n(data.count)}</span><button class="ico" data-b="1" aria-label="Next block" ${blk < data.count - 1 ? '' : 'disabled'}><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button></div>`;
  const strip = v => { let r = ''; for (let i = 0; i < 32; i++) if (v >>> (31 - i) & 1) r += `<rect x="${i + .08}" width=".84" height="1"/>`; return `<svg viewBox="0 0 32 1" preserveAspectRatio="none" aria-hidden="true">${r}</svg>`; };
  const sum = (rows, res) => `<div class="sum m">${rows.map(([l, v]) => `<b>${l}</b><span>${v}</span>`).join('')}<hr><b>${res[0]}</b><span>${res[1]}</span></div>`;
  const show = b => b === 32 ? '␣' : b > 32 && b < 127 ? String.fromCharCode(b) : hex2(b);

  const STEPS = [
    { t: 'Turn it into bytes', p: () => `<p>A computer stores text as numbers from 0 to 255, called bytes. Each byte is eight bits, on or off. Files are already bytes, so photos, songs and PDFs start here too.</p>`,
      f: () => { const s = [...text]; return `<div class="chips">${s.slice(0, 48).map(c => { const b = [...enc.encode(c)]; return `<div><b>${c === ' ' ? '␣' : c === '\n' ? '↵' : esc(c)}</b>${b.map(x => `<span class="m">${x}<br>${x.toString(2).padStart(8, '0')}</span>`).join('')}</div>`; }).join('')}</div>${s.length > 48 ? `<p class="note">and ${n(s.length - 48)} more characters</p>` : ''}`; } },
    { t: 'Pad to full blocks', p: () => `<p>SHA-256 works on blocks of exactly 64 bytes. A single 1 bit marks the end of the message (<code>80</code>), zeros fill the gap, and the last 8 bytes hold the length in bits: ${n(data.bytes.length * 8)}.</p>`,
      f: () => { const L = data.bytes.length, o = blk * 64; return blockNav() + `<div class="g8 m">${Array.from(data.padded.slice(o, o + 64), (b, i) => { const k = o + i; return `<span class="${k < L ? '' : k === L ? 'e' : k >= data.padded.length - 8 ? 'l' : 'z'}">${hex2(b)}</span>`; }).join('')}</div><ul class="key"><li style="--c:var(--tint)">Message</li><li style="--c:var(--accent)">End mark</li><li style="--c:var(--panel)">Zeros</li><li style="--c:var(--gold)">Length</li></ul>`; } },
    { t: 'Stretch 16 words to 64', p: () => `<p>The block is cut into 16 words of 32 bits. Each new word is mixed from four earlier ones, so every byte of the message ends up spread across many words.</p><p>Tap a word to see where it comes from.</p>`,
      f: () => { const w = data.w, from = sel > 15 ? [sel - 16, sel - 15, sel - 7, sel - 2] : [];
        const how = sel < 16 ? `<div class="sum m"><b>W${sel}</b><span>${hex8(w[sel])}</span></div><p class="note">Bytes ${sel * 4 + 1} to ${sel * 4 + 4} of the block, unchanged.</p>`
          : sum([[`W${sel - 16}`, hex8(w[sel - 16])], [`+ σ0(W${sel - 15})`, hex8(F.s0(w[sel - 15]))], [`+ W${sel - 7}`, hex8(w[sel - 7])], [`+ σ1(W${sel - 2})`, hex8(F.s1(w[sel - 2]))]], [`W${sel}`, hex8(w[sel])]) + `<p class="note">σ0 and σ1 rotate and shift the bits, then combine the copies. Sums keep only the last 32 bits.</p>`;
        return blockNav() + `<div class="how">${how}</div><div class="w m">${Array.from(w, (x, i) => `<button data-w="${i}" class="${i === sel ? 'sel' : from.includes(i) ? 'p' : i < 16 ? 'o' : ''}"><small>W${i}</small>${hex8(x)}</button>`).join('')}</div>`; } },
    { t: 'Load eight start values', p: () => `<p>Eight registers, <code>a</code> to <code>h</code>, hold the state. They start from the square roots of the first eight primes, keeping only the digits after the point.</p><p>Anyone can recompute them, so there was little room to hide hand-picked values.</p>`,
      f: () => `<table class="m"><tr><th></th><th>Square root</th><th>First 32 bits after the point</th></tr>${H0.map((h, i) => `<tr><td><b>${names[i]}</b></td><td>√${PRIMES[i]} = ${Math.floor(Math.sqrt(PRIMES[i]))}.<mark>${(Math.sqrt(PRIMES[i]) % 1).toFixed(8).slice(2)}</mark></td><td>${hex8(h)}</td></tr>`).join('')}</table>${blk ? `<p class="note">Block ${n(blk + 1)} starts from the result of block ${n(blk)} instead.</p>` : ''}` },
    { t: 'Mix for 64 rounds', p: () => `<p>Each round takes one word <code>W</code> and one constant <code>K</code> (from the cube roots of primes). Every register slides down one place, and two get fresh values: <code>a</code> and <code>e</code>.</p><p>Press play and watch your message dissolve.</p>`,
      f: () => blockNav() + `<div class="play"><button class="ico" id="play" aria-label="Play"></button><input type="range" id="rnd" min="0" max="64" value="${round}" aria-label="Round"><span class="m" id="rn"></span></div><div id="regs"></div>`, after: () => { drawRound(); playIcon(); } },
    { t: 'Add the start back', p: () => `<p>After round 64, each register is added to the value it had before the block. This is what stops anyone running the rounds backwards from the result.</p>${blk < data.count - 1 ? '<p>The sums become the start values for the next block.</p>' : ''}`,
      f: () => blockNav() + `<table class="m"><tr><th></th><th>Before</th><th>Round 64</th><th>Sum</th></tr>${data.before.map((x, i) => `<tr><td><b>${names[i]}</b></td><td>${hex8(x)}</td><td>${hex8(data.log[64][i])}</td><td><mark>${hex8(data.after[i])}</mark></td></tr>`).join('')}</table>` },
    { t: 'Read out the hash', p: () => `<p>${data.count > 1 ? `After all ${n(data.count)} blocks, the` : 'The'} eight registers side by side give 256 bits, written as 64 characters. A single letter and a two-hour film both give exactly this length.</p>`,
      f: () => `<div class="big m">${data.hash.match(/.{8}/g).map((h, i) => `<div><small>${names[i]}</small>${h}</div>`).join('')}</div><canvas id="mini" width="900" height="900" role="img" aria-label="The hash as cloth"></canvas><p class="note">The cloth shows these 256 bits, row by row: blue thread on top is a 1, coloured thread on top is a 0.</p>`, after: () => weave($('#mini').getContext('2d'), data.hash, 0, 0, 900) },
    { t: 'Change one bit', p: () => `<p>Tap a letter to flip one single bit in it. About half of the 256 bits change, with no pattern to follow. That makes a hash a good seal: if one byte of a file changes, you will see it.</p>`,
      f: () => { const b2 = data.bytes.slice(); b2[flip] ^= 1; const h2 = sha256(b2); let c = 0, cells = '';
        for (let i = 0; i < 256; i++) { const g = h => parseInt(h[i >> 2], 16) >> (3 - i % 4) & 1, d = g(data.hash) !== g(h2); c += d; cells += `<rect x="${i % 16 + .06}" y="${(i >> 4) + .06}" width=".88" height=".88" fill="var(--${d ? 'accent' : 'tint'})"/>`; }
        return `<div class="lets m">${Array.from(data.bytes.slice(0, 24), (b, i) => `<button data-f="${i}" aria-pressed="${i === flip}">${esc(show(b))}${i === flip ? ' → ' + esc(show(b ^ 1)) : ''}</button>`).join('')}</div><div class="two"><svg class="dg" viewBox="0 0 16 16" role="img" aria-label="${c} of 256 bits changed">${cells}</svg><div><div class="pct">${c}</div><p style="margin:0">of 256 bits changed</p><p class="hx m">${data.hash}</p><p class="hx m">${h2}</p></div></div>`; } },
    { t: 'Try to go back', p: () => `<p>SHA-256 is a hash, not encryption. The message isn't locked inside, so no key can bring it back. All you can do is guess.</p><p>Here the app looks for any number whose hash starts like yours. Each extra character makes it 16 times harder.</p><p>Short passwords can still be guessed this way, so a plain SHA-256 is not a safe way to store them.</p>`,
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
    const s = data.log[round], r = round - 1; $('#rn').textContent = round ? `${round} / 64` : 'Start'; $('#rnd').value = round;
    let ex = '';
    if (round) { const [a, b, c, , e, f, g, h] = data.log[r], W = data.w[r], t1 = (h + F.S1(e) + F.ch(e, f, g) + K[r] + W) >>> 0, t2 = (F.S0(a) + F.maj(a, b, c)) >>> 0;
      ex = `<div class="sum m"><b>W${r}</b><span>${hex8(W)}</span><b>K${r}</b><span>${hex8(K[r])}</span><b>T1</b><span>${hex8(t1)} = h + Σ1(e) + Ch(e,f,g) + K + W</span><b>T2</b><span>${hex8(t2)} = Σ0(a) + Maj(a,b,c)</span><hr><b>new a</b><span>${hex8(s[0])} = T1 + T2</span><b>new e</b><span>${hex8(s[4])} = d + T1</span></div><p class="note">Ch: each bit of e chooses between f and g. Maj: the majority of a, b and c wins.</p>`; }
    $('#regs').innerHTML = `<div class="regs">${s.map((x, i) => `<div class="${round && (i === 0 || i === 4) ? 'new' : ''}"><b class="m">${names[i]}</b><span class="m">${hex8(x)}</span>${strip(x)}</div>`).join('')}</div>${ex}`;
  }
  function playIcon() { const b = $('#play'); if (b) { b.innerHTML = `<svg viewBox="0 0 24 24"><path d="${timer ? 'M8 5v14M16 5v14' : 'M8 5l11 7-11 7z'}"/></svg>`; b.setAttribute('aria-label', timer ? 'Pause' : 'Play'); } }
  function stopPlay() { clearInterval(timer); timer = 0; playIcon(); }
  function play() {
    if (timer) return stopPlay();
    if (round === 64) round = 0;
    drawRound(); timer = setInterval(() => { if (round < 64) { round++; drawRound(); } if (round === 64) stopPlay(); }, 160); playIcon();
  }

  function draw() {
    stopPlay(); stopMine(); prepare();
    const s = STEPS[step];
    $('#head').textContent = s.t; $('#txt').innerHTML = s.p(); $('#fig').innerHTML = s.f(); s.after?.();
    document.querySelectorAll('#list button').forEach((b, i) => i === step ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
    $('#prev').disabled = !step; $('#next').disabled = step === STEPS.length - 1;
  }
  function go(i) { step = Math.max(0, Math.min(STEPS.length - 1, i)); draw(); scrollTo(0, 0); }

  $('#list').innerHTML = STEPS.map((s, i) => `<li><button data-i="${i}" aria-label="Step ${i + 1}: ${s.t}">${s.t}</button></li>`).join('');
  $('#list').onclick = e => { const b = e.target.closest('[data-i]'); if (b) go(+b.dataset.i); };
  $('#prev').onclick = () => go(step - 1); $('#next').onclick = () => go(step + 1);
  $('#fig').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.b) { blk += +d.b; round = 0; draw(); }
    if (d.w) { sel = +d.w; draw(); }
    if (d.f) { flip = +d.f; draw(); }
    if (d.d) { digits = +d.d; draw(); }
    if (b.id === 'play') play();
    if (b.id === 'mine') mine();
  };
  $('#fig').oninput = e => { if (e.target.id === 'rnd') { stopPlay(); round = +e.target.value; drawRound(); } };
  addEventListener('keydown', e => { if ($('#story').hidden || /INPUT|TEXTAREA/.test(e.target.tagName) || document.querySelector('dialog[open]')) return; if (e.key === 'ArrowRight') go(step + 1); if (e.key === 'ArrowLeft') go(step - 1); });
  return { open(t) { text = t || 'hello'; draw(); }, set(t) { text = t || 'hello'; blk = 0; draw(); }, close() { stopPlay(); stopMine(); } };
})();
