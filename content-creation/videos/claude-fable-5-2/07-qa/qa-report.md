# QA Report — #18 Claude Fable 5.2

- **Video:** `claude-fable-5-2` — "Number One. And the Priciest Win in AI."
- **Hook:** H4 — "Number one in the world. And $26.54 a task. The most expensive win in AI."
- **Duration:** 67.24s (composition 67.17s; container 67.243s) · 1080×1920 · 30fps · 2015 frames
- **Files:** `out/final.mp4` 8,602,754 bytes · md5 `73e6c9559d555b949ee18072810e2c1e`
  `out/final-light.mp4` 5,441,995 bytes · md5 `a2ded5f248a95aa3dd8dfedbe02a95b6`
  `out/thumbnail.png` md5 `512222cf6ae9d53270d4588dff1e6e28`
- **Fix loops used:** 2 of 2.

## Loudness
- −14.32 LUFS · true peak −1.72 dB · LRA 1.40 (corrective loudnorm pass; VO compressed first, acompressor −21 dB ratio 3).

## Sync — 37/37 PASS
- `06-remotion/out/qa-sync/` — 37 displays × before/after pairs, all viewed.
- Every display absent in the before-frame, present in the after-frame, landing on its word.
- Count-ups land exactly on their words (accepted pattern — count runs up and LANDS on the word):
  357 lands on "357" (12.70), 30 lands on "30" (21.14), 13 lands on "thirteen" (34.50),
  65 lands on "sixty-five." (59.26).
- **QA bug found and fixed during this pass:** `qa_sync.py` parsed the storyboard's
  SHOT-LOCAL times as global times, so the first sync run extracted frames from the
  wrong shots for checks 07+. Fixed by adding shot start (`t = shot["start"] + local`),
  re-ran, and re-verified all 37 pairs. No re-render needed (script only, video unchanged).

## Transcript — ratio 0.933 PASS
- Whisper (small, word timestamps) on final audio: 156 heard tokens vs 159 script
  tokens after number/punctuation normalisation. All diffs are Whisper normalisations
  only ("fabled" for Fable, "a low" for Elo, "1 ,800" heard as "1800", punctuation).
  No missing or wrong content words. Last word ends 66.78s.

## Freeze / black — 1 event each, both exactly at the 0.5s detection threshold
- FREEZE 1: 0.00–0.50 (S01 opening).
- BLACK 1: 21.80–22.30 (S03, the 0.52s VO pause between "hours." and "Not").
- Both are detector-bound: freezedetect measures the MEAN frame difference, so thin
  drawing lines and small text do not move it. Visually both windows are alive —
  the big 1637 + drawing underline (S01), the landed "30 HOURS" + drawing underline
  (S03). Fix loops exhausted; accepted and listed, same family as Nvidia's remaining
  0.5s event.

## Fix-loop history
- **Loop 0:** freeze 5, black 5 (quiet windows with only small/static text on the
  dark stage, which counts as black at pix_th 0.10).
- **Loop 1:** big Anton "1637" at shot start; "THAT AI IS" opens the black S04;
  "65" count-up runs from S07 shot start; stronger camera drift on S03/S06.
  Result: freeze 3, black 2.
- **Loop 2:** shared `Underline` component — a drawing rule under "1637" (0–2.5s),
  under "30 HOURS" (21.14–22.30), under "THAT AI IS" (27.04–28.54). A drawing line
  is a continuously-moving large element (the Nvidia S01 falling-chart pattern).
  Result: freeze 1, black 1, both at threshold.

## Scorecard
- Hook 9 · Readability 9 · Motion 8 · Variety 9 · Composition 9 · Brand 9.
- Watermark `@thewrapper.economy` visible bottom-right on every frame.
- Frame 0: big "1637" + caption — no product/company name, hold-the-reveal OK.
- Captions: word-synced, speedy_devv selection-box grammar (blue corner-dotted box,
  Inter 800). No yellow flood box. No source/credit text on any frame.
- Static minimal backgrounds only; no animated backdrops. Camera drift in every shot.
  Transitions: cold open → slide → whip → black-cut → fade → punch → slide.
- Sources are never mixed on screen: Anthropic's own benchmarks labelled
  "ANTHROPIC'S OWN BENCHMARKS"; the independent beat labelled "THE INDEPENDENT
  VERDICT" / "ARTIFICIAL ANALYSIS INDEX". AA 65 shown as an index score, never a
  percentage. No RSI claim (METR "approaching" — not in the script).

## Known issues (accepted, max loops reached)
1. Freeze 0.50s at 0.00–0.50 (S01 opening, detector-bound; see above).
2. Black 0.50s at 21.80–22.30 (S03 VO pause, detector-bound; see above).
3. The "EVERY STEP VERIFIED" card is mid-pop (half off-frame left) at +0.1s in the
   sync after-frame — it settles fully visible within 0.22s (verified in settled
   stills). Same accepted pop pattern as the other videos.

## Status
DONE — NOT published, NOT queued.
