import json, math, sys
w = json.load(open(sys.argv[1]))
out = sys.argv[2]
O = '#FF5B1F'; T = '#0E3A43'; W = '#FFFFFF'
def C_arc(cx, cy, r, deg=42):
    a = math.radians(deg)
    x1 = cx + r*math.cos(a); y1 = cy - r*math.sin(a); y2 = cy + r*math.sin(a)
    return f"M{x1:.2f} {y1:.2f}A{r} {r} 0 1 0 {x1:.2f} {y2:.2f}"
ARC = C_arc(28, 35, 15)
def mark(bg='var(--m1,%s)' % O, c='var(--m2,%s)' % T, box='var(--m3,%s)' % W, tape='var(--m4,%s)' % T, css=True):
    if not css:
        bg, c, box, tape = O, T, W, T
    return (f'<rect width="64" height="64" rx="16" fill="{bg}"/>'
            f'<path d="{ARC}" fill="none" stroke="{c}" stroke-width="9.5" stroke-linecap="round"/>'
            f'<g transform="translate(46.5 17) rotate(22)"><rect x="-6.6" y="-6.6" width="13.2" height="13.2" rx="2.6" fill="{box}"/>'
            f'<rect x="-1.05" y="-6.6" width="2.1" height="6" fill="{tape}" opacity=".9"/></g>')
cw = w['conlee']['w']; jw = w['junk']['w']
LW = round(76 + cw + 2)
def words(tc, jc):
    return f'<g transform="translate(76 0)"><path d="{w["conlee"]["d"]}" fill="{tc}"/><path d="{w["junk"]["d"]}" fill="{jc}"/></g>'
def svgfile(vb, body, title):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n'
name = 'Conlee Junk Removal'
files = {
 'logo.svg': svgfile(f'0 0 {LW} 66', mark(css=False) + words(T, O), name),
 'logo-reverse.svg': svgfile(f'0 0 {LW} 66', mark(css=False) + words(W, O), name),
 'logo-mono.svg': svgfile(f'0 0 {LW} 66', f'<rect width="64" height="64" rx="16" fill="{T}"/><path d="{ARC}" fill="none" stroke="{W}" stroke-width="9.5" stroke-linecap="round"/><g transform="translate(46.5 17) rotate(22)"><rect x="-6.6" y="-6.6" width="13.2" height="13.2" rx="2.6" fill="{W}"/></g>' + words(T, T), name),
 'mark.svg': svgfile('0 0 64 64', mark(css=False), name),
 'mark-reverse.svg': svgfile('0 0 64 64', mark(css=False).replace(f'fill="{O}"', f'fill="{T}"', 1).replace(f'stroke="{T}"', f'stroke="{O}"').replace(f'rx="2.6" fill="{W}"/><rect x="-1.05" y="-6.6" width="2.1" height="6" fill="{T}"', f'rx="2.6" fill="{W}"/><rect x="-1.05" y="-6.6" width="2.1" height="6" fill="{O}"'), name),
 'favicon.svg': svgfile('0 0 64 64', mark(css=False), name),
}
# stacked
sw = max(cw, w['junkS']['w'])
SW = round(sw + 8)
sx_c = (SW - cw)/2; sx_j = (SW - w['junkS']['w'])/2; mx = (SW-64)/2
stack = (f'<g transform="translate({mx:.2f} 0)">{mark(css=False)}</g>'
         f'<g transform="translate({sx_c:.2f} 122)"><path d="{w["conleeS"]["d"]}" fill="{T}"/></g>'
         f'<g transform="translate({sx_j:.2f} 146)"><path d="{w["junkS"]["d"]}" fill="{O}"/></g>')
files['logo-stacked.svg'] = svgfile(f'0 0 {SW} 154', stack, name)
for k, v in files.items():
    open(f'{out}/{k}', 'w').write(v)
# symbols for inline sprite (themeable via CSS vars)
sym = {
  'logo': f'<symbol id="logo" viewBox="0 0 {LW} 66">{mark()}<g transform="translate(76 0)"><path d="{w["conlee"]["d"]}" fill="var(--l1,{T})"/><path d="{w["junk"]["d"]}" fill="var(--l2,{O})"/></g></symbol>',
  'mark': f'<symbol id="mark" viewBox="0 0 64 64">{mark()}</symbol>',
  'LW': LW, 'SW': SW,
  'words': {'conlee': w['conlee']['d'], 'junk': w['junk']['d']},
}
json.dump(sym, open(f'{out}/symbols.json', 'w'))
print('logo width', LW, 'stacked', SW)
