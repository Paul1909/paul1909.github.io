// Runs the bot search off the main thread, so the board keeps animating while it thinks.
importScripts('engine.js');
self.onmessage = e => {
  const { id, state, level } = e.data;
  self.postMessage({ id, col: self.C4.choose(state, level) });
};
