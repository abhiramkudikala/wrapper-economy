"""Glyph height via thresholded pixel mask in a tight box. %H = px/540*100."""
import numpy as np
from PIL import Image
BASE="/home/hatch/workspace/content-creation/videos/ref-batch-2026-11-08/breakdowns/v22-reel-DdRIGIKMfzD/manual-frames/"
def glyph_h(img, x0,x1,y0,y1, mode):
    H,W = img.shape
    box = img[int(H*y0):int(H*y1), int(W*x0):int(W*x1)]
    mask = (box > 180) if mode=='bright' else (box < 110)
    rowwise = mask.mean(axis=1)
    is_text = rowwise > 0.01
    runs, s = [], None
    for i, v in enumerate(is_text):
        if v and s is None: s = i
        if not v and s is not None:
            runs.append((s, i - 1)); s = None
    if s is not None: runs.append((s, len(is_text) - 1))
    if not runs: return None, []
    h = max(e - s + 1 for s, e in runs)
    return h, runs
cases = [
 ("f001.jpg","caption Nvidia (white)",     0.30,0.68, 0.38,0.68, 'bright'),
 ("f002.jpg","caption 86X (white)",        0.35,0.60, 0.40,0.62, 'bright'),
 ("f008.jpg","offer $12.9B (black)",       0.10,0.90, 0.36,0.56, 'dark'),
 ("f010.jpg","card Started in (black)",    0.28,0.58, 0.40,0.58, 'dark'),
 ("f011.jpg","display 2016. (black)",      0.05,0.98, 0.18,0.82, 'dark'),
 ("f020.jpg","display 2023 (black)",       0.05,0.98, 0.18,0.82, 'dark'),
 ("f037.jpg","highlight $12.9b (black)",   0.12,0.68, 0.52,0.74, 'dark'),
 ("f044.jpg","card Right now, (black)",    0.38,0.62, 0.42,0.60, 'dark'),
 ("f058.jpg","clipboard $500m (black)",    0.12,0.68, 0.55,0.78, 'dark'),
 ("f066.jpg","display billion. (black)",   0.50,1.00, 0.58,0.88, 'dark'),
 ("f067.jpg","caption Question is (white)",0.30,0.62, 0.52,0.72, 'bright'),
 ("f051.jpg","caption Face, (white)",      0.38,0.62, 0.28,0.50, 'bright'),
]
for path, name, x0,x1,y0,y1, mode in cases:
    img = np.asarray(Image.open(BASE+path).convert("L"))
    h, runs = glyph_h(img, x0,x1,y0,y1, mode)
    if h: print(f"{path} {name}: {h}px@540 = {h/540*100:.1f}%H  runs={runs}")
    else: print(f"{path} {name}: none")
