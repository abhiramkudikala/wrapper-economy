import os
from pathlib import Path
import cv2 as cv, numpy as np

os.chdir(Path(__file__).parent)
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
import subprocess

Path("build").mkdir(exist_ok=True)
subprocess.run(["node", "motion.mjs"], check=True)
face = Path(
    "../../../Video Production/Videos/batch-01-2026-12-11/assets/Inter-roman.ttf"
)
for w in (560, 700, 800):
    f = instantiateVariableFont(TTFont(face), {"wght": w, "opsz": 25})
    f.save(f"build/inter{w}.ttf")
cv.setNumThreads(2)
np.random.seed(127)
h, w = 1080, 1920
Y, X = np.ogrid[:h, :w]
for name, dark, bright in [
    ("night", [12, 15, 16], [37, 46, 49]),
    ("paper", [219, 217, 202], [251, 249, 240]),
    ("coal", [13, 15, 18], [27, 33, 38]),
]:
    p = np.maximum(0, 1 - ((X - 890) / 1440) ** 2 - ((Y - 290) / 1020) ** 2)
    f = (
        np.array(dark)[None, None, :]
        + (np.array(bright) - np.array(dark))[None, None, :] * p[..., None]
    )
    noise = np.random.normal(0, 2.4, (h, w)).astype("float32")
    f += noise[..., None]
    cv.imwrite("build/" + name + ".png", np.uint8(np.clip(f, 0, 255))[..., ::-1])
