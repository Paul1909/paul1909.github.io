import json, re, sys, pathlib
from urllib.parse import urlparse
for s in (sys.stdout, sys.stderr): s.reconfigure(encoding='utf-8', errors='replace')   # Windows consoles default to cp1252
root = pathlib.Path(sys.argv[1]); slug = root.resolve().name; problems, notes = [], []
def bad(m): problems.append(m)
html_p = root / 'index.html'
if not html_p.exists(): sys.exit('FAIL: index.html is not directly inside the folder')
html = html_p.read_text(encoding='utf-8')
texts = {p: p.read_text(encoding='utf-8', errors='ignore') for p in root.rglob('*')
         if p.is_file() and p.suffix in ('.html', '.js', '.mjs', '.css', '.webmanifest', '.json')}
js = {p: t for p, t in texts.items() if p.suffix in ('.js', '.mjs')}
code = '\n'.join(t for p, t in texts.items() if p.suffix in ('.html', '.js', '.mjs'))
# 0. Template placeholders left unfilled
for p, t in texts.items():
    for m in set(re.findall(r'\{\{\s*[A-Z_]+\s*\}\}', t)): bad(f'{p.name}: placeholder {m} not filled in')
# 1. Outside addresses: https only, CDN libraries pinned to an exact version
CDNS = {'cdn.jsdelivr.net', 'unpkg.com', 'esm.sh', 'cdnjs.cloudflare.com', 'ga.jspm.io', 'cdn.skypack.dev'}
hosts = set()
for p, t in texts.items():
    for u in set(re.findall(r'''https?://[^\s"'`)<>\\]+''', t)):
        h = urlparse(u).hostname or ''
        if u.startswith('http://'):
            if h not in ('www.w3.org', 'localhost', '127.0.0.1'): bad(f'{p.name}: http:// address {u[:80]} (blocked on an https page; use https://)')
            continue
        if '${' in u: continue  # template string, checked by hand
        hosts.add(h)
        if h in CDNS:
            path = urlparse(u).path
            if '@latest' in path or not re.search(r'[@/]v?\d+\.\d+\.\d+', path):
                bad(f'{p.name}: library not pinned to an exact version: {u[:90]}')
        if h == 'cdn.tailwindcss.com': bad(f'{p.name}: Tailwind Play CDN is a prototyping tool; write plain CSS instead')
for t in (code,):
    for m in re.finditer(r'<script\b[^>]*\bsrc=["\']https://(?!gc\.zgo\.at)[^"\']+["\'][^>]*>', t):
        tag = m.group(0)
        if 'type="module"' not in tag and 'integrity=' not in tag: notes.append(f'classic CDN script without integrity= (add SRI if you can): {tag[:90]}')
notes.append('outside hosts used: ' + (', '.join(sorted(hosts - {'gc.zgo.at', 'paolosarcade.goatcounter.com'})) or 'none'))
# 2. Secrets: the repo is public, so any key in it is public
SECRET = [r'sk-[A-Za-z0-9_\-]{20,}', r'ghp_[A-Za-z0-9]{30,}', r'github_pat_[A-Za-z0-9_]{30,}', r'xox[abposr]-[A-Za-z0-9\-]{10,}',
          r'AKIA[0-9A-Z]{16}', r'-----BEGIN [A-Z ]*PRIVATE KEY-----']
for p, t in texts.items():
    for pat in SECRET:
        for m in re.finditer(pat, t): bad(f'{p.name}: looks like a secret key ({m.group(0)[:12]}…); never ship keys in a public repo')
    for m in re.finditer(r'AIza[0-9A-Za-z_\-]{35}', t): notes.append(f'{p.name}: Google API key found; fine only if it is restricted to the arcade address in Google Cloud')
# 3. Absolute paths break inside the repo subfolder
for p, t in texts.items():
    for m in re.finditer(r'''(?:src|href|action)\s*=\s*["']/(?!/)[^"']*|url\(\s*["']?/(?!/)[^)]*|register\(\s*["']/(?!/)''', t, re.I):
        bad(f'{p.name}: absolute path {m.group(0)[:60]} (use a relative path)')
# 4. Netlify leftovers and fullscreen code
netlify = {'_headers', '_redirects', 'netlify.toml'}
for n in sorted(netlify):
    if (root / n).exists(): bad(f'{n} is a Netlify file; delete it')
for p in root.rglob('*'):
    if p.name.startswith('_') and p.name not in netlify: bad(f'{p.relative_to(root)} starts with "_" (Jekyll on GitHub Pages drops it)')
for p, t in js.items():
    if re.search(r'requestFullscreen|webkitRequestFullscreen', t) and not re.search(r'<video|video\.', t):
        bad(f'{p.name} requests fullscreen; leave fullscreen to the manifest')
# 5. Manifest and icons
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
# 6. Service worker: caches the app's own files, scoped cleanup, leaves streams alone
sw = root / 'sw.js'
if not sw.exists(): bad('sw.js missing')
else:
    swt = sw.read_text(encoding='utf-8')
    if not any('serviceWorker.register' in t for p, t in js.items() if p.name != 'sw.js') and 'serviceWorker.register' not in html:
        bad('nothing registers the service worker')
    if 'caches.delete' in swt and 'startsWith' not in swt:
        bad("sw.js deletes caches without checking the app prefix (would wipe the other games' offline copies)")
    if slug not in swt: bad(f'sw.js cache name does not contain the folder name "{slug}"')
    if "has('range')" not in swt.replace('"', "'"): bad('sw.js must skip requests with a Range header (audio/video streaming breaks otherwise)')
    listed = {f.lstrip('./') for f in re.findall(r"""['"](\./[^'"]*)['"]""", swt)}
    skip = {'sw.js', 'README.md'} | netlify
    files = {p.relative_to(root).as_posix() for p in root.rglob('*') if p.is_file() and p.name not in skip and not p.name.startswith('.')}
    for f in sorted(files - listed): bad(f'sw.js does not cache {f}')
    for f in sorted(listed - files - {''}): bad(f'sw.js lists {f}, which does not exist (install will fail)')
# 7. localStorage keys carry the app prefix (shared origin)
for p, t in js.items():
    if 'localStorage' in t and slug not in t: bad(f'{p.name} uses localStorage but never mentions "{slug}" (prefix the keys)')
# 8. Arcade visitor counter (GoatCounter)
if 'data-goatcounter="https://paolosarcade.goatcounter.com/count"' not in html or 'gc.zgo.at/count.js' not in html:
    bad('index.html is missing the GoatCounter tag')
if re.search(r'Content-Security-Policy', html, re.I):
    notes.append('page sets a Content-Security-Policy: check it allows gc.zgo.at and every outside host listed above')
# 9. Share button, no-connection message, speech
if 'navigator.share' not in code: bad('no Share button (navigator.share not found); every arcade app needs one')
elif not re.search(r'pointer:\s*fine', code) or 'clipboard.writeText' not in code:
    bad('the Share button has no panel of its own on computers (see "Share button")')
if not re.search(r"""['"]offline['"]""", code) or 'navigator.onLine' not in code:
    bad('no no-connection message (listen for the "offline" event and check navigator.onLine)')
if 'speechSynthesis' in code:
    if '.cancel(' not in code: bad('speech is used but never cancelled (call speechSynthesis.cancel() before new speech and when the page is hidden)')
    if 'voiceschanged' not in code: bad('speech is used but voices are read only once (listen for "voiceschanged")')
if re.search(r'SpeechRecognition', code) and 'webkitSpeechRecognition' not in code:
    bad('speech recognition used without the webkitSpeechRecognition fallback (Chrome and Safari need it)')
for n in notes: print('note:', n)
print('\n'.join('FAIL: ' + p for p in problems) or 'PASS: static check')
sys.exit(1 if problems else 0)
