#!/usr/bin/env bash
# Reproducible render for the TeraFab pipeline video (2026-11-08).
# Stack build: Anton/Inter/JetBrains Mono, word-highlight captions,
# HTML evidence cards, count-up hero number. VO = Kokoro af_heart placeholder.
set -euo pipefail
cd "$(dirname "$0")"
export HYPERFRAMES_EXTRACT_CACHE_DIR="${HYPERFRAMES_EXTRACT_CACHE_DIR:-$HOME/workspace/.hyperframes-cache}"
export HYPERFRAMES_PYTHON="${HYPERFRAMES_PYTHON:-$HOME/workspace/.hyperframes-tts-venv/bin/python}"
export TMPDIR="${TMPDIR:-$HOME/workspace/.hyperframes-tmp}"
mkdir -p "$HYPERFRAMES_EXTRACT_CACHE_DIR" "$TMPDIR" ../out
python3 build_composition.py
npm run check
npx --yes hyperframes@0.9.20 render \
  -o "$PWD/../out/final.mp4" \
  --resolution portrait -f 30 -w 2
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate \
  -show_entries format=duration -of default=noprint_wrappers=1 \
  ../out/final.mp4
echo "DONE: ../out/final.mp4"
