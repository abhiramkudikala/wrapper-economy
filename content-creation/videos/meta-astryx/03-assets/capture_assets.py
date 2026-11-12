"""Capture real Astryx evidence screenshots with Playwright Firefox.
Sequential, one page at a time. No /tmp (TMPDIR set by caller)."""
import os
os.environ.pop("http_proxy", None); os.environ.pop("https_proxy", None)
os.environ.pop("HTTP_PROXY", None); os.environ.pop("HTTPS_PROXY", None)
os.environ.pop("no_proxy", None); os.environ.pop("NO_PROXY", None)
from playwright.sync_api import sync_playwright

BASE = "/home/hatch/workspace/content-creation/videos/meta-astryx/03-assets"
os.makedirs(BASE + "/evidence", exist_ok=True)
os.makedirs(BASE + "/images", exist_ok=True)

TARGETS = [
    ("homepage", "https://astryx.atmeta.com", BASE + "/images/astryx-homepage.png", 0),
    ("github", "https://github.com/facebook/astryx", BASE + "/evidence/github-repo.png", 0),
    ("blog", "https://astryx.atmeta.com/blog", BASE + "/evidence/blog-index.png", 0),
    ("cli-post", "https://astryx.atmeta.com/blog/the-astryx-cli", BASE + "/evidence/cli-post.png", 0),
]

with sync_playwright() as p:
    b = p.firefox.launch(headless=True)
    for name, url, out, scroll in TARGETS:
        try:
            pg = b.new_page(viewport={"width": 1080, "height": 1350}, device_scale_factor=2, ignore_https_errors=True)
            pg.goto(url, wait_until="networkidle", timeout=60000)
            pg.wait_for_timeout(2500)
            pg.add_style_tag(content="[id*=cookie],[class*=cookie],[class*=consent],[class*=banner]{display:none!important}")
            if scroll:
                pg.evaluate(f"window.scrollTo(0, {scroll})")
                pg.wait_for_timeout(800)
            pg.screenshot(path=out)
            print(f"OK {name}: {out} ({os.path.getsize(out)} bytes)")
            pg.close()
        except Exception as e:
            print(f"FAIL {name} ({url}): {e}")
    b.close()
print("done")
