"""Retry the GitHub repo screenshot once (first attempt hit a 504 via the
proxy) + crop the 'Over 180 components' card from the homepage shot."""
import os
os.environ.pop("http_proxy", None); os.environ.pop("https_proxy", None)
os.environ.pop("HTTP_PROXY", None); os.environ.pop("HTTPS_PROXY", None)
os.environ.pop("no_proxy", None); os.environ.pop("NO_PROXY", None)
from playwright.sync_api import sync_playwright
from PIL import Image

BASE = "/home/hatch/workspace/content-creation/videos/meta-astryx/03-assets"

# 1. GitHub retry
try:
    with sync_playwright() as p:
        b = p.firefox.launch(headless=True)
        pg = b.new_page(viewport={"width": 1080, "height": 1350}, device_scale_factor=2, ignore_https_errors=True)
        pg.goto("https://github.com/facebook/astryx", wait_until="domcontentloaded", timeout=90000)
        pg.wait_for_timeout(8000)
        pg.screenshot(path=BASE + "/evidence/github-repo.png")
        print("github OK", os.path.getsize(BASE + "/evidence/github-repo.png"))
        b.close()
except Exception as e:
    print("github FAIL:", e)

# 2. Crop the "Over 180 components" card from the homepage (2160x2700 @2x).
im = Image.open(BASE + "/images/astryx-homepage.png")
W, H = im.size
print("homepage size:", W, H)
# Card spans roughly x 0.36-0.69, y 0.53-0.64 of the page (from visual check).
crop = im.crop((int(W * 0.355), int(H * 0.525), int(W * 0.695), int(H * 0.645)))
crop.save(BASE + "/evidence/components-180-card.png")
print("card crop saved:", crop.size)
