// Reads QR codes from pictures and video, and works out what is inside them.
const Read = (() => {
  let native; // the phone's own detector (Chrome on Android), otherwise jsQR
  const ready = (async () => { try { if ('BarcodeDetector' in window && (await BarcodeDetector.getSupportedFormats()).includes('qr_code')) native = new BarcodeDetector({ formats: ['qr_code'] }); } catch {} })();
  const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
  const js = (src, w, h, max, inv = 'attemptBoth') => {
    const k = Math.min(1, max / Math.max(w, h)); cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(h * k));
    cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(src, 0, 0, cv.width, cv.height);
    return jsQR(cx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height, { inversionAttempts: inv })?.data || null;
  };
  async function still(src, w, h) {
    await ready;
    if (native) try { const r = await native.detect(src); if (r[0]?.rawValue) return r[0].rawValue; } catch {}
    for (const m of [800, 1500, 420, 250]) { const r = js(src, w, h, m); if (r) return r; }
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
  // self-check of the user's own design: 'ok', 'inverted' or 'bad'
  function check(canvas, want) {
    for (const [inv, res] of [['dontInvert', 'ok'], ['onlyInvert', 'inverted']]) for (const m of [canvas.width, canvas.width * .72, canvas.width * .5]) if (js(canvas, canvas.width, canvas.height, m, inv) === want) return res;
    return 'bad';
  }
  return { still, frame, parse, check };
})();
