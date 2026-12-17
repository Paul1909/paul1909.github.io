"""Run the arcade's icon generator on any computer.

  python build_icons.py <arcade repo folder> my-app        # one app
  python build_icons.py <arcade repo folder>               # every app

Calls <repo>/icons/make_icons.py. That script needs rsvg-convert, which Windows and Mac don't have by default;
when it's missing, the same SVGs are drawn with Chrome through Playwright (python -m pip install playwright).
Also writes <temp>/<slug>-48px.png, for checking how the icon reads at home-screen size.
"""
import importlib.util, os, re, shutil, subprocess, sys, tempfile
if not sys.flags.utf8_mode:   # make_icons.py writes non-ASCII SVG text; Windows would use the wrong encoding
    sys.exit(subprocess.run([sys.executable, '-X', 'utf8', os.path.abspath(__file__), *sys.argv[1:]]).returncode)
if len(sys.argv) < 2: sys.exit(__doc__)
repo = os.path.abspath(sys.argv[1]); want = set(sys.argv[2:])
gen = os.path.join(repo, 'icons', 'make_icons.py')
if not os.path.isfile(gen): sys.exit(f'{gen} not found: the first argument must be the arcade repo folder')
sys.dont_write_bytecode = True
spec = importlib.util.spec_from_file_location('make_icons', gen)
kit = importlib.util.module_from_spec(spec); spec.loader.exec_module(kit)
missing = want - {a[0] for a in kit.APPS}
if missing: sys.exit('not in APPS (add a row in icons/make_icons.py first): ' + ', '.join(sorted(missing)))

def chrome_renderer():
    try: from playwright.sync_api import sync_playwright
    except ImportError: sys.exit('Needs rsvg-convert or Playwright. Run: python -m pip install playwright')
    p = sync_playwright().start(); browser = err = None
    exe = shutil.which('google-chrome') or shutil.which('chromium')
    for opt in ([{'executable_path': exe, 'args': ['--no-sandbox']}] if exe else []) + [{'channel': 'chrome'}, {'channel': 'msedge'}, {}]:
        try: browser = p.chromium.launch(**opt); break
        except Exception as e: err = e
    if not browser: sys.exit(f'No browser found. Run: python -m playwright install chromium\n{err}')
    page = browser.new_page()
    def draw(svg_path, w, h, out):
        page.set_viewport_size({'width': w, 'height': h})
        page.set_content('<style>html,body{margin:0;background:transparent}svg{display:block;width:100vw;height:100vh}</style>'
                         + open(svg_path, encoding='utf-8').read())
        page.screenshot(path=out, omit_background=True)
    def size_of(svg_path):
        m = re.search(r'<svg[^>]*\bwidth="(\d+)"[^>]*\bheight="(\d+)"', open(svg_path, encoding='utf-8').read())
        return int(m[1]), int(m[2])
    kit.png = lambda svg, size, out: draw(svg, size, size, out)
    kit.png_any = lambda svg, out: draw(svg, *size_of(svg), out)
    return lambda: (browser.close(), p.stop())

close = (lambda: None) if shutil.which('rsvg-convert') else chrome_renderer()
for slug, accent, glyph in kit.APPS:
    if want and slug not in want: continue
    kit.make(slug, accent, glyph); print('made', slug)
    if want:
        small = os.path.join(tempfile.gettempdir(), slug.replace('/', '-') + '-48px.png')
        kit.png(os.path.join(repo, slug, 'icon.svg'), 48, small); print('48 px check:', small)
kit.build_guide(); print('made icons/style-guide.png')
close()
