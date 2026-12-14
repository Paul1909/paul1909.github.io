// Runs the CAS off the main thread so a long computation never freezes the keys (ON = break).
importScripts('nerdamer.js', 'cas.js');
self.onmessage = e => {
  const { id, input, state } = e.data;
  try { self.postMessage({ id, ok: true, r: CAS.evaluate(input, state) }); }
  catch (err) { self.postMessage({ id, ok: false, msg: String((err && err.message) || err) }); }
};
