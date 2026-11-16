#!/usr/bin/env bash
# fetch-clip.sh — one command to source a real video clip with licence + credit.
# Usage: fetch-clip.sh <commons|mixkit|coverr|pexels|pixabay|reel> <url-or-query> <out-stem>
# Output: manifest JSON on stdout, licence/credit and errors on stderr.
# Env: PEXELS_API_KEY, PIXABAY_API_KEY, COVERR_API_KEY (never write keys to files).
# Rule: one fetch at a time. For Instagram, wait >=60s between fetches, retry once, never log in.
set -euo pipefail

if [ "$#" -lt 3 ]; then
  echo "usage: fetch-clip.sh <commons|mixkit|coverr|pexels|pixabay|reel> <url-or-query> <out-stem>" >&2
  exit 2
fi

SOURCE="$1"
QUERY="$2"
STEM="$3"
OUTDIR="${CLIP_OUTDIR:-$PWD/03-assets/video}"
mkdir -p "$OUTDIR"
UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36'
PYBIN=$(command -v python3 || command -v python || true)
[ -n "$PYBIN" ] || die "missing tool: python3"

die() { echo "fetch-clip: $*" >&2; exit 1; }
need() { command -v "$1" >/dev/null 2>&1 || die "missing tool: $1"; }
need curl
need ffprobe

json_get() { "$PYBIN" -c "$1"; }

measure_and_emit() {
  local path="$1" license="$2" credit="$3" page="$4" source="$5"
  local w h dur bytes
  bytes=$(wc -c < "$path")
  if [ "${bytes:-0}" -gt 209715200 ]; then
    rm -f "$path"
    die "clip over 200 MB (${bytes} bytes); pick a shorter or lower-resolution source"
  fi
  w=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of default=nokey=1:noprint_wrappers=1 "$path" 2>/dev/null | head -n 1)
  h=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of default=nokey=1:noprint_wrappers=1 "$path" 2>/dev/null | head -n 1)
  dur=$(ffprobe -v error -show_entries format=duration -of default=nokey=1:noprint_wrappers=1 "$path" 2>/dev/null | head -n 1)
  [ -n "$w" ] && [ -n "$h" ] && [ -n "$dur" ] || die "ffprobe could not read $path"
  awk -v w="$w" -v h="$h" -v d="$dur" 'BEGIN { if (w+0 < 1080 || h+0 < 600 || d+0 < 3) exit 1 }' \
    || die "quality gate failed: ${w}x${h}, ${d}s (need >=1080 wide, >=3s)"
  echo "licence: $license | credit: $credit | source: $source | page: $page" >&2
  "$PYBIN" - "$path" "$license" "$credit" "$page" "$source" "$w" "$h" "$dur" <<'PY'
import json, sys
p, lic, cred, page, src, w, h, d = sys.argv[1:9]
print(json.dumps({
    "path": p,
    "type": "video",
    "source_url": page,
    "publisher": cred,
    "license": lic,
    "credit": "Source: " + cred,
    "width": int(w),
    "height": int(h),
    "duration": round(float(d), 2),
    "claim_id": None,
    "notes": "fetched via " + src,
}))
PY
}

URL=""
PAGE=""
LICENSE=""
CREDIT=""
PUBLISHER=""
EXT="mp4"

case "$SOURCE" in
  commons)
    ENC=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$QUERY" 2>/dev/null || python -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$QUERY")
    API="https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrsearch=${ENC}%20filetype%3Avideo&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url%7Cextmetadata%7Csize"
    RAW=$(curl -fsSL --max-time 30 -A 'AssetHunter/1.0' "$API") || die "Commons API failed"
    URL=$(printf '%s' "$RAW" | json_get '
import json,sys
d=json.load(sys.stdin)
for p in d.get("query",{}).get("pages",{}).values():
    i=p.get("imageinfo",[{}])[0]
    if i.get("url"):
        print(i["url"]); break')
    LICENSE=$(printf '%s' "$RAW" | json_get '
import json,sys,re
d=json.load(sys.stdin)
for p in d.get("query",{}).get("pages",{}).values():
    m=p.get("imageinfo",[{}])[0].get("extmetadata",{})
    print(re.sub("<[^>]+>","",m.get("LicenseShortName",{}).get("value","unknown"))); break')
    CREDIT=$(printf '%s' "$RAW" | json_get '
import json,sys,re
d=json.load(sys.stdin)
for p in d.get("query",{}).get("pages",{}).values():
    m=p.get("imageinfo",[{}])[0].get("extmetadata",{})
    print(re.sub("<[^>]+>","",m.get("Artist",{}).get("value","Wikimedia Commons"))); break')
    PUBLISHER="Wikimedia Commons"
    PAGE="https://commons.wikimedia.org/wiki/File:${ENC}"
    [ -n "$URL" ] || die "no Commons video found for: $QUERY"
    ;;

  mixkit)
    SLUG=$(python3 -c "import re,sys;print(re.sub('[^a-z0-9-]+','-',sys.argv[1].lower()).strip('-'))" "$QUERY" 2>/dev/null || echo "$QUERY")
    PAGE="https://mixkit.co/free-stock-video/${SLUG}/"
    HTML=$(curl -fsSL --max-time 30 -A "$UA" "$PAGE") || die "Mixkit page failed"
    URL=$(printf '%s' "$HTML" | grep -oE 'https://assets\.mixkit\.co/videos/preview/[^"'"'"' ]+\.mp4' | head -n 1 || true)
    [ -n "$URL" ] || die "no Mixkit clip found for: $QUERY"
    LICENSE="Mixkit Free License (commercial use, no attribution required)"
    CREDIT="Mixkit"
    PUBLISHER="Mixkit"
    ;;

  coverr)
    [ -n "${COVERR_API_KEY:-}" ] || die "COVERR_API_KEY not set; get a free key at coverr.co, store it in the environment"
    RAW=$(curl -fsSL --max-time 30 -H "Authorization: Bearer ${COVERR_API_KEY}" \
      "https://api.coverr.co/videos?query=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$QUERY")&page_size=5") || die "Coverr API failed"
    URL=$(printf '%s' "$RAW" | json_get '
import json,sys
d=json.load(sys.stdin)
for v in d.get("videos",d.get("results",[])):
    for f in v.get("files",[]):
        if f.get("width",0)>=1080 and f.get("url"):
            print(f["url"]); sys.exit()
    if v.get("url"): print(v["url"]); break')
    CREDIT=$(printf '%s' "$RAW" | json_get '
import json,sys
d=json.load(sys.stdin)
v=(d.get("videos") or d.get("results") or [{}])[0]
print(v.get("creator",{}).get("name","Coverr") if isinstance(v.get("creator"),dict) else "Coverr")')
    LICENSE="Coverr Free License (commercial use, no attribution required)"
    PUBLISHER="Coverr"
    [ -n "$URL" ] || die "no Coverr clip found for: $QUERY"
    ;;

  pexels)
    [ -n "${PEXELS_API_KEY:-}" ] || die "PEXELS_API_KEY not set; get a free key at pexels.com/api, store it in the environment"
    RAW=$(curl -fsSL --max-time 30 -H "Authorization: ${PEXELS_API_KEY}" \
      "https://api.pexels.com/videos/search?per_page=5&query=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$QUERY")") || die "Pexels API failed"
    URL=$(printf '%s' "$RAW" | json_get '
import json,sys
d=json.load(sys.stdin)
for v in d.get("videos",[]):
    for f in v.get("video_files",[]):
        if f.get("width",0)>=1080 and f.get("file_type")=="video/mp4":
            print(f["link"]); sys.exit()')
    PUBLISHER=$(printf '%s' "$RAW" | json_get '
import json,sys
d=json.load(sys.stdin)
print((d.get("videos") or [{}])[0].get("user",{}).get("name","Pexels"))')
    LICENSE="Pexels License (free commercial use, no attribution required)"
    CREDIT="$PUBLISHER / Pexels"
    [ -n "$URL" ] || die "no 1080p Pexels clip found for: $QUERY"
    ;;

  pixabay)
    [ -n "${PIXABAY_API_KEY:-}" ] || die "PIXABAY_API_KEY not set; get a free key at pixabay.com/api/docs, store it in the environment"
    RAW=$(curl -fsSL --max-time 30 \
      "https://pixabay.com/api/videos/?key=${PIXABAY_API_KEY}&q=$(python3 -c "import urllib.parse,sys;print(urllib.parse.quote(sys.argv[1]))" "$QUERY")") || die "Pixabay API failed"
    URL=$(printf '%s' "$RAW" | json_get 'import json,sys;d=json.load(sys.stdin);print((d.get("hits") or [{}])[0].get("videos",{}).get("large",{}).get("url",""))')
    CREDIT=$(printf '%s' "$RAW" | json_get 'import json,sys;d=json.load(sys.stdin);print((d.get("hits") or [{}])[0].get("user","Pixabay"))')
    LICENSE="Pixabay Content License (free commercial use)"
    PUBLISHER="Pixabay"
    PAGE=$(printf '%s' "$RAW" | json_get 'import json,sys;d=json.load(sys.stdin);print((d.get("hits") or [{}])[0].get("pageURL",""))')
    [ -n "$URL" ] || die "no Pixabay clip found for: $QUERY"
    ;;

  reel)
    need yt-dlp
    echo "fetch-clip: Instagram rule: one at a time, >=60s pause, retry once, no cookies or login" >&2
    yt-dlp --no-playlist --no-warnings -f 'bv*[height>=1080]+ba/b[height>=1080]/b' \
      --merge-output-format mp4 -o "${OUTDIR}/${STEM}.%(ext)s" "$QUERY" || die "yt-dlp failed (rate limit? wait 60s and retry once)"
    FOUND=$(find "$OUTDIR" -maxdepth 1 -name "${STEM}.*" -type f | head -n 1)
    [ -n "$FOUND" ] || die "yt-dlp produced no file"
    measure_and_emit "$FOUND" "social reel" "Source: platform post" "$QUERY" "reel"
    exit 0
    ;;

  *) die "unknown source: $SOURCE" ;;
esac

OUT="${OUTDIR}/${STEM}.${EXT}"
curl -fsSL --connect-timeout 10 --max-time 180 -A "$UA" -o "$OUT" "$URL" || die "download failed: $URL"
measure_and_emit "$OUT" "$LICENSE" "$CREDIT" "$PAGE" "$SOURCE"
