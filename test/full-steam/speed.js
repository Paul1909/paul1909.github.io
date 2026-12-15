// The real measurement. Runs M-Lab's ndt7 test: about 10 s of download, then about 10 s of upload,
// over one encrypted WebSocket to the nearest M-Lab server. The two worker files that move the data are
// M-Lab's own, unmodified (@m-lab/ndt7 0.1.5). This file finds a server, runs them, and reads the numbers.
// Figures are the ones M-Lab itself reports: download = average received by the phone,
// upload = average received by the server, ping = lowest TCP round trip seen by the server.
const LOCATE = 'https://locate.measurementlab.net/v2/nearest/ndt/ndt7';
const WHO = new URLSearchParams({
  client_name: 'full-steam', client_version: '1',
  client_library_name: 'ndt7-js', client_library_version: '0.1.5',
});
const PROTO = location.protocol === 'https:' ? 'wss' : 'ws';
const MIN_SECONDS = 5;   // a run cut shorter than this is a dropped connection, not a result

export class TestError extends Error { constructor(code) { super(code); this.code = code; } }

async function findServers(signal) {
  let res;
  try { res = await fetch(`${LOCATE}?${WHO}`, { signal: AbortSignal.any ? AbortSignal.any([signal, AbortSignal.timeout(12e3)]) : signal, cache: 'no-store' }); }
  catch { throw new TestError(signal.aborted ? 'stopped' : 'locate'); }
  if (res.status === 204 || res.status === 429) throw new TestError('limit');
  if (!res.ok) throw new TestError('locate');
  const js = await res.json().catch(() => null);
  const list = (js?.results || []).map(r => ({
    place: [r.location?.city, r.location?.country].filter(Boolean).join(', '),
    down: r.urls?.[`${PROTO}:///ndt/v7/download`],
    up: r.urls?.[`${PROTO}:///ndt/v7/upload`],
  })).filter(r => r.down && r.up);
  if (!list.length) throw new TestError('locate');
  return list;
}

// Runs one worker to the end. `read(message)` turns a message into { t, mean, bytes } or null.
function runWorker(file, urls, signal, read, onSample) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(file);
    let last = null, prev = { t: 0, bytes: 0 }, over = false;
    let timer = setTimeout(() => end(new TestError('connect')), 10e3);
    const onAbort = () => end(new TestError('stopped'));
    function end(err) {
      if (over) return; over = true;
      clearTimeout(timer); signal.removeEventListener('abort', onAbort); worker.terminate();
      if (err) return reject(err);
      if (!last || last.t < MIN_SECONDS) return reject(new TestError('dropped'));
      resolve(last);
    }
    signal.addEventListener('abort', onAbort);
    worker.onerror = () => end(new TestError('connect'));
    worker.onmessage = ({ data: m }) => {
      if (m.MsgType === 'start') {
        clearTimeout(timer); timer = setTimeout(() => end(), 13e3);
      } else if (m.MsgType === 'measurement') {
        const s = read(m); if (!s || !(s.t > 0)) return;
        last = s;
        if (s.t - prev.t >= .2) {   // the momentary rate since the previous reading, for the paper strip
          onSample({ ...s, now: Math.max(0, (s.bytes - prev.bytes) * 8 / 1e6 / (s.t - prev.t)) });
          prev = s;
        }
      } else if (m.MsgType === 'complete') end();
      else if (last && last.t > 9) end();          // an error right at the end changes nothing
      else end(new TestError(last ? 'dropped' : 'connect'));
    };
    worker.postMessage({ '///ndt/v7/download': urls.down, '///ndt/v7/upload': urls.up });
  });
}

const parse = s => { try { return JSON.parse(s); } catch { return null; } };
const median = a => { const b = [...a].sort((x, y) => x - y); return b.length ? b[b.length >> 1] : null; };

export async function runTest(signal, on) {
  on.phase('locate');
  const servers = await findServers(signal);
  const out = { place: '', down: null, up: null, ping: null, loaded: null, resent: null, bytes: 0, upError: null };

  // --- Download: the phone counts what arrives. The server's TCP statistics give the ping.
  const rtts = []; let down = null, urls;
  const readDown = m => {
    if (m.Source === 'client') return { t: m.ClientData.ElapsedTime, mean: m.ClientData.MeanClientMbps, bytes: m.ClientData.NumBytes };
    const tcp = parse(m.ServerMessage)?.TCPInfo;
    if (tcp?.MinRTT > 0) { out.ping = tcp.MinRTT / 1000; on.ping(out.ping); }
    if (tcp?.RTT > 0) rtts.push(tcp.RTT / 1000);
    if (tcp?.BytesSent > 0 && tcp.BytesRetrans >= 0) out.resent = tcp.BytesRetrans / tcp.BytesSent;
    return null;
  };
  for (const s of servers.slice(0, 3)) {     // a server that doesn't answer: try the next nearest
    try {
      on.phase('down', s.place);
      down = await runWorker('ndt7-download-worker.js', s, signal, readDown, x => on.sample('down', x));
      urls = s; break;
    } catch (e) { if (e.code !== 'connect') throw e; }
  }
  if (!down) throw new TestError('connect');
  out.place = urls.place; out.down = down.mean; out.bytes += down.bytes; out.loaded = median(rtts);
  on.done('down', out.down);

  // --- Upload: the server counts what arrives and reports it back, because the phone can't see
  // how much of what it has sent is still waiting in buffers along the way.
  let own = null, fromServer = false; const noPing = out.ping == null;
  const readUp = m => {
    if (m.Source === 'server') {
      const d = parse(m.ServerMessage), tcp = d?.TCPInfo, app = d?.AppInfo;
      if (noPing && tcp?.MinRTT > 0) { out.ping = tcp.MinRTT / 1000; on.ping(out.ping); }   // very slow lines can finish the download without one
      const b = tcp?.BytesReceived || app?.NumBytes, us = tcp?.BytesReceived ? tcp.ElapsedTime : app?.ElapsedTime;
      if (!(b > 0 && us > 0)) return null;
      fromServer = true;
      return { t: us / 1e6, mean: b * 8 / us, bytes: b };
    }
    own = { t: m.ClientData.ElapsedTime, mean: m.ClientData.MeanClientMbps, bytes: m.ClientData.NumBytes };
    return fromServer || own.t < 1.5 ? null : own;   // only if the server stays silent
  };
  on.phase('up', urls.place);
  try {
    const up = await runWorker('ndt7-upload-worker.js', urls, signal, readUp, x => on.sample('up', x));
    out.up = up.mean; out.bytes += up.bytes; on.done('up', out.up);
  } catch (e) {
    if (e.code === 'stopped') throw e;
    out.upError = e.code;                      // keep the download result
  }
  return out;
}
