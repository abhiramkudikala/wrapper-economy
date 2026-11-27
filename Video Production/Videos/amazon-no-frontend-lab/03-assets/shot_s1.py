"""Screenshot the real Anthropic S-1 cover (SEC EDGAR filing) for the v21
document-as-evidence shot. Local file, Firefox headless, no network needed
for the cover text."""
import os
os.environ.pop("http_proxy", None); os.environ.pop("https_proxy", None)
os.environ.pop("HTTP_PROXY", None); os.environ.pop("HTTPS_PROXY", None)
from playwright.sync_api import sync_playwright
BASE = "/home/hatch/workspace/content-creation/videos/amazon-no-frontend-lab/03-assets"
with sync_playwright() as p:
    b = p.firefox.launch(headless=True)
    pg = b.new_page(viewport={"width": 1080, "height": 1350})
    pg.goto("file://" + BASE + "/evidence/anthropic-s1.htm")
    pg.wait_for_timeout(2500)
    pg.screenshot(path=BASE + "/evidence/s1-cover.png")
    # also capture the cover block tight: scroll to the "Class A Common Stock" heading
    pg.evaluate("window.scrollTo(0, 400)")
    pg.wait_for_timeout(800)
    pg.screenshot(path=BASE + "/evidence/s1-cover-2.png")
    b.close()
print("done")
