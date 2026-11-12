#!/bin/bash
# fetch-reel.sh — fetch an Instagram reel straight from its link, no browser.
# Usage: ./fetch-reel.sh <reel-url> [v-number]
#   e.g. ./fetch-reel.sh https://www.instagram.com/reel/Dd6U-v6MMiY/ v20
# Output: references/reel-<id>.mp4 (VP9/H.264 as served, 1080x1920).
# Instagram rate-limits anonymous fetches: if a fetch fails with
# "exceeded the rate-limit", wait ~60s and retry. Fetch one at a time.
set -euo pipefail
cd "$(dirname "$0")"
URL="${1:?usage: fetch-reel.sh <reel-url> [v-number]}"
ID=$(echo "$URL" | sed -E 's#.*/reel/([A-Za-z0-9_-]+)/?.*#\1#')
OUT="reel-${ID}.mp4"
YTDLP="$HOME/workspace/.ytdlp-venv/bin/yt-dlp"
echo "Fetching $ID -> $OUT"
"$YTDLP" --no-playlist -o "reel-${ID}.%(ext)s" "$URL"
# yt-dlp may emit .webm for some reels; normalise to .mp4 name if needed
if [ ! -f "$OUT" ]; then
  for f in reel-${ID}.*; do
    case "$f" in *.mp4) ;; *) echo "renaming $f -> $OUT"; mv "$f" "$OUT";; esac
  done
fi
ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height,r_frame_rate,codec_name -of default=noprint_wrappers=1 "$OUT"
md5sum "$OUT" | cut -c1-8
echo "Done: $OUT"
