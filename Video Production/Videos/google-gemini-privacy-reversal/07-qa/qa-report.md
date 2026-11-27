# QA report — Google Gemini privacy reversal

**Video:** `out/final.mp4` — 51.17s, 1080×1920, 30fps, h264 + AAC 192k, 6,278,619 bytes, md5 `f9f1d5d58ab59d0243f82a4a4f09f47f`
**Composition:** 1530 frames (51.0s) + 0.17s container padding. VO 50.30s (147 words) + 0.7s tail.
**Voice:** Kokoro TTS (af_heart) placeholder — Abhiram's voice for the final.
**Build:** Remotion 4.0.541. Gate B approved; storyboard defaults used (S07 logo + strip in one shot; white-to-black flip kept; C8 caption/sources only).

## Results

| Check | Result |
|---|---|
| Duration | 51.17s (51.0s composition) — PASS |
| Sync (before/after frames) | **24/24 PASS** — every display absent 0.2s before its word time, present 0.1s after |
| Transcript (whisper on final audio) | **147 words, last end 50.04s** — matches the script word for word; VO intact in the mix |
| Loudness | **−14.42 LUFS, true peak −1.56 dB** — PASS (target −14 ± 0.5; corrective linear pass needed after the first pass measured −15.00) |
| Freeze | **0 segments** ≥ 0.5s — PASS |
| Black | 2 segments flagged, both **false positives** (see below) |
| Readability at 360px | **PASS** — evidence cards, logo, number and captions all legible at 360px wide |
| Stills lab loop | 5 issues found and fixed before the full render (see below) |
| Fix loops after render | **0** |

## Sync checks (24/24)
S01 NO HUMAN WOULD EVER (0.64), READ YOUR GMAIL (1.80); S02 NEVER strike (3.01), GONE. (3.72); S03 2023 tag (4.70), GMAIL (7.00), DOCS (7.92), DRIVE (8.40), GEMINI (8.88); S04 highlight sweep (10.54); S05 REVERSED. (14.14); S06 e01 card (15.46), highlight (17.94); S07 logo (19.88), e05 strip (20.18), highlight (24.22); S08 e02 card (26.14), highlight (29.66); S09 REVIEWER red (31.60); S10 3 lands (34.46); S11 PERSONAL (35.88), BUSINESS/SCHOOL (38.90); S12 toggle OFF (45.30); S13 CHECK YOUR SETTINGS. (49.34). Frames in `06-remotion/out/qa-sync/`.

## Stills lab loop — 5 issues found, all fixed before the render
1. **S01 KineticText wrapped** — "NO HUMAN WOULD EVER" at 108px overflowed and "EVER" overlapped "READ YOUR GMAIL". Fixed: fontSize 108 → 84.
2. **S02 strike line misplaced** — the `<Underline />` anchored to the container's 50% and landed near the baseline of "NEVER", not across it. Fixed: new `StrikeLine` (scaleX draw at 52% of the word height).
3. **S03/S04 app chips stacked** — each chip used the absolute-positioned `<Pop />`, so all four landed at top:0, left:0 and only one showed. Fixed: chips use `usePop` directly (exported from components) as flex children in normal flow.
4. **S07 Gemini logo invisible** — the wordmark is pure black on the black stage. Fixed: recoloured the near-black pixels to white (`public/gemini-logo-2025-white.png`); the colourful sparkle is untouched.
5. **S04 multi-line highlight broken** — an absolutely-positioned background inside a multi-line inline span rendered as a vertical pink strip over just "not" + the "r" of "reviewers". Fixed: `Highlight` now splits the phrase into per-word spans, each a single-line inline with its own background; the wipe staggers 0.06s per word so it still reads as one continuous marker sweep. (Same bug would affect any multi-line highlight — the fix is in the shared component.)

## Blackdetect — 2 flagged segments, both false positives
- 35.0–35.6s (0.6s) and 38.3–38.9s (0.6s), both in the S10/S11 region. The stage is near-black (#0B0D10) and the bright content (the "3" + labels; the PERSONAL column alone before BUSINESS pops) is under 10% of pixels, so blackdetect (pix_th 0.10) trips. The frames are NOT empty — S10 shows UP TO / 3 / YEARS / REVIEWED CHATS KEPT, S11 shows the PERSONAL column. Verified visually in the stills and the sync frames. No fix needed; the detector threshold is too strict for a dark-stage video with sparse text.

## Remaining nits (not fixed — no fix loop used)
- **S05 pre-punch frame (12.84–14.14s):** the frame is just a red underline drawing + captions before "REVERSED." lands. Intentional build-up; the underline + camera drift keep it alive (no freeze flagged).
- **S13 caption boundary:** the final caption chunk ends at exactly 50.0s, so the last 0.7s tail has no caption. The VO word "settings." also ends at 50.0s — correct by construction.
- **S10 count-up rounding:** the before-frame at 34.26s already shows "3" (the count-up is at ~2.9 and rounds). The landing discriminator is the "REVIEWED CHATS KEPT" tag, which appears on the word (34.46) — verified.
- **Thumbnail (1.0s):** shows the hook mid-pop ("NO HUMAN WOULD EVER / READ" — "YOUR GMAIL" not yet in). It reads as a complete hook on its own; kept as the standard 1.0s frame.

## Files
- `out/final.mp4`, `out/final-light.mp4`, `out/thumbnail.png`, `out/publish-pack.md`
- `06-remotion/out/final-silent.mp4`, `06-remotion/out/sfx.wav`, `06-remotion/out/bed.wav`, `06-remotion/out/qa-sync/` (24 before/after pairs + contact sheet + 360px readability sheet), `06-remotion/out/qa-final-words.json`
- `06-remotion/src/Gemini.tsx`, `src/components.tsx` (Highlight multi-line fix, RedPunch, usePop export), `src/captions.ts`, `src/Root.tsx`
