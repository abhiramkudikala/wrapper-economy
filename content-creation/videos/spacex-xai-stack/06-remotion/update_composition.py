#!/usr/bin/env python3
"""Re-time spacex-xai-stack from NEW timings.json (Chatterbox VO).
Updates ONLY timing-derived values:
  - 06-remotion/src/SpaceX.tsx: durationInFrames, Sequence F() bounds,
    Camera frames per shot, every at=/glowAt=/startAt= display time,
    shot-header comments + inline time comments.
  - 06-remotion/src/components.tsx: STAGE_RANGES (S08 white-stage bounds).
  - 06-remotion/qa_sync.py: CHECKS global word times.
  - 06-remotion/make_sfx.py: DUR, EVENTS global times, bed fade window.
  - 05-storyboard/locked-times.md: shot table + duration line.
No visual, transition, layout, script, or storyboard change.
Every replacement asserts exactly one hit.
Validated 2026-11-11 on a 0.9x-scaled copy of the old timings."""
import json
import re

BASE = "/home/hatch/workspace/content-creation/videos/spacex-xai-stack"
OLD = json.load(open(f"{BASE}/03-assets/audio/timings-kokoro.json"))
NEW = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
spoken_lines = [l.strip() for l in open(f"{BASE}/01-script/spoken.txt") if l.strip()]
script_lines = [s.split() for s in spoken_lines]

# flat word index ranges per shot
ranges = []
idx = 0
for line in script_lines:
    ranges.append((idx, idx + len(line)))
    idx += len(line)


def clean(w):
    return w.strip(".,!?—–:;\"'()").lower()


def word_start(timings, shot, text, occ=0):
    a, b = ranges[shot]
    hits = [timings["words"][i] for i in range(a, b)
            if clean(timings["words"][i]["text"]) == clean(text)]
    assert occ < len(hits), f"no {occ}th {text!r} in shot {shot + 1}: {[w['text'] for w in timings['words'][a:b]]}"
    return hits[occ]["start"]


def local(timings, shot, text, occ=0):
    return round(word_start(timings, shot, text, occ) - timings["shots"][shot]["start"], 2)


def fmt(v):
    return f"{v:.2f}".rstrip("0").rstrip(".") if v != 0 else "0"


def rep_once(text, pattern, repl, label, flags=0):
    out, n = re.subn(pattern, repl, text, count=1, flags=flags)
    assert n == 1, f"replacement failed ({n} hits): {label} :: {pattern}"
    return out


# ---------------------------------------------------------------- SpaceX.tsx
p = f"{BASE}/06-remotion/src/SpaceX.tsx"
s = open(p).read()
new_dur = NEW["duration_s"]
new_vo_end = NEW["vo_end_s"]
new_frames = round(new_dur * 30)

s = rep_once(s, r"// Duration [\d.]+s \(VO ends [\d.]+s \+ 1\.4s end-card hold\)\.",
             f"// Duration {new_dur:.2f}s (VO ends {new_vo_end:.2f}s + 1.4s end-card hold).", "duration comment")
s = rep_once(s, r"durationInFrames=\{\d+\} // [\d.]+s \* 30fps \(VO [\d.]+s \+ 1\.4s hold\)",
             f"durationInFrames={{{new_frames}}} // {new_dur:.2f}s * 30fps (VO {new_vo_end:.2f}s + 1.4s hold)", "durationInFrames")

# Sequence bounds + shot-header comment ranges + Camera frames (in shot order)
for i in range(11):
    o, n = OLD["shots"][i], NEW["shots"][i]
    s = rep_once(s, re.escape(f"F({fmt(o['start'])}, {fmt(o['end'])})"),
                 f"F({fmt(n['start'])}, {fmt(n['end'])})", f"S{i+1:02d} Sequence")
    s = rep_once(s, re.escape(f"({o['start']:.2f}–{o['end']:.2f})"),
                 f"({n['start']:.2f}–{n['end']:.2f})", f"S{i+1:02d} header range")
old_frames = re.findall(r"frames=\{(\d+)\}", s)
assert len(old_frames) == 11, f"Camera frames count {len(old_frames)}"
for i in range(11):
    n = NEW["shots"][i]
    want = round((n["end"] - n["start"]) * 30)
    s = rep_once(s, f"frames=\\{{{old_frames[i]}\\}}", f"frames={{{want}}}", f"S{i+1:02d} Camera frames")

# Split into per-shot segments at the {/* SXX markers for at= replacements.
parts = re.split(r"(\{\/\* S\d\d —)", s)
# parts: [pre, marker, body, marker, body, ...]
assert len(parts) == 1 + 11 * 2, f"shot markers: {len(parts)}"
seg = {}
for k in range(11):
    seg[k] = parts[1 + k * 2] + parts[2 + k * 2]


def seg_rep(i, pattern, repl, label):
    seg[i] = rep_once(seg[i], pattern, repl, label)


def L(shot, text, occ=0):  # new local time, formatted
    return fmt(local(NEW, shot, text, occ))


# S01
seg_rep(0, r"(<Pop at=)\{[\d.]+\}( top=\{520\}>)", rf"\g<1>{{{L(0, 'models,')}}}\g<2>", "S01 AI MODELS pop")
seg_rep(0, r"(<Pop at=)\{[\d.]+\}( top=\{720\}>)", rf"\g<1>{{{L(0, 'infrastructure')}}}\g<2>", "S01 INFRA pop")
# S02
seg_rep(1, r'(label="Compute" top=\{420\} at=)\{[\d.]+\}', rf"\g<1>{{{L(1, 'compute.')}}}", "S02 Compute row")
seg_rep(1, r'(label="Power" top=\{580\} at=)\{[\d.]+\}', rf"\g<1>{{{L(1, 'power.')}}}", "S02 Power row")
seg_rep(1, r'(label="Connectivity" top=\{740\} at=)\{[\d.]+\}', rf"\g<1>{{{L(1, 'connectivity.')}}}", "S02 Connectivity row")
seg_rep(1, r"(<Pop at=)\{[\d.]+\}( top=\{920\}>)", rf"\g<1>{{{L(1, 'connectivity.')}}}\g<2>", "S02 rented pop")
# S03 — MonoTag at 0.47 is a fixed offset, not word-tied; keep.
seg_rep(2, r"(Zoomable at=)\{[\d.]+\}", rf"\g<1>{{{L(2, 'wholly')}}}", "S03 zoom wholly")
# S04
seg_rep(3, r'(text="ONE COMPANY NOW HOLDS" top=\{230\} at=)\{[\d.]+\}', rf"\g<1>{{{L(3, 'filing,')}}}", "S04 MonoTag filing")
seg_rep(3, r'(label="LAUNCH" sub="rockets & deployment" top=\{330\} at=)\{[\d.]+\}', rf"\g<1>{{{L(3, 'rockets,')}}}", "S04 LAUNCH layer")
seg_rep(3, r'(label="CONNECTIVITY" sub="satellites & networks" top=\{510\} at=)\{[\d.]+\}', rf"\g<1>{{{L(3, 'satellites,')}}}", "S04 CONNECTIVITY layer")
seg_rep(3, r'(label="COMPUTE \+ ENERGY" sub="data centres & power" top=\{690\} at=)\{[\d.]+\}', rf"\g<1>{{{L(3, 'compute')}}}", "S04 COMPUTE+ENERGY layer")
seg_rep(3, r'(label="AI PRODUCTS" sub="models, customers & revenue" top=\{870\} at=)\{[\d.]+\}', rf"\g<1>{{{L(3, 'AI')}}}", "S04 AI PRODUCTS layer")
seg_rep(3, r"rockets [\d.]+, satellites [\d.]+, AI models [\d.]+, compute [\d.]+",
        f"rockets {L(3, 'rockets,')}, satellites {L(3, 'satellites,')}, AI models {L(3, 'AI')}, compute {L(3, 'compute')}", "S04 comment layers")
# S05
seg_rep(4, r'(label="LAUNCH" sub="puts hardware in orbit" top=\{250\} at=\{0\} glowAt=)\{[\d.]+\}', rf"\g<1>{{{L(4, 'Launch')}}}", "S05 glow Launch")
seg_rep(4, r'(label="CONNECTIVITY" sub="moves the data" top=\{420\} at=\{0\} glowAt=)\{[\d.]+\}', rf"\g<1>{{{L(4, 'Satellites')}}}", "S05 glow Satellites")
seg_rep(4, r'(label="COMPUTE" sub="trains the models" top=\{590\} at=\{0\} glowAt=)\{[\d.]+\}', rf"\g<1>{{{L(4, 'Compute')}}}", "S05 glow Compute")
seg_rep(4, r'(label="ENERGY" sub="powers all of it" top=\{760\} at=\{0\} glowAt=)\{[\d.]+\}', rf"\g<1>{{{L(4, 'Energy')}}}", "S05 glow Energy")
# S06
seg_rep(5, r"(<Pop at=)\{[\d.]+\}( top=\{480\}>)", rf"\g<1>{{{L(5, 'renting')}}}\g<2>", "S06 renting pop")
seg_rep(5, r'(text="GOOGLE" top=\{740\} at=)\{[\d.]+\}', rf"\g<1>{{{L(5, 'Google')}}}", "S06 GOOGLE chip")
seg_rep(5, r'(text="ANTHROPIC" top=\{860\} at=)\{[\d.]+\}', rf"\g<1>{{{L(5, 'Anthropic.')}}}", "S06 ANTHROPIC chip")
seg_rep(5, r"Google\" \([\d.]+\), Anthropic on \"Anthropic\" \([\d.]+\)",
        f"Google\" ({L(5, 'Google')}), Anthropic on \"Anthropic\" ({L(5, 'Anthropic.')})", "S06 comment chips")
# S07
seg_rep(6, r'(value=\{24\} prefix="\$" suffix="B" top=\{990\} startAt=)\{[\d.]+\}', rf"\g<1>{{{L(6, 'twenty-four')}}}", "S07 $24B count-up")
seg_rep(6, r"lands on \"twenty-four\" \([\d.]+\)", f"lands on \"twenty-four\" ({L(6, 'twenty-four')})", "S07 comment 24B")
# S08
seg_rep(7, r"(<Pop at=)\{[\d.]+\}( top=\{380\}>)", rf"\g<1>{{{L(7, 'Proposed,')}}}\g<2>", "S08 PROPOSED pop")
seg_rep(7, r"(<Pop at=)\{[\d.]+\}( top=\{550\}>)", rf"\g<1>{{{L(7, 'Proposed,')}}}\g<2>", "S08 NOT BUILT pop")
seg_rep(7, r'(text="DEC 9 — CITY CONSIDERS TAX BREAKS" top=\{830\} at=)\{[\d.]+\}', rf"\g<1>{{{L(7, 'December')}}}", "S08 DEC9 row")
seg_rep(7, r'(text="NO CAPACITY FIGURES IN THE FILING" top=\{920\} at=)\{[\d.]+\}', rf"\g<1>{{{L(7, 'no')}}}", "S08 NO CAPACITY row")
# S09
seg_rep(8, r"(<Pop at=)\{[\d.]+\}( top=\{420\}>)", rf"\g<1>{{{L(8, 'grid.')}}}\g<2>", "S09 SKIP GRID pop")
seg_rep(8, r"(<Pop at=)\{[\d.]+\}( top=\{700\}>)", rf"\g<1>{{{L(8, 'bet,')}}}\g<2>", "S09 BET pop")
seg_rep(8, r"(<Pop at=)\{[\d.]+\}( top=\{900\}>)", rf"\g<1>{{{L(8, 'moat.')}}}\g<2>", "S09 NOT A MOAT pop")
seg_rep(8, r"on\s+\"grid\" \([\d.]+\);\s+\"\$24B IS A BET\" on \"bet\" \([\d.]+\);\s+\"NOT A MOAT\" on \"moat\" \([\d.]+\)",
        f"on \"grid\" ({L(8, 'grid.')}); \"$24B IS A BET\" on \"bet\" ({L(8, 'bet,')}); \"NOT A MOAT\" on \"moat\" ({L(8, 'moat.')})", "S09 comment")
# S10
seg_rep(9, r'(text="PERMITS" top=\{360\} at=)\{[\d.]+\}', rf"\g<1>{{{L(9, 'Permits,')}}}", "S10 PERMITS chip")
seg_rep(9, r'(text="GAS PRICES" top=\{480\} at=)\{[\d.]+\}', rf"\g<1>{{{L(9, 'gas')}}}", "S10 GAS PRICES chip")
seg_rep(9, r'(text="LOCAL OPPOSITION" top=\{600\} at=)\{[\d.]+\}', rf"\g<1>{{{L(9, 'local')}}}", "S10 OPPOSITION chip")
seg_rep(9, r'(value=\{40\} suffix=" / 41" top=\{760\} startAt=)\{[\d.]+\}', rf"\g<1>{{{L(9, 'forty')}}}", "S10 40/41 count-up")
seg_rep(9, r"lands on \"forty\" \([\d.]+\)", f"lands on \"forty\" ({L(9, 'forty')})", "S10 comment 40/41")
# S11
seg_rep(10, r"(<Pop at=)\{[\d.]+\}( top=\{480\}>)", rf"\g<1>{{{L(10, 'moat')}}}\g<2>", "S11 MOAT? pop")
seg_rep(10, r"(<Pop at=)\{[\d.]+\}( top=\{720\}>)", rf"\g<1>{{{L(10, 'bet')}}}\g<2>", "S11 BET? pop")
seg_rep(10, r"\"MOAT\?\" on \"moat\" \([\d.]+\), \"BET\?\" on \"bet\" \([\d.]+\)",
        f"\"MOAT?\" on \"moat\" ({L(10, 'moat')}), \"BET?\" on \"bet\" ({L(10, 'bet')})", "S11 comment")
# S03 comment: zoom punch on "wholly" (7.01)
seg_rep(2, r"on \"wholly\" \([\d.]+\)", f"on \"wholly\" ({L(2, 'wholly')})", "S03 comment wholly")

s = parts[0] + "".join(seg[k] for k in range(11))
# S03 MonoTag fixed 0.47 must still be present (kept, not word-tied)
assert 'text="THE FILING, NOT A RUMOUR" top={1060} at={0.47}' in s
open(p, "w").write(s)
print("SpaceX.tsx updated")

# ---------------------------------------------------------------- components.tsx
p = f"{BASE}/06-remotion/src/components.tsx"
s = open(p).read()
o8, n8 = OLD["shots"][7], NEW["shots"][7]
s = rep_once(s, re.escape(f"{{start: 0, end: {o8['start']:.2f}, stage: \"dark\"}}"),
             f"{{start: 0, end: {n8['start']:.2f}, stage: \"dark\"}}", "stage dark1")
s = rep_once(s, re.escape(f"{{start: {o8['start']:.2f}, end: {o8['end']:.2f}, stage: \"white\"}}"),
             f"{{start: {n8['start']:.2f}, end: {n8['end']:.2f}, stage: \"white\"}}", "stage white")
s = rep_once(s, re.escape(f"{{start: {o8['end']:.2f}, end: {OLD['duration_s']:.2f}, stage: \"dark\"}}"),
             f"{{start: {n8['end']:.2f}, end: {new_dur:.2f}, stage: \"dark\"}}", "stage dark2")
open(p, "w").write(s)
print("components.tsx STAGE_RANGES updated")

# ---------------------------------------------------------------- qa_sync.py
CHECKS = [
    ("S01_hook_AI_MODELS", 0, "models,", 0),
    ("S01_hook_INFRASTRUCTURE", 0, "infrastructure", 0),
    ("S02_rent_Compute", 1, "compute.", 0),
    ("S02_rent_Power", 1, "power.", 0),
    ("S02_rent_Connectivity", 1, "connectivity.", 0),
    ("S03_SEC_card_zoom_wholly", 2, "wholly", 0),
    ("S04_layer_LAUNCH_rockets", 3, "rockets,", 0),
    ("S04_layer_CONNECTIVITY", 3, "satellites,", 0),
    ("S04_layer_AI_PRODUCTS", 3, "AI", 0),
    ("S04_layer_COMPUTE_ENERGY", 3, "compute", 0),
    ("S05_glow_Launch", 4, "Launch", 0),
    ("S05_glow_Satellites", 4, "Satellites", 0),
    ("S05_glow_Compute", 4, "Compute", 0),
    ("S05_glow_Energy", 4, "Energy", 0),
    ("S06_renting_pop", 5, "renting", 0),
    ("S06_chip_GOOGLE", 5, "Google", 0),
    ("S06_chip_ANTHROPIC", 5, "Anthropic.", 0),
    ("S07_24B_countup", 6, "twenty-four", 0),
    ("S08_white_PROPOSED", 7, "Proposed,", 0),
    ("S08_DEC9_row", 7, "December", 0),
    ("S08_NO_CAPACITY_row", 7, "no", 0),
    ("S09_SKIP_GRID_WAIT", 8, "grid.", 0),
    ("S09_BET", 8, "bet,", 0),
    ("S09_NOT_A_MOAT", 8, "moat.", 0),
    ("S10_chip_PERMITS", 9, "Permits,", 0),
    ("S10_chip_GAS_PRICES", 9, "gas", 0),
    ("S10_chip_OPPOSITION", 9, "local", 0),
    ("S10_40of41_countup", 9, "forty", 0),
    ("S11_MOAT", 10, "moat", 0),
    ("S11_BET", 10, "bet", 0),
]
lines = [f'    ("{label}", {word_start(NEW, sh, w, occ):.2f}),' for label, sh, w, occ in CHECKS]
p = f"{BASE}/06-remotion/qa_sync.py"
s = open(p).read()
s2, n = re.subn(r"CHECKS = \[(.*?)\n\]", "CHECKS = [\n" + "\n".join(lines) + "\n]", s, count=1, flags=re.S)
assert n == 1
open(p, "w").write(s2)
print(f"qa_sync.py CHECKS updated ({len(CHECKS)} checks)")

# ---------------------------------------------------------------- make_sfx.py
# (label, time) in file order
SFX = [
    ("shot_start", 0, None), ("word", 0, "models,"), ("word", 0, "infrastructure"),
    ("word", 1, "compute."), ("word", 1, "power."), ("word", 1, "connectivity."),
    ("shot_start", 2, None), ("word", 2, "wholly"),
    ("word", 3, "rockets,"), ("word", 3, "satellites,"), ("word", 3, "AI"), ("word", 3, "compute"),
    ("word", 4, "Launch"), ("word", 4, "Satellites"), ("word", 4, "Compute"), ("word", 4, "Energy"),
    ("word", 5, "renting"), ("word", 5, "Google"), ("word", 5, "Anthropic."),
    ("shot_start", 6, None), ("word", 6, "twenty-four"),
    ("shot_start", 7, None), ("word", 7, "December"), ("word", 7, "no"),
    ("word", 8, "grid."), ("word", 8, "bet,"), ("word", 8, "moat."),
    ("word", 9, "Permits,"), ("word", 9, "gas"), ("word", 9, "local"),
    ("word", 9, "forty"),
    ("word", 10, "moat"), ("word", 10, "bet"),
]
assert len(SFX) == 33
new_times = []
for kind, sh, w in SFX:
    new_times.append(NEW["shots"][sh]["start"] if kind == "shot_start" else word_start(NEW, sh, w))
p = f"{BASE}/06-remotion/make_sfx.py"
s = open(p).read()
old_events = re.findall(r"\(\s*([\d.]+),\s*(?:pop|ding|chime|brush|whoosh|thud|tick)\(\)\)", s)
assert len(old_events) == 33, f"SFX events found {len(old_events)}"
# replace in order, one at a time
for old_t, new_t in zip(old_events, new_times):
    pat = r"\(\s*" + re.escape(old_t) + r",\s*((?:pop|ding|chime|brush|whoosh|thud|tick)\(\))\)"
    s2, n = re.subn(pat, f"({new_t:.2f}, \\1)", s, count=1)
    assert n == 1, f"SFX replace failed for {old_t}"
    s = s2
closer = word_start(NEW, 10, "So")
fo0, fo1 = closer - 2.36, closer - 0.36
s = rep_once(s, r"is [\d.]+s of mono 48kHz audio", f"is {new_dur:.2f}s of mono 48kHz audio", "sfx docstring DUR")
s = rep_once(s, rf"{re.escape(f'{OLD['shots'][10]['first_word_start']:.2f}')}s\)\. No section",
             f"{closer:.2f}s). No section", "sfx docstring closer")
s = rep_once(s, r"DUR = [\d.]+", f"DUR = {new_dur:.2f}", "sfx DUR")
s = rep_once(s, r"fade out [\d.]+-[\d.]+s \(no music over the closer at [\d.]+s\)",
             f"fade out {fo0:.2f}-{fo1:.2f}s (no music over the closer at {closer:.2f}s)", "bed fade comment")
s = rep_once(s, re.escape(f"{OLD['shots'][10]['first_word_start'] - 2.36:.1f} -> {OLD['shots'][10]['first_word_start'] - 0.36:.1f} s: NO music"),
             f"{fo0:.2f} -> {fo1:.2f} s: NO music", "bed fade docstring range")
s = rep_once(s, r"fo0, fo1 = int\([\d.]+ \* SR\), int\([\d.]+ \* SR\)",
             f"fo0, fo1 = int({fo0:.2f} * SR), int({fo1:.2f} * SR)", "bed fade values")
open(p, "w").write(s)
print(f"make_sfx.py updated (DUR {new_dur:.2f}s, bed fade {fo0:.2f}–{fo1:.2f}s)")

# ---------------------------------------------------------------- locked-times.md
p = f"{BASE}/05-storyboard/locked-times.md"
s = open(p).read()
for i in range(11):
    o, n = OLD["shots"][i], NEW["shots"][i]
    s = rep_once(s, re.escape(f"| S{i+1:02d} | {o['start']:.2f}–{o['end']:.2f}s | first word {o['first_word_start']:.2f}s |"),
                 f"| S{i+1:02d} | {n['start']:.2f}–{n['end']:.2f}s | first word {n['first_word_start']:.2f}s |",
                 f"locked-times S{i+1:02d}")
s = rep_once(s, re.escape(f"Duration: {OLD['duration_s']:.2f}s (VO ends {OLD['vo_end_s']:.2f}s)"),
             f"Duration: {new_dur:.2f}s (VO ends {new_vo_end:.2f}s)", "locked-times duration")
open(p, "w").write(s)
print("locked-times.md updated")
print(f"NEW duration {new_dur:.2f}s (was {OLD['duration_s']:.2f}s), VO ends {new_vo_end:.2f}s, frames {new_frames}")
