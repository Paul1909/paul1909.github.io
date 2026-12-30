// Reads QR codes from pictures and video, and works out what is inside them.
const Read = (() => {
  let native; // the phone's own detector (Chrome on Android), otherwise jsQR
  const ready = (async () => { try { if ('BarcodeDetector' in window && (await BarcodeDetector.getSupportedFormats()).includes('qr_code')) native = new BarcodeDetector({ formats: ['qr_code'] }); } catch {} })();
  const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
  // jsQR can crash on a picture it can't read; that counts as "not read"
  const safe = (d, w, h, inv) => { try { return jsQR(d, w, h, { inversionAttempts: inv }); } catch { return null; } };
  // how: 'blur' calms grainy photos, 'max' makes neon colours on black readable
  const look = (src, w, h, max, inv = 'attemptBoth', how) => {
    const k = Math.min(1, max / Math.max(w, h)); cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(h * k));
    cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); if (how === 'blur') cx.filter = 'blur(1.5px)'; cx.drawImage(src, 0, 0, cv.width, cv.height); cx.filter = 'none';
    const d = cx.getImageData(0, 0, cv.width, cv.height).data;
    if (how === 'max') for (let i = 0; i < d.length; i += 4) d[i] = d[i + 1] = d[i + 2] = Math.max(d[i], d[i + 1], d[i + 2]);
    const r = safe(d, cv.width, cv.height, inv); return r?.data ? { ...r, d, W: cv.width, H: cv.height } : null;
  };
  const js = (...a) => look(...a)?.data || null;
  const TRIES = [[800], [1500], [420], [250], [600, 'blur'], [1000, 'blur'], [700, 'max']];
  async function still(src, w, h) {
    await ready;
    if (native) try { const r = await native.detect(src); if (r[0]?.rawValue) return r[0].rawValue; } catch {}
    for (const [m, how] of TRIES) { const r = js(src, w, h, m, 'attemptBoth', how); if (r) return r; }
    return null;
  }
  async function frame(video) {
    await ready;
    if (native) try { return (await native.detect(video))[0]?.rawValue || null; } catch { native = null; }
    return js(video, video.videoWidth, video.videoHeight, 720);
  }

  const un = s => s.replace(/\\([\\;,:"nN])/g, (_, c) => /n/i.test(c) ? '\n' : c);
  const semi = s => { const o = {}; for (const m of s.matchAll(/([A-Z]+):((?:\\.|[^;\\])*);?/gi)) o[m[1].toUpperCase()] ??= un(m[2]); return o; };
  const vline = (t, k) => { const m = t.replace(/\r?\n[ \t]/g, '').match(new RegExp(`^${k}(?:;[^:\\n]*)?:(.*)$`, 'mi')); return m ? un(m[1].trim()) : ''; };
  const q = s => { try { return Object.fromEntries(new URLSearchParams(s || '')); } catch { return {}; } };

  // -> { kind, title, rows: [[label, value]], go: [label, href], copy: [label, value], file: [name, type] }
  function parse(t) {
    const s = t.trim(), rows = o => Object.entries(o).filter(e => e[1]);
    if (/^https?:\/\//i.test(s)) {
      let u; try { u = new URL(s); } catch { return { kind: 'Text', title: s, rows: [] }; }
      const w = [];
      if (u.protocol === 'http:') w.push('Not encrypted (http)');
      if (/(^|\.)xn--/.test(u.hostname)) w.push('Address uses look-alike letters');
      if (/^[\d.]+$/.test(u.hostname)) w.push('Goes to a bare number address');
      if (u.username) w.push('Hides a name before the real address');
      return { kind: 'Link', title: u.hostname, rows: rows({ Address: s, Careful: w.join('. ') }), go: ['Open link', u.href] };
    }
    if (/^WIFI:/i.test(s)) { const o = semi(s.slice(5)); return { kind: 'Wi-Fi', title: o.S || 'Network', rows: rows({ Password: o.P || 'None', Security: ({ WPA: 'WPA / WPA2 / WPA3', NOPASS: 'Open' })[(o.T || 'nopass').toUpperCase()] || o.T }), copy: o.P ? ['Copy password', o.P] : null }; }
    if (/^BEGIN:VCARD/i.test(s)) return { kind: 'Contact', title: vline(s, 'FN') || vline(s, 'N').split(';').reverse().join(' ').trim(), rows: rows({ Phone: vline(s, 'TEL'), Email: vline(s, 'EMAIL'), Company: vline(s, 'ORG').replace(/;/g, ' '), Website: vline(s, 'URL') }), file: ['contact.vcf', 'text/vcard'] };
    if (/^MECARD:/i.test(s)) { const o = semi(s.slice(7)); return { kind: 'Contact', title: (o.N || '').split(',').reverse().join(' ').trim(), rows: rows({ Phone: o.TEL, Email: o.EMAIL, Website: o.URL }), go: o.TEL ? ['Call', 'tel:' + o.TEL.replace(/[^\d+]/g, '')] : null }; }
    if (/BEGIN:VEVENT/i.test(s)) { const d = v => v.replace(/^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d).*)?$/, (_, y, m, a, h, i) => `${a}/${m}/${y}${h ? ` ${h}:${i}` : ''}`); return { kind: 'Event', title: vline(s, 'SUMMARY'), rows: rows({ Starts: d(vline(s, 'DTSTART')), Ends: d(vline(s, 'DTEND')), Place: vline(s, 'LOCATION') }), file: ['event.ics', 'text/calendar'], ics: true }; }
    if (/^mailto:/i.test(s)) { const [a, b] = s.slice(7).split('?'), p = q(b); return { kind: 'Email', title: decode(a), rows: rows({ Subject: p.subject, Message: p.body }), go: ['Write email', s] }; }
    if (/^tel:/i.test(s)) return { kind: 'Phone', title: s.slice(4), rows: [], go: ['Call', 'tel:' + s.slice(4).replace(/[^\d+*]/g, '')] };
    if (/^sms(to)?:/i.test(s)) { const m = s.match(/^sms(?:to)?:([^:?]*)(?::([\s\S]*)|\?(.*))?$/i), body = m?.[2] || q(m?.[3]).body || '', no = m?.[1] || ''; return { kind: 'SMS', title: no, rows: rows({ Message: body }), go: ['Write SMS', `sms:${no.replace(/[^\d+]/g, '')}${body ? '?body=' + encodeURIComponent(body) : ''}`] }; }
    if (/^geo:/i.test(s)) { const c = s.slice(4).split(/[?;]/)[0]; return { kind: 'Place', title: c, rows: [], go: ['Open map', 'geo:' + c.replace(/[^\d.,-]/g, '') + '?q=' + c.replace(/[^\d.,-]/g, '')] }; }
    if (/^BCD\r?\n/.test(s)) { const l = s.split(/\r?\n/); return { kind: 'SEPA payment', title: l[5] || '', rows: rows({ IBAN: l[6], Amount: (l[7] || '').replace(/^EUR/, '€ '), Message: l[10] || l[9] }), copy: ['Copy IBAN', l[6] || ''] }; }
    if (/^SPC\r?\n/.test(s)) { const l = s.split(/\r?\n/); return { kind: 'Swiss QR-bill', title: l[5] || '', rows: rows({ IBAN: l[3], Amount: l[18] ? `${l[19] || ''} ${l[18]}` : '', Reference: l[28], Message: l[29] }), copy: ['Copy IBAN', l[3] || ''] }; }
    return { kind: /^\d+$/.test(s) ? 'Number' : 'Text', title: s, rows: [] };
  }
  const decode = s => { try { return decodeURIComponent(s); } catch { return s; } };
  // How was this code built? -> { ecc, mask, ver, segs, same } so it can be rebuilt square for square, or null if the picture is not clear enough
  function recipe(src, w, h, text) {
    for (const [m, how] of TRIES) { const r = look(src, w, h, m, 'attemptBoth', how), out = r && r.data === text && work(r); if (out) return out; }
    return null;
  }
  function work(r) {
    const segs = [];
    for (const c of r.chunks) {
      if (c.type === 'numeric') segs.push({ m: 'number', t: c.text }); else if (c.type === 'alphanumeric') segs.push({ m: 'alnum', t: c.text });
      else if (c.type === 'byte') segs.push({ m: 'byte', b: [...c.bytes] }); else if (c.type === 'eci') segs.push({ m: 'eci', n: c.assignmentNumber }); else return null;
    }
    // map squares to the picture through the four corners
    const n = r.version * 4 + 17, L = r.location, P = [L.topLeftCorner, L.topRightCorner, L.bottomRightCorner, L.bottomLeftCorner];
    const [a, b, c, d] = P, dx = a.x - b.x + c.x - d.x, dy = a.y - b.y + c.y - d.y, x1 = b.x - c.x, x2 = d.x - c.x, y1 = b.y - c.y, y2 = d.y - c.y, q = x1 * y2 - x2 * y1;
    const g = (dx * y2 - x2 * dy) / q, h = (x1 * dy - dx * y1) / q, A = b.x - a.x + g * b.x, B = d.x - a.x + h * d.x, D = b.y - a.y + g * b.y, E = d.y - a.y + h * d.y;
    const lum = new Float32Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let s = 0; for (const [ox, oy] of [[.5, .5], [.35, .5], [.65, .5], [.5, .35], [.5, .65]]) {
        const u = (x + ox) / n, v = (y + oy) / n, z = g * u + h * v + 1, X = Math.max(0, Math.min(r.W - 1, Math.floor((A * u + B * v + a.x) / z))), Y = Math.max(0, Math.min(r.H - 1, Math.floor((D * u + E * v + a.y) / z))), o = (Y * r.W + X) * 4;
        s += r.d[o] * .3 + r.d[o + 1] * .59 + r.d[o + 2] * .11;
      } lum[y * n + x] = s;
    }
    const flip = lum[3 * n] > lum[3 * n + 1] ? 1 : 0, dark = new Uint8Array(n * n); // light on dark?
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { // compare with the neighbourhood, so shadows don't matter
      let lo = 1e9, hi = 0; for (let j = Math.max(0, y - 4); j <= Math.min(n - 1, y + 4); j++) for (let i = Math.max(0, x - 4); i <= Math.min(n - 1, x + 4); i++) { const v = lum[j * n + i]; if (v < lo) lo = v; if (v > hi) hi = v; }
      dark[y * n + x] = (lum[y * n + x] < (lo + hi) / 2 ? 1 : 0) ^ flip;
    }
    const all = [];
    for (const ecc of 'LMQH') for (let mask = 0; mask < 8; mask++) {
      const t = QR.encode(r.data, { ecc, mask, min: r.version, segs }); if (!t || t.n !== n) break;
      let k = 0; for (let i = 0; i < n * n; i++) if (t.mods[i] === dark[i]) k++; all.push({ ecc, mask, same: k / (n * n) });
    }
    all.sort((x, y) => y.same - x.same);
    return all[0] && all[0].same > .85 && all[0].same - (all[1]?.same || 0) > .02 ? { ...all[0], ver: r.version, segs } : null;
  }
  // self-check of the user's own design: 'ok', 'inverted' or 'bad'
  function check(canvas, want) {
    for (const [inv, res] of [['dontInvert', 'ok'], ['onlyInvert', 'inverted']]) for (const m of [canvas.width, canvas.width * .72, canvas.width * .5, canvas.width * .86, canvas.width * .6]) if (js(canvas, canvas.width, canvas.height, m, inv) === want) return res;
    return 'bad';
  }
  return { still, frame, parse, check, recipe };
})();
