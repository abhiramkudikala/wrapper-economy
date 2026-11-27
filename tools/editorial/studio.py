"""The Wrapper Economy editorial workflow. Run with Python 3.10 or later."""

import argparse
import subprocess
import sys
from pathlib import Path

from board import check_board
from learn import TESTS, earnings, results
from media import inspect_media
from story import RESEARCH, proof_gate, scorecard, short_gate, starter


def start_folder(dest, files):
    contents = {name: starter(name) for name in files}
    dest.mkdir(parents=True, exist_ok=False)
    created = []
    try:
        for name, data in contents.items():
            target = dest / name
            with target.open("xb") as file:
                created.append(target)
                file.write(data)
    except OSError:
        for target in reversed(created):
            target.unlink(missing_ok=True)
        if not any(dest.iterdir()):
            dest.rmdir()
        raise
    return [f"Created {dest} with {len(files)} editable files."]


def review(story, candidate, window):
    score = scorecard(story / "topic-scorecard.csv")
    output = ["Editorial score · " + score]
    proof, *details = proof_gate(story / "proofs.csv")
    output.extend(["Topic proof · " + proof, *details])
    signal = short_gate(story / "shorts.csv", candidate, window) if candidate else "HOLD: no test Short selected."
    output.append("Audience signal · " + signal)
    ready = proof.startswith("SUPPORTED") and signal.startswith("ABOVE BASELINE")
    if window != "72h":
        decision = "DIAGNOSTIC ONLY. Use the 72h hook-test window for a swing decision."
    elif not ready:
        decision = "HOLD. Both topic proof and an above-baseline Short are required."
    elif score.startswith("SHORTLIST"):
        decision = "ELIGIBLE FOR ABHI'S REVIEW. Open the brief for packaging and approvals."
    else:
        decision = "Both numerical gates met. Resolve the editorial score before recommending production."
    output.append("Film decision · " + decision)
    return output


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="action", required=True)
    init = sub.add_parser("new", help="Create one editable story folder. Existing folders are protected.")
    init.add_argument("destination", type=Path)
    cycle = sub.add_parser("cycle", help="Start a working copy of the 30-release plan, analytics and cash ledgers.")
    cycle.add_argument("destination", type=Path)
    pitch = sub.add_parser("review", help="Read a story's score, outlier evidence and Short signal.")
    pitch.add_argument("story", type=Path)
    pitch.add_argument("--short", help="Own test Short ID as entered in shorts.csv")
    pitch.add_argument("--window", choices=["24h", "48h", "72h", "7d", "28d"], default="72h",
                       help="The 72h snapshot is the film gate. Other windows are diagnostic.")
    evidence = sub.add_parser("proof", help="Check public outlier evidence for a single proposed topic.")
    evidence.add_argument("cohort", type=Path)
    evidence.add_argument("--cohort-size", choices=[10, 20], type=int, default=10,
                          help="Use 10 preceding videos for a swing, or 20 for weekly discovery.")
    board = sub.add_parser("board", help="Check a script's receipt timing, pacing and edit cues before production.")
    board.add_argument("sheet", type=Path)
    board.add_argument("--runtime", type=float, required=True, help="Planned runtime in seconds")
    board.add_argument("--kind", choices=["short", "film"], required=True)
    cut = sub.add_parser("cut", help="Check the final encoded video with existing FFmpeg tools.")
    cut.add_argument("video", type=Path)
    cut.add_argument("--kind", choices=["short", "film"], required=True)
    cut.add_argument("--deep", action="store_true", help="Decode picture and audio to check signal integrity.")
    test = sub.add_parser("results", help="Read seven-day paired outcomes for one experimental block.")
    test.add_argument("test", choices=TESTS)
    test.add_argument("log", type=Path)
    test.add_argument("--plan", type=Path, default=RESEARCH / "30-video-experiments.csv")
    test.add_argument("--duration-metric", choices=["per-offer", "avd"], default="per-offer",
                      help="Preselect feed AVD if feed-specific watched seconds per offer cannot be calculated.")
    cash = sub.add_parser("money", help="Reconcile monthly cash contribution and return per production hour.")
    cash.add_argument("ledger", type=Path)
    args = parser.parse_args(argv)
    try:
        exit_code = 0
        if args.action == "new":
            output = start_folder(args.destination, ("brief.md", "beats.csv", "topic-scorecard.csv", "proofs.csv", "shorts.csv"))
        elif args.action == "cycle":
            output = start_folder(args.destination, ("30-video-experiments.csv", "channel-measurement-log.csv", "commercial.csv"))
        elif args.action == "review":
            output = review(args.story, args.short, args.window)
        elif args.action == "proof":
            output = proof_gate(args.cohort, args.cohort_size)
        elif args.action == "board":
            passed, output = check_board(args.sheet, args.runtime, args.kind)
            exit_code = 0 if passed else 1
        elif args.action == "cut":
            passed, output = inspect_media(args.video, args.kind, args.deep)
            exit_code = 0 if passed else 1
        elif args.action == "results":
            output = results(args.log, args.test, args.duration_metric, args.plan)
        else:
            output = earnings(args.ledger)
        print("\n".join(output))
        return exit_code
    except subprocess.CalledProcessError as error:
        print(f"Media tool failed: {error.stderr.strip()[-400:]}", file=sys.stderr)
    except (ValueError, OSError, KeyError) as error:
        print(f"Cannot complete {args.action}: {error}", file=sys.stderr)
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
