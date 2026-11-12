# Image-scraper tests — 2026-11-09 (Mon, ~04:05–04:15 IST)

Tested by the image-scraper evaluator. Query used throughout the general-web
tests: "Falcon 9 launch" (script smoke tests used Chandrayaan / ISRO queries).
All files in this dir are the actual downloads. TMPDIR was
`$HOME/workspace/.hyperframes-tmp` (/tmp was full).

## Results

| # | Method | Result | File (verified) |
|---|--------|--------|-----------------|
| 1 | Instagram photo post via yt-dlp 2026.10.26 | **FAIL** (see below) | — (no file produced) |
| 2a | Pinterest pin via yt-dlp | **PASS** — both sampled pins were VIDEO pins | `pinterest-608126755916037905.mp4` 716×968; `pinterest-515028907410317675.mp4` 720×1280 |
| 2b | Pinterest still image via gallery-dl 1.32.19 search | **PASS** | `pinterest-search-falcon9.jpg` 1364×2048 |
| 3a | Bundled image-search CLI | **PASS** | `imgsearch-falcon9.png` 1920×1080 |
| 3b | Openverse API (CC, commercial filter) | **PASS with caveats** | `openverse-falcon9.jpg` 1023×735 (Flickr `_b`, ~1024px max) |
| 3c | Wikimedia Commons API | **PASS — best of the three** | `commons-falcon9.jpg` 1920×1280, CC0, SpaceX |
| 5 | Helper script `~/workspace/tools/fetch-image.sh` | **PASS** 4/4 modes | `script-commons3.webp` 1920×2880 GODL-India/ISRO; `script-openverse.jpg` 1023×645 CC-BY/jurvetson; `script-imagesearch.jpg` 3000×2000; `script-pinterest.jpg` 716×968 (first frame of video pin) |

## 1. Instagram photo post — FAIL (honest result, not a pass)

- Target (public, found via a news article's "View on Instagram" link):
  `https://www.instagram.com/p/DWvRHqAEVt2/` — @thebusinessstandard, 2-slide
  photo carousel (Artemis II / Christina Koch Earth photo).
- Attempt 1, plain yt-dlp: `ERROR: ... redirected to the login page. You have
  exceeded the rate-limit for accessing posts anonymously.` — this IP had already
  spent anonymous quota (profile-page curl + a `--flat-playlist` probe just before).
- After a >5 min pause, retry: rate-limit cleared (page downloaded, carousel
  detected, 2 items) but then per item:
  `ERROR: [Instagram] DWvRHeoEQlA: No video formats found!` — yt-dlp 2026.10.26
  yields NO image formats for photo/carousel posts.
- Also tried and failed: `--write-thumbnail --skip-download` (same error),
  `--dump-single-json` (entries null), the single-item shortcode URL
  `https://www.instagram.com/p/DWvRHeoEQlA/` (redirects to the parent carousel,
  same error), gallery-dl (`HTTP redirect to login page`), and curling the post
  page HTML (511 KB JS shell — no `og:image`, no `display_url`, no scontent URLs).
- `instagram:user` (profile listing) is marked CURRENTLY BROKEN in this yt-dlp
  version (`--list-extractors` output).
- Conclusion: **reels work with yt-dlp (known, unchanged); photo posts do NOT
  with yt-dlp 2026.10.26.** Fallback remains the browser / igram.world route
  (needs the live browser — not testable from this subagent). Re-test after
  `yt-dlp -U`; a newer yt-dlp may fix photo posts. Do NOT use `--cookies` /
  login to work around this — public-only rule.

## 2. Pinterest — PASS (two working paths)

- Pin URLs came verbatim from web-search results (no guessing):
  `https://ca.pinterest.com/pin/608126755916037905/sent/?invite_code=...` and
  `https://in.pinterest.com/pin/where-dreams-lift-off--515028907410317675/sent/?invite_code=...`.
  Canonical `https://www.pinterest.com/pin/<id>/` also works (verified with
  `--list-formats` on pin 608126755916037905).
- yt-dlp command (worked on both pins, no login):
  `~/workspace/.ytdlp-venv/bin/yt-dlp --no-playlist -o 'pinterest-%(id)s.%(ext)s' '<pin-url>'`
  Both pins happened to be VIDEO pins (HLS → mp4). yt-dlp Pinterest search
  (`.../search/pins/?q=...`) does NOT work: `HTTP Error 404` from
  PinterestCollection.
- gallery-dl (installed 2026-11-09 into `~/workspace/.gallerydl-venv`,
  version 1.32.19, pure-Python + pip) — Pinterest SEARCH works anonymously:
  `~/workspace/.gallerydl-venv/bin/gallery-dl --get-urls --range 1-2 'https://www.pinterest.com/search/pins/?q=spacex%20falcon%209'`
  → returned `https://i.pinimg.com/originals/e7/41/64/e74164eedccda144bf544d1085a302d7.jpg`
  (+ one video m3u8). Plain curl downloaded it: 1364×2048 JPEG, verified.
- Licence warning: pins are usually reposts — trace a pin to its ORIGINAL
  source before reuse; record that source, not Pinterest, in the manifest.

## 3a. image-search CLI — PASS

- `/opt/hatch/bin/image-search "Falcon 9 launch" --max-results 5` → 5 results.
  Best pick: `https://cdn.mos.cms.futurecdn.net/9KdYDhh3PnY4XArFgL7EKg-1920-80.png`
  (space.com). Downloaded with the skill's curl preflight pattern → 1920×1080
  PNG, 1.3 MB, verified. (First result's `media_url` had an HTML-escaped
  `?w=480&amp` query — skipped per the skill's prefer-clean-URL rule.)
- Limitation: **no licence metadata** — treat as press / fair-use-commentary
  unless the source page says otherwise. Best for topical/current images.

## 3b. Openverse API — PASS with caveats

- `https://api.openverse.org/v1/images/?q=Falcon%209%20launch&page_size=5`
  (no key) → 240 results with `url` + `license` + `creator` +
  `foreign_landing_url`. `license_type=commercial` filter works (returns CC-BY
  etc.); unfiltered top results were mostly `by-nc-nd` / `by-nc-sa` — DO NOT
  use NC licences without checking; always pass `license_type=commercial`.
- Download caveat: Flickr's static CDN returns **403 to a bare/short-UA curl**.
  Works with a full desktop Chrome UA + the photo-page Referer:
  `-A 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36' -H 'Referer: <foreign_landing_url>'`.
- Resolution caveat: Flickr `_b` files top out ~1024px on the long side
  (downloaded file 1023×735) — **below the 1600px quality gate**. Use
  `--allow-small` knowingly, or prefer `source=wikimedia` results from
  Openverse (those go up to 8256×5504, CC-BY).

## 3c. Wikimedia Commons API — PASS, best of the three

- `https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrsearch=Falcon%209%20launch&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url%7Cextmetadata%7Csize&iiurlwidth=1600`
  (send a descriptive UA) → licence + artist in `extmetadata`, originals
  3000–4379px. Falcon 9 results: CC0 (SpaceX) and Public domain (U.S. Space
  Force). `iiurlwidth=1600` returns 1920px thumbs (Commons rounds up).
- Downloaded thumb → `commons-falcon9.jpg` 1920×1280, verified.
- Note: ISRO images come back as `GODL-India` (Government Open Data Licence –
  India, attribution-required, commercial OK) — accepted in the helper script.
- Note: Commons thumbs for some files are **WebP despite a .jpg-looking URL** —
  always verify with `file` and rename to the real extension.
- Verdict: **Commons first** for hero images (licence clarity + resolution +
  reliability: no UA tricks, no 403s). Openverse second (licence clarity good,
  resolution often ~1024px). image-search third for licensing but best for
  topical/current images.

## 5. Helper-script smoke test — PASS 4/4

`~/workspace/tools/fetch-image.sh` (chmod +x) run once per mode, each producing
a verified file + a JSON manifest entry on stdout, licence/credit on stderr:
commons → `script-commons3.webp`; openverse → `script-openverse.jpg`;
imagesearch → `script-imagesearch.jpg`; pinterest (video pin) →
`script-pinterest.jpg` (first frame via ffmpeg). Instagram mode was NOT
smoke-passed — it fails exactly as in §1 and the script now documents that.

## Manifest-style entries (from the verified downloads)

```json
{"id":"imgsearch-falcon9","type":"image","path":"imgsearch-falcon9.png","source_url":"https://cdn.mos.cms.futurecdn.net/9KdYDhh3PnY4XArFgL7EKg-1920-80.png","license":"unknown — press/fair-use-commentary","credit":"Source: https://www.space.com/spacex-starlink-launch-falcon-9-13th-flight","width":1920,"height":1080}
{"id":"openverse-falcon9","type":"image","path":"openverse-falcon9.jpg","source_url":"https://live.staticflickr.com/1922/44458801714_cac12eabe7_b.jpg","license":"CC-BY (commercial filter)","credit":"SpaceX Falcon 9 Launch from Vandenberg, CA — Oct 7 2018, via Openverse/Flickr (creator not recorded in this test run — re-check foreign_landing_url before publishing)","width":1023,"height":735}
{"id":"commons-falcon9","type":"image","path":"commons-falcon9.jpg","source_url":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/2016_Falcon_9_at_Vandenberg_Air_Force_Base.jpg/1920px-2016_Falcon_9_at_Vandenberg_Air_Force_Base.jpg","license":"CC0","credit":"SpaceX","width":1920,"height":1280}
{"id":"pinterest-search-falcon9","type":"image","path":"pinterest-search-falcon9.jpg","source_url":"https://i.pinimg.com/originals/e7/41/64/e74164eedccda144bf544d1085a302d7.jpg","license":"unknown — trace pin to original source before reuse","credit":"Found via gallery-dl Pinterest search 'spacex falcon 9'","width":1364,"height":2048}
```
