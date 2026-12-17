import json, re, sys, pathlib
for s in (sys.stdout, sys.stderr): s.reconfigure(encoding='utf-8', errors='replace')   # Windows consoles default to cp1252
root = pathlib.Path(sys.argv[1]); slug = root.resolve().name; problems, notes = [], []
def bad(m): problems.append(m)
html_p = root / 'index.html'
if not html_p.exists(): sys.exit('FAIL: index.html is not directly inside the folder')
html = html_p.read_text(encoding='utf-8')
texts = {p: p.read_text(encoding='utf-8', errors='ignore') for p in root.rglob('*')
         if p.is_file() and p.suffix in ('.html', '.js', '.css', '.webmanifest', '.json')}
js = {p: t for p, t in texts.items() if p.suffix == '.js'}
# 0. Template placeholders left unfilled
for p, t in texts.items():
    for m in set(re.findall(r'\{\{\s*[A-Z_]+\s*\}\}', t)): bad(f'{p.name}: placeholder {m} not filled in')
# 1. Anything loaded from the internet
for p, t in texts.items():
    for m in re.finditer(r'''(?:src|href)\s*=\s*["'](https?:)?//[^"']+|url\(\s*["']?(?:https?:)?//[^)]+|(?:import|fetch)\s*\(?\s*["'`]https?://[^"'`]+|from\s+["']https?://[^"']+''', t, re.I):
        s = m.group(0)
        if 'gc.zgo.at/count.js' in s: continue  # arcade visitor counter, allowed (see point 6)
        if p.name == 'index.html' and re.search(r'<a\b[^>]*' + re.escape(s), t): notes.append(f'link (ok, opens browser): {s}')
        else: bad(f'{p.name} loads from the internet: {s[:90]}')
# 2. Absolute paths break inside the repo subfolder
for p, t in texts.items():
    for m in re.finditer(r'''(?:src|href|action)\s*=\s*["']/(?!/)[^"']*|url\(\s*["']?/(?!/)[^)]*|register\(\s*["']/(?!/)''', t, re.I):
        bad(f'{p.name}: absolute path {m.group(0)[:60]} (use a relative path)')
# 3. Netlify leftovers and fullscreen code
netlify = {'_headers', '_redirects', 'netlify.toml'}
for n in sorted(netlify):
    if (root / n).exists(): bad(f'{n} is a Netlify file; delete it')
for p in root.rglob('*'):
    if p.name.startswith('_') and p.name not in netlify: bad(f'{p.relative_to(root)} starts with "_" (Jekyll on GitHub Pages drops it)')
for p, t in js.items():
    if re.search(r'requestFullscreen|webkitRequestFullscreen', t): bad(f'{p.name} requests fullscreen; leave fullscreen to the manifest')
# 4. Manifest and icons
mp = root / 'manifest.webmanifest'
if not mp.exists(): bad('manifest.webmanifest missing')
else:
    if 'manifest.webmanifest' not in html: bad('index.html does not link the manifest')
    man = json.loads(mp.read_text(encoding='utf-8'))
    for k in ('name', 'short_name', 'start_url', 'display', 'icons'):
        if k not in man: bad(f'manifest missing "{k}"')
    if man.get('display') != 'fullscreen': notes.append(f'manifest display is "{man.get("display")}", not fullscreen (fine only if the user asked)')
    for k in ('start_url', 'scope', 'id'):
        if str(man.get(k, '')).startswith('/'): bad(f'manifest {k} is absolute; use "./"')
    sizes = {i.get('sizes') for i in man.get('icons', [])}
    if not {'192x192', '512x512'} <= sizes: bad('manifest needs 192x192 and 512x512 icons')
    if not any('maskable' in i.get('purpose', '') for i in man.get('icons', [])): bad('manifest has no maskable icon')
    for i in man.get('icons', []):
        if not (root / i['src']).exists(): bad(f'icon file missing: {i["src"]}')
# 5. Service worker covers every file and only cleans up its own caches
sw = root / 'sw.js'
if not sw.exists(): bad('sw.js missing')
else:
    swt = sw.read_text(encoding='utf-8')
    if not any('serviceWorker.register' in t for p, t in js.items() if p.name != 'sw.js'):
        bad('no .js file registers the service worker')
    if 'caches.delete' in swt and 'startsWith' not in swt:
        bad("sw.js deletes caches without checking the app prefix (would wipe the other games' offline copies)")
    if slug not in swt: bad(f'sw.js cache name does not contain the folder name "{slug}"')
    listed = {f.lstrip('./') for f in re.findall(r"""['"](\./[^'"]*)['"]""", swt)}
    skip = {'sw.js', 'README.md'} | netlify
    files = {p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file() and p.name not in skip and not p.name.startswith('.')}
    for f in sorted(files - listed): bad(f'sw.js does not cache {f} (it will be missing offline)')
    for f in sorted(listed - files - {''}): bad(f'sw.js lists {f}, which does not exist (install will fail)')
# 6. localStorage keys should carry the app prefix (shared origin)
for p, t in js.items():
    if 'localStorage' in t and slug not in t: bad(f'{p.name} uses localStorage but never mentions "{slug}" (prefix the keys)')
# 7. Arcade visitor counter (GoatCounter) on the page
if 'data-goatcounter="https://paolosarcade.goatcounter.com/count"' not in html or 'gc.zgo.at/count.js' not in html:
    bad('index.html is missing the GoatCounter tag (see point 6)')
csp = re.search(r'Content-Security-Policy"\s+content="([^"]*)"', html, re.I)
if csp and 'script-src' in csp.group(1) and 'gc.zgo.at' not in csp.group(1):
    bad('Content-Security-Policy blocks the GoatCounter script; add https://gc.zgo.at to script-src')
# 8. Share button, with its own panel on computers
code = html + '\n'.join(js.values())
if 'navigator.share' not in code: bad('no Share button (navigator.share not found); every arcade app needs one')
elif not re.search(r'pointer:\s*fine', code) or 'clipboard.writeText' not in code:
    bad('the Share button has no panel of its own on computers (see "Share button")')
for n in notes: print('note:', n)
print('\n'.join('FAIL: ' + p for p in problems) or 'PASS: static check')
sys.exit(1 if problems else 0)
