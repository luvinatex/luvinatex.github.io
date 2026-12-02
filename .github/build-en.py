#!/usr/bin/env python3
"""Regenerate the English URL versions (/en/...) from the bilingual Arabic pages.
Run from the repo root after editing any page listed in PAGES:  python3 .github/build-en.py"""
import re, os
from urllib.parse import urljoin, urlparse
SITE = 'https://luvinatex.com'
PAGES = {
 '/': ('index.html', 'Luxury Swiss Tulle Fabric Wholesale | LUVINA Cairo, Egypt',
       'LUVINA supplies luxury Swiss tulle and French lace wholesale to ateliers, fashion designers and dress factories. 100 colours, sold by the full roll, order on WhatsApp. Showroom in Heliopolis, Cairo.'),
 '/colors.html': ('colors.html', 'Swiss Tulle Colour Catalogue | 100 Colours | LUVINA',
       'The LUVINA colour catalogue: one hundred Swiss tulle colours on one screen. Tap a colour to see it on a full dress, then send your selection on WhatsApp.'),
 '/ombre/': ('ombre/index.html', 'Ombré Tulle Fabric | 12 Graded Colours | LUVINA',
       'LUVINA ombré tulle: one colour flowing from deep to light across the 160 cm width. 12 sublimation-printed colours with high colour fastness, nylon, sold by the 25 m roll.'),
 '/lace/': ('lace/index.html', 'French Lace Wholesale | Cordonnet and Embroidered | LUVINA',
       'French lace wholesale from LUVINA: raised cordonnet and lace embroidered with beads and sequins, scalloped on both edges. Each piece 3 m x 1.5 m, with full-view and close-up photos.'),
 '/corsage-tulle/': ('corsage-tulle/index.html', 'Swiss Corsage Tulle Wholesale | 100 Colours | LUVINA',
       'LUVINA Swiss corsage tulle: 100% nylon, heat-stable, shrink-free and tear-resistant. 100 colours in 160 cm and 3 m widths, sold by the 25 m roll.'),
 '/stretch-tulle/': ('stretch-tulle/index.html', 'Stretch Tulle Wholesale | 100% Nylon | LUVINA',
       'LUVINA stretch tulle: 100% nylon that stretches in length and width and returns to shape. Off-white and nude, 150 cm width, sold by the 25 m roll. For lingerie, dress lining and gymnastics wear.'),
 '/specs/': ('specs/index.html', 'LUVINA Tulle and Lace Specifications | Composition, Width, Roll Length',
       'Specifications of LUVINA fabrics on one page: corsage tulle 100% nylon in 160 cm and 3 m widths, stretch tulle 150 cm, ombré tulle in 12 colours, and French lace by the 3 m x 1.5 m piece.'),
 '/about/': ('about/index.html', 'About LUVINA | Wholesale Tulle and Lace for Ateliers, Factories and Traders',
       'LUVINA: wholesale tulle and French lace for ateliers, fashion designers, dress factories and fabric traders. Showroom in Heliopolis, Cairo, opening hours and authorised stockists.'),
}
A, Z = '<!--lv-alt-->', '<!--/lv-alt-->'
def block(path, lang, base=None):
    b = A + '\n'
    if base: b += '<base href="%s">\n' % base
    b += "<script>try{localStorage.setItem('lv-lang','%s')}catch(e){}</script>\n" % lang
    b += '<link rel="alternate" hreflang="ar" href="%s%s">\n<link rel="alternate" hreflang="en" href="%s/en%s">\n<link rel="alternate" hreflang="x-default" href="%s%s">\n' % (SITE, path, SITE, path, SITE, path)
    b += '<script src="/lang.js" defer></script>\n' + Z
    return b
def sub1(pat, rep, s, need=True):
    out, n = re.subn(pat, lambda m: rep, s, count=1, flags=re.S); assert n == 1 or not need, pat; return out
KIND = {'regular': 'corsage-tulle/', 'stretch': 'stretch-tulle/', 'ombre': 'ombre/'}
for path, (src, title, desc) in PAGES.items():
    s = open(src, encoding='utf-8').read()
    s = re.sub(re.escape(A) + '.*?' + re.escape(Z) + '\n?', '', s, flags=re.S)
    assert s.count('<meta charset="utf-8">') == 1, src
    open(src, 'w', encoding='utf-8').write(s.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + block(path, 'ar'), 1))
    e = s
    def fix(m):
        h = m.group(2)
        if "'" in h or h.startswith(('http:', 'https:', 'mailto:', 'tel:', 'data:', 'javascript:')): return m.group(0)
        if h == '#catalog-form': return m.group(0)
        if h.startswith('#'): return '%shref="/en%s%s"' % (m.group(1), path, h)
        u = urlparse(urljoin(SITE + path, h)); p = u.path
        if p == '/index.html': p = '/'
        if p in PAGES: return '%shref="/en%s%s"' % (m.group(1), p, ('#' + u.fragment) if u.fragment else '')
        return m.group(0)
    e = re.sub(r'(\s)href="([^"]*)"', fix, e)
    for k, v in KIND.items(): e = e.replace("%s:'%s'" % (k, v), "%s:'/en/%s'" % (k, v))
    e = sub1(r'<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">', e)
    e = sub1(r'<title>.*?</title>', '<title>%s</title>' % title, e)
    e = sub1(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % desc, e)
    e = sub1(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % title, e, False)
    e = sub1(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % desc, e, False)
    e = e.replace('<link rel="canonical" href="%s%s">' % (SITE, path), '<link rel="canonical" href="%s/en%s">' % (SITE, path))
    e = e.replace('<meta property="og:url" content="%s%s">' % (SITE, path), '<meta property="og:url" content="%s/en%s">' % (SITE, path))
    e = e.replace('<meta property="og:locale" content="ar_EG">', '<meta property="og:locale" content="en_US">')
    assert '<link rel="canonical" href="%s/en%s">' % (SITE, path) in e, ('canonical', src)
    base = path if path.endswith('/') else '/'
    e = e.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + block(path, 'en', base), 1)
    out = 'en' + (path + 'index.html' if path.endswith('/') else path)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, 'w', encoding='utf-8').write(e)
    print('built', out)
sm = open('sitemap.xml', encoding='utf-8').read()
for path in PAGES:
    loc = '<loc>%s/en%s</loc>' % (SITE, path)
    if loc not in sm: sm = sm.replace('</urlset>', '<url>\n%s\n</url>\n</urlset>' % loc)
open('sitemap.xml', 'w', encoding='utf-8').write(sm)
