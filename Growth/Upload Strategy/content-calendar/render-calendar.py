import os
os.environ.pop("http_proxy", None)
os.environ.pop("https_proxy", None)
os.environ.pop("HTTP_PROXY", None)
os.environ.pop("HTTPS_PROXY", None)
os.environ.pop("no_proxy", None)
os.environ.pop("NO_PROXY", None)

from playwright.sync_api import sync_playwright

src = os.path.expanduser("~/workspace/content-creation/content-calendar/calendar.html")
out = os.path.expanduser("~/workspace/content-creation/content-calendar/calendar.png")

with sync_playwright() as p:
    b = p.firefox.launch()
    pg = b.new_page(viewport={"width": 1080, "height": 1350}, device_scale_factor=2)
    pg.goto("file://" + src)
    pg.wait_for_timeout(1200)
    pg.screenshot(path=out, full_page=False)
    b.close()
print("wrote", out, os.path.getsize(out), "bytes")
