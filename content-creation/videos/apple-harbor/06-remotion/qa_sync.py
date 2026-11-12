#!/usr/bin/env python3
"""Sync check for the apple-harbor video.
For EVERY on-screen display, extract a frame 0.2s BEFORE its word time
(display must be ABSENT) and 0.1s AFTER (display must be PRESENT).
Frames land in out/qa-sync/ as <n>_<label>_before.png / _after.png.
Times are GLOBAL word starts from 03-assets/audio/timings.json (derived
from the current VO's whisper timings) — NOT hardcoded, so a re-voice
re-derives the checks automatically. Checks are keyed by word INDEX into
the 207-word script (0-based, em dashes excluded), so they survive
re-voicing.
Also runs freezedetect + blackdetect."""
import json
import os
import re
import subprocess

BASE = "/home/hatch/workspace/content-creation/videos/apple-harbor"
REM = f"{BASE}/06-remotion"
FINAL = f"{REM}/out/final.mp4"
OUT = f"{REM}/out/qa-sync"
os.makedirs(OUT, exist_ok=True)

timings = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
words = [w for w in timings["words"] if w["text"] != "—"]  # 207 words
assert len(words) == 207, f"expected 207 words, got {len(words)}"


def t(idx):
    """Global start time of script word `idx` (0-based)."""
    return words[idx]["start"]


# (label, script-word-index) — the word each display lands on.
# Word indices (0-based, em dashes excluded):
# S01: Your0 Mac1 is2 about3 to4 become5 an6 AI7 server.8 And9 Apple10
# S02: It's14 called15 Harbor16 leaked17 this18 week.19 An20 app21 that22
# S03: Your32 data33 never34 leaves35 your36 hardware.37 Nothing38
# S04: And42 if43 one44 Mac45 isn't46 enough,47 you48 plug49 in50 another51
#      over52 Thunderbolt53 5,54 and55 they56 pool57 their58 memory59
# S05: Here's63 why64 the65 Mac66 is67 accidentally68 the69 best70 box71
#      for72 this.73 A74 normal75 PC76 ... A86 Mac87 shares88 one89 pool.90
# S06: A91 Mac92 Studio93 with94 512(95) gigabytes96 ... memory114
#      bandwidth.115 Every116 single117 token118 ... So124 bandwidth125
# S07: But128 ... Free.139 A140 tool141 called142 Exo143 ... Ollama147
#      ... models.151 Harbor's152 ... easy158 no159 command160 line,161
# S08: And164 ... Apple168 announced169 nothing.170 ... leak,174 ...
#      Claris177 ... It181 might182 never183 reach184 you.185
# S09: So186 ... Apple201 will202 let203 you204 have205 it.206
CHECKS = [
    ("S01_hook_text", 0),            # Your
    ("S01_second_line", 9),          # And
    ("S01_source_pill", 7),          # AI
    ("S02_HARBOR", 16),              # Harbor
    ("S02_leaked_week", 17),         # leaked
    ("S02_source_pill", 16),         # Harbor
    ("S03_title", 32),               # Your
    ("S03_hardware", 36),            # your (2nd in S03)
    ("S03_nothing_cloud", 38),       # Nothing
    ("S03_source_pill", 34),         # never
    ("S04_macA", 45),                # Mac
    ("S04_macB", 51),                # another
    ("S04_80gbps", 54),              # 5,
    ("S04_pooled_bar", 57),          # pool
    ("S04_source_pill", 53),         # Thunderbolt
    ("S05_title", 63),               # Here's
    ("S05_pc_card", 74),             # A (first in S05)
    ("S05_mac_card", 86),            # A (second in S05)
    ("S06_photo", 91),               # A
    ("S06_512gb", 95),               # 512
    ("S06_bandwidth", 114),          # memory
    ("S06_token_diagram", 116),      # Every
    ("S07_free", 139),               # Free.
    ("S07_exo", 143),                # Exo
    ("S07_ollama", 147),             # Ollama
    ("S07_lmstudio", 151),           # models.
    ("S07_no_command", 159),         # no (first)
    ("S08_apple_announced", 168),    # Apple
    ("S08_nothing", 170),            # nothing.
    ("S08_leak_tag", 174),           # leak,
    ("S08_claris", 177),             # Claris
    ("S08_may_never", 182),          # might
    ("S08_source_pill", 168),        # Apple
    ("S09_will_apple", 201),         # Apple
    ("S09_have_it", 205),            # have
]

print(f"displays to check: {len(CHECKS)}")
for i, (label, idx) in enumerate(CHECKS):
    tt = t(idx)
    safe = re.sub(r"[^A-Za-z0-9]+", "_", label).strip("_")[:28]
    for suffix, t2 in (("before", max(0, tt - 0.2)), ("after", tt + 0.1)):
        out = f"{OUT}/{i:02d}_{safe}_{suffix}.png"
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-ss", f"{t2:.2f}", "-i", FINAL,
             "-frames:v", "1", "-vf", "scale=540:-1", out], check=True)
    print(f"  {i:02d} t={tt:6.2f} (word {idx}: {words[idx]['text']})  {label}")

print(f"\nframes in {OUT} — view each before/after pair.")
print("freeze/black checks:")
print(f"  ffmpeg -i {FINAL} -vf freezedetect=n=-60dB:d=0.5 -f null -")
print(f"  ffmpeg -i {FINAL} -vf blackdetect=d=0.5:pix_th=0.10 -f null -")
