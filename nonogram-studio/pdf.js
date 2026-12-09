// Nonogram Studio: printable pages.
// One layout (a list of drawing operations in points, origin top-left) and three outputs:
// a real PDF file (written by hand, no library), SVG for printing, and a canvas for share pictures.
(function (G) {
'use strict';

const PAPER = { a4: [595.28, 841.89], letter: [612, 792] };
const INK = '#1b1a24', GREY = '#6c6a78', LIGHT = '#ecebf2', MID = '#c9c7d6', FILL = '#1b1a24';

// Helvetica widths (1/1000 em) for ASCII 32..126, so text can be centred without the font.
const HW = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const HWB = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
function textWidth(s, size, bold) {
  const t = bold ? HWB : HW; let w = 0;
  for (const ch of s) { const c = ch.charCodeAt(0); w += c >= 32 && c <= 126 ? t[c - 32] : 556; }
  return w * size / 1000;
}

// ---------- layout ----------
// Draws one puzzle (clues + grid) into the box {x,y,w,h}. mode: 'puzzle' | 'solution'.
function drawPuzzle(ops, p, box, mode, maxCell) {
  const { w, h, rows, cols } = p;
  const rMax = Math.max(1, ...rows.map(r => r.length || 1));
  const cMax = Math.max(1, ...cols.map(c => c.length || 1));
  const showClues = mode !== 'mini';
  const clueSlot = .82;                                   // a clue slot is a bit narrower than a cell
  const unitsW = w + (showClues ? rMax * clueSlot : 0), unitsH = h + (showClues ? cMax * clueSlot : 0);
  const cell = Math.min(box.w / unitsW, box.h / unitsH, maxCell || 34);
  const totW = unitsW * cell, totH = unitsH * cell;
  const x0 = box.x + (box.w - totW) / 2, y0 = box.y;
  const gx = x0 + (showClues ? rMax * clueSlot * cell : 0), gy = y0 + (showClues ? cMax * clueSlot * cell : 0);
  const gw = w * cell, gh = h * cell, slot = clueSlot * cell;
  const font = n => { const base = cell * .58; const digits = String(n).length; return Math.min(base, slot * .92 / (digits * .556)); };
  if (showClues) {
    // clue bands, banded every other line so long rows are easy to follow
    for (let y = 0; y < h; y++) if (y % 2 === 0) ops.push({ t: 'rect', x: x0, y: gy + y * cell, w: gx - x0, h: cell, fill: LIGHT });
    for (let x = 0; x < w; x++) if (x % 2 === 0) ops.push({ t: 'rect', x: gx + x * cell, y: y0, w: cell, h: gy - y0, fill: LIGHT });
    for (let y = 0; y < h; y++) {
      const r = rows[y].length ? rows[y] : [0];
      r.forEach((n, i) => {
        const cx = gx - (r.length - i - .5) * slot, s = font(n);
        ops.push({ t: 'text', x: cx, y: gy + (y + .5) * cell + s * .36, s, str: String(n), align: 'center', fill: n ? INK : GREY });
      });
    }
    for (let x = 0; x < w; x++) {
      const c = cols[x].length ? cols[x] : [0];
      c.forEach((n, i) => {
        const cy = gy - (c.length - i - .5) * slot, s = font(n);
        ops.push({ t: 'text', x: gx + (x + .5) * cell, y: cy + s * .36, s, str: String(n), align: 'center', fill: n ? INK : GREY });
      });
    }
  }
  if (mode !== 'puzzle' && p.grid) {
    // filled cells, merged into runs to keep the file small
    for (let y = 0; y < h; y++) {
      let x = 0;
      while (x < w) {
        if (!p.grid[y * w + x]) { x++; continue; }
        const s = x; while (x < w && p.grid[y * w + x]) x++;
        ops.push({ t: 'rect', x: gx + s * cell, y: gy + y * cell, w: (x - s) * cell, h: cell, fill: FILL });
      }
    }
  }
  // grid lines: thin, every 5th thicker, frame thickest
  const thin = Math.max(.25, Math.min(.6, cell * .04)), thick = Math.max(.6, Math.min(1.4, cell * .09));
  for (let x = 0; x <= w; x++) {
    const major = x % 5 === 0 || x === w;
    ops.push({ t: 'line', x1: gx + x * cell, y1: showClues && major ? y0 : gy, x2: gx + x * cell, y2: gy + gh, w: major ? thick : thin, stroke: major ? INK : MID });
  }
  for (let y = 0; y <= h; y++) {
    const major = y % 5 === 0 || y === h;
    ops.push({ t: 'line', x1: showClues && major ? x0 : gx, y1: gy + y * cell, x2: gx + gw, y2: gy + y * cell, w: major ? thick : thin, stroke: major ? INK : MID });
  }
  ops.push({ t: 'frame', x: gx, y: gy, w: gw, h: gh, w2: thick * 1.5, stroke: INK });
  return { bottom: y0 + totH, gx, gy, cell };
}

function header(ops, W, title, sub, M) {
  ops.push({ t: 'text', x: M, y: M + 18, s: 20, str: title, bold: true, fill: INK });
  if (sub) ops.push({ t: 'text', x: M, y: M + 34, s: 10, str: sub, fill: GREY });
}
function footer(ops, W, H, M, url, pageNo) {
  ops.push({ t: 'line', x1: M, y1: H - M + 6, x2: W - M, y2: H - M + 6, w: .4, stroke: MID });
  ops.push({ t: 'text', x: M, y: H - M + 18, s: 8, str: "Diana's Nonogram Studio" + (url ? '  ·  ' + url : ''), fill: GREY });
  if (pageNo) ops.push({ t: 'text', x: W - M, y: H - M + 18, s: 8, str: String(pageNo), align: 'right', fill: GREY });
}
const sizeLabel = p => `${p.w} × ${p.h}`;

// pages for one puzzle: puzzle page (+ solution page)
// wide puzzles get a landscape page so the cells come out bigger
function pageSize(o, p) {
  let [W, H] = PAPER[o.paper] || PAPER.a4;
  const uw = p.w + Math.max(1, ...p.rows.map(r => r.length || 1)) * .82, uh = p.h + Math.max(1, ...p.cols.map(c => c.length || 1)) * .82;
  if (o.orientation === 'landscape' || (o.orientation !== 'portrait' && uw > uh * 1.15)) [W, H] = [H, W];
  return [W, H];
}
function puzzlePages(p, o) {
  const [W, H] = pageSize(o, p), M = 40, pages = [];
  const title = p.title || 'Nonogram';
  const sub = [sizeLabel(p), p.levelName, p.note].filter(Boolean).join('  ·  ');
  if (o.puzzle !== false) {
    const ops = [];
    header(ops, W, title, sub, M);
    drawPuzzle(ops, p, { x: M, y: M + 52, w: W - 2 * M, h: H - 2 * M - 64 }, 'puzzle');
    footer(ops, W, H, M, o.url, o.numbers ? pages.length + 1 : 0);
    pages.push({ w: W, h: H, ops });
  }
  if (o.solution && p.grid) {
    const ops = [];
    header(ops, W, title + ' (solution)', sub, M);
    drawPuzzle(ops, p, { x: M, y: M + 52, w: W - 2 * M, h: H - 2 * M - 64 }, 'solution');
    footer(ops, W, H, M, o.url, o.numbers ? pages.length + 1 : 0);
    pages.push({ w: W, h: H, ops });
  }
  return pages;
}

// a puzzle book: one puzzle per page, then the solutions four to a page
function bookPages(list, o) {
  const [W, H] = PAPER[o.paper] || PAPER.a4, M = 40, pages = [];
  list.forEach((p, i) => {
    const ops = [];
    header(ops, W, `${o.title || 'Puzzle book'}  ·  #${i + 1}`, [sizeLabel(p), p.levelName].filter(Boolean).join('  ·  '), M);
    drawPuzzle(ops, p, { x: M, y: M + 52, w: W - 2 * M, h: H - 2 * M - 64 }, 'puzzle');
    footer(ops, W, H, M, o.url, pages.length + 1);
    pages.push({ w: W, h: H, ops });
  });
  if (o.solution) {
    for (let i = 0; i < list.length; i += 4) {
      const ops = [];
      header(ops, W, 'Solutions', `${o.title || 'Puzzle book'}  ·  #${i + 1}–${Math.min(list.length, i + 4)}`, M);
      const cw = (W - 2 * M - 24) / 2, ch = (H - 2 * M - 64 - 40) / 2;
      for (let k = 0; k < 4 && i + k < list.length; k++) {
        const bx = M + (k % 2) * (cw + 24), by = M + 64 + Math.floor(k / 2) * (ch + 40);
        ops.push({ t: 'text', x: bx + cw / 2, y: by - 6, s: 11, str: '#' + (i + k + 1), bold: true, align: 'center', fill: INK });
        drawPuzzle(ops, list[i + k], { x: bx, y: by, w: cw, h: ch - 10 }, 'mini', 16);
      }
      footer(ops, W, H, M, o.url, pages.length + 1);
      pages.push({ w: W, h: H, ops });
    }
  }
  return pages;
}

// ---------- PDF writer ----------
const num = v => (Math.round(v * 100) / 100).toString();
function rgb(hex) { const h = hex.replace('#', ''); return [0, 2, 4].map(i => num(parseInt(h.substr(i, 2), 16) / 255)).join(' '); }
function pdfString(s) {
  let out = '';
  for (const ch of s) {
    let c = ch.charCodeAt(0);
    if (ch === '·') c = 0xB7; else if (ch === '×') c = 0xD7; else if (ch === '–') c = 0x96;
    else if (c > 255) c = 63;                             // outside WinAnsi: '?'
    const k = String.fromCharCode(c);
    out += k === '(' || k === ')' || k === '\\' ? '\\' + k : k;
  }
  return '(' + out + ')';
}
function opsToStream(ops, H) {
  const out = ['1 J 1 j'];
  for (const o of ops) {
    if (o.t === 'rect') out.push(`${rgb(o.fill)} rg ${num(o.x)} ${num(H - o.y - o.h)} ${num(o.w)} ${num(o.h)} re f`);
    else if (o.t === 'line') out.push(`${rgb(o.stroke)} RG ${num(o.w)} w ${num(o.x1)} ${num(H - o.y1)} m ${num(o.x2)} ${num(H - o.y2)} l S`);
    else if (o.t === 'frame') out.push(`${rgb(o.stroke)} RG ${num(o.w2)} w ${num(o.x)} ${num(H - o.y - o.h)} ${num(o.w)} ${num(o.h)} re S`);
    else if (o.t === 'text') {
      const tw = textWidth(o.str, o.s, o.bold);
      const x = o.align === 'center' ? o.x - tw / 2 : o.align === 'right' ? o.x - tw : o.x;
      out.push(`BT ${rgb(o.fill || INK)} rg /${o.bold ? 'F2' : 'F1'} ${num(o.s)} Tf ${num(x)} ${num(H - o.y)} Td ${pdfString(o.str)} Tj ET`);
    }
  }
  return out.join('\n');
}
function makePDF(pages, title) {
  const objs = [];                                        // objs[i] = body of object i+1
  const add = body => { objs.push(body); return objs.length; };
  const catalog = add(''), pagesObj = add('');
  const enc = '/Encoding /WinAnsiEncoding';
  const f1 = add(`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica ${enc} >>`);
  const f2 = add(`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold ${enc} >>`);
  const kids = [];
  for (const pg of pages) {
    const stream = opsToStream(pg.ops, pg.h);
    const c = add(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent ${pagesObj} 0 R /MediaBox [0 0 ${num(pg.w)} ${num(pg.h)}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> >> /Contents ${c} 0 R >>`));
  }
  objs[catalog - 1] = `<< /Type /Catalog /Pages ${pagesObj} 0 R >>`;
  objs[pagesObj - 1] = `<< /Type /Pages /Kids [${kids.map(k => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  const info = add(`<< /Title ${pdfString(title || 'Nonogram')} /Creator (Diana's Nonogram Studio) /Producer (Diana's Nonogram Studio) >>`);
  let s = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n';
  const offs = [];
  objs.forEach((b, i) => { offs.push(s.length); s += `${i + 1} 0 obj\n${b}\nendobj\n`; });
  const xref = s.length;
  s += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  s += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  const bytes = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i) & 255;
  return bytes;
}

// ---------- SVG (printing) and canvas (pictures) ----------
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function pageToSVG(pg) {
  const parts = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${num(pg.w)} ${num(pg.h)}" font-family="Helvetica, Arial, sans-serif">`, `<rect width="${num(pg.w)}" height="${num(pg.h)}" fill="#fff"/>`];
  for (const o of pg.ops) {
    if (o.t === 'rect') parts.push(`<rect x="${num(o.x)}" y="${num(o.y)}" width="${num(o.w)}" height="${num(o.h)}" fill="${o.fill}"/>`);
    else if (o.t === 'line') parts.push(`<line x1="${num(o.x1)}" y1="${num(o.y1)}" x2="${num(o.x2)}" y2="${num(o.y2)}" stroke="${o.stroke}" stroke-width="${num(o.w)}" stroke-linecap="round"/>`);
    else if (o.t === 'frame') parts.push(`<rect x="${num(o.x)}" y="${num(o.y)}" width="${num(o.w)}" height="${num(o.h)}" fill="none" stroke="${o.stroke}" stroke-width="${num(o.w2)}"/>`);
    else if (o.t === 'text') parts.push(`<text x="${num(o.x)}" y="${num(o.y)}" font-size="${num(o.s)}"${o.bold ? ' font-weight="700"' : ''} fill="${o.fill || INK}" text-anchor="${o.align === 'center' ? 'middle' : o.align === 'right' ? 'end' : 'start'}">${esc(o.str)}</text>`);
  }
  parts.push('</svg>');
  return parts.join('');
}
function drawOps(ctx, ops, font) {
  ctx.lineCap = 'round';
  for (const o of ops) {
    if (o.t === 'rect') { ctx.fillStyle = o.fill; ctx.fillRect(o.x, o.y, o.w, o.h); }
    else if (o.t === 'line') { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.w; ctx.beginPath(); ctx.moveTo(o.x1, o.y1); ctx.lineTo(o.x2, o.y2); ctx.stroke(); }
    else if (o.t === 'frame') { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.w2; ctx.strokeRect(o.x, o.y, o.w, o.h); }
    else if (o.t === 'text') {
      ctx.fillStyle = o.fill || INK; ctx.font = `${o.bold ? '700 ' : ''}${o.s}px ${font || 'Helvetica, Arial, sans-serif'}`;
      ctx.textAlign = o.align === 'center' ? 'center' : o.align === 'right' ? 'right' : 'left';
      ctx.fillText(o.str, o.x, o.y);
    }
  }
}

G.NGPDF = { PAPER, pageSize, drawPuzzle, puzzlePages, bookPages, makePDF, pageToSVG, drawOps, textWidth };
})(typeof self !== 'undefined' ? self : this);
