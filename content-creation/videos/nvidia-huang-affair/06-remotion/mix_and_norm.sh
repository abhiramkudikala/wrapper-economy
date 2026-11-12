#!/usr/bin/env bash
# Post pipeline for the NVIDIA / Jensen Huang video.
# Audio: VO ONLY (no SFX in the storyboard, no bed).
#   1. Compress the VO FIRST (acompressor threshold -21 dB, ratio 3) so the
#      loudnorm pass does not clip peaks (Kokoro VO has a ~19 dB crest
#      factor — the Amazon lesson).
#   2. Mux compressed VO under the silent render -> out/final-prenorm.mp4
#   3. Two-pass loudnorm (TP -2.0) -> out/final.mp4 (loudnorm_pass.py)
#   4. Light copy crf 23 -> out/final-light.mp4; thumbnail at 1.0s.
set -e
cd "$(dirname "$0")"
export TMPDIR=$HOME/workspace/.hyperframes-tmp

echo "== compress VO + mux under silent render =="
ffmpeg -y -v error \
  -i out/final-silent.mp4 \
  -i public/vo_full.wav \
  -filter_complex "[1:a]acompressor=threshold=-21dB:ratio=3:attack=5:release=100[a1]" \
  -map 0:v -map "[a1]" -c:v copy -c:a aac -b:a 192k -shortest out/final-prenorm.mp4
ffprobe -v error -show_entries format=duration,size -of default=noprint_wrappers=1 out/final-prenorm.mp4

echo "== loudnorm =="
echo "Run: python3 loudnorm_pass.py  (two-pass loudnorm -> out/final.mp4 + light + thumbnail)"
