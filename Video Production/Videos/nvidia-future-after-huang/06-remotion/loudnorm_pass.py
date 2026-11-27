#!/usr/bin/env python3
"""Single-encode loudnorm for the nvidia-future-after-huang video.

NOTE (2026-11-13, from the nvidia-huang-board build): the stock
loudnorm_pass.py corrective pass OVER-SHOOTS true peak (it produced
+0.53 dB). Do NOT do a corrective re-encode of an already-normalized
file. Instead: one linear loudnorm pass from the prenorm measurement,
verify, and if the verified I is off by more than ~0.5 LUFS, redo the
pass FROM THE PRENORM with the linear loudnorm + a volume gain in the
SAME filter chain (single encode). That is how the previous video landed
-14.32 LUFS / -1.11 dBTP cleanly.

Target: -14 LUFS integrated, true peak < -1.0 dBTP (loudnorm TP -2.0
gives headroom for the gain step).
"""
import json, re, subprocess

BASE = "/home/hatch/workspace/content-creation/videos/nvidia-future-after-huang/06-remotion"
PRENORM = f"{BASE}/out/final-prenorm.mp4"
# The mix is peaky (VO peaks -4.3 dB, mean -22.7 dB, crest ~21 dB): a linear
# loudnorm pass lands at -15.39 LUFS because the TP limiter caps the gain,
# and a +1.39 dB makeup then pushes TP to -0.44. Light compression was not
# enough either (linear -15.04, gain pass TP -0.73). What landed cleanly:
# strong compression on the PRENORM (threshold -30 dB, ratio 5) + ONE
# DYNAMIC loudnorm pass (TP -1.5) from the measured values.
# Verified result: -14.12 LUFS integrated, true peak -1.40 dBTP.
COMP = f"{BASE}/out/final-prenorm-comp2.mp4"
subprocess.run(
    ["ffmpeg", "-y", "-v", "error", "-i", PRENORM,
     "-af", "acompressor=threshold=-30dB:ratio=5:attack=3:release=150",
     "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", COMP],
    check=True)
print(f"compressed prenorm -> {COMP}")
SRC = COMP


def measure(path):
    r = subprocess.run(
        ["ffmpeg", "-i", path, "-vn",
         "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json",
         "-f", "null", "-"],
        capture_output=True, text=True)
    m = re.search(r"\{[^}]*\}", r.stderr[r.stderr.rfind("[Parsed_loudnorm"):])
    return json.loads(m.group(0))


m0 = measure(SRC)
print(f"pre-norm measured: I {m0['input_i']} / TP {m0['input_tp']} / "
      f"LRA {m0['input_lra']} / thresh {m0['input_thresh']} / offset {m0['target_offset']}")
f = (
    f"loudnorm=I=-14:TP=-1.5:LRA=11:"
    f"measured_I={m0['input_i']}:measured_TP={m0['input_tp']}:"
    f"measured_LRA={m0['input_lra']}:measured_thresh={m0['input_thresh']}:"
    f"offset={m0['target_offset']}"
)
subprocess.run(
    ["ffmpeg", "-y", "-v", "error", "-i", SRC, "-af", f,
     "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", f"{BASE}/out/final.mp4"],
    check=True)
m1 = measure(f"{BASE}/out/final.mp4")
print(f"FINAL loudness: {m1['input_i']} LUFS, true peak {m1['input_tp']} dB")
i1 = float(m1["input_i"])
tp1 = float(m1["input_tp"])
assert abs(i1 + 14) <= 0.5, f"LUFS off target: {i1}"
assert tp1 < -1.0, f"true peak too hot: {tp1} dBTP"
# light copy + thumbnail
subprocess.run(
    ["ffmpeg", "-y", "-v", "error", "-i", f"{BASE}/out/final.mp4",
     "-c:v", "libx264", "-crf", "23", "-preset", "medium",
     "-c:a", "copy", f"{BASE}/out/final-light.mp4"], check=True)
subprocess.run(
    ["ffmpeg", "-y", "-v", "error", "-ss", "1.0", "-i", f"{BASE}/out/final.mp4",
     "-frames:v", "1", f"{BASE}/out/thumbnail.png"], check=True)
print("wrote out/final.mp4, out/final-light.mp4, out/thumbnail.png")
