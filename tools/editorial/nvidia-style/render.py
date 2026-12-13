"""Rebuild the 60s reference, including the original pilot mix and optional subtitles."""

from pathlib import Path
import argparse
import os
import subprocess as sp
import sys
import json

os.chdir(Path(__file__).resolve().parent)
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--size", type=int, choices=[640, 960, 1280, 1920], default=960)
parser.add_argument(
    "--stills", action="store_true", help="Render two storyboard sheets only"
)
args = parser.parse_args()
w = args.size
h = w * 9 // 16
output = Path(f"build/NVIDIA_Muse_V2_{h}p.mp4")
if not args.stills and output.exists():
    raise SystemExit(f"Keep prior revisions safe. Move {output} before running again.")
sp.run([sys.executable, "prepare.py"], check=True)
if args.stills:
    sp.run([sys.executable, "film.py", "sample"], check=True)
    raise SystemExit(0)
credits = Path("credits.txt").read_text(encoding="utf-8").strip()
args_ffmpeg = [
    "ffmpeg",
    "-n",
    "-v",
    "error",
    "-f",
    "rawvideo",
    "-pixel_format",
    "bgra",
    "-video_size",
    f"{w}x{h}",
    "-framerate",
    "30",
    "-i",
    "pipe:0",
    "-i",
    "assets/mix.m4a",
    "-i",
    "NVIDIA.srt",
    "-map",
    "0:v:0",
    "-map",
    "1:a:0",
    "-map",
    "2:s:0",
    "-vf",
    "scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p",
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-threads",
    "5",
    "-g",
    "60",
    "-crf",
    "16.5" if w == 1920 else "22",
    "-color_primaries",
    "bt709",
    "-color_trc",
    "bt709",
    "-colorspace",
    "bt709",
    "-c:a",
    "copy",
    "-c:s",
    "mov_text",
    "-disposition:s:0",
    "0",
    "-metadata:s:s:0",
    "language=eng",
    "-metadata:s:a:0",
    "language=eng",
    "-metadata",
    "title=Why a Faster Chip Can Lose | NVIDIA | Muse V2",
    "-metadata",
    "artist=The Wrapper Economy",
    "-metadata",
    "comment=" + credits,
    "-t",
    "60",
    "-movflags",
    "+faststart",
    str(output),
]
with sp.Popen(
    [sys.executable, "film.py", "0", "1800", str(w)], stdout=sp.PIPE
) as source:
    try:
        sp.run(args_ffmpeg, stdin=source.stdout, check=True)
    finally:
        source.stdout.close()
    if source.wait() != 0:
        raise SystemExit("Picture stream stopped. The output is incomplete.")
data = json.loads(
    sp.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_streams",
            "-show_format",
            "-of",
            "json",
            str(output),
        ]
    )
)
video, audio, cc = data["streams"]
assert (video["width"], video["height"], video["nb_frames"], video["r_frame_rate"]) == (
    w,
    h,
    "1800",
    "30/1",
)
assert float(data["format"]["duration"]) == 60.0
assert audio["sample_rate"] == "48000" and cc["codec_name"] == "mov_text"
print(
    f"Verified {output} at {w} x {h}, 1,800 frames, 60 seconds and 48 kHz with captions."
)
