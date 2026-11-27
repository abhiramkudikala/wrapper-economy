"""Read the actual release encode. Automatic checks cover format and signal integrity."""

import json
import re
import subprocess
from fractions import Fraction
from pathlib import Path


def inspect_media(path, kind, deep):
    path = Path(path).resolve(strict=True)
    probe = subprocess.run(["ffprobe", "-v", "error", "-show_format", "-show_streams",
                            "-of", "json", str(path)], capture_output=True, text=True, check=True)
    metadata = json.loads(probe.stdout)
    video = next((s for s in metadata["streams"] if s["codec_type"] == "video"
                  and not s.get("disposition", {}).get("attached_pic")), {})
    audio = next((s for s in metadata["streams"] if s["codec_type"] == "audio"), {})
    shape = (video.get("width"), video.get("height"))
    target = (1080, 1920) if kind == "short" else (1920, 1080)
    duration = float(metadata["format"]["duration"])
    rates = (video.get("avg_frame_rate"), video.get("r_frame_rate"))
    fps = next((Fraction(v) for v in rates if v not in (None, "0/0", "N/A")), 0)
    checks = [
        (shape == target, f"picture {shape[0]}x{shape[1]} (target {target[0]}x{target[1]})"),
        (fps == 30, f"frame rate {fps} fps"),
        (video.get("codec_name") == "h264" and audio.get("codec_name") == "aac",
         f"codecs {video.get('codec_name')} / {audio.get('codec_name')}"),
    ]
    bounds = (30, 40) if kind == "short" else (480, 720)
    notes = [f"Runtime {duration:.2f}s (house target {bounds[0]}–{bounds[1]}s)."]
    if deep:
        if not video or not audio:
            raise ValueError("A picture stream and a sound stream are required for deep QA")
        filters = "blackdetect=d=0.10:pix_th=0.10,freezedetect=n=-60dB:d=1.5"
        command = ["ffmpeg", "-nostdin", "-hide_banner", "-nostats", "-v", "info", "-i", str(path),
                   "-map", f"0:{video['index']}", "-map", f"0:{audio['index']}", "-vf", filters,
                   "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"]
        output = subprocess.run(command, capture_output=True, text=True, check=True).stderr
        blocks = re.findall(r'\{\s*"input_i".*?\}', output, flags=re.DOTALL)
        if not blocks:
            raise ValueError("FFmpeg did not report integrated loudness")
        levels = json.loads(blocks[-1])
        integrated, peak = float(levels["input_i"]), float(levels["input_tp"])
        black = re.findall(r"black_start:([\d.]+)", output)
        frozen = re.findall(r"lavfi\.freezedetect\.freeze_start: ([\d.]+)", output)
        checks.extend([
            (abs(integrated + 14) <= 1, f"integrated {integrated:.2f} LUFS (house review band -15 to -13)"),
            (peak < -1, f"true peak {peak:.2f} dBTP (target below -1)"),
            (not black, f"black events >=0.10s: {len(black)}. Starts in seconds: {', '.join(black) or 'none'}"),
            (not frozen, f"freezes >=1.5s: {len(frozen)}. Starts in seconds: {', '.join(frozen) or 'none'}"),
        ])
    else:
        notes.append("Sound level, black intervals and freezes require --deep.")
    notes.append("Human review: script and spoken words, first-frame proof, caption sync, reveal, asset rights and cover.")
    return all(ok for ok, _ in checks), [("PASS  " if ok else "REVIEW  ") + s for ok, s in checks] + notes
