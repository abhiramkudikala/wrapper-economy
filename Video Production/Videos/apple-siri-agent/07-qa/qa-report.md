# QA Report — Apple: Siri into a true AI agent

**Project:** `~/workspace/content-creation/videos/apple-siri-agent/`
**Date:** 2026-11-09 · **Stage:** done · **Fix loops used after full render:** 0 (lab loop only)

## Deliverables

| File | md5 | Size |
|---|---|---|
| `out/final.mp4` | `9cb092986c86f3d28ebf1c781bf6a6ea` | 8,876,501 B |
| `out/final-light.mp4` | `f4540e4cf41d2e1106cf71b7d9cdde8b` | 5,727,365 B |
| `out/thumbnail.png` | frame 4.60s (hero "STOP FIXING SIRI. / BUILD AN AGENT.") | 1080×1920 |

- Duration: **64.80s** (container 64.99s), 1080×1920, 30fps, 1944 frames, H.264.
- VO: Kokoro TTS `af_heart` placeholder (he voices finals himself). 180 words, 64.80s.

## Scorecard (8+ = pass)

| Criterion | Score | Note |
|---|---|---|
| Hook in first 2s | 8 | Captions carry the hook from 0.0s; hero words pop 3.06s. H1: "Apple's new CEO just gave Siri's boss one order: stop fixing Siri. Build an agent." (hookscore 50.0; H4 alternate 58.2 kept in `01-script/hooks.md`) |
| Readability at 360px | 8 | All display text legible; checklist + R&D bars read at thumbnail scale |
| Motion quality | 8 | Token eases only; continuous camera push-in every shot |
| Variety | 9 | Cold open, cut, whip-slide, slide-up, zoom-punch, stage-flip, dissolve, black-cut — never the same twice in a row |
| Composition | 8 | Safe zones respected; logo badge fixed in lab round 2 |
| Brand accuracy | 9 | Real photos (Ternus, Rockwell), real Apple/Siri logos; **Federighi photo cut** — see below |
| Sound sync | 9 | Word-timed from whisper; 33/33 displays verified |

## Sync check — 33/33 PASS

`06-remotion/qa_sync_apple.py` — every key display checked 0.2s before its word time (must be ABSENT) and 0.1s after (must be PRESENT). Frames in `06-remotion/out/qa-sync/` (`sync_before_sheet.png`, `sync_after_sheet.png`).

- All 33 after-frames show the display. Count-ups mid-flight at +0.1s by design ($45.8B reads "$6.8B" at 38.44s, "15" reads "2" at 5.98s — they finish on time).
- All 33 before-frames show the display absent. Five suspicious cells were pixel-verified, not eyeballed:
  - "15 YEARS" at 5.68s: 0 bright px in number region → absent; 1,199 px at 5.98s → present.
  - "WAITS TO BE ASKED" at 6.74s: 0 px → absent; 9,033 px at 7.04s → present.
  - "BUILD AN AGENT." at 4.30s: only "SIRI." (previous line) in crop → target absent; "BUILD" present at 4.60s.
  - Checklist tick 4 at 22.40s: 0 green px → absent; 53 px at 22.70s → present.
  - Rockwell photo at 55.46s: 0 bright px → absent; 107,147 px at 55.76s → present.

## Transcript check — PASS

Whisper (small, beam 5) on final audio: **175/180 words heard, last word ends 64.58s.** All diffs are whisper normalisations only: Ternus→Ternes, Gurman→German, Grok→Grock, "fifteen"→15, "OpenAI's Dots"→"open AI's dots", "$45.8"→"$45 .8". No content word missing. Transcript identical to the VO whisper run (same audio).

## Technical checks — PASS

- `freezedetect` (d=0.5s): **0 freeze events.**
- `blackdetect` (d=0.5s, pix_th 0.10): **0 black segments.** (The S12 black stage is intentional pattern interrupt, not a black frame — it carries type + captions.)
- `ffprobe`: 1080×1920, 30fps, 64.80s, H.264 + AAC.
- Loudness (loudnorm final + independent ebur128 re-measure): **−14.15 LUFS / TP −1.76 dB** (ebur128: I −14.1, TP −1.8, LRA 1.8). Target −14 ± 0.5, TP < −1. ✓
- `npx tsc --noEmit`: clean.

## Lab loop (stills rounds — do not count against fix loops)

- **Round 1** (10 stills reviewed): 4 fixes.
  1. Siri-logo swirl read as a random scribble → replaced with Apple logo badge (S01, S16).
  2. S07 desk arrow static → now draws itself over shot-local [0.3, 1.0]s.
  3. S10 dead space y 620–980 → FY2025/FY2026 R&D bar comparison added; "+32%" moved to top 950; redundant mono tag dropped.
  4. **Federighi photo CUT.** The Commons file `2021 - Centre Stage HM1 1567` is a wide stage shot — a slide quoting Steve Jobs and a speaker seen from behind, not a Federighi portrait. Showing it as Federighi would misidentify the person. S12 is now type-only on black; S07 uses a paper name card ("CRAIG FEDERIGHI / SOFTWARE CHIEF"). Recorded in `03-assets/manifest.json` under `cut_assets`.
- **Round 2** (6 stills): Ternus portrait verified real; desk + bars + black interrupt verified. 1 fix: Apple logo badge too big (110px) and sitting on a phone → shrunk to 64px, moved into the photo's white top-right margin.
- **Round 3** (2 stills): badge clean in S01 and S16. Loop closed.

## Honest gaps / remaining issues

1. **No real Federighi photo in the video.** Only Ternus and Rockwell appear as photos; Federighi is a name card + type. A real Federighi portrait would strengthen S12/S07 — none was found on Commons/Openverse in the asset pass; do not generate a face or lookalike.
2. **Ternus photo is 867×1307** (below the 1600px gate) — accepted knowingly; it renders clean at 440×700 in-frame.
3. **S14 has a quiet stretch** (~3s, 55.66–58.22): photo + name tag only until "MAY WALK AWAY NEXT YEAR" pops. Camera push-in carries it; no new claim was added to fill it (would have needed verification).
4. **VO is the Kokoro placeholder** — he voices finals himself.
5. **Hook hero words land at 3.06s**, just past the 2s ideal — captions carry the hook from frame 0.
6. **"Tim Cook" appears in the VO/captions** ("who took over from Tim Cook in September") — correct and necessary context, not an error; the video never says Cook pressed Federighi.
7. Thumbnail is a frame grab (4.60s), not a designed cover — matches the batch's other videos.
