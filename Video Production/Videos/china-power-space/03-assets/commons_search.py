import json, sys, urllib.parse, urllib.request

def search(q, limit=6):
    params = {
        "action": "query", "format": "json", "generator": "search",
        "gsrsearch": q, "gsrnamespace": "6", "gsrlimit": str(limit),
        "prop": "imageinfo", "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": "1600",
    }
    url = "https://commons.wikimedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": "Muse-asset-hunt/1.0 (video research)"})
    d = json.load(urllib.request.urlopen(req, timeout=30))
    out = []
    for p in (d.get("query", {}).get("pages", {}) or {}).values():
        ii = (p.get("imageinfo") or [{}])[0]
        em = ii.get("extmetadata", {})
        lic = (em.get("LicenseShortName") or {}).get("value", "?")
        out.append({
            "title": p.get("title", ""),
            "w": ii.get("width"), "h": ii.get("height"),
            "mime": ii.get("mime"), "license": lic,
            "url": ii.get("url"), "thumb": ii.get("thumburl"),
        })
    return out

for q in sys.argv[1:]:
    print(f"=== {q} ===")
    for r in search(q):
        print(f"{r['w']}x{r['h']} {r['license']} {r['title']}\n    {r['url']}")
