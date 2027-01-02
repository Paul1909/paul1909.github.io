"""Paolo's Arcade icon kit: Candy Tile style. See STYLE-GUIDE.md.

  python3 icons/make_icons.py            # all apps
  python3 icons/make_icons.py swatch     # one app

Writes, per app: <slug>/icon.svg, icon-192.png, icon-512.png, icon-maskable-512.png,
apple-touch-icon.png, plus icons/<slug>.svg (square tile used on the homepage).
Also rebuilds icons/style-guide.png. Needs rsvg-convert.
To add an app: write a glyph function, add a row to APPS, run it, then check the 48 px look.
"""
import colorsys, math, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INK_DARK = '#1b1535'      # glyph ink on light tiles
INK_LIGHT = '#ffffff'     # glyph ink on everything else
ARCADE_BG = '#0a0716'     # coin rim
CYAN, PINK = '#3ef2ff', '#ff4fd8'

# ---------- colour ----------
def hex2rgb(h): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) / 255 for i in (0, 2, 4))
def rgb2hex(c): return '#%02x%02x%02x' % tuple(round(max(0, min(1, v)) * 255) for v in c)
def hls_shift(h, dh=0, dl=0, ds=0):
    hh, l, s = colorsys.rgb_to_hls(*hex2rgb(h))
    return rgb2hex(colorsys.hls_to_rgb((hh + dh / 360) % 1, max(0, min(1, l + dl)), max(0, min(1, s + ds))))
def lum(h):
    f = lambda v: v / 12.92 if v <= .03928 else ((v + .055) / 1.055) ** 2.4
    r, g, b = (f(v) for v in hex2rgb(h)); return .2126 * r + .7152 * g + .0722 * b
def contrast(a, b): la, lb = sorted((lum(a), lum(b)), reverse=True); return (la + .05) / (lb + .05)
def palette(accent):
    top = hls_shift(accent, dl=+.05)
    mid = hls_shift(accent, dh=-4, dl=-.05)
    ink = INK_LIGHT if contrast(INK_LIGHT, mid) >= 2.2 else INK_DARK
    # light tiles (dark ink) darken less at the bottom, so yellows stay yellow instead of turning brown
    bottom = hls_shift(accent, dh=-8, dl=-.13 if ink == INK_LIGHT else -.07, ds=+.05)
    return top, bottom, mid, ink

# ---------- glyph helpers (k = ink, a = tile colour for cut-outs) ----------
def T(k, o=.18): return f'fill="#fff" fill-opacity="{o + .1:.2f}"'   # glass fill: always white, so it never goes muddy
def S(k, w): return f'stroke="{k}" stroke-width="{w}"'
def star(cx, cy, R, r, n, rot=-90):
    pts = []
    for i in range(2 * n):
        rad = R if i % 2 == 0 else r; t = math.radians(rot + i * 180 / n)
        pts.append(f'{cx + rad * math.cos(t):.1f},{cy + rad * math.sin(t):.1f}')
    return 'M' + ' L'.join(pts) + 'Z'
def spade(cx, cy, s):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M0-60C30-22 62-2 42 30C27 50 6 42 0 28C-6 42-27 50-42 30C-62-2-30-22 0-60Z"/>'
            f'<path d="M0 18L18 62H-18Z"/></g>')
def record(k, a, cy, r=108):
    rings = ''.join(f'<circle cx="256" cy="{cy}" r="{rr}" fill="none" stroke="{a}" stroke-opacity=".45" stroke-width="5"/>' for rr in (r - 22, r - 40, r - 58))
    return (f'<circle cx="256" cy="{cy}" r="{r}" fill="{k}"/>{rings}'
            f'<circle cx="256" cy="{cy}" r="32" fill="{a}"/><circle cx="256" cy="{cy}" r="8" fill="{k}"/>')

# ---------- glyphs: live area = circle r 200 around (256,256), main stroke 22-24 ----------
def g_matrix(k, a):
    cols = ''
    for i, x in enumerate((206, 256, 306)):
        for j, y in enumerate((186, 222, 258, 294)):
            if (i + j) % 4 == 3: continue
            cols += f'<line x1="{x}" y1="{y}" x2="{x}" y2="{y+16}" stroke="{k}" stroke-opacity="{1-.22*j:.2f}" stroke-width="20"/>'
    return (f'<path d="M168 132h176a40 40 0 0 1 40 40v128a40 40 0 0 1-40 40H236l-62 50v-50h-6a40 40 0 0 1-40-40V172a40 40 0 0 1 40-40z" {T(k)} {S(k,24)}/>' + cols)

def g_swatch(k, a):
    card = 'x="200" y="128" width="112" height="216" rx="20"'
    return (f'<rect {card} transform="rotate(-22 256 380)" {T(k,.22)} {S(k,20)}/>'
            f'<rect {card} transform="rotate(22 256 380)" {T(k,.22)} {S(k,20)}/>'
            f'<rect {card} fill="{k}"/>'
            f'<path d="M234 222a22 22 0 1 1 30 20c-8 4-8 9-8 18" fill="none" {S(a,16)}/><circle cx="256" cy="296" r="10" fill="{a}"/>')

def g_regions(k, a):
    return (f'<path d="M226 136L140 190L140 302L200 362L302 372L372 300L382 208L322 146Z" {T(k)} {S(k,22)}/>'
            f'<path d="M226 136L322 146L382 208L332 252L240 252Z" fill="{k}"/>'
            f'<path d="M240 252L140 302M240 252L252 366M332 252L372 300M332 252L302 372M226 136L240 252M240 252H332" fill="none" {S(k,16)}/>')

def g_globe(k, a):
    return (f'<circle cx="256" cy="256" r="150" {T(k)} {S(k,22)}/>'
            f'<ellipse cx="256" cy="256" rx="62" ry="150" fill="none" {S(k,14)} stroke-opacity=".6"/>'
            f'<path d="M106 256h300M126 186h260M126 326h260" {S(k,14)} stroke-opacity=".6"/>'
            f'<path d="M262 192l52-18 36 30-8 54-46 22-20-34-30-10z" fill="{k}" {S(k,10)}/>')

def g_suika(k, a):
    return (f'<path d="M140 176V352a28 28 0 0 0 28 28H344a28 28 0 0 0 28-28V176" fill="none" {S(k,22)}/>'
            f'<circle cx="300" cy="300" r="58" fill="{k}"/><circle cx="200" cy="320" r="40" fill="{k}"/>'
            f'<circle cx="236" cy="136" r="28" {T(k,.3)} {S(k,12)}/>'
            f'<path d="M310 268L278 312H326M310 268V334" fill="none" {S(a,13)}/>'
            f'<path d="M188 310a13 13 0 1 1 22 10L186 342H214" fill="none" {S(a,11)}/>')

def g_fruit(k, a):
    seeds = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="7" ry="12" fill="{a}"/>' for x, y in ((210, 236), (256, 248), (302, 236), (232, 278), (280, 278)))
    return (f'<rect x="128" y="128" width="256" height="256" rx="48" {T(k)} {S(k,18)}/>'
            f'<path d="M148 208A108 108 0 0 0 364 208" fill="none" {S(k,16)}/>'
            f'<path d="M166 208A90 90 0 0 0 346 208Z" fill="{k}"/>' + seeds)

def g_monster(k, a):
    return (f'<path d="M196 170L172 114L230 150M316 170L340 114L282 150" fill="{k}" {S(k,16)}/>'
            f'<path d="M150 266C150 186 196 150 256 150S362 186 362 266V356L326 330L291 356L256 330L221 356L186 330L150 356Z" {T(k,.25)} {S(k,22)}/>'
            f'<circle cx="256" cy="240" r="48" fill="{k}"/><circle cx="264" cy="246" r="19" fill="{a}"/>'
            f'<path d="M214 294Q256 322 298 294" fill="none" {S(k,14)}/>'
            f'<path d="M232 304l8 18 8-14M264 308l8 14 8-18" fill="{k}" {S(k,6)}/>')

def g_squish(k, a):
    return (f'<ellipse cx="256" cy="370" rx="132" ry="16" fill="{k}" fill-opacity=".25"/>'
            f'<path d="M178 156H334Q380 156 380 202Q380 250 334 250H300V300Q300 352 256 352Q212 352 212 300V250H178Q132 250 132 202Q132 156 178 156Z" fill="{k}"/>'
            f'<path d="M160 196Q166 178 190 176" fill="none" stroke="{a}" stroke-opacity=".7" stroke-width="12"/>'
            f'<path d="M212 166V244M300 166V244M222 254H290" fill="none" stroke="{a}" stroke-opacity=".35" stroke-width="6"/>'
            f'<circle cx="228" cy="208" r="13" fill="{a}"/><circle cx="284" cy="208" r="13" fill="{a}"/>'
            f'<path d="M244 236Q256 246 268 236" fill="none" {S(a,8)}/>')

def g_ball(k, a):
    return (f'<circle cx="256" cy="226" r="112" {T(k)} {S(k,22)}/>'
            f'<path d="{star(232, 206, 46, 12, 4)}" fill="{k}"/><path d="{star(296, 262, 22, 6, 4)}" fill="{k}"/>'
            f'<path d="M184 238A74 74 0 0 0 220 290" fill="none" {S(k,12)} stroke-opacity=".6"/>'
            f'<path d="M198 330H314L340 380H172Z" fill="{k}" {S(k,12)}/>')

def g_rally(k, a):
    return (f'<path d="{star(356, 176, 46, 22, 8)}" fill="{k}" fill-opacity=".9"/>'
            f'<path d="M96 230H134M86 266H122M100 302H124" {S(k,16)}/>'
            f'<path d="M140 316V282Q140 266 156 262L200 252L232 210Q240 200 254 200H316Q330 200 338 212L362 250Q384 256 384 276V316Z" fill="{k}"/>'
            f'<path d="M246 216H282V250H218Z M294 216H314Q322 216 326 224L342 250H294Z" fill="{a}"/>'
            + ''.join(f'<circle cx="{x}" cy="318" r="42" fill="{a}"/><circle cx="{x}" cy="318" r="32" fill="{k}"/><circle cx="{x}" cy="318" r="11" fill="{a}"/>' for x in (196, 330)))

def g_dsky(k, a):
    seg = ''.join(f'<rect x="{x}" y="170" width="34" height="54" rx="4" fill="none" {S(a,8)}/><line x1="{x}" y1="197" x2="{x+34}" y2="197" {S(a,8)}/>' for x in (180, 239, 298))
    keys = ''.join(f'<rect x="{166+c*49}" y="{262+r*50}" width="34" height="36" rx="8" fill="{k}" fill-opacity="{1 if (r,c)!=(1,3) else .45}"/>' for r in range(2) for c in range(4))
    return (f'<rect x="134" y="128" width="244" height="256" rx="32" {T(k)} {S(k,22)}/>'
            f'<rect x="162" y="156" width="188" height="82" rx="12" fill="{k}"/>' + seg + keys)

def g_bsb(k, a):
    stars = ''.join(f'<path d="{star(x, y, 20, 8.5, 5)}" fill="{k}" {S(k,4)}/>' for x, y in ((164, 168), (208, 140), (256, 128), (304, 140), (348, 168)))
    return record(k, a, 296, 104) + stars

def g_queen(k, a):
    return (record(k, a, 296, 104) +
            f'<path d="M190 176L200 116L232 148L256 104L280 148L312 116L322 176Z" fill="{k}" {S(k,10)}/>'
            f'<circle cx="256" cy="152" r="9" fill="{a}"/>')

def g_bess(k, a):
    ticks = 'M256 96V138M256 374V416M96 256H138M374 256H416'
    return (f'<circle cx="256" cy="256" r="146" fill="none" {S(k,14)} stroke-opacity=".6"/>'
            f'<path d="{ticks}" {S(k,20)}/>'
            f'<rect x="168" y="206" width="164" height="100" rx="18" {T(k,.22)} {S(k,22)}/>'
            f'<rect x="336" y="236" width="20" height="40" rx="6" fill="{k}"/>'
            f'<path d="M262 218L216 264H250L236 296L290 246H256L272 218Z" fill="{k}" {S(k,6)}/>')

def g_piano(k, a):
    keys = ''.join(f'<line x1="{x}" y1="250" x2="{x}" y2="354" {S(k,14)}/>' for x in (186, 256, 326))
    blk = ''.join(f'<rect x="{x}" y="166" width="40" height="104" rx="8" fill="{k}"/>' for x in (166, 236, 306))
    dots = ''.join(f'<circle cx="{x}" cy="316" r="14" fill="{k}"/>' for x in (151, 291))
    return f'<rect x="116" y="156" width="280" height="200" rx="28" {T(k)} {S(k,24)}/>' + keys + blk + dots

def g_cat(k, a):
    return (f'<path d="M186 196l-14-74 70 40M346 196l14-74-70 40" fill="{k}" fill-opacity=".25" {S(k,22)}/>'
            f'<ellipse cx="266" cy="262" rx="112" ry="100" {T(k,.25)} {S(k,22)}/>'
            f'<ellipse cx="226" cy="250" rx="14" ry="20" fill="{k}"/><ellipse cx="306" cy="250" rx="14" ry="20" fill="{k}"/>'
            f'<path d="M254 288h24l-12 14z" fill="{k}" {S(k,8)}/>'
            f'<path d="M132 298h-34M138 330h-50M150 362h-34" {S(k,18)}/>')

def g_d2r(k, a):
    chev = ''.join(f'<path d="M298 {y}L332 {y-34}L366 {y}" fill="none" {S(k,20)} stroke-opacity="{o}"/>' for y, o in ((196, 1), (246, .65), (296, .35)))
    return (f'<path d="M222 108L248 146V300H196V146Z" fill="{k}"/><line x1="222" y1="152" x2="222" y2="290" {S(a,7)}/>'
            f'<rect x="164" y="296" width="116" height="24" rx="10" fill="{k}"/>'
            f'<rect x="210" y="318" width="24" height="56" rx="6" fill="{k}"/><circle cx="222" cy="384" r="16" fill="{k}"/>' + chev)

def g_bridge(k, a):
    card = 'x="186" y="126" width="148" height="212" rx="22"'
    return (f'<rect {card} transform="rotate(-14 256 360)" {T(k,.22)} {S(k,20)}/>'
            f'<g transform="translate(24 10) rotate(10 256 360)"><rect {card} fill="{k}"/>'
            f'<g fill="{a}">{spade(260, 226, 1.05)}</g></g>')

def g_atomic(k, a):
    return (f'<path d="{star(256, 252, 172, 120, 12)}" fill="{k}" fill-opacity=".22"/>'
            f'<g fill="{k}"><circle cx="256" cy="180" r="38"/><rect x="218" y="216" width="76" height="20" rx="8"/>'
            f'<path d="M230 236C230 282 212 312 196 334H316C300 312 282 282 282 236Z"/><rect x="176" y="328" width="160" height="36" rx="14"/></g>')

def g_twist(k, a):
    out = ''
    for (x, y) in ((196, 196), (316, 196), (196, 316), (316, 316)):
        out += (f'<circle cx="{x}" cy="{y}" r="48" fill="{k}"/>' if (x, y) == (316, 316) else
                f'<circle cx="{x}" cy="{y}" r="46" {T(k,.22)} {S(k,16)}/>')
    return out + f'<circle cx="316" cy="316" r="68" fill="none" {S(k,8)} stroke-opacity=".55"/>'

def g_hockey(k, a):
    mallet = lambda y: f'<circle cx="256" cy="{y}" r="34" fill="{k}"/><circle cx="256" cy="{y}" r="15" fill="{a}"/><circle cx="256" cy="{y}" r="7" fill="{k}"/>'
    return (f'<rect x="150" y="112" width="212" height="288" rx="50" {T(k)} {S(k,20)}/>'
            f'<path d="M150 256H362" {S(k,10)} stroke-opacity=".6"/><circle cx="256" cy="256" r="34" fill="none" {S(k,10)} stroke-opacity=".6"/>'
            f'<path d="M222 112H290M222 400H290" {S(k,24)}/>' + mallet(176) + mallet(338) +
            f'<circle cx="306" cy="238" r="15" fill="{k}"/>')

def g_pong(k, a):
    return (f'<path d="M256 120v272" {S(k,12)} stroke-dasharray="20 22" stroke-opacity=".55"/>'
            f'<rect x="120" y="150" width="28" height="112" rx="14" fill="{k}"/><rect x="364" y="250" width="28" height="112" rx="14" fill="{k}"/>'
            f'<circle cx="302" cy="198" r="22" fill="{k}"/><path d="M276 214L214 252" {S(k,10)} stroke-opacity=".35"/>')

def g_dots(k, a):
    p = (156, 256, 356)
    lines = [((156,156),(256,156)),((256,156),(256,256)),((156,256),(256,256)),((156,156),(156,256)),
             ((256,256),(356,256)),((356,256),(356,356)),((256,356),(356,356)),((356,156),(356,256))]
    out = f'<rect x="156" y="156" width="100" height="100" {T(k,.35)}/>'
    out += ''.join(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" {S(k,18)}/>' for (x1, y1), (x2, y2) in lines)
    out += f'<line x1="256" y1="276" x2="256" y2="336" {S(k,12)} stroke-dasharray="2 22" stroke-opacity=".6"/>'
    return out + ''.join(f'<circle cx="{x}" cy="{y}" r="21" fill="{k}"/>' for x in p for y in p)

def g_scramble(k, a):
    W = 'M-32-22L-16 26L0-6L16 26L32-22'
    S_ = 'M24-16C18-30-26-30-26-10C-26 8 26 4 26 22C26 40-20 42-28 24'
    return (f'<g transform="translate(206 210) rotate(-10)"><rect x="-62" y="-62" width="124" height="124" rx="22" fill="{k}"/>'
            f'<path d="{W}" fill="none" {S(a,14)}/></g>'
            f'<g transform="translate(312 308) rotate(9)"><rect x="-62" y="-62" width="124" height="124" rx="22" {T(k,.25)} {S(k,18)}/>'
            f'<path d="{S_}" fill="none" {S(k,14)}/></g>')

def g_mandel(k, a):
    # The set's own silhouette: main cardioid, period-2 bulb, top/bottom bulbs and the antenna.
    S_, ox = 150, 256 + 0.86 * 150
    P = lambda x, y: f'{ox + x * S_:.1f},{256 - y * S_:.1f}'
    card = 'M' + ' L'.join(P(math.cos(t) / 2 - math.cos(2 * t) / 4, math.sin(t) / 2 - math.sin(2 * t) / 4)
                           for t in (i * 2 * math.pi / 120 for i in range(120))) + 'Z'
    disc = lambda x, y, r, o='': f'<circle cx="{ox + x * S_:.1f}" cy="{256 - y * S_:.1f}" r="{r * S_:.1f}" fill="{k}"{o}/>'
    halo = f'<circle cx="256" cy="256" r="176" {T(k,.12)}/>'
    return (halo + f'<path d="{card}" fill="{k}"/>' + disc(-1, 0, .262) + disc(-1.3107, 0, .0597) +
            disc(-0.1226, 0.7449, .104) + disc(-0.1226, -0.7449, .104) +
            f'<path d="M{P(-1.37, 0)} L{P(-1.96, 0)}" {S(k,12)}/>' + disc(-1.7549, 0, .028))

def g_chonky(k, a):
    # a short, very fat snake: thick curved body, big round head, cut-out eyes and cheeks
    body = 'M182 322C172 270 232 290 262 248'
    spots = ''.join(f'<circle cx="{x}" cy="{y}" r="12" fill="{a}" fill-opacity=".45"/>' for x, y in ((178, 334), (206, 294)))
    return ('<rect x="56" y="56" width="400" height="400" fill="none" stroke="none"/>'   # keeps the shadow filter from clipping the thick stroke
            f'<path d="{body}" fill="none" {S(k,150)}/>' + spots +
            f'<circle cx="300" cy="212" r="88" fill="{k}"/>'
            f'<circle cx="270" cy="194" r="23" fill="{a}"/><circle cx="330" cy="194" r="23" fill="{a}"/>'
            f'<circle cx="276" cy="190" r="10" fill="{k}"/><circle cx="336" cy="190" r="10" fill="{k}"/>'
            f'<ellipse cx="248" cy="238" rx="16" ry="10" fill="{a}" fill-opacity=".35"/><ellipse cx="352" cy="238" rx="16" ry="10" fill="{a}" fill-opacity=".35"/>')

def g_polyglot(k, a):
    # two speech bubbles in two alphabets: "A" in front, "Ž" behind
    back = ('M280 112H352A44 44 0 0 1 396 156V218A44 44 0 0 1 352 262H340L372 304L304 262H280'
            'A44 44 0 0 1 236 218V156A44 44 0 0 1 280 112Z')
    front = ('M166 196H266A50 50 0 0 1 316 246V326A50 50 0 0 1 266 376H210L150 418L162 376'
             'A50 50 0 0 1 116 326V246A50 50 0 0 1 166 196Z')
    return (f'<path d="{back}" {T(k,.28)} {S(k,20)}/>'
            f'<path d="M302 146H350L302 182H350M312 124L326 135L340 124" fill="none" {S(k,14)}/>'
            f'<path d="{front}" fill="{a}"/><path d="{front}" {T(k,.28)} {S(k,22)}/>'
            f'<path d="M174 346L216 232L258 346M188 308H244" fill="none" {S(k,24)}/>')

def g_saynothing(k, a):
    # a solid speech bubble with an empty-set sign cut out: lots of talk, nothing said
    bubble = ('M150 120H362A56 56 0 0 1 418 176V300A56 56 0 0 1 362 356H236L162 410L176 356H150'
              'A56 56 0 0 1 94 300V176A56 56 0 0 1 150 120Z')
    return (f'<path d="{bubble}" fill="{k}"/>'
            f'<circle cx="256" cy="238" r="62" fill="none" {S(a,24)}/>'
            f'<path d="M208 316L304 160" fill="none" {S(a,24)}/>')

def g_battisti(k, a):
    # a record under the sun ("La canzone del sole")
    sx, sy = 338, 172
    rays = ''.join(f'<line x1="{sx+60*math.cos(math.radians(t)):.0f}" y1="{sy+60*math.sin(math.radians(t)):.0f}" '
                   f'x2="{sx+80*math.cos(math.radians(t)):.0f}" y2="{sy+80*math.sin(math.radians(t)):.0f}" {S(k,16)}/>' for t in range(-180, 91, 45))
    rec = record(k, a, 296, 118).replace('cx="256"', 'cx="226"')
    return (rays + f'<circle cx="{sx}" cy="{sy}" r="44" {T(k,.3)} {S(k,18)}/>'
            f'<circle cx="226" cy="296" r="130" fill="{a}"/>' + rec)

def g_money(k, a):
    # a fat money bag with a dollar sign cut out: where all the money is
    top = 'M204 108Q256 128 308 108L284 156H228Z'
    body = ('M234 168C146 206 112 296 128 350C144 400 196 416 256 416C316 416 368 400 384 350'
            'C400 296 366 206 278 168Z')
    dollar = ('M300 264C292 246 276 238 256 238C232 238 214 250 214 272C214 294 236 300 256 304'
              'C278 308 300 316 300 340C300 360 280 372 256 372C232 372 214 362 208 344')
    return (f'<path d="{top}" fill="{k}"/><rect x="222" y="150" width="68" height="24" rx="10" fill="{k}"/>'
            f'<path d="{body}" fill="{k}"/>'
            f'<path d="{dollar}" fill="none" {S(a,24)} stroke-linecap="round"/>'
            f'<path d="M256 214V396" fill="none" {S(a,18)} stroke-linecap="round"/>')

def g_jukebox(k, a):
    # a classic arched jukebox: glass cabinet, bubble-tube arch, record in the dome, speaker grille
    body = 'M142 404V240C142 150 194 96 256 96C318 96 370 150 370 240V404Z'
    tube = 'M178 404V244C178 172 212 134 256 134C300 134 334 172 334 244V404'
    grille = ''.join(f'<line x1="{x}" y1="318" x2="{x}" y2="378" {S(k,14)}/>' for x in (222, 256, 290))
    return (f'<path d="{body}" {T(k,.2)} {S(k,22)}/>'
            f'<path d="{tube}" fill="none" {S(k,14)}/>'
            f'<circle cx="256" cy="226" r="56" fill="{k}"/>'
            f'<circle cx="256" cy="226" r="38" fill="none" stroke="{a}" stroke-opacity=".5" stroke-width="5"/>'
            f'<circle cx="256" cy="226" r="18" fill="{a}"/><circle cx="256" cy="226" r="6" fill="{k}"/>'
            + grille + f'<path d="M136 404H376" {S(k,22)}/>')

def g_aerosmith(k, a):
    # a record struck by a lightning bolt: hard rock
    bolt = 'M300 92L214 206H262L226 300L320 172H270L302 92Z'
    return (record(k, a, 300, 104) +
            f'<path d="{bolt}" fill="{k}" stroke="{a}" stroke-width="14" stroke-linejoin="round" paint-order="stroke"/>')

def g_genesis(k, a):
    # a record under three crossing stage lights
    lamps = ''.join(f'<path d="M{x-9} 120L{t-46} 300H{t+46}L{x+9} 120Z" {T(k,.2)}/>' for x, t in ((160, 214), (256, 256), (352, 298)))
    heads = ''.join(f'<rect x="{x-30}" y="96" width="60" height="32" rx="12" fill="{k}" transform="rotate({r} {x} 112)"/>' for x, r in ((160, -18), (256, 0), (352, 18)))
    return lamps + record(k, a, 306, 106) + heads

def g_trader(k, a):
    # three rising candlesticks with a trend arrow: a trading screen at a glance
    def candle(x, w1, w2, b1, b2, solid):
        wick = f'<path d="M{x} {w1}V{b1}M{x} {b2}V{w2}" {S(k,18)} stroke-linecap="round"/>'
        body = (f'<rect x="{x-34}" y="{b1}" width="68" height="{b2-b1}" rx="10" fill="{k}"/>' if solid else
                f'<rect x="{x-34}" y="{b1+9}" width="68" height="{b2-b1-18}" rx="8" {T(k,.25)} {S(k,18)}/>')
        return wick + body
    return (candle(162, 250, 402, 290, 372, False) + candle(256, 184, 352, 220, 318, True) + candle(350, 112, 286, 146, 250, True))

def g_ironlog(k, a):
    # a chunky dumbbell, tilted upwards: lifting, logged
    def side(x, d):
        return (f'<rect x="{x - 32}" y="146" width="64" height="220" rx="20" fill="{k}"/>'
                f'<rect x="{x + d*52 - 22}" y="190" width="44" height="132" rx="15" {T(k,.38)} {S(k,18)}/>')
    return ('<g transform="rotate(-24 256 256)">'
            f'<path d="M190 256H322" {S(k,34)}/>' + side(178, -1) + side(334, 1) + '</g>')

def g_nonogram(k, a):
    # a 3x3 nonogram: glass grid, filled cells, one crossed-out cell, clue bars on the left and top
    G, c = 196, 60                                   # grid origin and cell size
    pat = [(0, 0), (2, 0), (0, 1), (1, 1), (2, 1), (1, 2)]
    out = f'<rect x="{G}" y="{G}" width="{3*c}" height="{3*c}" rx="14" {T(k,.2)}/>'
    out += ''.join(f'<rect x="{G + x*c + 7}" y="{G + y*c + 7}" width="{c-14}" height="{c-14}" rx="8" fill="{k}"/>' for x, y in pat)
    out += f'<path d="M{G+2*c+18} {G+2*c+18}l24 24M{G+3*c-18} {G+2*c+18}l-24 24" {S(k,12)}/>'
    out += f'<path d="M{G+c} {G}V{G+3*c}M{G+2*c} {G}V{G+3*c}M{G} {G+c}H{G+3*c}M{G} {G+2*c}H{G+3*c}" {S(k,6)} stroke-opacity=".55"/>'
    out += f'<rect x="{G}" y="{G}" width="{3*c}" height="{3*c}" rx="14" fill="none" {S(k,18)}/>'
    # clues: row 1 "1 1", row 2 "3", row 3 "1"; columns "2", "2", "2"
    out += (f'<path d="M136 {G+30}h0M166 {G+30}h0M{G-60} {G+c+30}H{G-26}M166 {G+2*c+30}h0" {S(k,20)}/>'
            f'<path d="M{G+30} {G-60}V{G-26}M{G+c+30} {G-60}V{G-26}M{G+2*c+30} {G-60}V{G-26}" {S(k,20)}/>')
    return f'<g transform="translate(256 256) scale(1.1) translate(-260 -260)">{out}</g>'

def g_glowbox(k, a):
    # 3x3 light keys: the lit plus shape solid, the dark corners as glass, a glow ring around the middle key
    sz, gap = 84, 16
    o = 256 - (3 * sz + 2 * gap) / 2
    lit = {(1, 0), (0, 1), (1, 1), (2, 1), (1, 2)}
    out = f'<circle cx="256" cy="256" r="150" {T(k,.10)}/>'
    for x in range(3):
        for y in range(3):
            X, Y = o + x * (sz + gap), o + y * (sz + gap)
            if (x, y) in lit:
                out += f'<rect x="{X}" y="{Y}" width="{sz}" height="{sz}" rx="20" fill="{k}"/>'
            else:
                out += f'<rect x="{X+6}" y="{Y+6}" width="{sz-12}" height="{sz-12}" rx="16" {T(k,.22)} {S(k,10)}/>'
    c = o + sz + gap
    out += f'<rect x="{c+22}" y="{c+22}" width="{sz-44}" height="{sz-44}" rx="10" fill="{a}"/>'
    return out

def g_life(k, a):
    # a glider: live cells solid, dead cells as small glass dots
    sz, gap = 96, 18; o = 256 - (3 * sz + 2 * gap) / 2
    live = {(1, 0), (2, 1), (0, 2), (1, 2), (2, 2)}
    out = ''
    for y in range(3):
        for x in range(3):
            X, Y = o + x * (sz + gap), o + y * (sz + gap)
            if (x, y) in live:
                out += f'<rect x="{X:.0f}" y="{Y:.0f}" width="{sz}" height="{sz}" rx="26" fill="{k}"/>'
            else:
                out += f'<circle cx="{X + sz/2:.0f}" cy="{Y + sz/2:.0f}" r="20" {T(k,.2)}/>'
    return out

def g_ironcarbon(k, a):
    # a tiny Fe-C diagram: axes, liquidus V down to the eutectic C, austenite field as glass, A3/Acm V down to the eutectoid S
    X = lambda c: 142 + c * 35.6
    Y = lambda T: 384 - (T - 450) / 1150 * 250
    A, C, D, E, F = (X(0), Y(1536)), (X(4.3), Y(1147)), (X(6.69), Y(1560)), (X(2.06), Y(1147)), (X(6.69), Y(1147))
    G, S_, K = (X(0), Y(911)), (X(0.8), Y(723)), (X(6.69), Y(723))
    pt = lambda p: f'{p[0]:.0f} {p[1]:.0f}'
    return (f'<path d="M{pt(A)}L{pt(E)}L{pt(S_)}L{pt(G)}Z" {T(k,.3)}/>'
            f'<path d="M120 118V394H396" fill="none" {S(k,20)} stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M{pt(A)}L{pt(C)}L{pt(D)}M{pt(A)}L{pt(E)}H{F[0]:.0f}M{pt(G)}L{pt(S_)}L{pt(E)}M{pt(S_)}H{K[0]:.0f}" fill="none" {S(k,15)} stroke-linecap="round" stroke-linejoin="round"/>'
            f'<circle cx="{C[0]:.0f}" cy="{C[1]:.0f}" r="19" fill="{k}"/><circle cx="{C[0]:.0f}" cy="{C[1]:.0f}" r="7" fill="{a}"/>'
            f'<circle cx="{S_[0]:.0f}" cy="{S_[1]:.0f}" r="19" fill="{k}"/><circle cx="{S_[0]:.0f}" cy="{S_[1]:.0f}" r="7" fill="{a}"/>')

def g_plastic(k, a):
    # a polymer chain: zig-zag backbone of atoms, two side groups as glass, chain ends fading out as glass
    xs, ys = (116, 186, 256, 326, 396), (300, 212, 300, 212, 300)
    pts = ' '.join(f'{x},{y}' for x, y in zip(xs, ys))
    out = f'<polyline points="{pts}" fill="none" {S(k,24)} stroke-linecap="round" stroke-linejoin="round"/>'
    for sx, sy, ex, ey in ((186, 212, 186, 128), (326, 212, 326, 128), (256, 300, 256, 386)):
        out += f'<line x1="{sx}" y1="{sy}" x2="{ex}" y2="{ey}" {S(k,18)} stroke-linecap="round"/>'
        out += f'<circle cx="{ex}" cy="{ey}" r="30" fill="{a}"/><circle cx="{ex}" cy="{ey}" r="28" {T(k,.3)} {S(k,13)}/>'
    for i, (x, y) in enumerate(zip(xs, ys)):
        if i in (0, 4):
            out += f'<circle cx="{x}" cy="{y}" r="34" fill="{a}"/><circle cx="{x}" cy="{y}" r="32" {T(k,.3)} {S(k,15)}/>'
        else:
            out += f'<circle cx="{x}" cy="{y}" r="38" fill="{k}"/>'
    return out

def g_dogbone(k, a):
    # a tensile dog bone specimen, necking in the middle, pulled by two arrows
    bone = ('M120 186H180C198 186 198 226 216 226C236 226 242 242 256 242C270 242 276 226 296 226C314 226 314 186 332 186H392Q416 186 416 210V302Q416 326 392 326H332C314 326 314 286 296 286C276 286 270 270 256 270C242 270 236 286 216 286C198 286 198 326 180 326H120Q96 326 96 302V210Q96 186 120 186Z')
    arrows = 'M170 140H104M104 140L124 122M104 140L124 158M342 140H408M408 140L388 122M408 140L388 158'
    serr = ''.join(f'<path d="M{x} 214V298" {S(a,9)} stroke-opacity=".55"/>' for x in (124, 148, 364, 388))
    return (f'<path d="{bone}" fill="{k}"/>' + serr +
            f'<path d="M214 246V266M298 246V266" {S(a,8)}/>'
            f'<path d="{arrows}" fill="none" {S(k,20)}/>')

# slug, accent (same as the homepage card colour), glyph
def g_connect(k, a):
    # a slice of connect-four board whose full bottom row has dropped out below it (the row that drains)
    plate = f'<rect x="118" y="112" width="276" height="208" rx="36" {T(k,.22)} {S(k,18)}/>'
    xs, ys = (154, 222, 290, 358), (148, 216, 284)
    filled = {(1, 0), (0, 1), (1, 1), (3, 1), (0, 2), (1, 2), (2, 2), (3, 2)}
    out = plate
    for i, x in enumerate(xs):
        for j, y in enumerate(ys):
            out += (f'<circle cx="{x}" cy="{y}" r="26" fill="{k}"/>' if (i, j) in filled else
                    f'<circle cx="{x}" cy="{y}" r="21" fill="{a}"/>')
    for x in xs:  # the drained row, falling away
        out += f'<circle cx="{x}" cy="388" r="24" {T(k,.25)} {S(k,10)}/>'
    return out

def g_cas89(k, a):
    keys = ''.join(f'<rect x="{x}" y="{y}" width="30" height="24" rx="8" fill="{k}"/>' for y in (284, 324, 364) for x in (200, 241, 282))
    return (f'<rect x="168" y="104" width="176" height="304" rx="34" {T(k)} {S(k,22)}/>'
            f'<rect x="196" y="140" width="120" height="112" rx="12" fill="{k}"/>'
            f'<path d="M210 232C232 232 240 160 256 160S280 232 302 232" fill="none" {S(a,14)}/>'
            f'<path d="M210 196H302" {S(a,6)} stroke-opacity=".55"/>' + keys)

def g_fullsteam(k, a):
    # papyrus scroll with a hand-drawn dial and water below
    import math as m
    t = lambda r, d: (256 + r * m.cos(m.radians(d)), 272 + r * m.sin(m.radians(d)))
    ticks = ''.join('<line x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f" %s/>' % (*t(100, d), *t(80, d), S(a, 15)) for d in (180, 216, 252, 288, 324, 360))
    nx, ny = t(74, 306)
    return (f'<rect x="124" y="90" width="264" height="304" fill="{k}"/><rect x="94" y="62" width="324" height="56" rx="28" fill="{k}"/><rect x="94" y="366" width="324" height="56" rx="28" fill="{k}"/>'
            f'<path d="M126 90H386M126 394H386" {S(a,9)}/>' + ticks +
            f'<line x1="256" y1="272" x2="{nx:.1f}" y2="{ny:.1f}" {S(a,18)}/><circle cx="256" cy="272" r="22" fill="{a}"/>'
            f'<path d="M160 334l24 -16 24 16 24 -16 24 16 24 -16 24 16 24 -16 24 16" fill="none" {S(a,12)}/>')

def g_dizionario(k, a):
    """Dictionary with a letter A on the cover, shaking (shake for a word)."""
    book = (f'<rect x="166" y="126" width="180" height="256" rx="20" fill="{k}"/>'
            f'<path d="M196 126V344" stroke="{a}" stroke-width="10" fill="none"/>'
            f'<path d="M166 362a20 20 0 0 1 20-18H346" stroke="{a}" stroke-width="10" fill="none"/>'
            f'<path d="M224 300L270 178L316 300M241 260H299" stroke="{a}" stroke-width="22" fill="none"/>')
    waves = (f'<path d="M112 206Q92 256 112 306M400 206Q420 256 400 306" stroke="{k}" stroke-width="20" fill="none"/>')
    return f'<g transform="rotate(10 256 256)">{book}</g>{waves}'

def g_shinkansen(k, a):
    # bullet train nose running out of a low sun
    body = 'M76 218H252C330 218 388 262 428 306Q440 322 418 326H76Z'
    wins = ''.join(f'<rect x="{x}" y="244" width="30" height="26" rx="8" fill="{a}"/>' for x in (100, 146, 192))
    return (f'<circle cx="262" cy="222" r="112" {T(k,.24)}/>'
            f'<path d="{body}" fill="{k}" {S(k,10)}/>' + wins +
            f'<path d="M262 244H276C306 246 326 258 342 272H262Q250 272 250 260V256Q250 244 262 244Z" fill="{a}"/>'
            f'<path d="M76 296H388" {S(a,15)} fill="none" stroke-linecap="butt"/>'
            f'<path d="M96 368H416M150 402H362" {S(k,18)}/>')

def g_tictactoe(k, a):
    # 3x3 grid with a winning diagonal of X's and two O's
    grid = (f'<path d="M211 124V388M301 124V388M124 211H388M124 301H388" '
            f'fill="none" {S(k,14)} stroke-opacity=".46"/>')
    xs = ''.join(f'<path d="M{cx-22} {cy-22}L{cx+22} {cy+22}M{cx+22} {cy-22}L{cx-22} {cy+22}" fill="none" {S(k,20)}/>'
                 for cx, cy in ((166, 166), (256, 256), (346, 346)))
    os_ = ''.join(f'<circle cx="{cx}" cy="{cy}" r="23" fill="none" {S(k,18)}/>'
                  for cx, cy in ((346, 166), (166, 346)))
    return grid + xs + os_

def g_frostfire(k, a):
    # One filled silhouette: nose-up starship with a missile pod hung under each wing
    # on a narrow pylon, so the pods stay part of the shape at 48 px. Glass frost
    # shards flank the nose; a glass flame sits under the tail. Canopy is a cut-out.
    ice = (f'<path d="M206 156L150 214L214 196Z" {T(k, .3)} {S(k, 16)}/>'
           f'<path d="M306 156L362 214L298 196Z" {T(k, .3)} {S(k, 16)}/>')
    ship = (
        'M256 104L310 180L412 272L380 308'
        'L348 314L364 332L364 400L300 400L300 332L316 314'
        'L292 306L276 352L256 380'
        'L236 352L220 306L196 314L212 332L212 400L148 400L148 332L164 314'
        'L132 308L100 272L202 180Z'
    )
    flame = f'<path d="M228 376L256 436L284 376Z" {T(k, .34)} {S(k, 16)}/>'
    canopy = f'<ellipse cx="256" cy="228" rx="22" ry="42" fill="{a}"/>'
    return ice + f'<path d="{ship}" fill="{k}"/>' + flame + canopy

def g_teleretro(k, a):
    """Old TV with rabbit ears, a teletext page on screen (cut-out bars and blocks)."""
    bars = (f'<rect x="170" y="196" width="128" height="22" rx="6" fill="{a}"/>'
            f'<rect x="170" y="236" width="92" height="16" rx="6" fill="{a}"/><rect x="274" y="236" width="40" height="16" rx="6" fill="{a}"/>'
            f'<rect x="170" y="266" width="144" height="16" rx="6" fill="{a}"/>'
            f'<rect x="170" y="296" width="64" height="16" rx="6" fill="{a}"/><rect x="246" y="296" width="68" height="16" rx="6" fill="{a}"/>')
    return (f'<path d="M206 150L162 92M306 150L350 92" fill="none" {S(k,18)}/><circle cx="162" cy="92" r="14" fill="{k}"/><circle cx="350" cy="92" r="14" fill="{k}"/>'
            f'<rect x="100" y="150" width="312" height="220" rx="36" {T(k)} {S(k,22)}/>'
            f'<rect x="146" y="178" width="192" height="160" rx="22" fill="{k}"/>' + bars +
            f'<circle cx="374" cy="204" r="13" fill="{k}"/><circle cx="374" cy="244" r="13" fill="{k}"/>'
            f'<path d="M362 290H386M362 316H386" {S(k,12)}/>'
            f'<path d="M160 372L146 404M352 372L366 404" {S(k,20)}/>')

def g_dragons_mine(k, a):
    """Symmetrical horned dragon head guarding a faceted gold nugget."""
    horns = (f'<path d="M188 182C150 156 132 126 140 98C166 112 192 126 218 158Z" fill="{k}"/>'
             f'<path d="M324 182C362 156 380 126 372 98C346 112 320 126 294 158Z" fill="{k}"/>')
    crest = (f'<path d="M148 242L108 214L138 286Z" {T(k, .35)} {S(k, 14)}/>'
             f'<path d="M364 242L404 214L374 286Z" {T(k, .35)} {S(k, 14)}/>')
    head = (
        'M256 144L318 172L356 238L332 316L294 344L256 328L218 344L180 316L156 238L194 172Z'
    )
    eyes = (f'<path d="M188 228L238 244L216 266Z" fill="{a}"/>'
            f'<path d="M324 228L274 244L296 266Z" fill="{a}"/>')
    nostrils = (f'<circle cx="234" cy="296" r="10" fill="{a}"/>'
                f'<circle cx="278" cy="296" r="10" fill="{a}"/>')
    nugget = f'<path d="M256 346L296 382L256 418L216 382Z" {T(k, .38)} {S(k, 16)}/>'
    return horns + crest + f'<path d="{head}" fill="{k}"/>' + eyes + nostrils + nugget

def g_cubedojo(k, a):
    # a corner-on cube with its top layer mid-twist: solid top, two glass sides cut 3x3
    import math as m
    c = .866; u = 65
    def P(x, y, z, t=0):
        x -= 1.5; z -= 1.5; q = m.radians(t); X, Z = x * m.cos(q) + z * m.sin(q), -x * m.sin(q) + z * m.cos(q)
        return f'{256 + (X - Z) * c * u:.1f} {258 + ((X + Z) * .5 + y - 1.5) * u:.1f}'
    def tile(f, fill, g=.07):
        return f'<path {fill} stroke-width="9" stroke-linejoin="round" d="M{f(g*2,g*2)}L{f(1-g*2,g*2)}L{f(1-g*2,1-g*2)}L{f(g*2,1-g*2)}Z"/>'
    ink, gl, gr = f'fill="{k}" stroke="{k}"', 'fill="#fff" stroke="#fff" opacity=".62"', 'fill="#fff" stroke="#fff" opacity=".36"'
    out = ''
    for i in range(3):
        for r in (1, 2):
            out += tile(lambda s, t: P(i + s, r + t + .06, 3), gl) + tile(lambda s, t: P(3, r + t + .06, 3 - i - s), gr)
    T0 = 24
    for i in range(3):
        out += tile(lambda s, t: P(i + s, t - .06, 3, T0), gl) + tile(lambda s, t: P(3, t - .06, 3 - i - s, T0), gr)
        for j in range(3):
            out += tile(lambda s, t: P(i + s, -.06, j + t, T0), ink)
    return out

def g_imageenary(k, a):
    # the family face of the drawings: tall joined eyes looking sideways, wild hair strands and a big grin
    hair = ''.join(f'<path d="M256 150C{256+sx*60} {40+i*14} {256+sx*(150+i*8)} {70+i*26} {256+sx*(168-i*14)} {196+i*34}" fill="none" {S(k, 20)} stroke-linecap="round"/>' for sx in (-1, 1) for i in range(3))
    return (hair + f'<ellipse cx="212" cy="246" rx="50" ry="92" fill="{k}"/><ellipse cx="304" cy="238" rx="50" ry="92" fill="{k}"/>'
            f'<path d="M258 180V306" {S(a, 12)} stroke-linecap="round"/>'
            f'<rect x="222" y="206" width="26" height="82" rx="13" fill="{a}"/><rect x="314" y="198" width="26" height="82" rx="13" fill="{a}"/>'
            f'<path d="M158 354C200 382 312 382 354 350C346 420 300 442 256 442C212 442 168 420 158 354Z" fill="{k}"/>')

def g_imagynary(k, a):
    # Lampy's iconic silhouette: pointy hat with lightning bolt cut-out, floating puffs & cute face
    puffs = (f'<circle cx="248" cy="116" r="22" fill="{k}" opacity=".9"/>'
             f'<circle cx="268" cy="78" r="15" {T(.42)}/>')
    hat = f'<path d="M138 308Q176 230 232 146H276Q332 230 374 308Q256 332 138 308Z" fill="{k}"/>'
    bolt = f'<path d="M274 176L212 246H258L222 302L302 228H256Z" fill="{a}"/>'
    body = f'<ellipse cx="256" cy="364" rx="100" ry="62" {T(.38)}/><ellipse cx="256" cy="364" rx="100" ry="62" fill="none" {S(k, 20)}/>'
    eyes = (f'<ellipse cx="226" cy="356" rx="16" ry="24" fill="{k}"/>'
            f'<ellipse cx="286" cy="356" rx="16" ry="24" fill="{k}"/>'
            f'<path d="M236 392Q256 410 276 392" fill="none" {S(k, 14)}/>')
    return puffs + hat + bolt + body + eyes

def g_kawaii(k, a):   # a cat face with big sparkly eyes
    eye = lambda x: f'<ellipse cx="{x}" cy="272" rx="25" ry="33" fill="{a}"/><circle cx="{x-9}" cy="258" r="10" fill="{k}"/><circle cx="{x+8}" cy="286" r="5" fill="{k}"/>'
    return (f'<path d="M126 262C122 200 128 140 142 116Q150 104 164 112L216 146Q256 138 296 146L348 112Q362 104 370 116C384 140 390 200 386 262C382 344 326 388 256 388S130 344 126 262Z" fill="{k}"/>'
            + eye(196) + eye(316) +
            f'<path d="M232 318Q244 332 256 318Q268 332 280 318" fill="none" {S(a,13)}/>'
            f'<ellipse cx="162" cy="322" rx="20" ry="12" fill="{a}" fill-opacity=".45"/><ellipse cx="350" cy="322" rx="20" ry="12" fill="{a}" fill-opacity=".45"/>')

def g_raceboat(k, a):                       # Race to the Plane: a plane with hedgehog spikes along its back
    n = 7; sp = 'M160 268 ' + ' '.join(f'L{168 + i * 27} {196 + abs(i - 3) * 6} L{190 + i * 27} 262' for i in range(n))
    return (f'<g transform="rotate(-14 256 256)"><path d="{sp} L352 290 H160 Z" fill="{k}" stroke="{k}" stroke-width="9" stroke-linejoin="round"/>'
            f'<path d="M96 178 H132 L176 258 H352 Q420 262 432 298 Q420 332 352 334 H164 Q124 328 112 262 Z" fill="{k}" stroke="{k}" stroke-width="12" stroke-linejoin="round"/>'
            f'<path d="M236 300 H308 L226 414 H188 Z" fill="{k}" stroke="{a}" stroke-width="13" stroke-linejoin="round"/>'
            f'<path d="M108 268 H158 L112 312 H86 Z" fill="{k}" stroke="{a}" stroke-width="10" stroke-linejoin="round"/>'
            + ''.join(f'<circle cx="{x}" cy="284" r="10" fill="{a}"/>' for x in (200, 236, 272, 308)) + f'<path d="M352 270 H376 Q396 274 402 288 H352 Z" fill="{a}"/></g>')

def g_toppe(k, a):   # a flat rounded patch with a heart, tilted
    return (f'<g transform="rotate(-8 256 256)"><rect x="121" y="121" width="270" height="270" rx="74" fill="{k}"/>'
            f'<path transform="translate(156 157) scale(5)" d="M20 34C6 24 4 17 4 13.5a8.5 8.5 0 0 1 16-3.6a8.5 8.5 0 0 1 16 3.6C36 17 34 24 20 34z" '
            f'fill="{a}" stroke="{a}" stroke-width="2.4" stroke-linejoin="round"/></g>')

def g_spl(k, a):
    # sound level meter: a dial with ticks and a needle swung into the loud side
    pol = lambda r, d: (256 + r * math.sin(math.radians(d)), 322 - r * math.cos(math.radians(d)))
    P = lambda r, d: '%.1f %.1f' % pol(r, d)
    ticks = ''.join(f'<path d="M{P(160, d)}L{P(124, d)}" {S(k, 18)}/>' for d in (-80, -40, 0, 40, 80))
    return (f'<path d="M{P(160, -80)}A160 160 0 0 1 {P(160, 80)}" fill="none" {S(k, 24)}/>{ticks}'
            f'<path d="M256 322L{P(128, 58)}" {S(k, 24)}/><circle cx="256" cy="322" r="40" fill="{k}"/><circle cx="256" cy="322" r="14" fill="{a}"/>')

def g_antikythera(k, a):
    teeth = ''.join(f'<rect x="239" y="74" width="34" height="55" rx="7" transform="rotate({i*22.5} 256 256)" fill="{k}"/>' for i in range(16))
    return teeth + f'<circle cx="256" cy="256" r="139" fill="none" stroke="{k}" stroke-width="36"/><path d="M179 291 L256 256 295 164" fill="none" stroke="{k}" stroke-width="25" stroke-linecap="round"/><circle cx="256" cy="256" r="30" fill="{k}"/>'

def g_triozoo(k, a):   # Trio Zoo: the cat from the cards, in its striped pattern
    cat = 'M50 27C57 25 63 26 68 29L82 11C86 7 91 9 91 15L92 49C95 74 77 91 50 91C23 91 5 74 8 49L9 15C9 9 14 7 18 11L32 29C37 26 43 25 50 27Z'
    bars = ''.join(f'<rect x="{x}" y="0" width="7.5" height="100" fill="{k}"/>' for x in (1.5, 16.5, 31.5, 46.5, 61.5, 76.5, 91.5))
    feat = lambda c, w: (f'<g fill="{c}" stroke="{c}" stroke-width="{w}"><circle cx="31" cy="54" r="6.5"/><circle cx="69" cy="54" r="6.5"/><path d="M43 65H57L50 73Z"/></g>')
    return (f'<g transform="translate(82 88) scale(3.48)"><clipPath id="zc"><path d="{cat}"/></clipPath><path d="{cat}" fill="{a}"/><g clip-path="url(#zc)">{bars}</g>'
            f'<path d="{cat}" fill="none" stroke="{k}" stroke-width="7"/>{feat(a, 12)}{feat(k, 2)}</g>')

def g_smalltalk(k, a):
    return (f'<path d="M235 320Q398 326 362 180C451 231 431 332 370 356L381 401L310 372Q257 372 235 320" fill="{k}"/>'
            f'<path d="M130 282C49 222 109 103 224 103C378 103 398 306 203 306L118 350Z" fill="{k}"/>'
            + ''.join(f'<ellipse cx="{x}" cy="203" rx="16" ry="32" fill="{a}"/>' for x in (200,255)))

def g_smalltalk2(k, a):   # Small Talk Killer 2: a speech bubble sliced in two
    b = 'M150 138H362A44 44 0 0 1 406 182V282A44 44 0 0 1 362 326H246L172 392V326H150A44 44 0 0 1 106 282V182A44 44 0 0 1 150 138Z'
    return ('<clipPath id="s1"><path d="M0 0H512V148L0 318Z"/></clipPath><clipPath id="s2"><path d="M0 318L512 148V512H0Z"/></clipPath>'
            f'<g transform="translate(-14 -22)"><path d="{b}" fill="{k}" clip-path="url(#s1)"/></g>'
            f'<g transform="translate(12 18)"><path d="{b}" fill="{k}" clip-path="url(#s2)"/></g>')

def g_quickqr(k, a):
    eye = lambda x, y: f'<rect x="{x}" y="{y}" width="96" height="96" rx="20" fill="none" {S(k, 26)}/><rect x="{x+30}" y="{y+30}" width="36" height="36" rx="8" fill="{k}"/>'
    return (eye(142, 142) + eye(274, 142) + eye(142, 274)
            + f'<circle cx="290" cy="290" r="27" fill="{k}"/><circle cx="354" cy="290" r="27" fill="#fff"/><circle cx="290" cy="354" r="27" fill="#fff"/><circle cx="354" cy="354" r="27" fill="{k}"/>')

def g_orangeplate(k, a):   # the ADR plate itself: 33 over a split plate
    d3 = 'M{x} {t}q2-15 19-15q20 0 20 19q0 17-20 17q22 0 22 20q0 20-22 20q-18 0-20-15'
    return (f'<rect x="92" y="136" width="328" height="240" rx="30" {T(k,.3)} {S(k,22)}/><path d="M92 268H420" {S(k,18)}/>'
            f'<g fill="none" {S(k,15)} stroke-linecap="round" stroke-linejoin="round"><path d="{d3.format(x=204, t=180)}"/><path d="{d3.format(x=268, t=180)}"/></g>'
            f'<g fill="{k}">' + ''.join(f'<rect x="{x}" y="298" width="40" height="46" rx="9"/>' for x in (138, 202, 266, 330)) + '</g>')

def g_gotthard(k, a):   # mountain, tunnel mouth, queue lights
    return (f'<path d="M84 356L218 142q16-24 34 0l42 64 22-30q14-18 28 2L432 356Z" fill="{k}" stroke="{k}" stroke-width="18" stroke-linejoin="round"/>'
            f'<path d="M176 366v-54a80 80 0 0 1 160 0v54Z" fill="{a}"/>'
            f'<path d="M256 272v18M256 312v20" {S(k, 14)} stroke-linecap="round"/><circle cx="216" cy="342" r="13" fill="{k}"/><circle cx="296" cy="342" r="13" fill="{k}"/>')

def g_hashloom(k, a):   # three threads over and under three: a bit of cloth
    v = lambda x, y, h: f'<rect x="{x}" y="{y}" width="58" height="{h}" rx="12" fill="{k}"/>'
    h = lambda x, y, w: f'<rect x="{x}" y="{y}" width="{w}" height="58" rx="12" fill="#fff" fill-opacity=".5"/>'
    # rows and columns at 141, 227, 313; solid = blue thread on top, glass = cross thread on top
    return (v(141, 112, 104) + v(141, 296, 104) + v(227, 112, 18) + v(227, 210, 92) + v(227, 382, 18) + v(313, 112, 104) + v(313, 296, 104)
            + h(112, 141, 18) + h(210, 141, 92) + h(382, 141, 18) + h(112, 227, 104) + h(296, 227, 104) + h(112, 313, 18) + h(210, 313, 92) + h(382, 313, 18))

def g_duegemelli(k, a):   # one house, two halves: a home and a stack of notes
    return (f'<path d="M244 118L108 238q-10 9-10 22v94a24 24 0 0 0 24 24H244Z" fill="{k}"/><rect x="152" y="268" width="50" height="50" rx="8" fill="{a}"/>'
            f'<path d="M280 134L396 236q6 6 6 14H280Z" {T(k, .35)} {S(k, 18)} stroke-linejoin="round"/>'
            + ''.join(f'<rect x="272" y="{y}" width="140" height="32" rx="9" fill="{k}"/><circle cx="342" cy="{y+16}" r="8" fill="{a}"/>' for y in (270, 308, 346)))

def g_felicita(k, a):   # the happiness machine: a smiling dome boat throwing rays
    import math
    rays = ''.join(f'<path d="M{232+math.cos(t)*152:.0f} {262-math.sin(t)*152:.0f}L{232+math.cos(t)*190:.0f} {262-math.sin(t)*190:.0f}" {S(k, 20)} stroke-linecap="round"/>' for t in (math.radians(d) for d in (32, 61, 90, 119, 148)))
    return (rays + f'<path d="M116 270A116 116 0 0 1 348 270Z" {T(.42)}/><path d="M116 270A116 116 0 0 1 348 270" fill="none" {S(k, 20)} stroke-linecap="round"/>'
            f'<path d="M84 270H336Q398 262 432 176Q436 300 384 350Q362 370 330 370H142Q84 370 84 300Z" fill="{k}"/>'
            f'<rect x="136" y="384" width="76" height="40" rx="14" fill="{k}"/><rect x="268" y="384" width="76" height="40" rx="14" fill="{k}"/>'
            f'<path d="M176 308Q232 356 288 308" fill="none" {S(a, 20)} stroke-linecap="round"/>')
def g_library(k, a):   # a sea star rising out of an open book
    arms = ''.join(f'<path d="M256 196L{256 + 84 * math.cos(math.radians(d)):.1f} {196 + 84 * math.sin(math.radians(d)):.1f}" {S(k, 46)}/>' for d in (-90, -18, 54, 126, 198))
    dots = ''.join(f'<circle cx="{256 + r * math.cos(math.radians(d)):.1f}" cy="{196 + r * math.sin(math.radians(d)):.1f}" r="7" fill="{a}"/>' for d in (-90, -18, 54, 126, 198) for r in (36, 66))
    return (f'<path d="M256 372C222 338 168 326 104 330V226C130 224 152 226 172 232M256 372C290 338 344 326 408 330V226C382 224 360 226 340 232" {T(k)} {S(k, 22)}/>'
            f'<path d="M256 372V330" {S(k, 22)}/>{arms}<circle cx="256" cy="196" r="34" fill="{k}"/>{dots}<circle cx="256" cy="196" r="8" fill="{a}"/>')

def g_sofias_red_dress(k, a):
    # a girl in a flared striped dress, two cut shapes floating beside her
    stripes = ''.join(f'<path d="M{256-w} {y}Q256 {y+22} {256+w} {y}" fill="none" stroke="{a}" stroke-width="{s}" stroke-linecap="butt"/>' for y, w, s in ((262, 50, 13), (298, 80, 15), (336, 112, 16)))
    return (f'<path d="M84 190L150 116L138 236Z" {T(k, .28)}/><path d="M374 120L430 168L398 250L362 196Z" {T(k, .28)}/>'
            f'<path d="M232 366V424M280 366V424" fill="none" {S(k, 20)}/>'
            f'<path d="M204 196H308L290 244L384 366Q352 384 320 368Q288 386 256 370Q224 386 192 368Q160 384 128 366L222 244Z" fill="{k}"/>{stripes}'
            f'<path d="M196 184V128C196 54 316 54 316 128V184Z" fill="{k}"/>'
            f'<path d="M222 122H290V140C290 166 272 180 256 180C240 180 222 166 222 140Z" fill="{a}"/><circle cx="241" cy="141" r="8" fill="{k}"/><circle cx="271" cy="141" r="8" fill="{k}"/>')

def g_patricias_tree(k, a):
    # pen-drawn tree: a crown of little ovals on a flared trunk with a hollow
    leaves = [(256,118,0),(206,128,-14),(306,128,14),(158,154,-26),(354,154,26),(232,168,-6),(282,168,8),(184,188,-14),(332,188,14),(136,202,-16),(376,202,16),(256,214,0),(210,226,-8),(302,226,8),(164,238,-10),(348,238,10)]
    crown = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="29" ry="38" transform="rotate({r} {x} {y})" fill="{k}" stroke="{a}" stroke-width="9"/>' for x, y, r in leaves)
    return (f'<path d="M216 232H296C298 310 318 372 392 410H120C194 372 214 310 216 232Z" fill="{k}"/>'
            f'<ellipse cx="256" cy="316" rx="15" ry="25" fill="{a}"/><path d="M204 410C214 372 298 372 308 410Z" fill="{a}"/>{crown}')

def g_pizzadisastro(k, a):   # a slice that looks back: crust, two eyes, two square teeth
    return (f'<path d="M116 176L256 432L396 176Z" {T(.42)} {S(k, 22)} stroke-linejoin="round"/>'
            f'<path d="M110 172Q256 104 402 172" fill="none" {S(k, 54)} stroke-linecap="round"/>'
            f'<circle cx="212" cy="226" r="34" fill="{k}"/><circle cx="300" cy="226" r="34" fill="{k}"/><circle cx="220" cy="232" r="15" fill="{a}"/><circle cx="292" cy="232" r="15" fill="{a}"/>'
            f'<path d="M210 292Q256 324 302 292" fill="none" {S(k, 18)} stroke-linecap="round"/><path d="M229 302h20v26h-20zM263 302h20v26h-20z" fill="{k}"/>')

def g_acquamagica(k, a):   # a watering can pouring one magic drop on a sprout
    return (f'<path d="M150 214C150 130 290 130 290 214" fill="none" {S(k, 24)} stroke-linecap="round"/>'
            f'<path d="M134 214H306L318 352Q318 374 296 374H144Q122 374 122 352Z" fill="{k}"/>'
            f'<path d="M308 316L376 204" {S(k, 28)} stroke-linecap="round"/><path d="M346 178L418 222" {S(k, 28)} stroke-linecap="round"/>'
            f'<path d="M398 262C420 292 430 306 430 322A32 32 0 0 1 366 322C366 306 376 292 398 262Z" {T(k, .42)} {S(k, 14)} stroke-linejoin="round" transform="translate(-6 0)"/>'
            f'<path d="{star(220, 292, 54, 21, 4)}" fill="{a}"/>')

def g_katy(k, a):   # Katy's straw hat with the flower, over two closed eyes
    import math
    pet = ''.join(f'<ellipse cx="{150+math.cos(t)*30:.0f}" cy="{236+math.sin(t)*30:.0f}" rx="21" ry="15" transform="rotate({math.degrees(t):.0f} {150+math.cos(t)*30:.0f} {236+math.sin(t)*30:.0f})" fill="{k}" stroke="{a}" stroke-width="5"/>' for t in (math.radians(d) for d in range(0, 360, 60)))
    return (f'<path d="M150 250L150 296Q160 404 256 420Q352 404 362 296L362 250Z" {T(.42)}/><path d="M152 292Q162 404 256 420Q350 404 360 292" fill="none" {S(k, 18)} stroke-linecap="round"/>'
            f'<path d="M160 262Q150 120 208 108Q240 104 256 134Q276 98 314 110Q362 126 352 262Z" fill="{k}"/><ellipse cx="256" cy="262" rx="174" ry="27" fill="{k}"/>'
            f'<path d="M178 330Q204 312 230 330M282 330Q308 312 334 330" fill="none" {S(k, 17)} stroke-linecap="round"/><path d="M232 374Q256 392 280 374" fill="none" {S(k, 15)} stroke-linecap="round"/>'
            + pet + f'<circle cx="150" cy="236" r="15" fill="{a}"/>')

APPS = [
    ('library-of-seastar/katy-nel-mondo-del-pericolo', '#1f86d8', g_katy),
    ('library-of-seastar/acqua-magica', '#1c86d8', g_acquamagica),
    ('library-of-seastar/pizza-disastro', '#8a74f0', g_pizzadisastro),
    ('library-of-seastar/macchina-della-felicita', '#d3222a', g_felicita),
    ('due-gemelli', '#ffc629', g_duegemelli),
    ('hash-loom', '#6478f5', g_hashloom),
    ('gotthard-queue', '#d62f33', g_gotthard),
    ('orange-plate', '#ff7d14', g_orangeplate),
    ('quick-qr', '#f0bd5e', g_quickqr),
    ('small-talk-killer-2', '#ffd400', g_smalltalk2),
    ('small-talk-killer', '#ff6028', g_smalltalk),
    ('antikythera', '#167975', g_antikythera),
    ('spl-meter', '#0e8c99', g_spl),
    ('imagynary', '#7c3aed', g_imagynary),
    ('imageenary', '#3fae2e', g_imageenary),
    ('cube-dojo', '#0fa958', g_cubedojo),
    ('game-of-life', '#ff7a59', g_life),
    ('glowbox', '#f07a1a', g_glowbox),
    ('matrix-message', '#00ff41', g_matrix), ('swatch', '#ff7a9c', g_swatch),
    ('wire-regions', '#ffd400', g_regions), ('wire-atlas', '#ffd400', g_globe),
    ('number-suika', '#ffb74d', g_suika), ('fruit-2048', '#8fdc8f', g_fruit),
    ('personality-monsters', '#b06bff', g_monster), ('squishtris', '#ff5aa5', g_squish),
    ('accurate-horoscope', '#e2b866', g_ball), ('rally-havoc', '#ff7a00', g_rally),
    ('apollo-agc', '#6dff8e', g_dsky), ('jukebox/backstreet-boys', '#4f8bff', g_bsb),
    ('jukebox/queen', '#ffd23f', g_queen), ('call-of-bess', '#7bd88f', g_bess),
    ('piano-chords', '#a8322d', g_piano), ('whisker-rush', '#ff8a3d', g_cat),
    ('d2r-leveling-guide', '#c8a85a', g_d2r), ('bridge-school', '#d6ae58', g_bridge),
    ('atomic-chess', '#ffb347', g_atomic), ('finger-twist', '#ffe14a', g_twist),
    ('neon-ice-hockey', '#3ef2ff', g_hockey), ('neon-pong-duo', '#ff4fd8', g_pong),
    ('dots-and-lines', '#b6ff4a', g_dots), ('word-scramble-fun', '#03a9f4', g_scramble),
    ('mandelbrot-explorer', '#1fd1b9', g_mandel), ('chonky-snake', '#5cc93a', g_chonky),
    ('polyglot-dictionary', '#ff6b4a', g_polyglot), ('say-nothing-generator', '#3b4cca', g_saynothing),
    ('jukebox/lucio-battisti', '#e8692a', g_battisti), ('where-is-all-the-money', '#1f9d5c', g_money),
    ('jukebox', '#d7263d', g_jukebox), ('jukebox/aerosmith', '#5d6f8c', g_aerosmith),
    ('jukebox/genesis', '#8e6be8', g_genesis),
    ('stock-trader-screensaver', '#13a86a', g_trader), ('iron-log', '#4c7dd8', g_ironlog),
    ('nonogram-studio', '#6a4cff', g_nonogram),
    ('infinite-4-in-a-row', '#f2385a', g_connect),
    ('atlas-of-plastic', '#14b8a6', g_plastic),
    ('iron-carbon', '#e0582c', g_ironcarbon),
    ('cas-89', '#64748b', g_cas89),
    ('dog-bone-lab', '#f2b705', g_dogbone),
    ('full-steam', '#a8552f', g_fullsteam),
    ('dizionario-ai', '#3f82b3', g_dizionario),
    ('golden-shinkansen', '#e8912a', g_shinkansen),
    ('tic-tac-toe', '#20a496', g_tictactoe),
    ('frostfire', '#e5302c', g_frostfire),
    ('race-to-the-boat', '#1f74c4', g_raceboat),
    ('teleretro', '#2b4fd6', g_teleretro),
    ('dragons-mine', '#e85d2a', g_dragons_mine),
    ('kawaii-maker', '#ff6f91', g_kawaii),
    ('toppe', '#b3243f', g_toppe),
    ('trio-zoo', '#2aa86f', g_triozoo),
    ('library-of-seastar', '#0e8fa8', g_library),
    ('library-of-seastar/patricias-tree', '#f0641c', g_patricias_tree),
    ('library-of-seastar/sofias-red-dress', '#c4222a', g_sofias_red_dress),
]

def build_svg(accent, glyph, rounded=True, coin=True):
    top, bottom, mid, ink = palette(accent)
    rx = 112 if rounded else 0
    clip = f'<clipPath id="c"><rect width="512" height="512" rx="{rx}"/></clipPath>'
    defs = (f'<defs>{clip}<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{top}"/><stop offset="1" stop-color="{bottom}"/></linearGradient>'
            f'<linearGradient id="coin" x1="0" x2="1"><stop offset="0" stop-color="{CYAN}"/><stop offset="1" stop-color="{PINK}"/></linearGradient>'
            f'<filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#000" flood-opacity=".25"/></filter></defs>')
    body = (f'<g clip-path="url(#c)"><rect width="512" height="512" fill="url(#bg)"/>'
            f'<path d="M0 0H512V176C384 232 140 150 0 232Z" fill="#fff" fill-opacity=".10"/></g>'
            f'<g filter="url(#sh)" stroke-linecap="round" stroke-linejoin="round">{glyph(ink, mid)}</g>')
    if coin:
        body += f'<circle cx="436" cy="436" r="22" fill="{ARCADE_BG}"/><circle cx="436" cy="436" r="10" fill="url(#coin)"/>'
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{defs}{body}</svg>\n'

def png(svg_path, size, out):
    subprocess.run(['rsvg-convert', '-w', str(size), '-h', str(size), svg_path, '-o', out], check=True)

NO_PWA = {'call-of-bess'}   # desktop-only, no manifest: gets icon.svg + apple-touch-icon.png only

def make(slug, accent, glyph, out_root=ROOT):
    app = os.path.join(out_root, slug); os.makedirs(app, exist_ok=True)
    tiles = os.path.join(out_root, 'icons'); os.makedirs(tiles, exist_ok=True)
    tmp = os.path.join(tiles, f".{slug.replace('/', '-')}-tmp.svg")
    os.makedirs(os.path.dirname(os.path.join(tiles, f'{slug}.svg')), exist_ok=True)   # nested slugs, e.g. jukebox/queen
    icon = os.path.join(app, 'icon.svg')
    open(icon, 'w').write(build_svg(accent, glyph))                                  # favicon + "any" icons
    png(icon, 192, os.path.join(app, 'icon-192.png')); png(icon, 512, os.path.join(app, 'icon-512.png'))
    open(tmp, 'w').write(build_svg(accent, glyph, rounded=False, coin=False))        # Android maskable
    png(tmp, 512, os.path.join(app, 'icon-maskable-512.png'))
    open(tmp, 'w').write(build_svg(accent, glyph, rounded=False, coin=True))         # iOS rounds it itself
    png(tmp, 180, os.path.join(app, 'apple-touch-icon.png'))
    os.replace(tmp, os.path.join(tiles, f'{slug}.svg'))                              # homepage tile (CSS rounds it)
    if slug in NO_PWA:
        for f in ('icon-192.png', 'icon-512.png', 'icon-maskable-512.png'): os.remove(os.path.join(app, f))

def build_guide(path=os.path.join(ROOT, 'icons', 'style-guide.png')):
    """Visual style guide: anatomy of one icon plus the whole set. Rebuild after adding an app."""
    strip = lambda svg: svg.split('viewBox="0 0 512 512">', 1)[1].rsplit('</svg>', 1)[0]
    F = 'font-family="DejaVu Sans, sans-serif"'
    lab = lambda x, y, t, size=22, w='normal', c='#ece8ff', anchor='start': f'<text x="{x}" y="{y}" {F} font-size="{size}" font-weight="{w}" fill="{c}" text-anchor="{anchor}">{t}</text>'
    rows = (len(APPS) + 11) // 12
    W, H = 1600, 1000 + rows * 230 - 30
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><rect width="{W}" height="{H}" fill="{ARCADE_BG}"/>',
           lab(60, 90, "Paolo's Arcade · App icon style guide", 44, 'bold'),
           lab(60, 132, 'Candy Tile: colour tile, one bold glyph, arcade coin. Generated by icons/make_icons.py', 24, c='#9a92c4')]
    slug, accent, glyph = next(a for a in APPS if a[0] == 'whisker-rush')
    out.append(f'<g transform="translate(80 190)">{strip(build_svg(accent, glyph))}'
               '<circle cx="256" cy="256" r="200" fill="none" stroke="#3ef2ff" stroke-width="3" stroke-dasharray="10 8"/>'
               '<circle cx="256" cy="256" r="172" fill="none" stroke="#ff4fd8" stroke-width="2" stroke-dasharray="4 6"/>'
               '<rect width="512" height="512" fill="none" stroke="#9a92c4" stroke-width="1.5" stroke-dasharray="3 5"/></g>')
    notes = [(CYAN, 'Safe circle r 200: nothing outside it (Android maskable crop)'),
             (PINK, 'Glyph sweet spot r 172: aim the main shape here'),
             ('#9a92c4', '512 × 512 canvas, corner radius 112 (22%)'),
             ('#ece8ff', 'Top: card colour +5% lightness · Bottom: −8° hue, −13% (−7% on light tiles)'),
             ('#ece8ff', 'White sheen over top third, 10%'),
             ('#ece8ff', 'Glyph: white ink, or #1b1535 when white contrast &lt; 2.2'),
             ('#ece8ff', 'Strokes 22–24 main, 14–18 detail, round caps and joins'),
             ('#ece8ff', 'Glass fill: white 28–45%. Cut-outs use the tile colour'),
             ('#ece8ff', 'Soft drop shadow under the glyph: y 12, blur 10, 25%'),
             ('#ece8ff', 'Arcade coin at (436,436): dark disc, cyan→pink core')]
    for i, (c, t) in enumerate(notes):
        y = 230 + i * 48
        out.append(f'<rect x="640" y="{y-18}" width="18" height="18" rx="4" fill="{c}"/>' + lab(672, y - 2, t, 23))
    out += [lab(640, 740, 'Do', 26, 'bold', '#b6ff4a'),
            lab(640, 776, 'One idea per icon, readable at 48 px · reuse the homepage card colour · max 2 characters', 21, c='#c9c3ea'),
            lab(640, 820, "Don't", 26, 'bold', '#ff6b81'),
            lab(640, 856, 'Words, photos, thin lines, more than one ink colour, art in the corners, emoji', 21, c='#c9c3ea'),
            lab(60, 960, 'The set', 30, 'bold')]
    for i, (slug, accent, glyph) in enumerate(APPS):
        x, y = 60 + (i % 12) * 126, 1000 + (i // 12) * 230
        tile = strip(build_svg(accent, glyph)).replace('id="', f'id="t{i}').replace('url(#', f'url(#t{i}')
        out.append(f'<g transform="translate({x} {y}) scale(0.207)">{tile}</g>')
        out.append(lab(x + 53, y + 132, slug.replace('jukebox/', '').replace('library-of-seastar/', '').replace('-leveling-guide', '')[:14], 13, c='#9a92c4', anchor='middle'))
    out.append('</svg>')
    tmp = path + '.svg'; open(tmp, 'w').write(''.join(out)); png_any(tmp, path); os.remove(tmp)

def png_any(svg_path, out):
    subprocess.run(['rsvg-convert', svg_path, '-o', out], check=True)

if __name__ == '__main__':
    want = set(sys.argv[1:])
    for slug, accent, glyph in APPS:
        if not want or slug in want:
            make(slug, accent, glyph); print('made', slug, palette(accent)[3])
    build_guide(); print('made icons/style-guide.png')

