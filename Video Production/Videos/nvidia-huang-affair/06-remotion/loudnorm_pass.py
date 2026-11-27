#!/usr/bin/env python3
"""Two-pass loudnorm for the NVIDIA / Jensen Huang video, following the
midterms pattern: first linear pass from the measured values, verify, and
if the verified value is off by more than ~0.5 LUFS, a corrective linear
pass with the intermediate's measured values. Then light copy + thumbnail.
"""
import json, re, subprocess

BASE = "/home/hatch/workspace/content-creation/videos/nvidia-huang-affair/06-remotion"
SRC = f"{BASE}/out/final-prenorm.mp4"


def measure(path):
    r = subprocess.run(
        ["ffmpeg", "-i", path, "-vn",
         "-af", "loudnorm=I=-14:TP=-2.0:LRA=11:print_format=json",
         "-f", "null", "-"],
        capture_output=True, text=True)
    m = re.search(r"\{[^}]*\}", r.stderr[r.stderr.rfind("[Parsed_loudnorm"):])
    return json.loads(m.group(0))


def linear_pass(inp, outp, meas):
    f = (
        f"loudnorm=linear=true:I=-14:TP=-2.0:LRA=11:"
        f"measured_I={meas['input_i']}:measured_TP={meas['input_tp']}:"
        f"measured_LRA={meas['input_lra']}:measured_thresh={meas['input_thresh']}:"
        f"offset={meas['target_offset']}"
    )
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", inp, "-af", f,
         "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", outp],
        check=True)


m0 = measure(SRC)
print(f"pre-norm measured: I {m0['input_i']} / TP {m0['input_tp']} / "
      f"LRA {m0['input_lra']} / thresh {m0['input_thresh']} / offset {m0['target_offset']}")
linear_pass(SRC, f"{BASE}/out/final.mp4", m0)
m1 = measure(f"{BASE}/out/final.mp4")
print(f"after linear pass: I {m1['input_i']} / TP {m1['input_tp']} / LRA {m1['input_lra']}")
i1 = float(m1["input_i"])
if abs(i1 + 14) > 0.5:
    print("corrective linear pass needed")
    linear_pass(f"{BASE}/out/final.mp4", f"{BASE}/out/final-corr.mp4", m1)
    m2 = measure(f"{BASE}/out/final-corr.mp4")
    print(f"after corrective pass: I {m2['input_i']} / TP {m2['input_tp']} / LRA {m2['input_lra']}")
    subprocess.run(["mv", f"{BASE}/out/final-corr.mp4", f"{BASE}/out/final.mp4"], check=True)
    m1 = m2
print(f"FINAL loudness: {m1['input_i']} LUFS, true peak {m1['input_tp']} dB")
# light copy + thumbnail
subprocess.run(
    ["ffmpeg", "-y", "-v", "error", "-i", f"{BASE}/out/final.mp4",
     "-c:v", "libx264", "-crf", "23", "-preset", "medium",
     "-c:a", "copy", f"{BASE}/out/final-light.mp4"], check=True)
subprocess.run(
    ["ffmpeg", "-y", "-v", "error", "-ss", "1.0", "-i", f"{BASE}/out/final.mp4",
     "-frames:v", "1", f"{BASE}/out/thumbnail.png"], check=True)
print("wrote out/final.mp4, out/final-light.mp4, out/thumbnail.png")
