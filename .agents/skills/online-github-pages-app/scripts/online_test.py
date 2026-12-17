"""Run: python THIS_SCRIPT <app folder> ...  Needs: python -m pip install playwright"""
import asyncio, functools, http.server, json, os, shutil, sys, tempfile, threading
from urllib.parse import urlparse
from playwright.async_api import async_playwright
# usage: online_test.py <app folder> [scratch_dir] [mocks.json]
# mocks.json maps a URL pattern to a local file, e.g. {"https://cdn.jsdelivr.net/npm/three@0.187.0/**": "node_modules/three/"}
# (a pattern ending in ** with a folder maps the rest of the path into that folder). Use it when this
# workspace can't reach a CDN or API; the live sources then stay untested and the hand-over says so.
for s in (sys.stdout, sys.stderr): s.reconfigure(encoding='utf-8', errors='replace')   # Windows consoles default to cp1252
app = os.path.abspath(sys.argv[1]); out = sys.argv[2] if len(sys.argv) > 2 else tempfile.gettempdir()
mocks = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else {}
mock_base = os.path.dirname(os.path.abspath(sys.argv[3])) if len(sys.argv) > 3 else '.'
slug = os.path.basename(app.rstrip('/'))
site = tempfile.mkdtemp()                                   # fake <user>.github.io
os.makedirs(f'{site}/repo'); shutil.copytree(app, f'{site}/repo/{slug}')
open(f'{site}/repo/index.html', 'w').write('<!doctype html><title>showcase</title><p>showcase</p>')
class H(http.server.SimpleHTTPRequestHandler):
    # Fixed types: Windows can serve .js as text/plain from its registry, which breaks modules and service workers.
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.mjs': 'text/javascript',
                      '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.wasm': 'application/wasm',
                      '.webmanifest': 'application/manifest+json'}
    def end_headers(self): self.send_header('Cache-Control', 'max-age=600'); super().end_headers()
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=site))
threading.Thread(target=srv.serve_forever, daemon=True).start()
base = f'http://127.0.0.1:{srv.server_port}/repo/'
TYPES = {'.js': 'application/javascript', '.mjs': 'application/javascript', '.json': 'application/json', '.css': 'text/css',
         '.wasm': 'application/wasm', '.mp3': 'audio/mpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2'}
# Speech is stubbed: headless Chrome has no voices. Spoken lines land in window.__spoken.
TTS_STUB = """
window.__spoken = [];
const voice = { name: 'Test voice', get lang() { return document.documentElement?.lang || 'en-US'; }, localService: true, default: true, voiceURI: 'test' };
window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; this.lang = ''; this.rate = 1; this.pitch = 1; } };
Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: {
  speaking: false, pending: false, paused: false, onvoiceschanged: null,
  getVoices: () => [voice], speak(u) { window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend({}), 20); },
  cancel() {}, pause() {}, resume() {}, addEventListener() {}, removeEventListener() {} } });
"""
def mock_handler(pattern, target):
    target = os.path.join(mock_base, target)
    async def h(route):
        path = target
        if pattern.endswith('**') and os.path.isdir(target):
            path = os.path.join(target, route.request.url[len(pattern) - 2:].split('?')[0])
        if not os.path.isfile(path): return await route.fulfill(status=404, body='mock missing: ' + path)
        await route.fulfill(status=200, body=open(path, 'rb').read(), headers={
            'content-type': TYPES.get(os.path.splitext(path)[1], 'application/octet-stream'), 'access-control-allow-origin': '*'})
    return h
async def launch(p):
    exe = shutil.which('google-chrome') or shutil.which('chromium')
    if exe: return await p.chromium.launch(executable_path=exe, args=['--no-sandbox'])
    for ch in ('chrome', 'msedge', None):   # installed Chrome, then Edge, then Playwright's own Chromium
        try: return await p.chromium.launch(**({'channel': ch} if ch else {}))
        except Exception as e: err = e
    sys.exit(f'No browser found. Run: python -m playwright install chromium\n{err}')
async def main():
    async with async_playwright() as p:
        b = await launch(p)
        ctx = await b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
        await ctx.add_init_script(TTS_STUB)
        for pat in ('https://gc.zgo.at/**', 'https://*.goatcounter.com/**'):   # test runs never count as visits
            await ctx.route(pat, lambda r: r.fulfill(status=200, content_type='application/javascript', body=''))
        for pat, target in mocks.items(): await ctx.route(pat, mock_handler(pat, target))
        page = await ctx.new_page(); errors, outside = [], set()
        page.on('pageerror', lambda e: errors.append(f'JS error: {e}'))
        page.on('console', lambda m: m.type == 'error' and 'Failed to load resource' not in m.text and errors.append(f'console: {m.text}'))
        page.on('response', lambda r: r.status >= 400 and not r.url.endswith('/favicon.ico') and errors.append(f'{r.status}: {r.url}'))
        page.on('requestfailed', lambda r: 'goatcounter' not in r.url and 'zgo.at' not in r.url and errors.append(f'failed to load: {r.url}'))
        page.on('request', lambda r: not r.url.startswith(base[:-5]) and outside.add(urlparse(r.url).hostname))
        await page.goto(base)                                # another game's cache on the same origin
        await page.evaluate("caches.open('other-game-v1').then(c => c.put('/repo/x', new Response('x')))")
        await page.goto(base + slug + '/'); await page.wait_for_timeout(1500)
        await page.mouse.click(195, 422); await page.wait_for_timeout(300)   # first tap must not go fullscreen
        no_auto_fs = await page.evaluate('!document.fullscreenElement')
        await page.evaluate('navigator.serviceWorker.ready'); await page.reload(); await page.wait_for_timeout(1500)
        other_kept = await page.evaluate("caches.has('other-game-v1')")
        await page.screenshot(path=f'{out}/online.png')
        online_errors = list(errors); errors.clear()
        await ctx.unroute_all(behavior='ignoreErrors')       # mocks off too, so offline really is offline
        await ctx.set_offline(True); await page.reload(); await page.wait_for_timeout(1500)
        shows_something = await page.evaluate('document.body && document.body.innerText.trim().length > 0 || !!document.querySelector("canvas")')
        says_offline = await page.evaluate('/offline|no connection|no internet|connect|keine verbindung|senza connessione|hors ligne/i.test(document.body.innerText)')
        offline_js_errors = [e for e in errors if e.startswith('JS error')]
        await page.screenshot(path=f'{out}/offline.png')
        print('outside hosts contacted:', ', '.join(sorted(h for h in outside if h)) or 'none')
        print('mocked:', ', '.join(mocks) or 'nothing (all live)')
        print('stays a normal page in the browser (no auto fullscreen):', no_auto_fs)
        print("other game's cache kept:", other_kept)
        print('errors while online:', online_errors or 'none')
        print('offline: page still shows something:', shows_something, '| tells the user it is offline:', says_offline)
        print('uncaught JS errors while offline:', offline_js_errors or 'none')
        await b.close()
        sys.exit(0 if no_auto_fs and other_kept and not online_errors and shows_something and says_offline and not offline_js_errors else 1)
asyncio.run(main())
