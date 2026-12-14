// CAS 89 math engine: TI-style parser, evaluator on top of nerdamer, and pretty printer.
// Runs in the page (for graphing) and in worker.js (for the home screen).
(function (G) {
  'use strict';
  const N = G.nerdamer;

  // ---------- Tokenizer ----------
  const SINGLE = '+-−‾×*÷/^=≠<>≤≥!|→°(),[]{};:∠\'√∫Σ∏πℯ∞';
  function tokenize(src) {
    const out = []; let i = 0;
    const s = src.replace(/\*\*/g, '^').replace(/>=/g, '≥').replace(/<=/g, '≤').replace(/!=/g, '≠').replace(/->/g, '→').replace(/Π\(/g, '∏(');
    while (i < s.length) {
      const c = s[i];
      if (c === ' ' || c === '\t' || c === '\n') { i++; continue; }
      if (/[0-9.]/.test(c)) {
        let j = i; while (j < s.length && /[0-9]/.test(s[j])) j++;
        if (s[j] === '.') { j++; while (j < s.length && /[0-9]/.test(s[j])) j++; }
        if (j === i + 1 && c === '.') throw err('Syntax');
        if (/[ᴇE]/.test(s[j]) || (s[j] === 'e' && /^[-+‾−]?\d/.test(s.slice(j + 1)))) {
          let k = j + 1; if (/[-+‾−]/.test(s[k])) k++;
          if (/\d/.test(s[k])) { while (k < s.length && /\d/.test(s[k])) k++; j = k; }
        }
        out.push({ k: 'num', v: s.slice(i, j).replace(/[ᴇE]/, 'e').replace(/[‾−]/, '-') }); i = j; continue;
      }
      if (c === '"') { const j = s.indexOf('"', i + 1); if (j < 0) throw err('Missing "'); out.push({ k: 'str', v: s.slice(i + 1, j) }); i = j + 1; continue; }
      if (c === '@') { let j = i + 1; while (j < s.length && /[A-Za-z0-9_]/.test(s[j])) j++; out.push({ k: 'id', v: s.slice(i, j) }); i = j; continue; }
      if (/[A-Za-zα-ορ-ωΑ-ΡΤ-Ωθ_]/.test(c)) {
        let j = i + 1; while (j < s.length && /[A-Za-z0-9_α-ορ-ωθ]/.test(s[j])) j++;
        if (s.slice(j, j + 2) === '⁻¹') j += 2;
        out.push({ k: 'id', v: s.slice(i, j) }); i = j; continue;
      }
      if (SINGLE.includes(c)) { out.push({ k: 'op', v: c === '−' || c === '‾' ? '-' : c === '×' ? '*' : c === '÷' ? '/' : c }); i++; continue; }
      if (c === 'ᴇ') throw err('Syntax');
      throw err('Syntax');
    }
    return out;
  }
  function err(m) { const e = new Error(m); e.ti = true; return e; }

  // ---------- Parser ----------
  const KEYWORDS = new Set(['and', 'or', 'xor', 'not']);
  function parse(src) {
    const t = tokenize(src); let p = 0;
    const peek = (o = 0) => t[p + o];
    const isOp = (v, o = 0) => t[p + o] && t[p + o].k === 'op' && t[p + o].v === v;
    const isId = (v, o = 0) => t[p + o] && t[p + o].k === 'id' && t[p + o].v === v;
    const expect = v => { if (!isOp(v)) throw err(v === ')' ? 'Missing )' : 'Syntax'); p++; };
    function statement() {
      if (isId('Define')) {
        p++; const lhs = postfix();
        expect('='); const body = expr();
        return { t: 'define', lhs, body };
      }
      if (isId('DelVar')) { p++; const names = [ident()]; while (isOp(',')) { p++; names.push(ident()); } return { t: 'delvar', names }; }
      return expr();
    }
    function ident() { const tk = peek(); if (!tk || tk.k !== 'id') throw err('Syntax'); p++; return tk.v; }
    function expr() { return store(); }
    function store() {
      let a = withOp();
      while (isOp('→')) { p++; const name = ident(); a = { t: 'store', a, name }; }
      return a;
    }
    function withOp() { let a = orOp(); while (isOp('|')) { p++; a = { t: 'with', a, b: orOp() }; } return a; }
    function orOp() {
      let a = andOp();
      while (isId('or') || isId('xor')) { const op = peek().v; p++; const b = andOp(); a = (a.t === 'bool' && a.op === op) ? { ...a, a: [...a.a, b] } : { t: 'bool', op, a: [a, b] }; }
      return a;
    }
    function andOp() {
      let a = notOp();
      while (isId('and')) { p++; const b = notOp(); a = (a.t === 'bool' && a.op === 'and') ? { ...a, a: [...a.a, b] } : { t: 'bool', op: 'and', a: [a, b] }; }
      return a;
    }
    function notOp() { if (isId('not')) { p++; return { t: 'fn', n: 'not', args: [notOp()] }; } return rel(); }
    function rel() {
      const a = sum();
      const tk = peek();
      if (tk && tk.k === 'op' && '=≠<>≤≥'.includes(tk.v)) { p++; return { t: 'rel', op: tk.v, a, b: sum() }; }
      return a;
    }
    function sum() {
      let terms = [term()];
      while (isOp('+') || isOp('-')) { const op = peek().v; p++; const b = term(); terms.push(op === '-' ? { t: 'neg', a: b } : b); }
      return terms.length === 1 ? terms[0] : { t: 'add', a: terms };
    }
    function startsPrimary(tk) {
      if (!tk) return false;
      if (tk.k === 'num' || tk.k === 'str') return true;
      if (tk.k === 'id') return !KEYWORDS.has(tk.v);
      return tk.k === 'op' && '([{√∫Σ∏πℯ∞'.includes(tk.v);
    }
    function term() {
      let a = unary();
      for (;;) {
        if (isOp('*')) { p++; a = mulJoin(a, unary()); }
        else if (isOp('/')) { p++; a = { t: 'div', a, b: unary() }; }
        else if (startsPrimary(peek())) { a = mulJoin(a, unary()); }
        else break;
      }
      return a;
    }
    function mulJoin(a, b) { return a.t === 'mul' && !a.paren ? { t: 'mul', a: [...a.a, b] } : { t: 'mul', a: [a, b] }; }
    function unary() { if (isOp('-')) { p++; return { t: 'neg', a: unary() }; } if (isOp('+')) { p++; return unary(); } return power(); }
    function power() {
      const a = postfix();
      if (isOp('^')) { p++; const b = isOp('-') ? (p++, { t: 'neg', a: power() }) : power(); return { t: 'pow', a, b }; }
      return a;
    }
    function postfix() {
      let a = primary();
      for (;;) {
        if (isOp('!')) { p++; a = { t: 'fact', a }; }
        else if (isOp('°')) { p++; a = { t: 'deg', a }; }
        else if (isOp("'")) { p++; a = { t: 'prime', a }; }
        else break;
      }
      return a;
    }
    function args() {
      expect('('); const list = [];
      if (isOp(')')) { p++; return list; }
      list.push(expr()); while (isOp(',')) { p++; list.push(expr()); }
      expect(')'); return list;
    }
    function primary() {
      const tk = peek();
      if (!tk) throw err('Syntax');
      if (tk.k === 'num') { p++; return { t: 'num', v: tk.v }; }
      if (tk.k === 'str') { p++; return { t: 'str', v: tk.v }; }
      if (tk.k === 'id') {
        if (KEYWORDS.has(tk.v)) throw err('Syntax');
        p++;
        if (isOp('(')) {
          if (tk.v === 'matrix') { const rows = args(); return { t: 'mat', rows: rows.map(r => r.t === 'vec' ? r.a : [r]) }; }
          return { t: 'fn', n: tk.v, args: args() };
        }
        return { t: 'sym', n: tk.v };
      }
      if (tk.k === 'op') {
        const v = tk.v;
        if (v === '(') { p++; const e = expr(); expect(')'); e.paren = true; return e; }
        if (v === '{') { p++; const items = []; if (!isOp('}')) { items.push(expr()); while (isOp(',')) { p++; items.push(expr()); } } expect('}'); return { t: 'list', a: items }; }
        if (v === '[') {
          p++; const rows = [[]];
          if (isOp('[')) { // [[1,2][3,4]] or [[1,2],[3,4]] nerdamer style
            p--; const inner = [];
            p++;
            while (isOp('[')) { p++; const r = []; if (!isOp(']')) { r.push(expr()); while (isOp(',')) { p++; r.push(expr()); } } expect(']'); inner.push(r); if (isOp(',')) p++; }
            expect(']'); return { t: 'mat', rows: inner };
          }
          if (!isOp(']')) {
            rows[0].push(expr());
            for (;;) {
              if (isOp(',')) { p++; rows[rows.length - 1].push(expr()); }
              else if (isOp(';')) { p++; rows.push([expr()]); }
              else break;
            }
          }
          expect(']');
          return rows.length > 1 ? { t: 'mat', rows } : { t: 'vec', a: rows[0] };
        }
        if (v === '√') { p++; if (isOp('(')) return { t: 'fn', n: '√', args: args() }; return { t: 'fn', n: '√', args: [power()] }; }
        if (v === '∫' || v === 'Σ' || v === '∏') { p++; return { t: 'fn', n: v, args: args() }; }
        if (v === 'π' || v === 'ℯ' || v === '∞') { p++; return { t: 'sym', n: v }; }
      }
      throw err('Syntax');
    }
    const r = statement();
    if (p < t.length) throw err(isOp(')') ? 'Too many )' : 'Syntax');
    return r;
  }

  // ---------- AST → nerdamer string ----------
  const FN_N = {
    ln: 'log', log: 'log10', '√': 'sqrt', 'sin⁻¹': 'asin', 'cos⁻¹': 'acos', 'tan⁻¹': 'atan',
    'sinh⁻¹': 'asinh', 'cosh⁻¹': 'acosh', 'tanh⁻¹': 'atanh', ceiling: 'ceil', int: 'floor', iPart: 'trunc',
    real: 'realpart', imag: 'imagpart', conj: 'conjugate', angle: 'arg', nCr: 'binom', det: 'determinant',
    dotP: 'dot', crossP: 'cross', exp: 'exp', 'e^': 'exp'
  };
  const TRIG = new Set(['sin', 'cos', 'tan', 'sec', 'csc', 'cot']);
  const ATRIG = new Set(['asin', 'acos', 'atan']);
  const RESERVED = new Set(['e', 'pi', 'E', 'Infinity', 'Inf', 'theta']);
  const nsym = n => n === 'π' ? 'pi' : n === 'ℯ' ? 'e' : n === '∞' ? 'Infinity' : n === 'θ' ? 'u_th' : n.startsWith('@n') ? '_n' : RESERVED.has(n) ? 'u_' + n : n;

  function toN(node, ctx) {
    const R = x => toN(x, ctx);
    switch (node.t) {
      case 'num': return node.v.startsWith('-') ? `(${node.v})` : node.v;
      case 'sym': return nsym(node.n);
      case 'neg': return `(-(${R(node.a)}))`;
      case 'add': return '(' + node.a.map(R).join('+') + ')';
      case 'mul': return '(' + node.a.map(x => `(${R(x)})`).join('*') + ')';
      case 'div': return `((${R(node.a)})/(${R(node.b)}))`;
      case 'pow': return `((${R(node.a)})^(${R(node.b)}))`;
      case 'fact': return `((${R(node.a)})!)`;
      case 'deg': return ctx.deg ? R(node.a) : `((${R(node.a)})*pi/180)`;
      case 'list': case 'vec': return '[' + node.a.map(R).join(',') + ']';
      case 'mat': return 'matrix(' + node.rows.map(r => '[' + r.map(R).join(',') + ']').join(',') + ')';
      case 'rel': if (node.op === '=') return `${R(node.a)}=${R(node.b)}`; throw err('Data type');
      case 'fn': {
        const a = node.args.map(R);
        if (node.n === 'fPart') return `((${a[0]})-trunc(${a[0]}))`;
        if (node.n === 'nPr') return `(fact(${a[0]})/fact((${a[0]})-(${a[1]})))`;
        if (node.n === 'root') return `((${a[0]})^(1/(${a[1]})))`;
        let n = FN_N[node.n] || node.n;
        if (ctx.deg && TRIG.has(n)) return `${n}((${a[0]})*pi/180)`;
        if (ctx.deg && ATRIG.has(n)) return `(${n}(${a[0]})*180/pi)`;
        return `${n}(${a.join(',')})`;
      }
      case 'str': throw err('Data type');
      default: throw err('Syntax');
    }
  }

  // ---------- Complex numeric evaluator (for approx and checks) ----------
  const C = (re, im = 0) => ({ re, im });
  const cadd = (a, b) => C(a.re + b.re, a.im + b.im), cmul = (a, b) => C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
  const cdiv = (a, b) => { const d = b.re * b.re + b.im * b.im; if (d === 0) throw err('undef'); return C((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
  const cexp = a => C(Math.exp(a.re) * Math.cos(a.im), Math.exp(a.re) * Math.sin(a.im));
  const clog = a => C(Math.log(Math.hypot(a.re, a.im)), Math.atan2(a.im, a.re));
  const cpow = (a, b) => {
    if (b.im === 0 && a.im === 0) {
      if (a.re >= 0 || Number.isInteger(b.re)) return C(Math.pow(a.re, b.re));
      // odd roots of negatives stay real, like the TI in real mode
      const q = 1 / b.re; if (Number.isInteger(q) && q % 2 === 1) return C(-Math.pow(-a.re, b.re));
    }
    if (a.re === 0 && a.im === 0) return C(0);
    return cexp(cmul(b, clog(a)));
  };
  const real = f => a => { if (Math.abs(a.im) > 1e-14) throw err('Non-real'); return C(f(a.re)); };
  const NUMF = {
    sqrt: a => cpow(a, C(0.5)), exp: cexp, log: clog, log10: a => cdiv(clog(a), C(Math.LN10)),
    sin: a => a.im === 0 ? C(Math.sin(a.re)) : C(Math.sin(a.re) * Math.cosh(a.im), Math.cos(a.re) * Math.sinh(a.im)),
    cos: a => a.im === 0 ? C(Math.cos(a.re)) : C(Math.cos(a.re) * Math.cosh(a.im), -Math.sin(a.re) * Math.sinh(a.im)),
    tan: a => cdiv(NUMF.sin(a), NUMF.cos(a)), sec: a => cdiv(C(1), NUMF.cos(a)), csc: a => cdiv(C(1), NUMF.sin(a)), cot: a => cdiv(NUMF.cos(a), NUMF.sin(a)),
    asin: real(Math.asin), acos: real(Math.acos), atan: real(Math.atan), sinh: real(Math.sinh), cosh: real(Math.cosh), tanh: real(Math.tanh),
    asinh: real(Math.asinh), acosh: real(Math.acosh), atanh: real(Math.atanh),
    abs: a => C(Math.hypot(a.re, a.im)), floor: real(Math.floor), ceil: real(Math.ceil), trunc: real(Math.trunc), round: real(Math.round),
    sign: real(Math.sign), realpart: a => C(a.re), imagpart: a => C(a.im), conjugate: a => C(a.re, -a.im), arg: a => C(Math.atan2(a.im, a.re)),
    cbrt: real(Math.cbrt), fact: real(gammaFact), factorial: real(gammaFact),
  };
  function gammaFact(n) { if (n < 0 || !Number.isInteger(n)) return gamma(n + 1); let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }
  function gamma(z) { // Lanczos
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
    const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    z -= 1; let x = c[0]; for (let i = 1; i < g + 2; i++) x += c[i] / (z + i); const t = z + g + 0.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  }
  // Numeric value of a printed-result AST (symbols as in nerdamer output). Throws if a free variable remains.
  function numVal(node) {
    switch (node.t) {
      case 'num': return C(parseFloat(node.v));
      case 'sym': {
        const n = node.n;
        if (n === 'pi' || n === 'π') return C(Math.PI);
        if (n === 'e' || n === 'ℯ') return C(Math.E);
        if (n === 'i') return C(0, 1);
        if (n === 'Inf' || n === 'Infinity' || n === '∞') return C(Infinity);
        throw err('free');
      }
      case 'neg': { const a = numVal(node.a); return C(-a.re, -a.im); }
      case 'add': return node.a.map(numVal).reduce(cadd);
      case 'mul': return node.a.map(numVal).reduce(cmul);
      case 'div': return cdiv(numVal(node.a), numVal(node.b));
      case 'pow': return cpow(numVal(node.a), numVal(node.b));
      case 'fact': { const a = numVal(node.a); return C(gammaFact(a.re)); }
      case 'fn': { const f = NUMF[node.n]; if (!f || node.args.length !== 1) throw err('free'); return f(numVal(node.args[0])); }
      default: throw err('free');
    }
  }
  const hasFree = node => { try { numVal(node); return false; } catch (e) { return true; } };
  const cnode = c => {
    const fix = v => Math.abs(v) < 1e-300 ? 0 : v;
    const re = fix(c.re), im = fix(Math.abs(c.im) < 1e-13 * Math.max(1, Math.abs(c.re)) ? 0 : c.im);
    const reN = re < 0 ? { t: 'neg', a: { t: 'num', v: String(-re), f: 1 } } : { t: 'num', v: String(re), f: 1 };
    if (!im) return reN;
    const imAbs = { t: 'mul', a: [{ t: 'num', v: String(Math.abs(im)), f: 1 }, { t: 'sym', n: 'i' }] };
    const imN = im < 0 ? { t: 'neg', a: imAbs } : imAbs;
    return re ? { t: 'add', a: [reN, imN] } : imN;
  };
  // Replace every variable-free subtree by its float value.
  function approxAST(node, inExp) {
    if (node.t === 'num') return inExp && /^\d+$/.test(node.v) ? node : { t: 'num', v: String(parseFloat(node.v)), f: 1 };
    if (node.t === 'sym' && node.n === 'Inf') return node;
    if (!['rel', 'bool', 'list', 'vec', 'mat'].includes(node.t) && !hasFree(node)) {
      if (inExp) { try { const v = numVal(node); if (!v.im && Number.isInteger(v.re)) return cnode(v).t === 'neg' ? { t: 'neg', a: { t: 'num', v: String(-v.re) } } : { t: 'num', v: String(v.re) }; } catch (e) { } }
      try { const v = numVal(node); if (isFinite(v.re) && isFinite(v.im)) return cnode(v); } catch (e) { }
    }
    const R = x => approxAST(x, false);
    switch (node.t) {
      case 'neg': return { t: 'neg', a: R(node.a) };
      case 'add': {
        const fixed = [], rest = [];
        node.a.forEach(x => { const y = R(x); if (!hasFree(y)) fixed.push(numVal(y)); else rest.push(y); });
        if (fixed.length) { const s = fixed.reduce(cadd); if (s.re || s.im) rest.push(cnode(s)); }
        return rest.length === 1 ? rest[0] : { t: 'add', a: rest };
      }
      case 'mul': {
        const fixed = [], rest = [];
        node.a.forEach(x => { const y = R(x); if (!hasFree(y)) fixed.push(numVal(y)); else rest.push(y); });
        if (fixed.length) { const s = fixed.reduce(cmul); if (s.re !== 1 || s.im) rest.unshift(cnode(s)); }
        return rest.length === 1 ? rest[0] : { t: 'mul', a: rest };
      }
      case 'div': return { t: 'div', a: R(node.a), b: R(node.b) };
      case 'pow': return { t: 'pow', a: R(node.a), b: approxAST(node.b, true) };
      case 'fn': return { ...node, args: node.args.map(R) };
      case 'rel': return { ...node, a: R(node.a), b: R(node.b) };
      case 'bool': case 'list': case 'vec': return { ...node, a: node.a.map(R) };
      case 'mat': return { ...node, rows: node.rows.map(r => r.map(R)) };
      default: return node;
    }
  }

  // ---------- Canonical form for display ----------
  function symbolsOf(node, set = new Set()) {
    if (!node || typeof node !== 'object') return set;
    if (node.t === 'sym' && !['pi', 'e', 'i', 'Inf', 'π', 'ℯ', '∞', '_n'].includes(node.n)) set.add(node.n);
    for (const k of ['a', 'b']) { const v = node[k]; if (Array.isArray(v)) v.forEach(x => symbolsOf(x, set)); else if (v && typeof v === 'object') symbolsOf(v, set); }
    if (node.args) node.args.forEach(x => symbolsOf(x, set));
    if (node.rows) node.rows.forEach(r => r.forEach(x => symbolsOf(x, set)));
    return set;
  }
  const contains = (node, v) => symbolsOf(node).has(v);
  function polyDeg(term, v) { // degree of term in v, or null if not a monomial in v
    if (term.t === 'neg') return polyDeg(term.a, v);
    if (!contains(term, v)) return 0;
    if (term.t === 'sym') return term.n === v ? 1 : null;
    if (term.t === 'pow' && term.a.t === 'sym' && term.a.n === v && term.b.t === 'num' && /^\d+$/.test(term.b.v)) return +term.b.v;
    if (term.t === 'mul') { let d = 0; for (const f of term.a) { const fd = polyDeg(f, v); if (fd === null) return null; d += fd; } return d; }
    if (term.t === 'div' && !contains(term.b, v)) return polyDeg(term.a, v);
    return null;
  }
  function mainVar(node) {
    const s = [...symbolsOf(node)];
    if (!s.length) return null;
    for (const v of ['x', 'y', 'z', 't', 'n', 'k']) if (s.includes(v)) return v;
    return s.sort()[0];
  }
  const isNumLike = n => n.t === 'num' || (n.t === 'div' && n.a.t === 'num' && n.b.t === 'num');
  function canon(node) {
    if (!node || typeof node !== 'object') return node;
    switch (node.t) {
      case 'neg': {
        const a = canon(node.a);
        if (a.t === 'neg') return a.a;
        return { t: 'neg', a };
      }
      case 'add': {
        let terms = [];
        node.a.map(canon).forEach(x => { if (x.t === 'add') terms.push(...x.a); else terms.push(x); });
        const v = mainVar({ t: 'add', a: terms });
        if (v) {
          const degs = terms.map(x => polyDeg(x, v));
          if (degs.every(d => d !== null)) {
            terms = terms.map((x, i) => [x, degs[i], i]).sort((A, B) => (B[1] - A[1]) || (A[2] - B[2])).map(x => x[0]);
          } else {
            // keep order, but don't lead with a negative term if a positive one exists
            const isC = x => !symbolsOf(x).size;
            terms = [...terms.filter(x => !isC(x)), ...terms.filter(isC)];
            const firstPos = terms.findIndex(x => x.t !== 'neg');
            if (terms[0].t === 'neg' && firstPos > 0 && !isNumLike(terms[firstPos])) { const [p] = terms.splice(firstPos, 1); terms.unshift(p); }
          }
        }
        return { t: 'add', a: terms };
      }
      case 'mul': {
        let fs = []; let neg = false;
        node.a.map(canon).forEach(x => {
          if (x.t === 'neg') { neg = !neg; x = x.a; }
          if (x.t === 'mul') fs.push(...x.a); else fs.push(x);
        });
        fs = fs.filter(f => !(f.t === 'num' && f.v === '1'));
        if (fs.some(f => f.t === 'num' && f.v === '-1')) { fs = fs.filter(f => !(f.t === 'num' && f.v === '-1')); neg = !neg; }
        const nums = fs.filter(isNumLike), rest = fs.filter(f => !isNumLike(f));
        // sums go after other factors, sorted by their own main-var form
        const sums = rest.filter(f => f.t === 'add' || (f.t === 'pow' && f.a.t === 'add'));
        const others = rest.filter(f => !sums.includes(f));
        let out = [...nums, ...others, ...sums];
        const ib = f => f.t === 'num' && /^\d+$/.test(f.v) ? +f.v : f.t === 'pow' && f.a.t === 'num' && /^\d+$/.test(f.a.v) && f.b.t === 'num' ? +f.a.v : null;
        if (out.length > 1 && out.every(f => ib(f) !== null)) out.sort((A, B) => ib(A) - ib(B));
        if (!out.length) out = [{ t: 'num', v: '1' }];
        const m = out.length === 1 ? out[0] : { t: 'mul', a: out };
        return neg ? { t: 'neg', a: m } : m;
      }
      case 'div': {
        let a = canon(node.a), b = canon(node.b), neg = false;
        if (a.t === 'neg') { neg = !neg; a = a.a; }
        if (b.t === 'neg') { neg = !neg; b = b.a; }
        const d = { t: 'div', a, b };
        return neg ? { t: 'neg', a: d } : d;
      }
      case 'num': if (node.v.startsWith('-')) return { t: 'neg', a: { ...node, v: node.v.slice(1) } }; return node;
      case 'pow': return { t: 'pow', a: canon(node.a), b: canon(node.b) };
      case 'fn': {
        const args = node.args.map(canon);
        return { ...node, args };
      }
      case 'fact': case 'deg': case 'prime': return { ...node, a: canon(node.a) };
      case 'rel': return { ...node, a: canon(node.a), b: canon(node.b) };
      case 'bool': case 'list': case 'vec': return { ...node, a: node.a.map(canon) };
      case 'mat': return { ...node, rows: node.rows.map(r => r.map(canon)) };
      default: return node;
    }
  }

  // ---------- Number formatting ----------
  let FMT = { digits: 'FLOAT 6' };
  function fmtFloat(v) {
    const x = parseFloat(v);
    if (!isFinite(x)) return isNaN(x) ? 'undef' : '∞';
    const d = FMT.digits;
    if (d.startsWith('FIX')) {
      const n = +d.split(' ')[1];
      if (Math.abs(x) >= 1e12 || (x !== 0 && Math.abs(x) < Math.pow(10, -n) / 2)) return sci(x, 6);
      return x.toFixed(n).replace(/^(-?\d+)$/, '$1.');
    }
    const n = d === 'FLOAT' ? 12 : +d.split(' ')[1];
    if (x === 0) return '0.';
    const ax = Math.abs(x);
    if (ax >= Math.pow(10, Math.min(n, 12)) || ax < 1e-3) return sci(x, n);
    let s = x.toPrecision(n);
    if (s.includes('e')) return sci(x, n);
    if (s.includes('.')) s = s.replace(/0+$/, '');
    if (!s.includes('.')) s += '.';
    return s;
  }
  function sci(x, n) {
    let [m, e] = x.toExponential(Math.max(0, n - 1)).split('e');
    if (m.includes('.')) m = m.replace(/0+$/, '').replace(/\.$/, '.');
    return m + 'ᴇ' + (+e);
  }
  const numText = node => node.f || /[.e]/.test(node.v) ? fmtFloat(node.v) : node.v;

  // ---------- Pretty printer (HTML) ----------
  const SYM_SHOW = { pi: 'π', e: 'ℯ', Inf: '∞', Infinity: '∞', u_th: 'θ', _n: '@n1', theta: 'θ' };
  const FN_SHOW = { log: 'ln', log10: 'log', asin: 'sin⁻¹', acos: 'cos⁻¹', atan: 'tan⁻¹', asinh: 'sinh⁻¹', acosh: 'cosh⁻¹', atanh: 'tanh⁻¹', ceil: 'ceiling', trunc: 'iPart', realpart: 'real', imagpart: 'imag', conjugate: 'conj', arg: 'angle', binom: 'nCr', determinant: 'det', fact: '!', factorial: '!', cbrt: '∛' };
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const symShow = n => SYM_SHOW[n] || (n.startsWith('u_') ? n.slice(2) : n);
  const PREC = { add: 1, rel: 0, bool: -1, with: -2, store: -3, neg: 2, mul: 3, div: 3, pow: 5, fact: 6, deg: 6, prime: 6 };
  const prec = n => PREC[n.t] ?? 9;
  const tall = h => h.includes('class="fr"') || h.includes('class="lm"') || h.includes('class="bo"');
  const P = h => tall(h) ? `<span class="pp"><span class="pl"></span>${h}<span class="pr"></span></span>` : `(${h})`;
  const frac = (a, b) => `<span class="fr"><span class="nu">${a}</span><span class="de">${b}</span></span>`;
  const sqrtH = a => `<span class="sq"><span class="rd">√</span><span class="ov">${a}</span></span>`;

  function splitND(node) { // returns {num:[...], den:[...]} for products
    const num = [], den = [];
    const visit = f => {
      if (f.t === 'mul') return f.a.forEach(visit);
      if (f.t === 'div') { visit(f.a); const d = splitND(f.b); den.push(...d.num); num.push(...d.den); return; }
      if (f.t === 'pow' && f.b.t === 'neg') { const e = f.b.a; den.push(e.t === 'num' && e.v === '1' ? f.a : { t: 'pow', a: f.a, b: e }); return; }
      if (f.t === 'pow' && f.b.t === 'num' && f.b.v.startsWith('-')) { const e = f.b.v.slice(1); den.push(e === '1' ? f.a : { t: 'pow', a: f.a, b: { t: 'num', v: e } }); return; }
      num.push(f);
    };
    visit(node);
    return { num, den };
  }
  function H(node, ctxPrec = -9) {
    const h = Hraw(node);
    return prec(node) < ctxPrec ? P(h) : h;
  }
  const dropOnes = fs => { const r = fs.filter(f => !(f.t === 'num' && f.v === '1')); return r.length ? r : fs.slice(0, 1); };
  function joinProduct(fs) {
    if (!fs.length) return '1';
    fs = dropOnes(fs);
    let out = '';
    fs.forEach((f, i) => {
      const s = H(f, 3.5);
      if (i) out += '·';
      out += s;
    });
    return out;
  }
  function Hraw(node) {
    switch (node.t) {
      case 'num': return esc(numText(node));
      case 'sym': return `<i>${esc(symShow(node.n))}</i>`.replace(/<i>([πℯ∞]|@n1)<\/i>/, '$1');
      case 'str': return '"' + esc(node.v) + '"';
      case 'neg': return '−' + H(node.a, 3);
      case 'add': return node.a.map((x, i) => x.t === 'neg' ? '−' + H(x.a, 2) : (i ? '+' : '') + H(x, 1)).join('');
      case 'mul': case 'div': {
        const { num, den } = splitND(node);
        if (!den.length) return joinProduct(num);
        return frac(joinProduct(num), joinProduct(den));
      }
      case 'pow': {
        const b = node.b;
        if (b.t === 'div' && b.a.t === 'num' && b.a.v === '1' && b.b.t === 'num' && b.b.v === '2') return sqrtH(H(node.a));
        if (b.t === 'neg' || (b.t === 'num' && b.v.startsWith('-'))) { const { num, den } = splitND(node); return frac(joinProduct(num), joinProduct(den)); }
        const base = (node.a.t === 'fn' && !['abs'].includes(node.a.n)) || node.a.t === 'num' && node.a.v.includes('.') ? P(H(node.a)) : H(node.a, 6);
        return `${base}<sup>${H(b)}</sup>`;
      }
      case 'fact': return H(node.a, 6) + '!';
      case 'deg': return H(node.a, 6) + '°';
      case 'prime': return H(node.a, 6) + "'";
      case 'rel': return `${H(node.a, 1)} ${esc(node.op)} ${H(node.b, 1)}`;
      case 'bool': return node.a.map(x => H(x, 0)).join(` <b>${node.op}</b> `);
      case 'with': return `${H(node.a, -1)} | ${H(node.b, -1)}`;
      case 'store': return `${H(node.a, -2)}→<i>${esc(node.name)}</i>`;
      case 'list': return '{' + node.a.map(x => H(x)).join(',') + '}';
      case 'vec': return '[' + node.a.map(x => H(x)).join(' ') + ']';
      case 'mat': return `<span class="mx">${node.rows.map(r => `<span class="mr">${r.map(x => `<span class="mc">${H(x)}</span>`).join('')}</span>`).join('')}</span>`;
      case 'define': return `Define ${H(node.lhs)}=${H(node.body)}`;
      case 'delvar': return 'DelVar ' + node.names.map(esc).join(',');
      case 'fn': {
        let n = node.n; const A = node.args;
        if (n === 'sum' && A.length === 4) n = 'Σ'; else if (n === 'product' && A.length === 4) n = '∏'; else if (n === 'integrate' && A.length === 2) n = '∫';
        if ((n === 'sqrt' || n === '√') && A.length === 1) return sqrtH(H(A[0]));
        if (n === 'abs' && A.length === 1) return `|${H(A[0])}|`;
        if ((n === 'fact' || n === 'factorial') && A.length === 1) return H(A[0], 6) + '!';
        if (n === 'exp' && A.length === 1) return `ℯ<sup>${H(A[0])}</sup>`;
        if (n === 'd' && A.length >= 2 && A.length <= 3) {
          const ord = A[2] ? `<sup>${H(A[2])}</sup>` : '';
          return frac('d' + ord, 'd' + H(A[1]) + ord) + P(H(A[0]));
        }
        if (n === '∫' && (A.length === 2 || A.length === 4)) {
          const lim = A.length === 4 ? `<span class="lm"><span>${H(A[3])}</span><span>${H(A[2])}</span></span>` : '';
          return `<span class="bo">∫</span>${lim}${H(A[0], 1)}d${H(A[1], 9)}`;
        }
        if ((n === 'Σ' || n === '∏') && A.length === 4) {
          return `<span class="bg"><span class="lm2">${H(A[3])}</span><span class="bo">${n}</span><span class="lm2">${H(A[1])}=${H(A[2])}</span></span>${H(A[0], 1.5)}`;
        }
        if (n === 'limit' && A.length >= 3) {
          const dir = A[3] ? (numVal(A[3]).re < 0 ? '<sup>−</sup>' : '<sup>+</sup>') : '';
          return `<span class="bg"><span class="bo">lim</span><span class="lm2">${H(A[1])}→${H(A[2])}${dir}</span></span>${H(A[0], 1.5)}`;
        }
        const shown = FN_SHOW[n] || (n.startsWith('u_') ? n.slice(2) : n);
        return esc(shown) + P(A.map(x => H(x)).join(','));
      }
      default: return '?';
    }
  }

  // ---------- Linear text (TI style), used when pretty print is off and when pasting ----------
  function Tx(node, ctxPrec = -9) {
    const s = Txraw(node);
    return prec(node) < ctxPrec ? `(${s})` : s;
  }
  function Txraw(node) {
    switch (node.t) {
      case 'num': return numText(node);
      case 'sym': return symShow(node.n);
      case 'str': return `"${node.v}"`;
      case 'neg': return '-' + Tx(node.a, 3);
      case 'add': return node.a.map((x, i) => x.t === 'neg' ? '-' + Tx(x.a, 2) : (i ? '+' : '') + Tx(x, 1)).join('');
      case 'mul': case 'div': {
        const { num, den } = splitND(node);
        const j = fs => fs.length ? dropOnes(fs).map(f => Tx(f, 3.5)).join('*') : '1';
        if (!den.length) return j(num);
        const ns = j(num), ds = j(den);
        return (dropOnes(num).length > 1 ? `(${ns})` : ns) + '/' + (dropOnes(den).length > 1 ? `(${ds})` : ds);
      }
      case 'pow': {
        const b = node.b;
        if (b.t === 'div' && b.a.t === 'num' && b.a.v === '1' && b.b.t === 'num' && b.b.v === '2') return `√(${Tx(node.a)})`;
        if (b.t === 'neg' || (b.t === 'num' && b.v.startsWith('-'))) return Txraw({ t: 'mul', a: [node] });
        const bs = Tx(b, 9);
        return `${Tx(node.a, 6)}^${bs}`;
      }
      case 'fact': return Tx(node.a, 6) + '!';
      case 'deg': return Tx(node.a, 6) + '°';
      case 'prime': return Tx(node.a, 6) + "'";
      case 'rel': return `${Tx(node.a, 1)}${node.op}${Tx(node.b, 1)}`;
      case 'bool': return node.a.map(x => Tx(x, 0)).join(` ${node.op} `);
      case 'with': return `${Tx(node.a, -1)}|${Tx(node.b, -1)}`;
      case 'store': return `${Tx(node.a, -2)}→${node.name}`;
      case 'list': return '{' + node.a.map(x => Tx(x)).join(',') + '}';
      case 'vec': return '[' + node.a.map(x => Tx(x)).join(',') + ']';
      case 'mat': return '[' + node.rows.map(r => r.map(x => Tx(x)).join(',')).join(';') + ']';
      case 'fn': {
        let n = node.n;
        if (n === 'sum' && node.args.length === 4) n = 'Σ'; else if (n === 'product' && node.args.length === 4) n = '∏'; else if (n === 'integrate') n = '∫';
        if ((n === 'sqrt' || n === '√')) return `√(${node.args.map(x => Tx(x)).join(',')})`;
        if ((n === 'fact' || n === 'factorial') && node.args.length === 1) return Tx(node.args[0], 6) + '!';
        if (n === 'exp' && node.args.length === 1) return `ℯ^(${Tx(node.args[0])})`;
        const shown = FN_SHOW[n] || (n.startsWith('u_') ? n.slice(2) : n);
        return shown + '(' + node.args.map(x => Tx(x)).join(',') + ')';
      }
      case 'define': return `Define ${Tx(node.lhs)}=${Tx(node.body)}`;
      default: return '?';
    }
  }

  // ---------- Evaluator ----------
  const nparse = s => {
    const ast = parse(String(s).replace(/\bInf\b/g, 'Inf'));
    return ast;
  };
  function nstr(s) { return String(s); }

  function evaluate(input, state) {
    FMT.digits = state.mode.digits || 'FLOAT 6';
    const ctx = { deg: state.mode.angle === 'DEGREE', complex: state.mode.complex !== 'REAL', state };
    N.clearVars(); N.clearFunctions && N.clearFunctions();
    for (const [k, v] of Object.entries(state.vars || {})) { try { N.setVar(nsym(k), v); } catch (e) { } }
    for (const [k, f] of Object.entries(state.funcs || {})) { try { N.setFunction(k, f.params.map(nsym), f.body); } catch (e) { } }

    const ast = parse(input);
    const res = { inputHtml: H(ast), inputText: input };
    let approx = state.mode.exact === 'APPROX' || state.forceApprox || /\d\.|\.\d/.test(input.replace(/"[^"]*"/g, ''));
    if (/approx\(/.test(input)) approx = true;
    if (/exact\(/.test(input) && !state.forceApprox) approx = false;
    if (state.mode.exact === 'EXACT' && !state.forceApprox) approx = false;
    ctx.approx = approx;

    if (ast.t === 'define') {
      const L = ast.lhs;
      if (L.t === 'fn') {
        const params = L.args.map(a => { if (a.t !== 'sym') throw err('Invalid in Define'); return a.n; });
        res.define = { name: L.n, params, body: toN(ast.body, ctx) };
      } else if (L.t === 'sym') {
        res.store = { name: L.n, value: E(ast.body, ctx) };
      } else throw err('Syntax');
      return done(res, 'Done');
    }
    if (ast.t === 'delvar') { res.delvar = ast.names; return done(res, 'Done'); }
    if (ast.t === 'fn' && ast.n === 'ClrHome' && !ast.args.length) { res.clrhome = true; return done(res, 'Done'); }
    if (ast.t === 'fn' && ast.n === 'NewProb' && !ast.args.length) { res.newprob = true; return done(res, 'Done'); }

    let node = ast, storeName = null;
    if (node.t === 'store') { storeName = node.name; node = node.a; }
    let out;
    try { out = top(node, ctx); } catch (e) { if (e.message === 'undef') out = { t: 'sym', n: 'undef' }; else throw e; }
    out = tidy(out, ctx);
    if (approx) out = approxAST(out);
    if (out.t === 'vec' && !input.includes('[')) out = { t: 'list', a: out.a };
    out = canon(out);
    res.outHtml = H(out); res.outText = Tx(out); res.outN = astToN(out);
    if (storeName) res.store = { name: storeName, value: res.outN };
    return res;
  }
  // TI-style automatic simplification nerdamer skips: cancel common factors, trig identities.
  function tidy(out, ctx) {
    if (!['add', 'mul', 'div', 'pow', 'neg'].includes(out.t) || !symbolsOf(out).size) return out;
    const s = astToN(out); if (!s) return out;
    const hasTrig = /\b(sin|cos|tan|sec|csc|cot)\(/.test(s), hasDen = /\^\(?\(?-|\)\/\(/.test(s);
    if (!hasTrig && !hasDen) return out;
    if (out.t === 'add' && hasDen && !hasTrig) return out; // keep sums of fractions as they are
    try {
      const t = N(`simplify(${s})`).toString();
      const cand = canon(resultAST(t)), now = canon(out);
      if (Tx(cand).length < Tx(now).length) return cand;
    } catch (e) { }
    return out;
  }
  function done(res, word) { res.outHtml = word; res.outText = word; res.outN = null; res.word = true; return res; }
  // a printed result back to a nerdamer string (for ans() and stored variables)
  function astToN(node) { try { return toN(node, { deg: false }).replace(/\bInf\b/g, 'Infinity'); } catch (e) { return null; } }

  // Evaluate an expression tree; returns a result AST (from nerdamer output).
  function top(node, ctx) {
    if (node.t === 'with') return top(applyWith(node), ctx);
    if (node.t === 'fn' && REL_FN[node.n]) return REL_FN[node.n](node.args, ctx);
    if (node.t === 'rel') {
      const a = resultAST(E(node.a, ctx)), b = resultAST(E(node.b, ctx));
      if (!hasFree(a) && !hasFree(b)) {
        const x = numVal(a), y = numVal(b), tol = 1e-12 * Math.max(1, Math.abs(x.re), Math.abs(y.re));
        const eq = Math.abs(x.re - y.re) <= tol && Math.abs(x.im - y.im) <= tol;
        const r = { '=': eq, '≠': !eq, '<': x.re < y.re, '>': x.re > y.re, '≤': x.re <= y.re || eq, '≥': x.re >= y.re || eq }[node.op];
        return { t: 'sym', n: r ? 'true' : 'false' };
      }
      return { t: 'rel', op: node.op, a, b };
    }
    if (node.t === 'bool') return { ...node, a: node.a.map(x => top(x, ctx)) };
    if (node.t === 'str') return node;
    return resultAST(E(node, ctx));
  }
  function resultAST(s) {
    let str = nstr(s);
    if (/limit\(/.test(str) && /both\)/.test(str)) return { t: 'sym', n: 'undef' };
    if (/NaN/.test(str)) return { t: 'sym', n: 'undef' };
    str = str.replace(/\bInf\b/g, 'Inf');
    return parseOut(str);
  }
  function parseOut(str) {
    // nerdamer output uses '{…}' for solution sets and 'x => v' in dictionaries; normalise first
    return nparse(str);
  }
  function applyWith(node) {
    const conds = node.b.t === 'bool' && node.b.op === 'and' ? node.b.a : [node.b];
    const subs = {};
    for (const c of conds) if (c.t === 'rel' && c.op === '=' && c.a.t === 'sym') subs[c.a.n] = c.b;
    const rep = n => {
      if (!n || typeof n !== 'object') return n;
      if (n.t === 'sym' && subs[n.n]) return { ...subs[n.n], paren: true };
      if (Array.isArray(n)) return n.map(rep);
      const o = {}; for (const k in n) o[k] = Array.isArray(n[k]) ? n[k].map(rep) : (n[k] && typeof n[k] === 'object' ? rep(n[k]) : n[k]); return o;
    };
    return rep(node.a);
  }

  // E: AST → nerdamer string, computing TI special functions on the way.
  function hasSpecial(n) {
    if (!n || typeof n !== 'object') return false;
    if (n.t === 'fn' && (SPECIAL[n.n] || REL_FN[n.n])) return true;
    if (n.t === 'with') return true;
    for (const k in n) { const v = n[k]; if (Array.isArray(v) ? v.some(x => Array.isArray(x) ? x.some(hasSpecial) : hasSpecial(x)) : (v && typeof v === 'object' && hasSpecial(v))) return true; }
    return false;
  }
  function E(node, ctx) {
    if (node.t !== 'raw' && !hasSpecial(node)) return run(toN(node, ctx));
    if (node.t === 'with') return E(applyWith(node), ctx);
    if (node.t === 'fn') {
      if (SPECIAL[node.n]) return '(' + SPECIAL[node.n](node.args, ctx) + ')';
      if (REL_FN[node.n]) throw err('Data type');
      return toN({ ...node, args: node.args.map(a => ({ t: 'raw', s: E(a, ctx) })) }, ctx);
    }
    if (node.t === 'raw') return node.s;
    if (node.t === 'sym' && (node.n === 'true' || node.n === 'false')) throw err('Data type');
    if (['neg', 'add', 'mul', 'div', 'pow', 'fact', 'deg', 'list', 'vec', 'mat'].includes(node.t)) {
      const wrap = x => ({ t: 'raw', s: E(x, ctx) });
      const o = { ...node };
      if (o.a && !Array.isArray(o.a)) o.a = wrap(o.a);
      if (Array.isArray(o.a)) o.a = o.a.map(wrap);
      if (o.b) o.b = wrap(o.b);
      if (o.rows) o.rows = o.rows.map(r => r.map(wrap));
      return run(toNraw(o, ctx));
    }
    return run(toN(node, ctx));
  }
  function toNraw(o, ctx) { return toN(o, Object.assign({}, ctx)); }
  const _toN = toN;
  toN = function (node, ctx) { if (node.t === 'raw') return `(${node.s})`; return _toN(node, ctx); };
  function run(s) {
    try { return N(s).toString(); }
    catch (e) { throw mapErr(e); }
  }
  function mapErr(e) {
    if (e.ti) return e;
    const m = String(e.message || e);
    if (/division by zero/i.test(m)) return err('undef');
    if (/bracket/i.test(m)) return err('Missing )');
    if (/Unsupported function|is not a function/i.test(m)) return err('Undefined function');
    return err(m.length < 60 ? m : 'Domain error');
  }
  function varName(a) { if (!a || a.t !== 'sym') throw err('Argument must be a variable name'); return nsym(a.n); }
  const NS = s => N(s).toString();

  function solutions(eqAst, vAst, ctx, complex) {
    if (eqAst.t === 'bool' && eqAst.op === 'and') {
      const vars = (vAst.t === 'list' || vAst.t === 'vec') ? vAst.a.map(varName) : [varName(vAst)];
      const eqs = eqAst.a.map(e => { if (e.t !== 'rel' || e.op !== '=') throw err('Data type'); return `${E(e.a, ctx)}=${E(e.b, ctx)}`; });
      let r; try { r = N.solveEquations(eqs, vars); } catch (e) { throw mapErr(e); }
      const sets = Array.isArray(r) ? (Array.isArray(r[0]) ? [r] : [r]) : null;
      let txt = String(r);
      // forms: [{x => 2, y => 1}, …]  or  x,2,y,1
      const dicts = [...txt.matchAll(/\{([^{}]*)\}/g)].map(m => m[1].split(/,\s*(?=[A-Za-z_]\w*\s*=>)/).map(p => p.split('=>').map(s => s.trim())));
      if (!dicts.length && Array.isArray(r)) dicts.push(r.map(pair => [String(pair[0]), String(pair[1])]));
      if (!dicts.length) return { t: 'sym', n: 'false' };
      const alts = dicts.map(d => { const conds = d.map(([k, v]) => ({ t: 'rel', op: '=', a: { t: 'sym', n: k }, b: resultAST(v) })); return conds.length === 1 ? conds[0] : { t: 'bool', op: 'and', a: conds }; });
      return alts.length === 1 ? alts[0] : { t: 'bool', op: 'or', a: alts };
    }
    const v = varName(vAst);
    let eq;
    if (eqAst.t === 'rel') { if (eqAst.op !== '=') throw err('Inequalities not supported'); eq = `${E(eqAst.a, ctx)}=${E(eqAst.b, ctx)}`; }
    else eq = E(eqAst, ctx);
    let sols;
    try { const r = N.solve(eq, v); sols = (r._elements || r.elements || []).map(String); if (!sols.length && r.symbol && r.symbol.elements) sols = r.symbol.elements.map(String); }
    catch (e) { throw mapErr(e); }
    let out = [];
    for (const s of sols) {
      let a = resultAST(/\bi\b/.test(s) ? (() => { try { return NS(`expand(${s})`); } catch (e) { return s; } })() : s);
      let val = null; try { val = numVal(a); } catch (e) { }
      if (val && !complex && Math.abs(val.im) > 1e-9 * Math.max(1, Math.abs(val.re))) continue;
      if (val && (s.length > 40 || /cbrt/.test(s))) a = cnode(complex ? val : C(val.re));
      out.push(a);
    }
    // de-duplicate numerically
    const seen = []; out = out.filter(a => { let k; try { const z = numVal(a); k = z.re.toFixed(9) + ',' + z.im.toFixed(9); } catch (e) { k = Tx(a); } if (seen.includes(k)) return false; seen.push(k); return true; });
    return { v, list: out };
  }
  function relOr(v, list) {
    if (!list.length) return { t: 'sym', n: 'false' };
    const rels = list.map(a => ({ t: 'rel', op: '=', a: { t: 'sym', n: v }, b: a }));
    return rels.length === 1 ? rels[0] : { t: 'bool', op: 'or', a: rels };
  }
  // numeric root finder for nSolve / fMin fallbacks
  function compile(s, v) { const f = N(s).buildFunction([v]); return x => { const y = f(x); return typeof y === 'number' ? y : NaN; }; }
  function findRoot(f, guess = 0) {
    let x0 = guess, best = null;
    const tries = [guess, 0, 1, -1, 10, -10, 100, -100, 0.5];
    for (const g of tries) {
      x0 = g;
      for (let k = 0; k < 80; k++) {
        const y = f(x0), h = 1e-6 * Math.max(1, Math.abs(x0)), dy = (f(x0 + h) - f(x0 - h)) / (2 * h);
        if (!isFinite(y) || !isFinite(dy) || dy === 0) break;
        const x1 = x0 - y / dy; if (Math.abs(x1 - x0) < 1e-13 * Math.max(1, Math.abs(x1))) { x0 = x1; break; } x0 = x1;
      }
      if (isFinite(x0) && Math.abs(f(x0)) < 1e-9) { best = x0; break; }
    }
    if (best === null) { // scan for a sign change
      let px = -100, py = f(px);
      for (let x = -99.9; x <= 100; x += 0.1) { const y = f(x); if (isFinite(y) && isFinite(py) && py * y <= 0) { let a = px, b = x; for (let k = 0; k < 100; k++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; } best = (a + b) / 2; break; } px = x; py = y; }
    }
    if (best === null) throw err('No solution found');
    return best;
  }

  const REL_FN = {
    solve: (A, ctx) => { if (A.length !== 2) throw err('Argument'); const r = solutions(A[0], A[1], ctx, ctx.complex); return r.list ? relOr(r.v, r.list) : r; },
    cSolve: (A, ctx) => { const r = solutions(A[0], A[1], ctx, true); return r.list ? relOr(r.v, r.list) : r; },
    nSolve: (A, ctx) => {
      const v = varName(A[1]); const eq = A[0];
      const s = eq.t === 'rel' ? `(${E(eq.a, ctx)})-(${E(eq.b, ctx)})` : E(eq, ctx);
      const x = findRoot(compile(s, v));
      return { t: 'rel', op: '=', a: { t: 'sym', n: v }, b: { t: 'num', v: String(x), f: 1 } };
    },
    fMin: (A, ctx) => extremum(A, ctx, 1), fMax: (A, ctx) => extremum(A, ctx, -1),
  };
  function extremum(A, ctx, sgn) {
    const v = varName(A[1]); const f = E(A[0], ctx);
    const d1 = NS(`diff(${f},${v})`), d2 = NS(`diff(${d1},${v})`);
    let crit = [];
    try { const r = N.solve(d1, v); crit = (r._elements || []).map(String); } catch (e) { }
    const g2 = compile(d2, v), out = [];
    for (const c of crit) {
      const a = resultAST(c); let x; try { const z = numVal(a); if (Math.abs(z.im) > 1e-9) continue; x = z.re; } catch (e) { continue; }
      if (sgn * g2(x) > 0) out.push(a);
    }
    if (!out.length) { const fx = compile(f, v); const big = sgn * fx(1e6), small = sgn * fx(-1e6); const side = big < small ? '∞' : '−∞'; return { t: 'rel', op: '=', a: { t: 'sym', n: v }, b: side === '∞' ? { t: 'sym', n: '∞' } : { t: 'neg', a: { t: 'sym', n: '∞' } } }; }
    return relOr(v, out);
  }

  const SPECIAL = {
    factor: (A, ctx) => {
      const s = E(A[0], ctx);
      const ast = resultAST(NS(s));
      if (ast.t === 'num' && /^\d+$/.test(ast.v) || ast.t === 'neg' && ast.a.t === 'num') return NS(`factor(${s})`);
      try {
        const r = NS(`factor(${s})`);
        if (ast.t === 'div' || /\^-1/.test(NS(s))) { // factor numerator and denominator separately
          const nu = N(s).numerator().toString(), de = N(s).denominator().toString();
          return `(factor(${nu}))/(factor(${de}))`.replace(/factor\(([^()]*)\)/g, (m) => NS(m));
        }
        return r;
      } catch (e) { return s; }
    },
    cFactor: (A, ctx) => SPECIAL.factor(A, ctx),
    expand: (A, ctx) => NS(`expand(${E(A[0], ctx)})`),
    zeros: (A, ctx) => { const r = solutions(A[0], A[1], ctx, ctx.complex); return '[' + r.list.map(astToN).join(',') + ']'; },
    cZeros: (A, ctx) => { const r = solutions(A[0], A[1], ctx, true); return '[' + r.list.map(astToN).join(',') + ']'; },
    approx: (A, ctx) => { const s = NS(E(A[0], ctx)); return astToN(approxAST(resultAST(s))); },
    exact: (A, ctx) => {
      const s = NS(E(A[0], ctx)); const toFrac = n => {
        if (!n || typeof n !== 'object') return n;
        if (n.t === 'num' && n.v.includes('.')) { const [nu, de] = ratApprox(parseFloat(n.v)); return de === 1 ? { t: 'num', v: String(nu) } : { t: 'div', a: { t: 'num', v: String(nu) }, b: { t: 'num', v: String(de) } }; }
        const o = Array.isArray(n) ? [] : {}; for (const k in n) o[k] = Array.isArray(n[k]) ? n[k].map(toFrac) : (typeof n[k] === 'object' ? toFrac(n[k]) : n[k]); return o;
      };
      return NS(astToN(toFrac(resultAST(s))));
    },
    comDenom: (A, ctx) => { const s = E(A[0], ctx); try { return NS(`simplify(${s})`); } catch (e) { return s; } },
    propFrac: (A, ctx) => {
      const s = NS(E(A[0], ctx)); const ast = resultAST(s);
      if (!hasFree(ast)) { // number: whole part + fraction
        const m = s.match(/^(-?)(\d+)\/(\d+)$/); if (!m) return s;
        const p = BigInt(m[2]), q = BigInt(m[3]), w = p / q, r = p % q;
        if (w === 0n) return s; return `${m[1]}(${w}+${r}/${q})`;
      }
      const v = A[1] ? varName(A[1]) : mainVar(ast);
      try {
        const nu = N(s).numerator().toString(), de = N(s).denominator().toString();
        if (de === '1') return s;
        const qr = N(`div(${nu},${de})`).toString().replace(/^\[|\]$/g, '').split(/,\s*/);
        if (qr.length !== 2) return s;
        return `(${qr[0]})+(${qr[1]})/(${de})`;
      } catch (e) { return s; }
    },
    d: (A, ctx) => {
      const v = varName(A[1]); const n = A[2] ? E(A[2], ctx) : '1';
      return NS(`diff(${E(A[0], ctx)},${v},${n})`);
    },
    '∫': (A, ctx) => {
      const f = E(A[0], ctx), v = varName(A[1]);
      if (A.length === 2) { const r = NS(`integrate(${f},${v})`); if (/integrate\(/.test(r)) throw err('Cannot integrate'); return r; }
      if (A.length !== 4) throw err('Argument');
      const a = E(A[2], ctx), b = E(A[3], ctx);
      let F = null; try { F = NS(`integrate(${f},${v})`); if (/integrate\(/.test(F)) F = null; } catch (e) { F = null; }
      if (F) {
        try {
          const at = (x) => /Infinity|Inf/.test(x) ? NS(`limit(${F},${v},${x})`) : NS(`subst(${F},${v},${x})`);
          const r = NS(`(${at(b)})-(${at(a)})`);
          if (!/limit|undefined|NaN|\d\.\d|erf/.test(r)) return r;
        } catch (e) { }
      }
      return String(nIntegrate(f, v, a, b));
    },
    nInt: (A, ctx) => { const f = E(A[0], ctx), v = varName(A[1]); return String(nIntegrate(f, v, E(A[2], ctx), E(A[3], ctx))); },
    nDeriv: (A, ctx) => { const v = varName(A[1]); const h = A[2] ? E(A[2], ctx) : '1/1000'; const f = E(A[0], ctx); return NS(`(subst(${f},${v},${v}+${h})-subst(${f},${v},${v}-${h}))/(2*${h})`); },
    limit: (A, ctx) => {
      const f = E(A[0], ctx), v = varName(A[1]), pt = E(A[2], ctx);
      if (A[3]) { // one-sided: approach numerically from the side, then try to snap
        const dir = numVal(resultAST(NS(E(A[3], ctx)))).re;
        const r = NS(`limit(${f},${v},${pt})`);
        if (!/limit|both/.test(r)) return r;
        const g = compile(f, v), p0 = numVal(resultAST(NS(pt))).re;
        const y1 = g(p0 + (dir < 0 ? -1e-7 : 1e-7)), y2 = g(p0 + (dir < 0 ? -1e-9 : 1e-9));
        if (Math.abs(y2) > 1e7 && Math.sign(y1) === Math.sign(y2)) return y2 > 0 ? 'Infinity' : '-Infinity';
        return String(y2);
      }
      return NS(`limit(${f},${v},${pt})`);
    },
    'Σ': (A, ctx) => NS(`sum(${E(A[0], ctx)},${varName(A[1])},${E(A[2], ctx)},${E(A[3], ctx)})`),
    '∏': (A, ctx) => NS(`product(${E(A[0], ctx)},${varName(A[1])},${E(A[2], ctx)},${E(A[3], ctx)})`),
    taylor: (A, ctx) => NS(`taylor(${E(A[0], ctx)},${varName(A[1])},${A[3] ? E(A[3], ctx) : '0'},${E(A[2], ctx)})`),
    arcLen: (A, ctx) => { const f = E(A[0], ctx), v = varName(A[1]); const d = NS(`diff(${f},${v})`); return SPECIAL['∫']([{ t: 'raw', s: `sqrt(1+(${d})^2)` }, A[1], A[2], A[3]], ctx); },
    ans: (A, ctx) => { const k = A[0] ? +E(A[0], ctx) : 1; const v = ctx.state.ans[k - 1]; if (v == null) throw err('Undefined'); return v; },
    entry: (A, ctx) => { const k = A[0] ? +E(A[0], ctx) : 1; const v = ctx.state.entries[k - 1]; if (v == null) throw err('Undefined'); return E(parse(v).t === 'store' ? parse(v).a : parse(v), ctx); },
    getNum: (A, ctx) => N(E(A[0], ctx)).numerator().toString(),
    getDenom: (A, ctx) => N(E(A[0], ctx)).denominator().toString(),
    simplify: (A, ctx) => NS(`simplify(${E(A[0], ctx)})`),
    tExpand: (A, ctx) => NS(`expand(${E(A[0], ctx)})`),
    gcd: (A, ctx) => NS(`gcd(${A.map(a => E(a, ctx)).join(',')})`),
    lcm: (A, ctx) => NS(`lcm(${A.map(a => E(a, ctx)).join(',')})`),
    mod: (A, ctx) => NS(`mod(${A.map(a => E(a, ctx)).join(',')})`),
    isPrime: (A, ctx) => { const n = Number(NS(E(A[0], ctx))); if (!Number.isInteger(n)) throw err('Domain error'); return isPrimeN(n) ? 'true' : 'false'; },
    max: (A, ctx) => listOrArgs(A, ctx, 'max'), min: (A, ctx) => listOrArgs(A, ctx, 'min'),
    sum: (A, ctx) => { const l = listItems(A[0], ctx); return NS(l.map(x => `(${x})`).join('+') || '0'); },
    product: (A, ctx) => { const l = listItems(A[0], ctx); return NS(l.map(x => `(${x})`).join('*') || '1'); },
    mean: (A, ctx) => { const l = listItems(A[0], ctx); return NS(`(${l.map(x => `(${x})`).join('+')})/${l.length}`); },
    median: (A, ctx) => { const l = listItems(A[0], ctx).map(x => [x, numVal(resultAST(x)).re]).sort((a, b) => a[1] - b[1]); const m = l.length >> 1; return l.length % 2 ? l[m][0] : NS(`((${l[m - 1][0]})+(${l[m][0]}))/2`); },
    dim: (A, ctx) => String(listItems(A[0], ctx).length),
    seq: (A, ctx) => { const v = varName(A[1]); const a = +NS(E(A[2], ctx)), b = +NS(E(A[3], ctx)), st = A[4] ? +NS(E(A[4], ctx)) : 1; const f = E(A[0], ctx), out = []; for (let k = a; st > 0 ? k <= b : k >= b; k += st) { out.push(NS(`subst(${f},${v},${k})`)); if (out.length > 999) break; } return '[' + out.join(',') + ']'; },
    nCr: (A, ctx) => NS(`binom(${E(A[0], ctx)},${E(A[1], ctx)})`),
    nPr: (A, ctx) => NS(`fact(${E(A[0], ctx)})/fact((${E(A[0], ctx)})-(${E(A[1], ctx)}))`),
    when: (A, ctx) => { const c = top(A[0], ctx); if (c.t === 'sym' && c.n === 'true') return E(A[1], ctx); if (c.t === 'sym' && c.n === 'false') return A[2] ? E(A[2], ctx) : 'undef'; throw err('Data type'); },
  };
  function listItems(a, ctx) { const s = NS(E(a, ctx)); const ast = resultAST(s); if (ast.t !== 'vec' && ast.t !== 'list') throw err('Data type'); return ast.a.map(astToN); }
  function listOrArgs(A, ctx, f) {
    let items = A.length === 1 ? listItems(A[0], ctx) : A.map(a => NS(E(a, ctx)));
    const vals = items.map(x => { try { return numVal(resultAST(x)).re; } catch (e) { return null; } });
    if (vals.some(v => v === null)) return `${f}(${items.join(',')})`;
    let bi = 0; vals.forEach((v, i) => { if (f === 'max' ? v > vals[bi] : v < vals[bi]) bi = i; });
    return items[bi];
  }
  function isPrimeN(n) { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
  function ratApprox(x) {
    if (Number.isInteger(x)) return [x, 1];
    let h1 = 1, h0 = 0, k1 = 0, k0 = 1, b = x;
    for (let i = 0; i < 40; i++) { const a = Math.floor(b); [h1, h0] = [a * h1 + h0, h1]; [k1, k0] = [a * k1 + k0, k1]; if (Math.abs(x - h1 / k1) < 1e-12 * Math.max(1, Math.abs(x))) break; b = 1 / (b - a); if (!isFinite(b)) break; }
    return [h1, k1];
  }
  function nIntegrate(f, v, a, b) {
    const A = numVal(resultAST(NS(a))).re, B = numVal(resultAST(NS(b))).re, g = compile(f, v);
    if (!isFinite(A) || !isFinite(B)) { // substitute x = t/(1-t^2)
      const h = t => { const x = t / (1 - t * t); return g(x) * (1 + t * t) / Math.pow(1 - t * t, 2); };
      const ta = isFinite(A) ? (A === 0 ? 0 : (-1 + Math.sqrt(1 + 4 * A * A)) / (2 * A)) : -1 + 1e-9, tb = isFinite(B) ? (B === 0 ? 0 : (-1 + Math.sqrt(1 + 4 * B * B)) / (2 * B)) : 1 - 1e-9;
      return simpson(h, ta, tb);
    }
    return simpson(g, A, B);
  }
  function simpson(f, a, b) { // adaptive Simpson
    const S = (a, b, fa, fm, fb) => (b - a) / 6 * (fa + 4 * fm + fb);
    const rec = (a, b, fa, fm, fb, whole, eps, depth) => {
      const m = (a + b) / 2, lm = (a + m) / 2, rm = (m + b) / 2, flm = f(lm), frm = f(rm);
      const left = S(a, m, fa, flm, fm), right = S(m, b, fm, frm, fb);
      if (depth <= 0 || Math.abs(left + right - whole) <= 15 * eps) return left + right + (left + right - whole) / 15;
      return rec(a, m, fa, flm, fm, left, eps / 2, depth - 1) + rec(m, b, fm, frm, fb, right, eps / 2, depth - 1);
    };
    const e = 1e-12, fa = f(a + e * (b - a)), fb = f(b - e * (b - a)), fm = f((a + b) / 2);
    const r = rec(a, b, fa, fm, fb, S(a, b, fa, fm, fb), 1e-10, 40);
    if (!isFinite(r)) throw err('Questionable accuracy');
    return r;
  }

  // ---------- Graph helper: TI expression string → fast JS function of x ----------
  function graphFn(src, state, varName = 'x') {
    const ctx = { deg: state.mode.angle === 'DEGREE', state, complex: false };
    const s = toN(parse(src), ctx);
    const f = N(s).buildFunction([varName === 'θ' ? 'u_th' : varName]);
    return x => { try { const y = f(x); return typeof y === 'number' ? y : NaN; } catch (e) { return NaN; } };
  }
  function applyState(state) {
    N.clearVars(); N.clearFunctions && N.clearFunctions();
    for (const [k, v] of Object.entries(state.vars || {})) { try { N.setVar(nsym(k), v); } catch (e) { } }
    for (const [k, f] of Object.entries(state.funcs || {})) { try { N.setFunction(k, f.params.map(nsym), f.body); } catch (e) { } }
  }
  function prettyInput(src) { try { return H(parse(src)); } catch (e) { return esc(src); } }
  function fmtNumber(x, digits) { FMT.digits = digits || FMT.digits; return fmtFloat(x); }

  G.CAS = { parse, evaluate, graphFn, applyState, prettyInput, fmtNumber, toN, canon, H, Tx, approxAST };
})(typeof self !== 'undefined' ? self : globalThis);
