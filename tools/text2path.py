import sys, json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.varLib import instancer

def load(path, wght=None):
    f = TTFont(path)
    if wght is not None and 'fvar' in f:
        f = instancer.instantiateVariableFont(f, {"wght": wght})
    return f

def text_path(font, text, size, x=0, y=0, track=0):
    """Return (pathdata, width). y is the baseline."""
    upm = font['head'].unitsPerEm
    s = size / upm
    cmap = font.getBestCmap()
    gs = font.getGlyphSet()
    hmtx = font['hmtx']
    # simple pair kerning from GPOS is skipped; use tracking
    pen = SVGPathPen(gs)
    cx = x
    for ch in text:
        if ch == ' ':
            cx += hmtx[cmap[32]][0] * s + track
            continue
        g = cmap[ord(ch)]
        tp = TransformPen(pen, (s, 0, 0, -s, cx, y))
        gs[g].draw(tp)
        cx += hmtx[g][0] * s + track
    return pen.getCommands(), cx - x - track

if __name__ == '__main__':
    spec = json.load(sys.stdin)
    fonts = {}
    out = {}
    for k, v in spec.items():
        key = (v['font'], v.get('wght'))
        if key not in fonts:
            fonts[key] = load(v['font'], v.get('wght'))
        d, w = text_path(fonts[key], v['text'], v['size'], v.get('x', 0), v.get('y', 0), v.get('track', 0))
        # round numbers
        import re
        d = re.sub(r'-?\d+\.\d+', lambda m: ('%.2f' % float(m.group())).rstrip('0').rstrip('.'), d)
        out[k] = {'d': d, 'w': round(w, 2)}
    json.dump(out, sys.stdout)
