#!/usr/bin/env bash
# Post pipeline for the labs-election-spending video.
# Mix: VO (0.8) + SFX (0.45) + ambient bed (1.0, already ~-30 dB) ->
#   out/final-prenorm.mp4
# Two-pass loudnorm (TP -2.0) -> out/final.mp4
# Light copy crf 23 -> out/final-light.mp4
# Thumbnail at 1.0s -> out/thumbnail.png
set -e
cd "$(dirname "$0")"
export TMPDIR=$HOME/workspace/.hyperframes-tmp

echo "== compress VO first (Amazon lesson: raw Kokoro ~19 dB crest factor clips the loudnorm pass) =="
ffmpeg -y -v error -i public/vo_full.wav -af "acompressor=threshold=-21dB:ratio=3:attack=5:release=100" out/vo_comp.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 out/vo_comp.wav

echo "== mix VO + SFX + bed =="
ffmpeg -y -v error \
  -i out/final-silent.mp4 \
  -i out/vo_comp.wav \
  -i out/sfx.wav \
  -i out/bed.wav \
  -filter_complex "[1:a]volume=0.8[a1];[2:a]volume=0.45[a2];[3:a]volume=1.0[a3];[a1][a2][a3]amix=inputs=3:normalize=0[aout]" \
  -map 0:v -map "[aout]" -c:v copy -c:a aac -b:a 192k -shortest out/final-prenorm.mp4
ffprobe -v error -show_entries format=duration,size -of default=noprint_wrappers=1 out/final-prenorm.mp4

echo "== loudnorm measure pass =="
ffmpeg -i out/final-prenorm.mp4 -vn -af loudnorm=I=-14:TP=-2.0:LRA=11:print_format=json -f null - 2>&1 | tail -12 > out/loudnorm-measure.json
cat out/loudnorm-measure.json

echo "== loudnorm linear pass (values filled by qa script; see below) =="
echo "Run: python3 loudnorm_pass.py  (reads out/loudnorm-measure.json, writes out/final.mp4)"
