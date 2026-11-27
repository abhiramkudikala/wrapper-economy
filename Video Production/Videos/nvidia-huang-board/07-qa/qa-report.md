# QA report — Nvidia Huang board video (silent visual track)

**File:** `06-remotion/out/final-silent.mp4`
**Date:** 2026-11-12 (build ~04:40 IST)
**Verdict: PASS (visual track).** Voiceover pending on memory (see below).

## Automated checks

| Check | Result | Detail |
|---|---|---|
| Resolution / fps / duration | PASS | 1080x1920, 30fps, 1752 frames, 58.40s, 12.7 MB, h264, crf 18 |
| Loudness | N/A | Silent track, no audio. VO pending (see below). Target -14 LUFS, peak < -1.0 dBTP when mixed. |
| Black frames (blackdetect d=0.5, pic_th=0.98) | PASS with note | 2 segments, both shot openings with captions present: 21.0-22.03s (1.03s, S05 slide-in) and 50.33-51.0s (0.67s, S09 punch-in). Same class as Harbor's accepted 1.03s S04 dark segment. Not empty frames, the dark stage is the design. |
| Frozen frames (freezedetect n=0.02, d=1) | PASS with note | 24 segments flagged, longest 4.3s (S04 16.7-21.0s). All are intentional static holds where the only motion is caption word-highlights and count-up digit changes, both below the 2% pixel-change threshold. Count-up verified animating frame-by-frame (5 -> 19 -> 33 at 16.8/17.2/17.6s). No rendering stall. |
| Hook frames (0, 15, 45, 90) | PASS | Frame 0 already has image + text ("THE MAN WHO BUILT THE AI BOOM"), no hero/photo/logo/name in frame 1 (hold the reveal held). Second line "COULD BE GONE BY TONIGHT" up by 3.0s. Watermark on every frame. |
| Transcription vs locked script | N/A | No VO yet. Draft captions at 3.0 wps (37 chunks, 171 words). |
| Em dashes in visible text / files | PASS | Zero "—" in src/ after cleanup (18 in comments removed). |
| Affair details | PASS | Zero. No Alice Huang, no Kimberly Powell, no "second affair", no spy. Board decision + leadership vacuum only. |
| Brand name in video | PASS | "The Wrapper Economy" appears nowhere. Only the @thewrapper.economy watermark. |

## FAIL-condition audit (video-qa-gate canonical list)

| Condition | Result |
|---|---|
| Moving/animated background | PASS. Static solid stages only (dark #0B0D10, white S07). No shader, no particles, no gradient. |
| Flood-box caption | PASS. Locked selection-style box (bold + thin green corner-dotted outline), never a flood box. Verified on dark and white stages. |
| Missing B-roll for an evidence-owned beat | PASS. WSJ card at the board claim (S02), proxy card at the proxy quote (S06), real Finnhub stock chart at the market beat (S07), real Huang photo at the hero reveal (S04) and full-bleed face (S08). |
| Missing watermark | PASS. @thewrapper.economy on every frame, bottom right, never over a face or caption. |
| Hero in frame 1 | PASS. Frame 1 is kinetic text only. Photo first appears S04 (13.0s). |
| Evidence not shown at the spoken moment | PASS (draft timings). WSJ source pill at "Wall" (4.33s), chart at "market" (31.0s), -8.6% at "8" (34.33s), 77% at "77" (36.33s). Real sync locked after VO lands (qa_sync.py, 27 checks). |
| Physical hero drawn, not real | PASS. Real Huang photo (Peter Dasilva/EU, May 2024, CC BY 4.0). |
| Same transition twice in a row | PASS. none, punch, slide, whip, slide, punch, whip, slide, punch. |
| Parked camera | PASS. Every shot has a Camera move (push/drift). |
| First 3 seconds showstopper | PASS. Hook + second line both land inside 3s. |
| Visuals that LOOK like the thing | PASS. Real photo, real chart, real evidence cards. |
| Claims verified | PASS. All 14 on-screen numbers/names/quotes map to `02-claims/claims.json` status verified. 9 cannot-claim items respected (no firing claimed, no successor named, no reason given, Polymarket labelled as prediction market). |
| Credits | PASS. All 3 assets in `03-assets/manifest.json` with license. Credits in publish pack only, never on screen. |
| Text safe zones / min size | PASS. Smallest on-screen text is the 28px mono labels; captions 58px; nothing clipped or overflowing in the 17 stills. |
| Qualifiers carried over | PASS. "preparing to oust" (not fired), "about 8 percent", "Bettors put 77 percent odds" with "PREDICTION MARKET" label, "no decision has been announced yet". |
| Pattern interrupt near midpoint | PASS. White stage flip at 31.0s (~53%). |
| Closer echoes hook | PASS. "no plan for a world without Jensen Huang" echoes "could be gone by tonight". |

## Defects found and fixed

1. **S07 number overlap (FOUND in stills, FIXED).** "-8.6%" (140px) and "77%" (110px) were stacked too tight: the "AFTER HOURS" label and the "77%" number collided at frame 1120. Fix: -8.6% reduced to 120px, 77% moved from top 1040 to 1080. Re-rendered still confirms clean stacking.
2. **Em dashes in code comments (FOUND, FIXED).** 18 in NvidiaHuang.tsx, 1 in captions.ts, several in components.tsx, all in comments, none in rendered strings. Removed anyway so the files are fully em-dash free.

## Open items (not defects)

- **Voiceover BLOCKED on memory.** MemAvailable 986 MB at 04:44 IST (needs >= ~4.5 GB). Chatterbox render NOT attempted (would OOM). Same as Harbor. Retry only in a quiet memory window with proxy vars unset.
- **Sync is draft (3.0 wps) until VO lands.** After VO: word_timings.py -> compute_timings.py -> lock_timings.py -> gen_captions.py -> re-render -> mix -14 LUFS -> qa_sync.py (27 checks) -> re-run this gate.
- **S05/S09 blackdetect notes** (above) are threshold artifacts on the dark stage, accepted per Harbor precedent.
- **S04 count-up + hold (4.3s freezedetect segment)** is an intentional hold; the count-up animates (verified 5/19/33).
