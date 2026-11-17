# QA report - Nvidia Huang board video, v2 re-cut (silent visual track)

**File:** `06-remotion/out/final-silent.mp4` (copied to `out/final-silent.mp4`)
**Date:** 2026-11-12 (build ~15:42 IST)
**Gate A v2:** approved by Abhiram 21:00 IST Nov 12 ("Make the video and post it immediately").
**Verdict: PASS (visual track).** Voiceover pending on memory (see below).

## What changed vs v1 (58.40s, 1752 frames)

- Hook: "COULD BE GONE BY TONIGHT" became "IS GONE" (he resigned today).
- S02 is now the official Nvidia announcement (GlobeNewswire, 12 Nov 2026): source pill "NVIDIA · 12 NOV 2026", evidence card with the resignation quote, marker sweep on "resigned". No WSJ anywhere.
- New S05 Kress shot (19.33-25.67s): real Colette Kress photo in a card, "COLETTE KRESS / INTERIM CEO / CFO SINCE 2013", source pill "NVIDIA · 12 NOV 2026".
- Succession and proxy are separate shots now (S06, S07). "NO SUCCESSOR" is gone (Kress is interim CEO).
- Polymarket 77% beat removed entirely. No "77", no "Polymarket", no prediction-market text anywhere in the render.
- S08 market keeps the verified Nov 11 after-hours fall (-8.6%, chart) and adds "FELL FURTHER / AFTER THE ANNOUNCEMENT" with NO new number.
- Close: "BUILD A PLAN / FOR A WORLD / WITHOUT JENSEN HUANG" + logo.
- 10 shots, 175 words, 47 caption chunks at 3.0 wps. Duration 59.73s, 1792 frames.

## Automated checks

| Check | Result | Detail |
|---|---|---|
| Resolution / fps / duration | PASS | 1080x1920, 30fps, 1792 frames, 59.73s, 12.9 MB, h264, crf 18 |
| Loudness | N/A | Silent track, no audio. VO pending (see below). Target -14 LUFS, peak < -1.0 dBTP when mixed. |
| Black frames (blackdetect d=0.5, pic_th=0.98) | PASS with note | 2 segments, both shot openings with captions present: 26.0-27.0s (1.0s, S06 slide-in) and 50.7-51.33s (0.63s, S10 punch-in). Same class as v1's accepted notes and Harbor precedent. Not empty frames, the dark stage is the design. |
| Frozen frames (freezedetect n=0.02, d=1) | PASS with note | 22 segments flagged, longest 5.03s (S10 50.33-55.37s, close-shot hold before "BUILD A PLAN" pops; caption word-highlights change every 0.33s but stay under the 2% pixel-change threshold) and 4.57s (S04 14.77-19.33s, after the 33 count-up lands). All are intentional static holds; camera drift is continuous. Count-up verified animating (12 at 15.0s, mid-count). No rendering stall. |
| Hook frames (0, 15, 45, 75) | PASS | Frame 0 already has image + text ("THE MAN WHO BUILT THE AI BOOM"), no hero/photo/logo/name in frame 1 (hold the reveal held). "IS GONE" up by 2.5s. Watermark on every frame. |
| Captions vs locked script | PASS (draft) | 47 chunks, 175 words, generated from `01-script/spoken.txt` (approved v2) at 3.0 wps by `06-remotion/gen_captions_draft.py`. Real sync locks after VO lands (gen_captions.py, lock_timings.py, qa_sync.py all updated to 175 words / 10 shots / 33 displays). |
| Em dashes in visible text / files | PASS | Zero em dashes in src/ (grep). |
| Affair details | PASS | Zero. No Alice Huang, no Kimberly Powell, no "second affair", no spy. Resignation + leadership vacuum only. |
| Brand name in video | PASS | "The Wrapper Economy" appears nowhere. Only the @thewrapper.economy watermark. |
| Polymarket 77% | PASS | Removed. No "77" in any rendered string (only "upload-77" in a code comment and a removal note in a comment). No 77% number on any still. |

## FAIL-condition audit (video-qa-gate canonical list)

| Condition | Result |
|---|---|
| Moving/animated background | PASS. Static solid stages only (dark #0B0D10, white S08). No shader, no particles, no gradient. |
| Flood-box caption | PASS. Locked selection-style box (bold + thin green corner-dotted outline), never a flood box. Verified on dark and white stages. |
| Missing B-roll for an evidence-owned beat | PASS. Nvidia announcement card at the resignation claim (S02), real Kress photo at the interim-CEO beat (S05), proxy card at the proxy quote (S07), real Finnhub stock chart at the market beat (S08), real Huang photo at the hero reveal (S04) and full-bleed face (S09). |
| Missing watermark | PASS. @thewrapper.economy on every frame, bottom right, never over a face or caption. |
| Hero in frame 1 | PASS. Frame 1 is kinetic text only. Photo first appears S04 (11.33s). |
| Evidence not shown at the spoken moment | PASS (draft timings). Nvidia pill at "Nvidia" (3.0s), resignation card at "announced" (3.33s), "resigned" sweep at "resigned" (5.33s), Kress pill at "Kress" (19.67s), Kress photo at "Nvidia's" (20.0s), "INTERIM CEO" at "interim" (22.33s), chart at "market" (34.0s), -8.6% at "8" (37.33s), "FELL FURTHER" at "fell" (39.0s). Real sync locked after VO lands (qa_sync.py, 33 checks). |
| Physical hero drawn, not real | PASS. Real Huang photo (Peter Dasilva/EU, May 2024, CC BY 4.0) and real Kress photo (Wikimedia Commons, File:Colette_Kress.png, 2017). |
| Same transition twice in a row | PASS. none, punch, slide, whip, fade, slide, punch, whip, slide, punch. |
| Parked camera | PASS. Every shot has a Camera move (push/drift). |
| First 3 seconds showstopper | PASS. Hook + "IS GONE" both land inside 3s. |
| Visuals that LOOK like the thing | PASS. Real photos, real chart, real evidence cards. |
| Claims verified | PASS. All on-screen numbers/names/quotes map to `02-claims/claims.json` (Gate A v2, approved 21:00 IST): c1 resignation, c2 board meeting, c3 Kress interim CEO, c6 33 years, c8 succession, c9 proxy, c10/c12 market fall + fell further (no number). 9 cannot-claim items respected (no reason given, no permanent successor named, no precise post-announcement figure). |
| Credits | PASS with one open item. All assets in `03-assets/manifest.json` with source. Kress photo licence tag NOT verified (Commons file page returned 403 at build time); flagged in the manifest and in Open items below. Credits in publish pack only, never on screen. |
| Text safe zones / min size | PASS. Smallest on-screen text is the 36px mono labels; captions 72px; nothing clipped or overflowing in the 26 stills. "WITHOUT JENSEN HUANG" (110px) spans near-full width, same as v1, no clipping. |
| Qualifiers carried over | PASS. "about 8 percent", "fell further" with no number, "highly dependent" as a proxy quote, "interim CEO" (not permanent). |
| Pattern interrupt near midpoint | PASS. White stage flip at 34.0s (~57%). |
| Closer echoes hook | PASS. "build a plan for a world without Jensen Huang" echoes "is gone". |

## Stills reviewed (26 frames, `06-remotion/out/stills-v2/`)

| Frame | Time | Shot | Verdict |
|---|---|---|---|
| s0 | 0.00s | S01 | PASS. Hook up, no hero. |
| s45 | 1.50s | S01 | PASS. |
| s75 | 2.50s | S01 | PASS. "IS GONE" up, caption "AI boom is gone." |
| s100 | 3.33s | S02 | PASS with note. Punch-in transition frame: pill up, card mid-pop (barely visible at this exact frame). Fully up by s160. |
| s160 | 5.33s | S02 | PASS. "resigned" sweep mid-flight, caption highlight on "resigned". |
| s270 | 9.00s | S03 | PASS with note. "MET LAST NIGHT" at pop start (opacity 0 on the exact boundary frame, expected); caption "The board met last night." correct. Display confirmed up in s310. |
| s310 | 10.33s | S03 | PASS. "MET LAST NIGHT" up; "HUANG WAS OUT" at pop start (opacity 0 on the exact boundary frame, expected). |
| s360 | 12.00s | S04 | PASS with note. Whip transition frame: NVIDIA pill up; photo at pop start (opacity 0 on the exact boundary frame, expected). Photo + "FOUNDED 1993" confirmed up in s450/s480. |
| s450 | 15.00s | S04 | PASS. Count-up mid-flight (12), photo, caption "33 years." |
| s480 | 16.00s | S04 | PASS. Count-up landed (33). |
| s600 | 20.00s | S05 | PASS with note. Name + pill up; photo at pop start (opacity 0 on the exact boundary frame, expected). |
| s610 | 20.33s | S05 | PASS. Kress photo mid-pop, face clear. |
| s700 | 23.33s | S05 | PASS. Full Kress layout: name, CFO SINCE 2013, INTERIM CEO, photo. No overlaps. |
| s800 | 26.67s | S06 | PASS with note. Display pops at 27.0s; frame shows caption only (see note). |
| s825 | 27.50s | S06 | PASS. "DOES NOT BELIEVE IN / SUCCESSION PLANNING" up. |
| s920 | 30.67s | S07 | PASS. Proxy card, no overflow. |
| s1050 | 35.00s | S08 | PASS. Chart + pill on white stage. |
| s1150 | 38.33s | S08 | PASS. -8.6% landed; "FELL FURTHER" not yet up (lands 39.0s). |
| s1200 | 40.00s | S08 | PASS. "FELL FURTHER / AFTER THE ANNOUNCEMENT" up, no number, no overlap with -8.6%. |
| s1250 | 41.67s | S09 | PASS. Full-bleed photo, scrim, "NOT A NORMAL CEO EXIT". |
| s1400 | 46.67s | S09 | PASS. "THE FACE OF" up, caption legible on scrim. |
| s1470 | 49.00s | S09 | PASS. All three face displays up. |
| s1560 | 52.00s | S10 | PASS. "MOST VALUABLE COMPANY" up. |
| s1700 | 56.67s | S10 | PASS. "BUILD A PLAN / FOR A WORLD" up. |
| s1760 | 58.67s | S10 | PASS. "WITHOUT JENSEN HUANG" + logo, end-card hold (no captions after VO ends 58.33s). |
| s1791 | 59.70s | S10 | PASS. Final frame, end card holds. |

## Defects found and fixed

None. No re-render needed. Boundary-frame observations (s100, s270, s310, s360, s600) are pop/transition animations caught on their first frame at opacity 0, not missing displays; each display is confirmed present in a later still (s160, s310, s450/s480, s610, s825).

## Open items (not defects)

- **Voiceover BLOCKED on memory.** MemAvailable ~519 MB at build start (needs >= ~4.5 GB). Chatterbox render NOT attempted (would OOM). Same as v1 and Harbor. Retry only in a quiet memory window with proxy vars unset (see BUILD-REPORT.md).
- **Sync is draft (3.0 wps) until VO lands.** After VO: word_timings.py -> compute_timings.py -> lock_timings.py -> gen_captions.py -> re-render -> mix -14 LUFS -> qa_sync.py (33 checks) -> re-run this gate.
- **Kress photo licence tag NOT verified.** The Commons file page returned 403 at build time, so the exact licence tag could not be read. The file is hosted on Wikimedia Commons (free-licence repository) and is the live Wikipedia infobox image for Colette Kress; the photo itself was verified by viewing it after download (real 2017 event portrait, 394x523). Re-verify the licence tag before publish. Flagged in `03-assets/manifest.json` and `05-storyboard/storyboard.md`.
- **S06 opening is near-black for 1.0s (26.0-27.0s).** Same class as v1's accepted S05 note: shot opening with captions present, display pops at 27.0s. Accepted, not a defect.
- **S10 freezedetect segment 50.33-55.37s (5.03s)** is the close-shot hold; camera drift is continuous and caption highlights change every 0.33s, both under the 2% threshold. Same class as v1's 4.3s S04 hold. Accepted.
- **`06-remotion/out/publish-pack.md` is still the v1 copy** (WSJ/Polymarket titles and description). Regenerate at publish time; not part of this visual re-cut.
- **v1 preserved:** `out/final-silent-v1.mp4` (58.40s, 1752 frames, 12.7 MB) is the untouched v1 silent track.
