#!/usr/bin/env python3
"""Apply 03-assets/audio/timings.json (Chatterbox VO) to the composition and
the storyboard timing record. ONLY timing-derived values change:
- 06-remotion/src/China.tsx: durationInFrames, Sequence F(start,end),
  Camera frames={n}, and every shot-local display time (at/startAt/times/litAt).
  Comment time figures are regenerated from the same values.
- 05-storyboard/storyboard.json: shot start/end + on_screen "(at X)" locals
  (qa_sync.py reads these, so they must track the new VO).
No visual, transition, layout, or wording changes. Every replacement asserts
the old value is present exactly once (twice for the S09 bars, which share one
value); the script aborts on any mismatch instead of silently editing.
"""
import json, os, re, sys

BASE = os.path.expanduser("~/workspace/content-creation/videos/china-different-model")
T = json.load(open(f"{BASE}/03-assets/audio/timings.json"))
E = T["events"]
B = {b["shot"]: b for b in T["shots"]}
dur = T["duration_s"]

def g(shot, local):
    return round(B[shot]["start"] + local, 2)

CH = f"{BASE}/06-remotion/src/China.tsx"
src = open(CH).read()

def rep(old, new, count=1):
    global src
    n = src.count(old)
    assert n == count, f"expected {count}x {old!r}, found {n}x"
    src = src.replace(old, new)

# Regex-based comment replacement: comment indentation varies, so match on
# the text, not whitespace.
def cmt_re(pattern, repl):
    global src
    new, n = re.subn(pattern, repl, src, count=1)
    assert n == 1, f"comment pattern not found: {pattern!r}"
    src = new

# duration + shot boundaries + camera frames (shot order = file order)
rep("durationInFrames={2220}", f"durationInFrames={{{round(dur * 30)}}}")
import subprocess
vo_dur = float(subprocess.run(
    ["ffprobe", "-v", "error", "-show_entries", "format=duration",
     "-of", "csv=p=0", f"{BASE}/03-assets/audio/vo_full.wav"],
    capture_output=True, text=True, check=True).stdout.strip())
cmt_re(r"// 74\.0s \* 30fps \(VO 73\.89s\)",
       f"// {dur}s * 30fps (VO {vo_dur:.2f}s, Chatterbox TTS default)")
old_bounds = [(0, 5.84), (5.84, 9.24), (9.24, 18.12), (18.12, 24.6), (24.6, 28.88),
              (28.88, 43.1), (43.1, 48.78), (48.78, 56.84), (56.84, 64.42), (64.42, 74.0)]
for i, (a, b) in enumerate(old_bounds):
    s = B[f"S{i+1:02d}"]
    rep(f"F({a}, {b})", f"F({s['start']}, {s['end']})")
old_frames = [175, 102, 266, 194, 128, 427, 170, 242, 227, 287]
for i, f in enumerate(old_frames):
    s = B[f"S{i+1:02d}"]
    rep(f"<Camera frames={{{f}}}", f"<Camera frames={{{s['camera_frames']}}}")

# display events (shot-local)
rep('times={[4.88]}', f"times={{[{E['S01_level_at']}]}}")
rep('text="THE AI RACE ISN\'T ONE RACE" top={1080} at={2.6}', f"text=\"THE AI RACE ISN'T ONE RACE\" top={{1080}} at={{{E['S01_but_at']}}}")
rep('litAt={[3.4, 99, 99, 99]}', f"litAt={{[{E['S02_layer1_at']}, 99, 99, 99]}}")
rep('label="MAR 2026" value="2.7%" width={70} at={3.3}', f"label=\"MAR 2026\" value=\"2.7%\" width={{70}} at={{{E['S03_bar2026_at']}}}")
rep('value={2.7} decimals={1} suffix="%" top={820} startAt={4.01}', f"value={{2.7}} decimals={{1}} suffix=\"%\" top={{820}} startAt={{{E['S03_hero27_at']}}}")
rep('text="REASONING MODEL — GIVEN AWAY FREE" top={500} at={2.49}', f"text=\"REASONING MODEL — GIVEN AWAY FREE\" top={{500}} at={{{E['S04_reasoning_at']}}}")
rep('<Pop at={3.0} top={620}>', f"<Pop at={{{E['S04_qwen_at']}}} top={{620}}>")
rep('text="ALIBABA — APACHE 2.0" top={790} at={3.4}', f"text=\"ALIBABA — APACHE 2.0\" top={{790}} at={{{E['S04_alibaba_at']}}}")
rep('text="OPEN WEIGHTS" top={950} left={300} at={4.94}', f"text=\"OPEN WEIGHTS\" top={{950}} left={{300}} at={{{E['S04_openweights_at']}}}")
rep('value={1} decimals={1} suffix="B+" top={420} startAt={0.88}', f"value={{1}} decimals={{1}} suffix=\"B+\" top={{420}} startAt={{{E['S05_billion_at']}}}")
rep('text="OVERTAKING META\'S LLAMA" top={980} at={2.18}', f"text=\"OVERTAKING META'S LLAMA\" top={{980}} at={{{E['S05_overtaking_at']}}}")
rep('value={295000} top={700} startAt={1.66}', f"value={{295000}} top={{700}} startAt={{{E['S06_robots_at']}}}")
rep('text="AMERICA — 34,000" top={1040} at={6.32}', f"text=\"AMERICA — 34,000\" top={{1040}} at={{{E['S06_america_at']}}}")
rep('text="9×" top={480} left={420} at={8.46}', f"text=\"9×\" top={{480}} left={{420}} at={{{E['S06_9x_at']}}}")
rep('times={[13.0, 13.28]}', f"times={{[{E['S06_factory_at']}, {E['S06_floor_at']}]}}")
rep('value={52} top={700} startAt={4.14}', f"value={{52}} top={{700}} startAt={{{E['S07_52_at']}}}")
rep('value={90} suffix="%" top={640} startAt={1.44}', f"value={{90}} suffix=\"%\" top={{640}} startAt={{{E['S08_90_at']}}}")
rep('text="DATA CENTRES MOVE WEST" top={1080} at={5.01}', f"text=\"DATA CENTRES MOVE WEST\" top={{1080}} at={{{E['S08_west_at']}}}")
rep('at={2.32}', f"at={{{E['S09_bars_at']}}}", count=2)
rep('value={50} top={880} startAt={5.28}', f"value={{50}} top={{880}} startAt={{{E['S09_50_at']}}}")
rep('times={[7.32, 7.62, 8.92]}', f"times={{[{E['S10_four_at']}, {E['S10_layers_at']}, {E['S10_deep_at']}]}}")

# comment time figures (regenerated; same meaning, new numbers).
cmt_re(r"S01 — HOOK \(0–5\.84\)\.", f"S01 — HOOK (0–{B['S01']['end']}).")
cmt_re(r'LEVEL\s+pops on the word "level\." \(4\.88\)', f"LEVEL pops on the word \"level.\" ({g('S01', E['S01_level_at'])})")
cmt_re(r"S02 — FOUR LAYERS \(5\.84–9\.24\)\.", f"S02 — FOUR LAYERS ({B['S02']['start']}–{B['S02']['end']}).")
cmt_re(r'layer 1\s+lights exactly on "gap" \(9\.24\)', f"layer 1 lights exactly on \"gap\" ({g('S02', E['S02_layer1_at'])})")
cmt_re(r"S03 — THE GAP CLOSED \(9\.24–17\.50\)\.", f"S03 — THE GAP CLOSED ({B['S03']['start']}–{B['S03']['end']}).")
cmt_re(r"2023 bar draws at 9\.24, 2026 bar at 12\.54, \"2\.7%\" lands 13\.25\.",
       f"2023 bar draws at {B['S03']['start']}, 2026 bar at {g('S03', E['S03_bar2026_at'])}, \"2.7%\" lands {g('S03', E['S03_hero27_at'])}.")
cmt_re(r"S04 — OPEN WEIGHTS \(18\.12–24\.14\)\.", f"S04 — OPEN WEIGHTS ({B['S04']['start']}–{B['S04']['end']}).")
cmt_re(r'"OPEN WEIGHTS" stamp lands on "open" \(23\.06 → local 4\.94\)',
       f"\"OPEN WEIGHTS\" stamp lands on \"open\" ({g('S04', E['S04_openweights_at'])} → local {E['S04_openweights_at']})")
cmt_re(r"S05 — A BILLION DOWNLOADS \(24\.60–28\.72\)\.", f"S05 — A BILLION DOWNLOADS ({B['S05']['start']}–{B['S05']['end']}).")
cmt_re(r'starting on "passed" \(25\.48 → local 0\.88\)', f"starting on \"passed\" ({g('S05', E['S05_billion_at'])} → local {E['S05_billion_at']})")
cmt_re(r"S06 — THE FACTORY FLOOR \(28\.88–42\.54\)\.", f"S06 — THE FACTORY FLOOR ({B['S06']['start']}–{B['S06']['end']}).")
cmt_re(r"295,000 count-up lands on the\s+spoken number \(32\.14 → local 3\.26\); 34,000 at 35\.20 \(local\s+6\.32\); 9× stamp at 37\.34 \(local 8\.46\); FACTORY FLOOR 41\.50\.",
       f"295,000 count-up starts on \"China\" ({g('S06', E['S06_robots_at'])} → local {E['S06_robots_at']}); 34,000 at {g('S06', E['S06_america_at'])} (local {E['S06_america_at']}); 9× stamp at {g('S06', E['S06_9x_at'])} (local {E['S06_9x_at']}); FACTORY FLOOR {g('S06', E['S06_factory_at'])}.")
cmt_re(r"S07 — THE PLAN \(43\.10–48\.14\)\.", f"S07 — THE PLAN ({B['S07']['start']}–{B['S07']['end']}).")
cmt_re(r'"52 MENTIONS"\s+lands on "52" \(47\.24 → local 4\.14\)',
       f"\"52 MENTIONS\" lands on \"52\" ({g('S07', E['S07_52_at'])} → local {E['S07_52_at']})")
cmt_re(r"S08 — ENERGY \(48\.78–56\.28\)\.", f"S08 — ENERGY ({B['S08']['start']}–{B['S08']['end']}).")
cmt_re(r'"90% BY 2030" lands\s+on "90" \(50\.22 → local 1\.44\); west tag on "Data" \(53\.79\)',
       f"\"90% BY 2030\" lands on \"90\" ({g('S08', E['S08_90_at'])} → local {E['S08_90_at']}); west tag on \"Data\" ({g('S08', E['S08_west_at'])})")
cmt_re(r"S09 — WHERE AMERICA LEADS \(56\.84–63\.88\)\.", f"S09 — WHERE AMERICA LEADS ({B['S09']['start']}–{B['S09']['end']}).")
cmt_re(r'on "Twenty-three" \(59\.16 → local 2\.32\); "50 vs 30" at 62\.12\.',
       f"on \"Twenty-three\" ({g('S09', E['S09_bars_at'])} → local {E['S09_bars_at']}); \"50 vs 30\" at {g('S09', E['S09_50_at'])}.")
cmt_re(r"S10 — CLOSER \(64\.42–74\.00\)\.", f"S10 — CLOSER ({B['S10']['start']}–{dur}).")
cmt_re(r'"FOUR LAYERS"\s+on "race" \(71\.74 → local 7\.32\), "DEEP" on "deep\." \(73\.34\)',
       f"\"FOUR LAYERS\" on \"The\" ({g('S10', E['S10_four_at'])} → local {E['S10_four_at']}), \"DEEP\" on \"deep.\" ({g('S10', E['S10_deep_at'])})")

open(CH, "w").write(src)
print(f"updated {CH}")

# ---- storyboard.json: shot bounds + on_screen local times ----
SB = f"{BASE}/05-storyboard/storyboard.json"
sb = json.load(open(SB))
ev_by_shot = {
    "S01": [("LEVEL", E["S01_level_at"])],
    "S02": [("LAYER 1", E["S02_layer1_at"])],
    "S03": [("2026 BAR", E["S03_bar2026_at"]), ("2.7% hero", E["S03_hero27_at"])],
    "S04": [("QWEN", E["S04_qwen_at"]), ("OPEN WEIGHTS", E["S04_openweights_at"])],
    "S05": [("1.0B+ counter", E["S05_billion_at"]), ("OVERTAKING", E["S05_overtaking_at"])],
    "S06": [("295,000 count-up", E["S06_robots_at"]), ("AMERICA", E["S06_america_at"]),
            ("9x stamp", E["S06_9x_at"]), ("FACTORY FLOOR", E["S06_factory_at"])],
    "S07": [("52 count-up", E["S07_52_at"])],
    "S08": [("90% count-up", E["S08_90_at"]), ("DATA CENTRES", E["S08_west_at"])],
    "S09": [("$285.9B bar", E["S09_bars_at"]), ("$12.4B bar", E["S09_bars_at"]),
            ("50 count-up", E["S09_50_at"])],
    "S10": [("FOUR LAYERS DEEP", E["S10_four_at"])],
}
for shot in sb["shots"]:
    b = B[shot["shot"]]
    shot["start"], shot["end"] = b["start"], b["end"]
    for label, val in ev_by_shot.get(shot["shot"], []):
        hits = [d for d in shot["on_screen"] if d.startswith(label)]
        assert len(hits) == 1, f"{shot['shot']}: {label!r} found {len(hits)}x in {shot['on_screen']}"
        old = hits[0]
        assert re.search(r"\(at [\d.]+", old), f"{shot['shot']}: no (at N) in {old!r}"
        new = re.sub(r"\(at [\d.]+", f"(at {val}", old, count=1)
        shot["on_screen"][shot["on_screen"].index(old)] = new
        print(f"  {shot['shot']} {label}: {old} -> {new}")
json.dump(sb, open(SB, "w"), indent=1, ensure_ascii=False)
print(f"updated {SB}")
print("APPLY DONE")
