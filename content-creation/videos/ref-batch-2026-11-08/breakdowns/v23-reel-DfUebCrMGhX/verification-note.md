# v23 verification note (subagent spideyyy-agent, 2026-11-08 ~13:30 IST)

The manual fallback `report.md` / `report.html` / `breakdown.json` in this
folder were written by the coordinator while `rea-video decompose` (run 3,
pid 9291, started 12:01) stalled in its packaging stage. I independently
verified the report against my own measurements before signing off:

## Verified (independent checks, all agree with the report)

- **Structure/acts:** read the full caption track off `storyboard.jpg`
  (12x12 grid) and 20+ frames at full resolution — hook 0-7s, proof 7-20s,
  question 21-39s, Crypto 101 40-53s, vault 54-60s, breach 61-77s,
  prediction twist 78-112s, reversal 113-124s, punchline + CTA 125-137s.
- **Typography:** my own pixel measurement (`measure-type.txt`,
  `measure-type.py`): captions 2.0-2.9% of frame height, gold $6.3B 8.3%,
  counter 4.1%, formula 3.8% — matches the report exactly.
- **Stage flips:** `stage-analysis.txt` (luminance runs over the 137 1fps
  frames): 8 hard flips at 21/40/54/61/71/78/113/125s — matches.
- **Audio:** my numpy/scipy forensics (`audio-analysis.txt`): peak 0.909,
  RMS 0.140, flat loudness, no periodic beat by onset autocorrelation
  (all tempo candidates ~0/negative) — matches the report's "no driving
  beat, to confirm BPM/key".
- **Evidence screenshots:** NPR $81M Bangladesh Bank Heist (f005), FBI
  statements (f007), Etherscan TetherToken `addBlacklist` lines 277-278
  (f117), NASA ISS missile photo with on-screen credit (f009) — all
  confirmed visually.
- **Verdict (my own judgement):** code/template motion graphics + 3D
  render, no AI video, no live action. Zero flicker/deformation/anatomy
  drift across 137 frames; host is one reused vector asset; 3D geometry
  stable. High confidence.

## Still pending (not blockers — honestly marked "to confirm" in the report)

1. **Whisper transcript** (`whisper-transcript.txt`, 0 bytes): FAILED twice by
   OOM-kill, not just starvation. First attempt (pid 22270) killed, exit
   137; rerun (pid 29539) killed the same way, exit 137, after ~8 min.
   Do NOT rerun `whisper-small` while the machine is this loaded — it
   needs a quiet machine (or the `tiny` model instead). The narration is
   already recoverable word-for-word from the on-screen kinetic captions,
   so this only confirms timings.
2. **Music BPM/key + exact SFX count:** need rea-video audio forensics or
   separated stems; neither exists for this video yet.
3. **`rea-video summary` / `review` / `apply-review`:** not runnable on the
   manual `breakdown.json` — `summary` fails with `KeyError: 'summary'`,
   `review` fails with `TypeError` (`breakdown["source"]["path"]`, manual
   JSON stores `source` as a string). The visual review was done directly
   on the 137 frames + storyboard instead (see above).

## Live risk to this folder

- `rea-video decompose` run 3 (pid 9291) is STILL RUNNING (1h28m, still in
  packaging, log unchanged since 12:10:58). If it ever completes, it will
  write its own `breakdown.json` / `report.md` / `report.html` into this
  folder and overwrite the manual versions. Do not treat the manual files
  as final until pid 9291 exits or is killed; if it completes, re-check
  BPM/SFX/shot boundaries against its numbers.
- Runs 1 and 2 of the same command failed first: run 1 (11:35) exited 0
  after "detected 17 shots" with no output files; run 2 (11:45) died
  silently before shot detection. Root cause in all cases: extreme
  contention (load avg 30-60, 7+ sibling decomposes + whisper jobs on a
  7.7 GB machine) plus `nice -n 19` starvation (a nice'd ffmpeg made 0
  frames in 5 min; the same command without nice made 137 frames in ~6 min).
