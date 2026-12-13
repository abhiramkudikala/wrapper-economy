"""Prepare Wrapper Economy work from a checkout. Python 3.10+, standard library."""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import math
import re
import sys
import tempfile
import urllib.request
from pathlib import Path
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[2]
SLATE = ROOT / "Video Production" / "Videos" / "2026-slate"
BATCH = SLATE.parent / "batch-01-2026-12-11"
SYSTEM = Path(__file__).with_name("muse-editor.md")


def read(path):
    return path.read_text(encoding="utf-8")


def load(path):
    return json.loads(read(path))


def inventory():
    return load(SLATE / "manifest.json")["inventory"]


def episode(key):
    for row in inventory():
        if row["id"] == key:
            return (SLATE / row["path"]).resolve()
    raise ValueError(f"Unknown episode {key}")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def verify():
    rows = inventory()
    expected = {f"S{i:02d}" for i in range(1, 51)} | {f"LF{i:02d}" for i in range(1, 9)}
    require(len(rows) == len(expected) and {x["id"] for x in rows} == expected, "Check IDs and duplicates")
    for row in rows:
        key = row["id"]
        folder = (SLATE / row["path"]).resolve()
        script = folder / "narration.txt"
        digest = hashlib.sha256(script.read_bytes()).hexdigest()
        require(digest == row["narration_sha256"], f"{key} narration revision changed")
        words = read(script).split()
        require(len(words) == row["words"] and words, f"{key} word count")
        require((folder / "README.md").is_file(), f"{key} missing directions")
        if key.startswith("LF"):
            chapters = load(folder / "chapters.json")
            require(len(chapters) == 7 and sum(c["words"] for c in chapters) == len(words), f"{key} chapter map")
        elif (folder / "board.json").is_file():
            board = load(folder / "board.json")
            shots = board["shots"]
            require(" ".join(s["vo"] for s in shots).split() == words, f"{key} board differs from VO")
            cursor = 0
            for shot in shots:
                name = shot["sequence"]
                require(shot["start_frame"] == cursor <= shot["cue_frame"] < shot["end_frame_exclusive"], name)
                cursor = shot["end_frame_exclusive"]
                require(shot["cue"].casefold() in shot["vo"].casefold(), f"{name} keyword")
                require(shot["sources"] and set(shot["sources"]).issubset(board["sources"]), f"{name} source")
                for item in shot["assets"]:
                    asset = BATCH / item if item.startswith("assets/") else folder / item
                    require(asset.is_file(), f"{name} missing {item}")
        else:
            require((folder / "diagram.svg").exists() and (folder / "original.md").exists(), f"{key} draft")
        for path in folder.glob("*.svg"):
            for el in ElementTree.parse(path).iter():
                if el.tag.endswith("}image"):
                    ref = el.get("{http://www.w3.org/1999/xlink}href")
                    require((folder / ref).exists(), f"{path.name} missing {ref}")
    for asset in load(BATCH / "assets/manifest.json").values():
        path = BATCH / asset["file"]
        require(hashlib.sha256(path.read_bytes()).hexdigest() == asset["sha256"], f"Asset revision {path}")
    print(f"{len(rows)} IDs, narrations, chapter maps, board sources and local media links checked.")
    print("Editorial approval, rights and final video QA are separate review steps.")


def token(s):
    return "".join(c for c in s.casefold() if c.isalnum())


def clock(milliseconds, delimiter):
    seconds, ms = divmod(milliseconds, 1000)
    minutes, sec = divmod(seconds, 60)
    hrs, minute = divmod(minutes, 60)
    return f"{hrs:02d}:{minute:02d}:{sec:02d}{delimiter}{ms:03d}"


def captions(words):
    """Split on punctuation and pauses, then enforce a two-line mobile limit."""
    first = 0
    while first < len(words):
        lines = [""]
        index = first
        while index < len(words):
            word = words[index]["word"]
            require(len(word) <= 22, f"Check caption width at {word}")
            proposed = (lines[-1] + " " + word).strip()
            if len(proposed) > 21:
                if len(lines) == 2:
                    break
                lines.append(word)
            else:
                lines[-1] = proposed
            index += 1
            if word[-1] in '.?!…' or index == len(words):
                break
            if index - first >= 7 or words[index]["start"] - words[index-1]["end"] > 0.45:
                break
            if word[-1] in ',;:' and index-first >= 4:
                break
        start = round(words[first]["start"] * 1000)
        end = round(words[index-1]["end"] * 1000)
        require(end > start, "Caption interval collapsed; inspect alignment")
        yield start, end, "\n".join(lines)
        first = index


def align(key, source, output):
    directory = episode(key)
    data = load(source)
    if isinstance(data, dict):
        if "segments" in data:
            data = [w for seg in data["segments"] for w in seg["words"]]
        else:
            data = data["words"]
    require(isinstance(data, list), "Supply a words array or segment words")
    script = read(directory / "narration.txt").split()
    require(len(script) == len(data), "Word count changed. Review number expansions, names and omissions in a working copy of the alignment.")
    previous = 0.0
    words = []
    for n, (word, raw) in enumerate(zip(script, data), 1):
        require(token(word) == token(raw["word"]), f"Word {n} expected {word!r}, heard {raw['word']!r}")
        a, b = float(raw["start"]), float(raw["end"])
        require(math.isfinite(b) and previous <= a < b, f"Timing overlap or invalid time at word {n}")
        words.append({"word":word, "start":a, "end":b})
        previous = b
    cues = []
    offset = 0
    board = directory / "board.json"
    if board.exists():
        for shot in load(board)["shots"]:
            phrase = shot["vo"].split()
            require(script[offset:offset+len(phrase)] == phrase, "Script and board differ")
            match = re.search(r"(?<!\w)" + re.escape(shot["cue"]) + r"(?!\w)", shot["vo"], re.I)
            require(match, f"Missing cue {shot['cue']}")
            start = offset + len(shot["vo"][:match.start()].split())
            offset += len(phrase)
            cues.append({"shot":shot["sequence"], "trigger":shot["cue"],
                         "frame":math.ceil(words[start]["start"] * 30),
                         "end_exclusive":math.ceil(words[offset-1]["end"] * 30),
                         "asset":shot["assets"][0], "sfx":shot["sfx"]})
    subs = list(captions(words))
    require(not output.exists(), f"Choose a fresh output folder, found {output}")
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as temp:
        dest = Path(temp) / "aligned"
        dest.mkdir()
        for ext, sep in (("srt", ","), ("vtt", ".")):
            parts = ["WEBVTT\n"] if ext == "vtt" else []
            for i, (start, end, line) in enumerate(subs, 1):
                parts.append(f"{i}\n{clock(start, sep)} --> {clock(end, sep)}\n{line}\n")
            (dest / f"captions.{ext}").write_text("\n".join(parts),encoding="utf-8")
        (dest / "cues.json").write_text(json.dumps(cues, indent=2),encoding="utf-8")
        dest.rename(output)
    print(f"{len(subs)} cues, {len(cues)} storyboard triggers. Check line widths and play against the recording.")


def performance(path):
    measured = {}
    keys = {row['id'] for row in inventory() if row['format'] == 'short'}
    with path.open(encoding="utf-8-sig", newline="") as f:
        for row in csv.DictReader(f):
            if row["age"] != "7d" or not row["views"].strip():
                continue
            key = row["id"]
            require(key in keys and key not in measured, f"Unknown or duplicate 7d row for {key}")
            value = int(row["views"])
            require(value >= 0, "Views must be nonnegative")
            measured[key] = value
    goal = load(SLATE / "manifest.json")["target_youtube_views_7d"]
    for k,v in sorted(measured.items()):
        print(f"{k}  {v:6}  {'met' if v>=goal else 'review'}")
    count = sum(v >= goal for v in measured.values())
    if measured:
        print(f"{count}/{len(measured)} observed at {goal}+ views by day 7. {len(keys)-len(measured)} awaiting observations.")
    else:
        print(f"No seven-day results recorded. {len(keys)} Shorts awaiting observations.")


def brief(key):
    folder = episode(key)
    context = read(folder / "README.md")
    shots = folder / "board.json"
    if shots.exists():
        context += "\n\n" + read(shots)
    return read(SYSTEM) + "\n\n## Assigned source material\n\n" + key + "\n" + context


def propose(source, model, output):
    """The local server receives only the editor instructions and supplied text."""
    require(not output.exists(), "Choose a new file for this candidate")
    payload = {"model":model, "prompt":source, "stream":False, "options":{"temperature":0.25}}
    request = urllib.request.Request("http://127.0.0.1:11434/api/generate",
        data=json.dumps(payload).encode(), headers={"Content-Type":"application/json"})
    opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
    with opener.open(request, timeout=480) as response:
        result = json.load(response)
    body = result.get("response", "").strip()
    require(result.get("done") is True and body and result.get("done_reason") != "length", "Incomplete local response")
    output.parent.mkdir(parents=True,exist_ok=True)
    with output.open("x", encoding="utf-8") as out:
        out.write("# Review candidate · hold for verification and approval\n\n" + body + "\n")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="op",required=True)
    sub.add_parser("check")
    for name in ("brief","align","review"):
        cmd = sub.add_parser(name)
        cmd.add_argument("id")
        if name=="align":
            cmd.add_argument("words",type=Path)
            cmd.add_argument("output",type=Path)
        if name=="review":
            cmd.add_argument("--model",required=True)
            cmd.add_argument("--out",type=Path,required=True)
    draft = sub.add_parser("draft")
    draft.add_argument("assignment",type=Path)
    draft.add_argument("--model",required=True)
    draft.add_argument("--out",type=Path,required=True)
    sub.add_parser("measure").add_argument("csv",type=Path)
    args = parser.parse_args()
    if args.op == "check":
        verify()
    elif args.op == "brief":
        print(brief(args.id))
    elif args.op == "align":
        align(args.id,args.words,args.output)
    elif args.op == "review":
        propose(brief(args.id),args.model,args.out)
    elif args.op == "draft":
        propose(read(SYSTEM)+"\n\n## New commission\n\n"+read(args.assignment),args.model,args.out)
    elif args.op == "measure":
        performance(args.csv)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, TypeError, KeyError, ElementTree.ParseError) as exc:
        sys.exit(f"Review needed: {exc}")
