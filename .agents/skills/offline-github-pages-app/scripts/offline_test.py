"""Run: python THIS_SCRIPT <app folder> ...  Needs: python -m pip install playwright"""
import asyncio, functools, http.server, os, shutil, sys, tempfile, threading
from playwright.async_api import async_playwright
for s in (sys.stdout, sys.stderr): s.reconfigure(encoding='utf-8', errors='replace')   # Windows consoles default to cp1252
app = os.path.abspath(sys.argv[1]); out = sys.argv[2] if len(sys.argv) > 2 else tempfile.gettempdir()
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
        # Stub the GoatCounter script so test runs are never counted as real visits.
        for pat in ('https://gc.zgo.at/**', 'https://*.goatcounter.com/**'):
            await ctx.route(pat, lambda r: r.fulfill(status=200, content_type='application/javascript', body=''))
        page = await ctx.new_page(); errors = []
        page.on('pageerror', lambda e: errors.append(f'JS error: {e}'))
        page.on('console', lambda m: m.type == 'error' and 'Failed to load resource' not in m.text and errors.append(f'console: {m.text}'))
        page.on('response', lambda r: r.status >= 400 and not r.url.endswith('/favicon.ico') and errors.append(f'{r.status}: {r.url}'))
        page.on('requestfailed', lambda r: errors.append(f'failed to load: {r.url}'))
        await page.goto(base)                                # another game's cache on the same origin
        await page.evaluate("caches.open('other-game-v1').then(c => c.put('/repo/x', new Response('x')))")
        await page.goto(base + slug + '/'); await page.wait_for_timeout(500)
        await page.mouse.click(195, 422); await page.wait_for_timeout(300)   # first tap must not go fullscreen
        no_auto_fs = await page.evaluate('!document.fullscreenElement')
        await page.evaluate('navigator.serviceWorker.ready'); await page.reload(); await page.wait_for_timeout(500)
        other_kept = await page.evaluate("caches.has('other-game-v1')")
        online_errors = list(errors)
        await ctx.set_offline(True); await page.reload(); await page.wait_for_timeout(800)
        offline_ok = await page.evaluate('document.body && document.body.innerText.trim().length > 0 || !!document.querySelector("canvas")')
        await page.screenshot(path=f'{out}/offline.png')
        print('stays a normal page in the browser (no auto fullscreen):', no_auto_fs)
        print("other game's cache kept:", other_kept)
        print('errors while online:', online_errors or 'none')
        print('works offline:', offline_ok)
        await b.close()
        sys.exit(0 if no_auto_fs and other_kept and offline_ok and not online_errors else 1)
asyncio.run(main())
