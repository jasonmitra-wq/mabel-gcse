#!/usr/bin/env python3
"""Home School versions of the diagrams (stage 2, 2026-12-22).

  python3 tools/art/diagrams.py --write   draw diagrams/home-school/<subject>/<id>.svg (day) and <id>_n.svg (evening)
  python3 tools/art/diagrams.py --check   every original has both, up to date, with the same shapes, places and words

Only colours, fonts and font sizes change (and the labels and titles in MOVE); a line of text is never wider than it was.
The originals in diagrams/<subject>/ stay as they are: change those, then run --write.
A colour keeps one job: blue = first part, cold, negative, south; red = second part, hot,
positive, north; green = useful, better; brass = everything else that is picked out.
--write needs: pip install fonttools brotli; the Inter fonts (to measure the original widths).
"""
import base64, glob, io, os, re, sys
try:
    from fontTools import subset
    from fontTools.ttLib import TTFont
except ImportError:
    subset = TTFont = None   # --check does without them

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SUBJECTS = ['physics', 'geography']
INTER = os.environ.get('INTER_DIR', '/usr/share/fonts/opentype/inter')
#            day        evening
INK = {'paper': ('#F2E9C9', '#122C3A'), 'ink': ('#1E1A14', '#F3EAD0'), 'muted': ('#594D3B', '#C9C3AE'),
       'brass': ('#855010', '#E3AE63'), 'red': ('#A02F1C', '#F0A08C'), 'blue': ('#1D5570', '#9CCBE0'),
       'green': ('#2C6040', '#A5D0A5'), 'grey': ('#857962', '#A3ADA8'), 'paleMetal': ('#B3AA92', '#9FB0B5'),
       'darkMetal': ('#6B6350', '#5F7682'), 'cable': ('#D6C99F', '#23485A'), 'brown': ('#8A4B22', '#C88A5A'),
       'yellow': ('#D9B72E', '#E8D040'), 'wireGreen': ('#2F7A45', '#3FAE5A'),
       # the colours of visible light, the same day and evening
       **{'vis' + c: ('#' + c, '#' + c) for c in ('c8452f', 'd9802e', 'e3c23a', '4f9a4a', '3a78b5', '3d4f9e', '7a4a9e')},
       # the black of a black hole: dark in the daytime copy, darker than the page in the evening one
       'spaceBlack': ('#1E1A14', '#04090C'),
       # a white object: pale day and evening
       'objectWhite': ('#FBF7E8', '#F3EAD0'),
       'ballLight': ('#E9C98E', '#F8DDB0'), 'ballMid': ('#C08C40', '#E3AE63'), 'ballDark': ('#855010', '#9A6A2A')}
BASE = {'#0f0e0c': 'paper', '#f5f0e8': 'ink', '#e8a040': 'brass', '#4ecfaa': 'blue', '#e8705a': 'red', '#e05252': 'red',
        '#5b9cf0': 'blue', '#4d96ff': 'blue', '#9a948a': 'grey', '#7a7468': 'grey', '#b8b8c0': 'paleMetal', '#6a6e78': 'darkMetal',
        '#2a2620': 'cable', '#a8693a': 'brown', '#e8d040': 'yellow', '#3fae5a': 'wireGreen',
        '#0a0a12': 'spaceBlack', '#fdfdf8': 'objectWhite', '#ffd9a0': 'ballLight', '#8a5a1c': 'ballDark', '#ff9b9b': 'red', '#7d1f1f': 'red',
        '245,240,232': 'ink', '232,160,64': 'brass', '78,207,170': 'blue', '91,156,240': 'blue', '224,82,82': 'red', '232,112,90': 'red'}
BASE.update({k[3:] and '#' + k[3:]: k for k in INK if k.startswith('vis')})
A, T, B, R = ('#e8a040', '232,160,64'), ('#4ecfaa', '78,207,170'), ('#5b9cf0', '#4d96ff', '91,156,240'), ('#e8705a', '#e05252', '224,82,82', '232,112,90')
def _m(**kw):
    out = {}
    for k, v in kw.items():
        for c in {'a': A, 't': T, 'b': B, 'r': R}[k]: out[c] = v
    return out
# Where the plain table would give two things one colour, or a colour the wrong job.
PER = {
    **{'p1-' + k: _m(t='green') for k in ('useful-wasted', 'efficiency-bar', 'efficiency-three', 'motor-compare')},   # useful energy
    'p1-torch-energy': _m(t='green'), 'p1-sankey-lamp': _m(t='green'),        # useful energy
    'p2-field-lines': _m(t='ink'),                                             # + red, − blue, the lines ink
    'p3-state-changes': _m(a='red', t='blue'),                                 # heating, cooling
    'p3-states-particles': {'#e8a040': 'ballMid'},
    'p4-energy-levels': _m(t='green'),                                         # the electrons are blue
    'p5-distance-time': _m(t='green'), 'p5-velocity-time': _m(t='green'),
    'p5-scale-resultant': _m(t='blue', b='red'),                               # first force, second force
    'p5-balanced-forces': _m(b='muted'), 'p5-balanced-seesaw': _m(b='muted'), 'p5-moment': _m(b='muted'), 'p5-lever-gears': _m(b='muted'),
    'p5-upthrust': _m(t='red'),                                                # the water is blue
    'g5-nigeria-context': _m(a='red', t='blue', r='brass'),                    # north, south, the delta
    'g5-nigeria-oil-balance': _m(t='green'),
}
# One line of text whose colour has a job of its own.
TEXT = {('p3-states-particles', 'Solid'): 'brass', ('p3-states-particles', 'Liquid'): 'brass', ('p3-states-particles', 'Gas'): 'brass',
        ('g5-brandt-line', 'NORTH'): 'red', ('g5-uk-north-south', 'lower', '#4ecfaa'): 'green'}
# Lines that ran out of their box in the original: the width they have.
FIT = {('g5-nigeria-context', 'Conflict'): 262, ('g5-development-gap-causes', 'Repayments'): 216,
       ('p4-penetration', 'alpha'): 66, ('p4-penetration', 'beta'): 57, ('p4-penetration', 'gamma'): 74}
# A shape whose colour is not its label's: the sheet of paper, then the metals, darker as they stop more.
SHAPE = {('p4-penetration', '#f5f0e8'): 'paleMetal', ('p4-penetration', '#b8b8c0'): 'grey'}
# The only things moved, all up a little: three labels that touched their arrows, and titles
# that sat on the label below them. (old, new)
MOVE = {'p4-penetration': [('y="118"', 'y="113"'), ('y="208"', 'y="203"'), ('y="298"', 'y="293"')],
        'p2-parallel-circuit': [('x="20" y="36"', 'x="20" y="32"')],
        'p5-acceleration-force': [('x="20" y="30"', 'x="20" y="26"')],
        'p5-distance-time': [('x="20" y="30"', 'x="20" y="26"')],
        'p5-force-extension': [('x="20" y="30"', 'x="20" y="26"')],
        'p5-stopping-graph': [('x="20" y="30"', 'x="20" y="26"')],
        'p5-terminal-velocity': [('x="20" y="30"', 'x="20" y="26"')],
        'p5-velocity-time': [('x="20" y="30"', 'x="20" y="26"')],}
def moved(src, did):
    for a, b in MOVE.get(did, []):
        if src.count(a) != 1: raise SystemExit(f'{did}: {a} is there {src.count(a)} times')
        src = src.replace(a, b)
    return src
COL = re.compile(r'#[0-9a-fA-F]{6}\b|rgba\([^)]*\)')

def role(c, did, text=None):
    c = c.lower(); a = None
    if c.startswith('rgba'):
        p = [x.strip() for x in c[5:-1].split(',')]; c, a = ','.join(p[:3]), float(p[3])
    r = PER.get(did, {}).get(c) or BASE.get(c)
    if not r: raise SystemExit(f'{did}: no job for the colour {c}')
    if text:
        for k, v in TEXT.items():
            if k[0] == did and text.startswith(k[1]) and (len(k) < 3 or k[2] == c): r = v
    if not text: r = SHAPE.get((did, c), r)
    if r == 'ink' and a is not None:
        if a >= 0.8: return 'ink', None
        if a >= 0.45: return 'muted', None
        return 'ink', min(0.5, a + 0.12) if a > 0.1 else a
    return r, a
def paint(c, did, n, text=None):
    r, a = role(c, did, text); h = INK[r][n]
    return h if a is None else 'rgba(%d,%d,%d,%s)' % (*(int(h[i:i + 2], 16) for i in (1, 3, 5)), round(a, 2))

FONTS = {('t', 0): 'besley-latin-400-normal', ('t', 1): 'besley-latin-600-normal', ('d', 0): 'old-standard-tt-latin-400-normal', ('d', 1): 'old-standard-tt-latin-700-normal'}
SIGNS = set('+=×÷−≈')
BIGGER = set('→⁷₃')   # small in the font they come from
EXTRA = os.path.join(ROOT, 'fonts', 'greek-and-small-figures.woff2')   # in neither of our fonts
EXTRA2 = os.path.join(ROOT, 'fonts', 'greek-delta-theta.woff2')   # Δ and θ, from the same font (Liberation Serif), apart so that older drawings do not change
_c = {}
def font(path):
    if path not in _c:
        f = TTFont(path); _c[path] = (f, f.getBestCmap(), f['hmtx'], f['head'].unitsPerEm)
    return _c[path]
FONTS_X = {'x': EXTRA, 'y': EXTRA2}
def ours(k): return FONTS_X.get(k) or os.path.join(ROOT, 'fonts', FONTS[k] + '.woff2')
def width(s, size, path, signs=None):
    w = 0
    for ch in s:
        p, mul = path, 1
        if signs and ch in SIGNS: p, mul = signs, 1.22
        if ord(ch) not in font(p)[1]: p, mul = EXTRA2 if ch in 'Δθ' else EXTRA, 1.4 if ch in BIGGER else 1
        f, cm, hm, u = font(p)
        w += (hm[cm[ord(ch)]][0] if ord(ch) in cm else u * 0.6) / u * size * mul
    return w
def unesc(s): return s.replace('&lt;', '<').replace('&gt;', '>').replace('&quot;', '"').replace('&#39;', "'").replace('&amp;', '&')
def face(k, fam, chars, weight, adj=''):
    f, cm, _, _ = font(ours(k)); keep = sorted(c for c in chars if ord(c) in cm)
    if not keep: return ''
    f = TTFont(ours(k)); o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['kern', 'liga']; o.name_IDs = []; o.notdef_outline = True; o.recalc_timestamp = False
    s = subset.Subsetter(o); s.populate(text=''.join(keep)); s.subset(f); f.flavor = 'woff2'; f.recalcTimestamp = False
    b = io.BytesIO(); f.save(b)
    rng = f"unicode-range:{','.join('U+%X' % ord(c) for c in keep)};" if adj or SIGNS & set(chars) else ''
    return f"@font-face{{font-family:{fam};font-weight:{weight};{rng}{adj}src:url(data:font/woff2;base64,{base64.b64encode(b.getvalue()).decode()}) format('woff2')}}"

REPORT = []
def convert(src, did, n):
    src = re.sub(r'<metadata>.*?</metadata>', '', moved(src, did), flags=re.S)
    src = re.sub(r' xmlns:c2pa="[^"]*"', '', src)
    sizes = [(float(m[1]), i) for i, m in enumerate(re.finditer(r'<text\b[^>]*font-size="([\d.]+)"', src))]
    used = {k: set() for k in FONTS}; idx = [-1]
    def text(m):
        idx[0] += 1; tag, body = m[1], m[2]; s = unesc(re.sub(r'<[^>]+>', '', body))
        if 'font-size=' not in tag: tag += ' font-size="%s"' % re.findall(r'<g [^>]*font-size="([\d.]+)"', src[:m.start()])[-1]
        if 'font-family=' not in tag: tag += ' font-family=""'
        size = float(re.search(r'font-size="([\d.]+)"', tag)[1]); w = re.search(r'font-weight="(\w+)"', tag); bold = int(bool(w) and w[1] in ('600', '700', '800', 'bold'))
        fill = re.search(r'fill="([^"]+)"', tag)[1]
        title = bold and (idx[0] == 0 or (size == sizes[0][0] and fill == '#f5f0e8' and len(s) > 4))
        k = ('d', 0) if title else ('t', bold)
        want = size * (1.1 if did in MOVE else 1.22) if title else size   # a smaller title where the room above a graph is short
        have = width(s, size, os.path.join(INTER, 'Inter-SemiBold.otf' if bold else 'Inter-Regular.otf'))
        got = width(s, want, ours(k), None if title else ours(('d', bold)))
        limit = min(have * (1.06 if title else 1.0), next((v for (d, t), v in FIT.items() if d == did and s.startswith(t)), 9999))
        new = round(want * min(1, limit / got), 1) if got and len(s) > 2 else want   # a letter in a symbol keeps its size
        if n == 0: REPORT.append((round(new / size, 2), did, s))
        for ch in s:
            used[('d', bold) if (ch in SIGNS and not title) else k].add(ch)
        fam = 'HD' if title else 'HT'
        tag = re.sub(r'font-family="[^"]*"', f'font-family="{fam}, Georgia, serif"', tag)
        tag = re.sub(r'font-size="[^"]*"', f'font-size="{new:g}"', tag)
        if title: tag = re.sub(r' font-weight="[^"]*"', '', tag)
        tag = re.sub(r'stroke="([^"]+)"', lambda c: f'stroke="{paint(c[1], did, n)}"', tag)
        tag = tag.replace(f'fill="{fill}"', f'fill="{paint(fill, did, n, s)}"')
        return f'<text{tag}>{body}</text>'
    out = []; last = 0
    for m in re.finditer(r'<text\b([^>]*)>(.*?)</text>', src, flags=re.S):
        out.append(COL.sub(lambda c: paint(c[0], did, n), src[last:m.start()])); out.append(text(m)); last = m.end()
    out.append(COL.sub(lambda c: paint(c[0], did, n), src[last:])); s = ''.join(out)
    signs0, signs1 = used[('d', 0)] & SIGNS, used[('d', 1)] & SIGNS
    css = face(('t', 0), 'HT', used[('t', 0)], 400) + face(('t', 1), 'HT', used[('t', 1)], 600)
    css += face(('d', 0), 'HT', signs0, 400, 'size-adjust:122%;') + face(('d', 1), 'HT', signs1, 600, 'size-adjust:122%;')
    lost = {c for k, u in used.items() for c in u if ord(c) not in font(ours(k))[1] and c != ' '}
    if any(ord(c) not in font(EXTRA)[1] and c not in 'Δθ' for c in lost): raise SystemExit(f'{did}: no font for {lost}')
    for b, w in ((0, 400), (1, 600)):   # the weights must match the faces above exactly, or a browser drops those
        for some, adj in ((lost & used[('t', b)] - BIGGER, ' '), (lost & used[('t', b)] & BIGGER, 'size-adjust:140%;')):
            for x in ('x', 'y'): css += face(x, 'HT', some, w, adj)
    css += face(('d', 0), 'HD', used[('d', 0)], 400)
    return re.sub(r'(<svg\b[^>]*>)', lambda m: m[1] + f'<style>{css}</style>', s, count=1)

def bare(s):
    """What must not change: every tag and attribute but colour and font, and every word."""
    s = re.sub(r'<metadata>.*?</metadata>|<style>.*?</style>| xmlns:c2pa="[^"]*"', '', s, flags=re.S)
    s = re.sub(r' font-(?:family|size|weight)="[^"]*"', '', s)
    return COL.sub('C', s)
def jobs():
    for sub in SUBJECTS:
        for f in sorted(glob.glob(os.path.join(ROOT, 'diagrams', sub, '*.svg'))):
            did = os.path.basename(f)[:-4]
            for n, suf in enumerate(('', '_n')): yield f, did, n, os.path.join(ROOT, 'diagrams', 'home-school', sub, did + suf + '.svg')

if __name__ == '__main__':
    mode = sys.argv[1] if len(sys.argv) > 1 else ''
    if mode == '--write':
        for f, did, n, o in jobs():
            os.makedirs(os.path.dirname(o), exist_ok=True); open(o, 'w', encoding='utf8', newline='\n').write(convert(open(f, encoding='utf8').read(), did, n))
        REPORT.sort(); print(f'{len(REPORT)} lines of text; smallest, against the size it was:'); [print('  ', *r) for r in REPORT[:12]]
    elif mode == '--check':
        bad = k = 0
        for f, did, n, o in jobs():
            k += 1; src = open(f, encoding='utf8').read()
            if not os.path.exists(o): print('missing', o); bad += 1; continue
            new = open(o, encoding='utf8').read()
            if bare(moved(src, did)).replace('\r\n', '\n') != bare(new).replace('\r\n', '\n'): print('shapes, places or words differ:', o); bad += 1
            if any(c.lower() in new.lower() for c in ('#0f0e0c', '#f5f0e8', '#e8a040', '#4ecfaa')): print('old colour left:', o); bad += 1
        print(('FAIL' if bad else 'ok   ') + f' diagrams: {k} files, {bad} faults'); sys.exit(bool(bad))
    else: print(__doc__)
