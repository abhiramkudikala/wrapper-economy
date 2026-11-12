#!/usr/bin/env python3
"""Re-time Meta.tsx + components.tsx for the Chatterbox re-voice.

Reads 03-assets/audio/timings.json (new, Chatterbox) and rewrites ONLY the
timing-derived values in 06-remotion/src/Meta.tsx and
06-remotion/src/components.tsx:
  - durationInFrames, Sequence F(start,end) bounds, Camera frames={N}
  - every display-event at={} / startAt / hlAt / times={[]} value, derived
    from the new word starts (shot-local)
  - STAGE_RANGES (S07 white-stage global bounds) in components.tsx
  - the shot-range / word-time comments next to those values
Fixed design offsets (the 0.15s pop-in after shot start, transition durs)
are NOT word-derived and are left alone. No visual, layout, transition,
or copy change. Each old string is asserted to occur exactly as expected
before replacement; the script prints a before/after table.
Run AFTER compute_timings.py has produced the new timings.json.
Usage: python3 patch_timings_chatterbox.py"""
import json
import math
import os
import re
import sys


def rhu(x):
    """Round half up (JS Math.round semantics — Python round() is banker's
    and would give 181 for 181.5, where the original build has 182)."""
    return math.floor(x + 0.5)

BASE = os.path.expanduser("~/workspace/content-creation/videos/meta-comeback")
OLD = json.load(open(f"{BASE}/03-assets/audio/timings-kokoro.json"))
NEW = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
spoken_lines = [l.strip() for l in open(f"{BASE}/01-script/spoken.txt") if l.strip()]
script_lines = [s.split() for s in spoken_lines]

# --- per-shot word lists (global starts) from timings.json ---
shot_words = []
idx = 0
for line in script_lines:
    n = len(line)
    shot_words.append(NEW["words"][idx:idx + n])
    idx += n


def norm(w):
    return w.strip(".,!?—–:;\"'()").lower()


def local(shot_idx, text, occ=0):
    """Shot-local start of the occ-th word `text` in shot shot_idx."""
    hits = [w for w in shot_words[shot_idx] if norm(w["text"]) == text.lower()]
    assert occ < len(hits), f"no {occ}th '{text}' in shot {shot_idx + 1}: {[w['text'] for w in shot_words[shot_idx]]}"
    return round(hits[occ]["start"] - NEW["shots"][shot_idx]["start"], 2)


def fmt(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return s if s not in ("", "-0") else "0"


# ---- new values ----
dur = NEW["duration_s"]
frames_total = rhu(dur * 30)
shots = NEW["shots"]
ev = NEW["events"]

# word-derived locals (verified against the old values' derivations)
V = {
    "S01_fallen": local(0, "fallen"), "S01_behind": local(0, "behind"),
    "S01_in": local(0, "in"), "S01_ai": local(0, "AI"),
    "S01_game": ev["S01_game_at"],
    "S02_llama": ev["S02_llama_at"], "S02_frontier": local(1, "frontier"),
    "S03_owned": local(2, "owned"), "S03_its": local(2, "its"),
    "S03_didnt": local(2, "didn't"), "S03_ads": local(2, "ads"),
    "S03_dap": ev["S03_dap_at"],
    "S04_mark": ev["S04_mark_at"], "S04_ohio": ev["S04_ohio_at"],
    "S05_sixtyfour": local(4, "sixty-four"), "S05_twentysix": local(4, "twenty-six"),
    "S05_adprice": ev["S05_adprice_at"], "S05_ads": local(4, "ads"),
    "S06_capex": ev["S06_capex_at"], "S06_cash": local(5, "cash", 0),
    "S06_fcf": ev["S06_fcf_at"],
    "S07_charge": ev["S07_charge_at"], "S07_rose": ev["S07_rose_at"],
    "S08_comeback": local(7, "comeback"), "S08_or": local(7, "Or"),
    "S08_buying": local(7, "buying"), "S08_back": local(7, "back"),
    "S08_in": local(7, "in"), "S08_one": local(7, "one"),
    "S08_whether": local(7, "Whether"),
    "S09_own": local(8, "own"), "S09_where": local(8, "where"),
    "S09_ai": local(8, "AI"), "S09_gets": local(8, "gets"),
    "S09_used": local(8, "used"),
}

print("new duration:", dur, "s ->", frames_total, "frames; VO ends", NEW["vo_end_s"])
for b in shots:
    print(f"  {b['shot']} {b['start']:.2f}–{b['end']:.2f} ({rhu((b['end'] - b['start']) * 30)}f)")
for k, v in V.items():
    print(f"  {k}: {v}")

meta_path = f"{BASE}/06-remotion/src/Meta.tsx"
src = open(meta_path).read()
changes = []


def rep(old, new, count=1, label=""):
    global src
    n = src.count(old)
    assert n == count, f"{label}: expected {count}x {old!r}, found {n}x"
    src = src.replace(old, new)
    changes.append((label, old, new))


# --- duration ---
rep(f"durationInFrames={{{OLD['duration_s'] and round(OLD['duration_s'] * 30)}}}",
    f"durationInFrames={{{frames_total}}}", label="durationInFrames")
rep(f"// {OLD['duration_s']}s * 30fps (VO {OLD['vo_end_s']}s + 1.4s hold)",
    f"// {dur}s * 30fps (VO {NEW['vo_end_s']}s + 1.4s hold)", label="duration comment")
rep(f"Duration {OLD['duration_s']}s (VO ends {OLD['vo_end_s']}s + 1.4s hold)",
    f"Duration {dur}s (VO ends {NEW['vo_end_s']}s + 1.4s hold)", label="header comment")

# --- shot bounds + camera frames ---
# Old Camera frames are read from the file itself (in shot order): recomputing
# them from the old timings hits float error (S09: 6.05*30 is 181.4999... in
# binary but the file has 182, the half-up value the original build used).
old_frames = [int(x) for x in re.findall(r"frames=\{(\d+)\}", src)]
assert len(old_frames) == 9, f"expected 9 Camera frames, found {old_frames}"
for i, b in enumerate(shots):
    ob = OLD["shots"][i]
    rep(f"F({fmt(ob['start'])}, {fmt(ob['end'])})",
        f"F({fmt(b['start'])}, {fmt(b['end'])})", label=f"{b['shot']} Sequence")
    rep(f"frames={{{old_frames[i]}}}", f"frames={{{rhu((b['end'] - b['start']) * 30)}}}",
        label=f"{b['shot']} Camera frames")

# --- S01 kinetic + GAME pop + fade-out window ---
rep("times={[1.14, 1.46, 1.9, 2.2]}",
    f"times={{[{fmt(V['S01_fallen'])}, {fmt(V['S01_behind'])}, {fmt(V['S01_in'])}, {fmt(V['S01_ai'])}]}}",
    label="S01 kinetic times")
rep("[129, 134]", f"[{rhu((V['S01_game'] - 0.16) * 30)}, {rhu(V['S01_game'] * 30)}]",
    label="S01 kinetic fade frames")
rep("<Pop at={4.46} top={1010}>", f"<Pop at={{{fmt(V['S01_game'])}}} top={{1010}}>",
    label="S01 GAME pop")

# --- S02 ---
rep('<MonoTag text="LLAMA 4 — APRIL 2025" top={620} at={1.63} fontSize={52} />',
    f'<MonoTag text="LLAMA 4 — APRIL 2025" top={{620}} at={{{fmt(V["S02_llama"])}}} fontSize={{52}} />',
    label="S02 LLAMA tag")
rep("<Pop at={5.27} top={760}>", f"<Pop at={{{fmt(V['S02_frontier'])}}} top={{760}}>",
    label="S02 frontier line pop")

# --- S03 ---
rep('<AssetChip label="Distribution" sub="3.64B PEOPLE A DAY" top={640} at={0.95} />',
    f'<AssetChip label="Distribution" sub="3.64B PEOPLE A DAY" top={{640}} at={{{fmt(V["S03_owned"])}}} />',
    label="S03 Distribution chip")
rep('<AssetChip label="Data" sub="EVERY SCROLL, EVERY CHAT" top={770} at={1.53} />',
    f'<AssetChip label="Data" sub="EVERY SCROLL, EVERY CHAT" top={{770}} at={{{fmt(V["S03_its"])}}} />',
    label="S03 Data chip")
rep('<AssetChip label="Compute" sub="DATA CENTRES AT SCALE" top={900} at={2.05} />',
    f'<AssetChip label="Compute" sub="DATA CENTRES AT SCALE" top={{900}} at={{{fmt(V["S03_didnt"])}}} />',
    label="S03 Compute chip")
rep('<AssetChip label="Monetization" sub="THE ADS PAY FOR IT ALL" top={1030} at={6.51} />',
    f'<AssetChip label="Monetization" sub="THE ADS PAY FOR IT ALL" top={{1030}} at={{{fmt(V["S03_ads"])}}} />',
    label="S03 Monetization chip")
rep("startAt={3.15}", f"startAt={{{fmt(V['S03_dap'])}}}", label="S03 DAP count-up")

# --- S04 ---
rep("<MarkReveal top={560} size={300} at={3.47} />",
    f"<MarkReveal top={{560}} size={{300}} at={{{fmt(V['S04_mark'])}}} />", label="S04 mark")
rep('<MonoTag text="MUSE WONDER — FIRST FRONTIER MODEL" top={900} at={3.47} fontSize={40} />',
    f'<MonoTag text="MUSE WONDER — FIRST FRONTIER MODEL" top={{900}} at={{{fmt(V["S04_mark"])}}} fontSize={{40}} />',
    label="S04 Muse tag")
rep('<MonoTag text="PROMETHEUS DATA CENTRE — OHIO" top={990} at={6.03} fontSize={40} color={TOKENS.accentLight} />',
    f'<MonoTag text="PROMETHEUS DATA CENTRE — OHIO" top={{990}} at={{{fmt(V["S04_ohio"])}}} fontSize={{40}} color={{TOKENS.accentLight}} />',
    label="S04 Ohio tag")

# --- S05 ---
rep("startAt={0.81}", f"startAt={{{fmt(V['S05_sixtyfour'])}}}", label="S05 revenue count-up")
rep("<Pop at={3.31} top={700}>", f"<Pop at={{{fmt(V['S05_twentysix'])}}} top={{700}}>",
    label="S05 UP26 pop")
rep("<Pop at={4.47} top={880}>", f"<Pop at={{{fmt(V['S05_adprice'])}}} top={{880}}>",
    label="S05 AD14 pop")
rep("<Pop at={6.99} top={1000}>", f"<Pop at={{{fmt(V['S05_ads'])}}} top={{1000}}>",
    label="S05 ads line pop")

# --- S06 ---
rep("at={1.73}", f"at={{{fmt(V['S06_capex'])}}}", label="S06 capex bar")
rep("at={5.91}", f"at={{{fmt(V['S06_cash'])}}}", label="S06 cash bar")
rep("<Pop at={7.81} top={1000}>", f"<Pop at={{{fmt(V['S06_fcf'])}}} top={{1000}}>",
    label="S06 FCF pop")

# --- S07 ---
rep("hlAt={3.43}", f"hlAt={{{fmt(V['S07_charge'])}}}", label="S07 highlight")
rep("startAt={8.63}", f"startAt={{{fmt(V['S07_rose'])}}}", label="S07 ex-charge count-up")

# --- S08 ---
rep("times={[0.79, 1.55, 2.77, 3.43, 3.69]}",
    f"times={{[{fmt(V['S08_comeback'])}, {fmt(V['S08_or'])}, {fmt(V['S08_buying'])}, {fmt(V['S08_back'])}, {fmt(V['S08_in'])}]}}",
    label="S08 kinetic times")
rep("<Underline top={860} width={520} at={5.31} dur={0.6} />",
    f"<Underline top={{860}} width={{520}} at={{{fmt(V['S08_one'])}}} dur={{0.6}} />",
    label="S08 underline")
rep("<Pop at={6.21} top={950}>", f"<Pop at={{{fmt(V['S08_whether'])}}} top={{950}}>",
    label="S08 whether pop")

# --- S09 ---
rep("times={[3.05, 3.33, 3.59, 3.89, 4.31]}",
    f"times={{[{fmt(V['S09_own'])}, {fmt(V['S09_where'])}, {fmt(V['S09_ai'])}, {fmt(V['S09_gets'])}, {fmt(V['S09_used'])}]}}",
    label="S09 kinetic times")

# --- comments: shot-range headers + word-time notes (accuracy only) ---
for i, b in enumerate(shots):
    ob = OLD["shots"][i]
    rep(f"({ob['start']:.2f}–{ob['end']:.2f})",
        f"({b['start']:.2f}–{b['end']:.2f})", label=f"{b['shot']} range comment")
for old_s, new_s, label in [
    ('(4.46 local)', f"({fmt(V['S01_game'])} local)", "S01 game note"),
    ('(1.63 local)', f"({fmt(V['S02_llama'])} local)", "S02 llama note"),
    ('(3.15 local)', f"({fmt(V['S03_dap'])} local)", "S03 dap note"),
    ('(3.47 local)', f"({fmt(V['S04_mark'])} local)", "S04 mark note"),
    ('(6.03 local)', f"({fmt(V['S04_ohio'])} local)", "S04 ohio note"),
    ('(4.47 local)', f"({fmt(V['S05_adprice'])} local)", "S05 adprice note"),
    ('(1.73 local)', f"({fmt(V['S06_capex'])} local)", "S06 capex note"),
    ('(7.81)', f"({fmt(V['S06_fcf'])})", "S06 fcf note"),
    ('(3.43 local)', f"({fmt(V['S07_charge'])} local)", "S07 charge note"),
    ('(8.63)', f"({fmt(V['S07_rose'])})", "S07 rose note"),
    ('(5.31 local)', f"({fmt(V['S08_one'])} local)", "S08 underline note"),
    ('(0.15 local)', f"({fmt(ev['S09_mark_at'])} local)", "S09 mark note"),
]:
    rep(old_s, new_s, label=label)

open(meta_path, "w").write(src)
print(f"\nMeta.tsx: {len(changes)} replacements")

# --- components.tsx: STAGE_RANGES (S07 white stage) ---
comp_path = f"{BASE}/06-remotion/src/components.tsx"
csrc = open(comp_path).read()
s07_old, s07_new = OLD["shots"][6], NEW["shots"][6]
for old_s, new_s in [
    (f"{{start: 0, end: {fmt(OLD['shots'][6]['start'])}, stage: \"dark\"}}",
     f"{{start: 0, end: {fmt(s07_new['start'])}, stage: \"dark\"}}"),
    (f"{{start: {fmt(OLD['shots'][6]['start'])}, end: {fmt(OLD['shots'][6]['end'])}, stage: \"white\"}}",
     f"{{start: {fmt(s07_new['start'])}, end: {fmt(s07_new['end'])}, stage: \"white\"}}"),
    (f"{{start: {fmt(OLD['shots'][6]['end'])}, end: {fmt(OLD['duration_s'])}, stage: \"dark\"}}",
     f"{{start: {fmt(s07_new['end'])}, end: {fmt(dur)}, stage: \"dark\"}}"),
]:
    assert csrc.count(old_s) == 1, f"STAGE_RANGES: {old_s!r} found {csrc.count(old_s)}x"
    csrc = csrc.replace(old_s, new_s)
open(comp_path, "w").write(csrc)
print("components.tsx: STAGE_RANGES updated to S07 "
      f"{fmt(s07_new['start'])}–{fmt(s07_new['end'])} (duration {fmt(dur)})")

print("\nchanges:")
for label, old, new in changes:
    print(f"  {label}: {old} -> {new}")
