"""Scroll the Astryx blog index to the June 18 announcement post and capture
it as an element screenshot; also crop the GitHub star header."""
import os
os.environ.pop("http_proxy", None); os.environ.pop("https_proxy", None)
os.environ.pop("HTTP_PROXY", None); os.environ.pop("HTTPS_PROXY", None)
os.environ.pop("no_proxy", None); os.environ.pop("NO_PROXY", None)
from playwright.sync_api import sync_playwright
from PIL import Image

BASE = "/home/hatch/workspace/content-creation/videos/meta-astryx/03-assets"

with sync_playwright() as p:
    b = p.firefox.launch(headless=True)
    pg = b.new_page(viewport={"width": 1080, "height": 1350}, device_scale_factor=2, ignore_https_errors=True)
    pg.goto("https://astryx.atmeta.com/blog", wait_until="networkidle", timeout=60000)
    pg.wait_for_timeout(2000)
    loc = pg.locator("text=Introducing Astryx by Meta").first
    try:
        loc.scroll_into_view_if_needed(timeout=10000)
        pg.wait_for_timeout(1200)
        box = loc.bounding_box()
        print("announcement heading box:", box)
        pg.screenshot(path=BASE + "/evidence/blog-announcement.png")
        print("blog-announcement OK")
    except Exception as e:
        print("announcement capture FAIL:", e)
    b.close()

im = Image.open(BASE + "/evidence/github-repo.png")
W, H = im.size
im.crop((0, 0, W, int(H * 0.235))).save(BASE + "/evidence/github-stars-header.png")
print("github-stars-header saved")
