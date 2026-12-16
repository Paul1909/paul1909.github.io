// Lettura dei file di dati: prima dalla memoria offline, poi dalla rete. Usato dalla pagina e dal worker.
const CACHE_DATI = 'dizionario-ai-dati';
async function scatola() { try { return typeof caches === 'undefined' ? null : await caches.open(CACHE_DATI); } catch { return null; } }
async function prendi(nome) {
  const url = 'dati/' + nome, c = await scatola();
  const hit = c && await c.match(url).catch(() => null);
  if (hit) return hit;
  const r = await fetch(url);
  if (!r.ok) throw new Error('dati non disponibili: ' + nome);
  if (c) await c.put(url, r.clone()).catch(() => {});
  return r;
}
async function testo(nome) {
  const r = await prendi(nome);
  return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).text();
}
const norma = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
