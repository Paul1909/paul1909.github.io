// Aspetto: colori, chiaro o scuro, carattere, dimensione. Caricato prima della pagina, così non si vede il cambio di colore.
const ASPETTO = (() => {
  const CH = 'dizionario-ai:aspetto', BASE = { colore: 'blu', modo: 'auto', font: 'classico', corpo: 1, mio: '#0f766e' };
  // [chiaro, scuro]: carta foglio inchiostro tenue riga testa voce esempio velo accento velo2 su
  const FISSI = {
    blu: ['#eef3f7 #ffffff #15212c #526373 #d3dee7 #24506f #1d5a85 #2a5f86 #dde9f2 #8a5a00 #fbf1da #ffffff', '#0f171e #17222c #e6edf3 #9db0c0 #2a3a48 #193a52 #93c5ea #a9cfec #213546 #e6b653 #33290f #ffffff'],
    arancio: ['#fbf2ea #ffffff #2a1a10 #6f5949 #ecdccf #ff8c1a #b04300 #96470f #fde4d1 #0b6670 #dbf0f2 #2a1a10', '#17110d #231a14 #f5ebe3 #c0a998 #43342a #b34a00 #ffa866 #ffc59b #42291a #6fd3dc #12373b #ffffff'],
  };
  const COLORI = { blu: ['Blu', '#24506f'], arancio: ['Arancio', '#ff8c1a'], verde: ['Verde', '#1f7a4d'], bordeaux: ['Bordeaux', '#8e2440'], viola: ['Viola', '#6246a8'], grafite: ['Grafite', '#4a4f57'] };
  const NOMI = ['carta', 'foglio', 'inchiostro', 'tenue', 'riga', 'testa', 'voce', 'esempio', 'velo', 'accento', 'velo2', 'su'];
  const SISTEMA = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif', ui = 'Titillium,' + SISTEMA;
  // [nome, testo delle voci, titoli, interfaccia]
  const FONT = {
    classico: ['Classico', 'Gentium,Georgia,"Noto Serif",serif', 'Bodoni,"Bodoni MT",Didot,Georgia,serif', ui],
    libro: ['Libro', 'Lora,Gentium,Georgia,serif', 'Lora,Georgia,serif', ui],
    moderno: ['Moderno', 'Titillium,Gentium,' + SISTEMA, ui, ui],
    leggibile: ['Alta leggibilità', 'Atkinson,Gentium,' + SISTEMA, 'Atkinson,' + SISTEMA, 'Atkinson,' + SISTEMA],
    telefono: ['Del telefono', SISTEMA, SISTEMA, SISTEMA],
  };
  const CORPI = [[.9, 'Piccolo'], [1, 'Normale'], [1.15, 'Grande'], [1.3, 'Molto grande']];

  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const luce = h => { const [r, g, b] = rgb(h).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const contrasto = (a, b) => { const x = luce(a), y = luce(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const hsl = h => { const [r, g, b] = rgb(h), M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; if (!d) return [0, 0, l * 100];
    const t = M === r ? (g - b) / d + (g < b ? 6 : 0) : M === g ? (b - r) / d + 2 : (r - g) / d + 4; return [t * 60, 100 * d / (1 - Math.abs(2 * l - 1)), l * 100]; };
  const esa = (h, s, l) => { s /= 100; l /= 100; const f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
  // sposta la luminosità finché il colore si legge sullo sfondo dato
  const leggibile = (h, s, l, su, min, passo) => { let c = esa(h, s, l); while (contrasto(c, su) < min && l > 2 && l < 98) c = esa(h, s, l += passo); return c; };
  function ricava(hex) {
    const [h, s, l] = hsl(hex), k = v => Math.min(s, v), caldo = h < 75 || h > 345;
    const velo = esa(h, k(75), 91), veloS = esa(h, k(40), 19), inch = esa(h, k(35), 12), testaS = leggibile(h, k(80), Math.min(l, 40), '#ffffff', 5.2, -1);
    return [
      [esa(h, k(45), 96), '#ffffff', inch, esa(h, k(18), 36), esa(h, k(35), 87), hex, leggibile(h, s, Math.min(l, 45), velo, 4.7, -1), leggibile(h, k(70), Math.min(l, 42), velo, 4.7, -1), velo, caldo && s > 12 ? '#0b6670' : '#8a5a00', caldo && s > 12 ? '#dbf0f2' : '#fbf1da', contrasto('#ffffff', hex) >= 4.5 ? '#ffffff' : contrasto(inch, hex) >= 4.5 ? inch : '#000000'],
      [esa(h, k(30), 8), esa(h, k(27), 12), esa(h, k(45), 93), esa(h, k(22), 68), esa(h, k(24), 22), testaS, leggibile(h, k(90), Math.max(l, 70), veloS, 6.5, 1), leggibile(h, k(80), 80, veloS, 7, 1), veloS, caldo && s > 12 ? '#6fd3dc' : '#e6b653', caldo && s > 12 ? '#12373b' : '#33290f', '#ffffff'],
    ];
  }
  const tavola = a => FISSI[a.colore]?.map(x => x.split(' ')) || ricava(a.colore === 'mio' ? a.mio : COLORI[a.colore][1]);

  function leggi() {
    let a = {}; try { a = JSON.parse(localStorage.getItem(CH)) || {}; } catch {}
    a = { ...BASE, ...a };
    if (a.colore !== 'mio' && !COLORI[a.colore]) a.colore = BASE.colore;
    if (!FONT[a.font]) a.font = BASE.font;
    if (!CORPI.some(c => c[0] === a.corpo)) a.corpo = 1;
    if (!/^#[0-9a-f]{6}$/i.test(a.mio)) a.mio = BASE.mio;
    return a;
  }
  const notte = matchMedia('(prefers-color-scheme: dark)');
  let ora = leggi();
  function applica() {
    const scuro = ora.modo === 'scuro' || ora.modo !== 'chiaro' && notte.matches, t = tavola(ora)[scuro ? 1 : 0], R = document.documentElement.style, f = FONT[ora.font];
    NOMI.forEach((n, i) => R.setProperty('--' + n, t[i]));
    R.setProperty('--testo', f[1]); R.setProperty('--capo', f[2]); R.setProperty('--ui', f[3]); R.setProperty('--corpo', ora.corpo);
    R.colorScheme = scuro ? 'dark' : 'light';
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', t[5]);
  }
  notte.addEventListener?.('change', applica);
  applica();
  return {
    COLORI, FONT, CORPI, BASE, get ora() { return ora; },
    cambia(x) { ora = { ...ora, ...x }; try { localStorage.setItem(CH, JSON.stringify(ora)); } catch {} applica(); },
    azzera() { ora = { ...BASE }; try { localStorage.removeItem(CH); } catch {} applica(); },
    chiaro() { const t = tavola(ora)[0]; return Object.fromEntries(NOMI.map((n, i) => [n, t[i]])); },   // per l'immagine da condividere
  };
})();
