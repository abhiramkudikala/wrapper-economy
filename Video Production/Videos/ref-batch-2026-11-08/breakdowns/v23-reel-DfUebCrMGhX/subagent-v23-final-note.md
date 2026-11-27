# v23 closing note (re-dispatch subagent, 2026-11-08 ~14:10 IST)

## What happened after the verification note (13:30 IST)

- **Run 3 is dead.** The `rea-video decompose` run the verification note
  listed as "STILL RUNNING" (pid 9291, started 12:01) was OOM-killed:
  `DECOMPOSE_EXIT=137`, log ends at "packaging layer" (12:10:58). It never
  wrote `breakdown.json`/`report.md`. The "live risk" of it overwriting the
  manual files is therefore gone — the manual report stands as final.
- **Run 4 (my re-attempt) also OOM-killed.** Started 14:02 into a SEPARATE
  folder (`v23-reel-DfUebCrMGhX-rea-video/`, so the verified manual files
  could not be clobbered), same flags (`--lang en --no-stems --workers 1`,
  no nice). It detected 17 shots in ~4 min (consistent count across runs
  1/3/4) and was killed in per-shot forensics at ~14:08:
  `DECOMPOSE_EXIT=137`. Only `decompose.log` + empty `shots/` exist there.
- **Tally for this video:** 4 rea-video runs, 0 completions (run 1: exit 0
  with no outputs; run 2: silent death pre-detection; runs 3–4: SIGKILL
  137). Root cause is environmental: 8–9 sibling decomposes + whisper
  jobs sharing a 7.7 GB machine, load averages 25–70, available memory
  repeatedly under 1 GB. No further rea-video retry is worthwhile for this
  video in this environment.

## My own spot-check of the manual report (10 frames, full resolution)

Viewed `manual-frames/f001, f005, f015, f030, f045, f060, f080, f100,
f120, f137` directly. All agree with `report.md`:
boxed keyword ("North", "them", "further.", "frozen", "investigation."),
black/white stage flips, NPR $81M card (f005), TRM + Elliptic $6.36B
cards (f015), phone "Send BTC" UI (f030), POST /sign + ECDSA formula
(f045), 3D signing machine with "signed 482,191" LCD (f060), coin pile +
"Binance 14" counter 18,914,775 (f100), frozen-USDT ice block, "close to
$3B" (f120), DM-"HEIST" CTA end card (f137). No discrepancies found.

## Two tiny prose nits in report.md (flagged, not edited — file is the coordinator's)

1. "How this report was made" says `shots/` has "18 key frames" — the
   folder actually contains 20 (`shot_01`–`shot_20`).
2. The structure table labels 61–77 s as one "Black" act, but the
   luminance runs in `stage-analysis.txt` (and the report's own "Stage
   rhythm" paragraph) show 61–70 s black + 71–77 s white.

## Still pending (unchanged from verification note)

- Whisper transcript: still 0 bytes at 14:09. The helper's whisper
  (pid 29307) is alive after 62 min but has only 33 s CPU — starved, not
  progressing. Narration is recoverable from the on-screen captions, so
  this only confirms timings.
- Music BPM/key and exact SFX count: unmeasurable from the mix alone
  (onset autocorrelation found no periodic beat); needs stems or the tool
  forensics that never completed. Report correctly marks both "to confirm".
- `rea-video summary` / `review` / `apply-review` were never runnable:
  no tool `breakdown.json` exists for this video.

## Final status

**MANUAL FALLBACK — complete and independently verified.** Deliverable is
the `v23-reel-DfUebCrMGhX/` folder: `report.md` + `report.html` +
`breakdown.json` (manual, clearly labelled) + `storyboard.jpg` +
`shots/` (20) + `stems/original.wav` + `packaging/timeline.json` +
`manual-frames/` (137 frames + audio) + analysis scripts/texts.
`v23-reel-DfUebCrMGhX-rea-video/` holds only the failed run-4 log.
