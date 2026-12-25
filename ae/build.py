#!/usr/bin/env python3
"""Bewegte Emojis (Noto Animated Emoji, Google, CC BY 4.0) laden und verkleinern: python3 build.py liste.txt
Liste: eine Zeile je Emoji, vorn der Codepunkt. Ergebnis: {Codepunkt}.webp, 160 px, halbe Bildrate."""
import sys, os, io, urllib.request, concurrent.futures as cf
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
def one(cp):
    out = os.path.join(here, cp + '.webp')
    if os.path.exists(out): return cp, os.path.getsize(out)
    for n in (cp + '_fe0f', cp):
        try: b = urllib.request.urlopen(f'https://fonts.gstatic.com/s/e/notoemoji/latest/{n}/512.webp', timeout=30).read(); break
        except Exception: b = None
    if not b: return cp, 0
    im = Image.open(io.BytesIO(b)); fr, du = [], []
    for i in range(im.n_frames): im.seek(i); du.append(im.info.get('duration', 30)); fr.append(im.convert('RGBA').resize((160, 160), Image.LANCZOS) if i % 2 == 0 else None)
    k = [f for f in fr if f]; d = [sum(du[i:i + 2]) for i in range(0, len(du), 2)]
    k[0].save(out, save_all=True, append_images=k[1:], duration=d, loop=0, quality=45, alpha_quality=60, method=4, minimize_size=False)
    return cp, os.path.getsize(out)
if __name__ == '__main__':
    L = [l.split()[0] for l in open(sys.argv[1]) if l.strip()]
    with cf.ProcessPoolExecutor(4) as p: R = list(p.map(one, L))
    print(len(R), 'Emojis,', sum(s for _, s in R) // 1024, 'KB, größtes', max(R, key=lambda x: x[1]), 'fehlt', [c for c, s in R if not s])
