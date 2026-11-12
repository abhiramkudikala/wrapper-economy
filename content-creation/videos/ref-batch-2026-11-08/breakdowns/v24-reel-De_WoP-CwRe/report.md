# v24 — reel-De_WoP-CwRe — @Hex Creatives: "IN GOD WE TRUST" (manual breakdown)

- **Source:** Instagram reel https://www.instagram.com/reel/De_WoP-CwRe/ (file `references/reel-De_WoP-CwRe.mp4`)
- **Specs:** 59.6 s, 1080×1920 (9:16), **12 fps**, VP9 + AAC, 5.2 MB. 1,382 likes, 18 comments.
- **Method:** MANUAL fallback — rea-video failed twice on this file (see "Tool failure" at the end). Frame-by-frame analysis of 60 1-fps frames, Whisper-tiny transcript with word timings, numpy/scipy audio forensics, OpenCV cut detection at native 12 fps, full-res caption-box measurement.

## Single biggest strength: CAPTIONS

The caption system does the storytelling work, not just transcription:

1. **Semantic colour code** — YELLOW for faith / America / key phrases vs RED for the Soviet threat. At t=21–23 s "Soviet Union" / "a superpower" appear in white-on-red, immediately answered at t=23–24 s by "that tore down churches" in black-on-yellow. The colour tells you who the villain is before you read the words.
2. **Keyword enlargement** — the payoff word of each beat is set ~2× larger in yellow: CHRISTIAN (t=17–18 s), 1954 (t=37–38 s), GOD (t=44–46 s), PREACHER (t=40–41 s).
3. **Animated highlighter** — at t=51–53 s a yellow highlighter sweeps across the real 1950s newspaper headline "IN GOD WE TRUST", turning a document into the climax.
4. **Word-timed sync** — every caption phrase lands exactly on its spoken word (Whisper word timings match the on-screen phrases to <0.3 s). Nothing ever appears before the voice says it.

## What it is

A 60-second narrated history explainer answering one question: **why is "IN GOD WE TRUST" printed on the US dollar?** One male narrator, no on-camera talent, no filmed footage at all — the whole video is still photographs with 2D motion, layered over paper/grid backgrounds, with italic-serif captions doing the heavy lifting.

## Structure / arc (seconds)

| Time | Beat | On screen |
|---|---|---|
| 0–5 | **Hook on the object** | Trump holding cash stacks; a giant $1 bill slides/flips across the frame. "This is the American dollar. Printed right on it are four words…" |
| 5–15 | **Original state** | Grid-paper collage (Capitol + dollar + 1704 "Publick Occurrences" newspaper); Jefferson portrait; E Pluribus Unum coin on a yellow block; Ellis Island immigrants; Congress. "…they weren't there. The country's original motto was Latin. E Pluribus Unum — out of many, one." |
| 15–18 | **Pivot question** | Dark rosary / glowing cross. "So why did a currency suddenly turn Christian?" — CHRISTIAN enlarged in yellow. |
| 18–28 | **Antagonist** | Soviet military parade, Soviet generals group photo (RED highlights), church steeple, Soviet classroom. "A superpower that tore down churches… taught its children there was no God." |
| 28–36 | **Contrast at home** | Crowd + church interior as a tilted card; Eisenhower portrait and 1953 baptism photo. "Americans were filling churches in record numbers… got baptized just days after taking office." |
| 36–46 | **The anecdote** | Clock towers, "One Sunday in 1954"; preacher at the pulpit. "The Pledge of Allegiance was missing one thing… and that thing was God." (GOD enlarged in yellow.) |
| 46–54 | **Resolution** | Eisenhower waving, signing; newspaper clipping with the animated highlighter sweeping across "IN GOD WE TRUST". "Signed a law making it the official national motto." |
| 54–59.6 | **Payoff on the object** | "In 1957" date stamp over Bank of America + church + dollar collage; currency printing press. "It was printed on paper money for the first time… every bill since." |

Full narration (161 words, ~2.7 words/s) with word timings: `whisper-transcript-tiny.txt`. The history as told is broadly consistent with the standard account (1953 baptism, Feb 1954 Docherty sermon, 1956 motto law, 1957 first paper-money printing) — not independently fact-checked against sources here.

## Typography

- **Face:** one italic serif throughout (looks like a Times / Playfair-style italic; exact font not identifiable from pixels — to confirm).
- **Body captions:** cap height ≈ **3% of frame height**. Measured: yellow highlight boxes are 72–88 px tall at 1920 px = **3.75–4.58% of frame height** (box includes padding; the text inside is ~3%). Box width 27–55% of frame width, centred, y-centre ≈ 49–50% of frame height (mid-frame).
- **Enlarged keywords:** ≈ **6–8% of frame height** (WHY, CHRISTIAN, PREACHER, GOD). Date stamps 1954 / 1957 ≈ **7–8%**.
- **Placement:** centred mid-frame by default; left-aligned stacked build for the pivot question ("suddenly / turn / CHRISTIAN", t=15–18 s); mixed-size typographic composition for the payoff ("and that thing was GOD", words wrapped around the enlarged word, t=44–46 s). "The Pledge of Allegiance" sits lower (~61% height) to clear the preacher's face.
- **Newspaper headlines are the documents themselves** (real 1900s–1950s print: "DWIGHT AFFIRMED 'IN GOD WE TRUST'", "PUBLIC OCCURRENCES Boston 1704"). The yellow sweep across the headline (t=51–53 s) is a motion-graphics overlay, not part of the document.

## Captions (system)

Phrase-by-phrase, **2–4 words per line**, hard pop-in timed to the voice word (never before it). One phrase per ~1.5–2 s of narration. Three treatments:

1. **White italic** on dark backgrounds (plain narration).
2. **Black italic on a solid yellow highlight box** (~#FFE600) for key phrases — the default emphasis.
3. **Black italic, unboxed**, on light backgrounds (e.g. "motto", "Out of many,", "one sunday", "he was").
4. **White italic on a solid red box** (~#D92323) — reserved for the antagonist: "of the world sat the", "Soviet Union", "a superpower" (t=20–23 s).

Full phrase-by-phrase timeline (text + highlight treatment + second): `packaging/caption-timeline.json`.

## B-roll / visuals

- **Real archival photos (public domain — source the real files, do not AI-generate):** Trump + cash stacks (modern press photo, colour); $1 bill front/reverse macro; US Capitol + 1704 newspaper; Jefferson portrait + 1865 playbill; Morgan dollar; Ellis Island immigrants; US Congress chamber; Soviet parade + generals; church steeple/exterior; Soviet classroom; crowd + church interior; Eisenhower portrait / waving / signing / baptism (1953); Big Ben + clock towers; Bank of America building; currency printing press.
- **Staged / possibly AI-or-stock (to confirm):** the preacher-at-the-pulpit shots (t=38–45 s) and the rosary/glowing-cross image (t=15–18 s) look modern and studio-clean (smooth skin, shallow depth of field) next to the verifiably archival photos. Undecidable from pixels after Instagram VP9 recompression — labelled as judgement; a reverse image search would settle it.
- **Motion-graphics layers (rebuild in HTML/CSS):** white grid-paper background; coin on a solid yellow block; church photo in a circle mask; church interior as a tilted card; yellow/red highlight boxes; the animated highlighter sweep.
- **No code-rendered cards, no 3D, no generated video frames.**

## Cut pacing

- **20 transitions in 59.6 s ≈ 20 cuts/min, average shot ≈ 3.0 s.** (rea-video detected 29 shots, avg 2.1 s — it splits collage layer changes and the bill flip at t=0.9 s; the real edit pace is ~20/min.)
- **Hard-cut times (s):** 0.92 (bill flip), 5.17, 12.08, 13.33, 15.00, 19.50, 23.17, 27.75, 31.17, 33.17, 36.25, 38.25, 44.50, 47.17, 50.17, 53.92, 57.67. Method: OpenCV mean-absolute-difference between consecutive frames at native 12 fps (median diff 4.67; hard cuts are isolated spikes >45 — full data in `cut-analysis.txt`).
- **Transitions:** mostly hard cuts; **one dissolve** (~0.33 s, t=7.5 s, grid collage → Jefferson); **one wipe** (t=24.67 s, steeple → Soviet classroom — the single biggest frame diff in the video, 160.0); **one animated highlighter sweep** (t=51–53 s, not a scene change).
- **Cuts land on narration phrase boundaries** (within ~0.3 s of a new caption phrase), not on a music beat — there is no beat to cut on.
- **Sustained motion, not cuts:** the 12.8–15.0 s and 20.2–22.9 s stretches show frame diffs of 15–30 on every frame — slow Ken Burns push-ins on stills, not edits.

## Audio / voice

- **Voice:** one male narrator, American accent, calm documentary tone, continuous 0–59.4 s (no gaps >0.3 s). Full transcript + word timings in `whisper-transcript-tiny.txt` (Whisper tiny, int8, language prob 1.0; cross-checked against the on-screen captions — they match phrase for phrase; only mis-hearing is "Eplutibus" for "E Pluribus Unum" and "lawmaking" for "law making").
- **Energy profile:** flat throughout (RMS 0.07–0.26 per 0.5 s; dips are speech pauses only). No silent gaps, no intro/outro sting, no section change. Full profile in `audio-forensics.txt`.

## Music

- **Slow ambient / cinematic underscore** under the whole video (dark pad + low strings feel; median spectral centroid 1148 Hz — dark/warm).
- **BPM: none detectable.** Spectral-flux autocorrelation peaks at only r=0.057 (62.5 BPM candidate, not significant). Report as **beatless/ambient, not a BPM track**.
- **Key: weak lean to C♯ minor** (r=0.31; chroma nearly flat because speech dominates the mix) — **to confirm**, do not build on it.
- **SFX: none countable from the mono mix.** 67 strong onsets (~1.1/s) are dominated by speech onsets and caption changes. No percussive hits, no whoosh separable in the waveform. The dissolve (t=7.5 s) and wipe (t=24.7 s) would normally carry a soft whoosh — **to confirm with stems** (stems were skipped: `--no-stems`).

## Colour grade

Desaturated / near-black-and-white throughout (the archival photos are B&W already). Colour is kept only where it matters: the green $1 bill in the hook (0–5 s), the yellow highlight boxes, the red threat boxes, and a warm sepia tint on the church/classroom shots (t=24–28 s). Heavy vignette + soft blur on collage backgrounds so captions stay legible. Overall: cold grey paper grade, yellow/red as the only saturated accents.

## The 12 fps question

12 fps = 12 distinct image positions per second. What it does to the motion:

- **Slow Ken Burns zooms advance in visible 83 ms steps** — a faint judder on high-contrast edges, clearest on the 25–28 s classroom push-in and the 48–50 s Eisenhower wave.
- **The 24.67 s wipe crosses the frame in 2–3 frames**, so it reads as a hard slide rather than a smooth wipe.
- **Caption pops are unaffected** — they change on word boundaries anyway.
- **Filmed motion would judder badly at 12 fps, but this video has no filmed motion** — it is all stills — so 12 fps reads as an intentional vintage / slideshow texture, not a defect.

**Intentional or artifact? Undecidable from the file alone.** Two hypotheses: (a) deliberate export at 12 fps (CapCut allows custom fps) for the vintage feel + tiny 5.2 MB file; (b) Instagram VP9 re-encode. The stills-based construction makes (a) plausible and costless. To confirm: the creator's export settings.

## Verdict: stills + motion-graphics collage (NOT AI video, NOT 3D, NOT live-action footage)

Every "shot" is a still photograph (archival or staged) with 2D Ken Burns push-in/pull-out, layered over paper/grid backgrounds with cutout stickers and an animated highlighter. No filmed motion, no generated video frames: the only movement is 2D transforms, wipes, dissolves and caption pops. Real archival photos are identifiable (Eisenhower baptism 1953, Soviet generals, Ellis Island immigrants, 1900s–1950s newspapers, US Congress). The preacher/pulpit shots (~38–45 s) and rosary image (~15–18 s) look staged/modern and are consistent with AI-generated or modern stock imagery — but that is **my judgement, to confirm**, not a pixel verdict.

- **Confidence:** high that it is stills-based motion graphics; medium on the provenance of the 2 staged-looking shots.
- **Tool disagreement (stated plainly):** rea-video's partial run labelled shot_001 (Trump + animated bill) `ai_video(46%)` and shot_002 `ai_video(39%)`. I disagree: both are a still press photo with a 2D bill layer sliding over it — the "motion" is a transform, not generated video. The tool's low confidence (39–46%) is consistent with a still+overlay being misread as AI video. My judgement, not the tool's verdict.

## Build rules for the remake (copy these)

1. Canvas 1080×1920, stills only + 2D transforms. 12 fps export is acceptable (and reads as intentional) for a stills collage; use 24/30 fps for anything with filmed motion.
2. Caption face: italic serif (Times/Playfair-style). Body ≈ 3% of frame height; keywords ≈ 6–8%; date stamps ≈ 7–8%. Centred mid-frame (~50% height). Phrase-by-phrase, 2–4 words per line, hard pop-in timed to the voice word — never before it.
3. Highlight code: black italic on solid yellow for key phrases; white italic on solid red for the antagonist/threat; white italic unboxed for plain narration; black italic unboxed on light backgrounds.
4. Cut pace: ~20 cuts/min, avg shot ~3.0 s; cuts on narration phrase boundaries (music is beatless). Hard cuts by default; one dissolve and one wipe per video, max.
5. Motion: slow Ken Burns push-in on every still (2–5% scale over the shot); layered collages with 2–3 images drifting at different rates; sticker inserts (photo on a solid colour block, circle mask, or tilted card).
6. Grade: desaturate everything to near-B&W; keep colour only on the hero object and the yellow/red caption accents; vignette + blurred backgrounds for legibility.
7. Audio: one calm male narrator (~2.7 words/s), beatless dark ambient pad underneath; no SFX needed except (to confirm) a soft whoosh on the wipe/dissolve.
8. Story shape (60 s): hook on the object (0–5 s) → original state (5–15 s) → pivot question with enlarged keyword (15–18 s) → antagonist (18–28 s) → contrast at home (28–36 s) → human anecdote with date stamp (36–46 s) → resolution + document evidence (46–54 s) → payoff on the object (54–60 s).
9. B-roll: source real archival photos (Library of Congress / National Archives / Wikimedia). Do not AI-generate the historical images.

## Uncertainty (what could not be settled)

- AI vs stock for the preacher/pulpit shots (~38–45 s) and rosary image (~15–18 s) — to confirm with a reverse image search.
- Music BPM/key — no detectable beat (ambient underscore); key lean C♯ minor is low-confidence (r=0.31).
- SFX count — not separable from the mono mix without stems.
- 12 fps intentional vs platform re-encode — needs the creator's export settings.
- Exact caption font — italic serif identified visually only.

## Tool failure (rea-video did NOT run cleanly — manual fallback)

1. **Attempt 1** — `decompose --no-stems --workers 1` crashed in shot detection: `ValueError: zero-size array` in `rea_video/shots.py` `detect_shots` (empty slice `track.changed[prev+1:b]` when two boundaries are 1 frame apart at 12 fps). Fixed with a one-line empty-slice guard in `~/workspace/tools/rea-video/rea_video/shots.py` (`b <= prev + 1` short-circuit).
2. **Attempt 2** — after the fix, the run progressed (29 shots detected) but the packaging OCR pass stalled ~15 min under CPU contention (RapidOCR per frame on continuously-moving collage frames). Killed and restarted with `--no-ocr`; packaging (stickers only) + shot forensics then ran, but the process was **OOM-killed (exit 137)** at shot_002 of 29 with ~9 sibling rea-video runs on the 7.7 GB machine. Partial tool output survived: 29 shots detected, shot_001 `ai_video(46%)` dynamic, shot_002 `ai_video(39%)` dynamic, 1 sticker crop.
3. **Whisper-small also OOM-killed (exit 137)** on the same loaded machine; Whisper-tiny completed cleanly (exit 0, lang prob 1.0) and was cross-checked against the on-screen captions.
4. **Retry (not attempted here, to avoid OOM-killing sibling batch runs):** when the machine is quiet, `rea-video decompose <video> -o <OUT> --lang en --no-stems --workers 1` — the `shots.py` guard is now in place.

## Files in this folder

- `report.md` / `report.html` — this report
- `breakdown.json` — structured manual breakdown (mirrors the tool's schema)
- `storyboard.jpg` — 6×10 grid of the 60 1-fps frames
- `shots/` — `f_001.jpg`…`f_060.jpg` (1-fps manual frames, 540×960; f_001 = t=0 s) + `shot_001/shot_002` tool sheets from the partial rea-video run
- `stems/` — `original.wav` only (16 kHz mono; `--no-stems`, no vocals/music separation)
- `packaging/caption-timeline.json` — caption phrases + highlight treatment per second
- `whisper-transcript-tiny.txt` — full narration + word timings
- `audio-forensics.txt` — BPM/key/onset analysis
- `cut-analysis.txt` — frame-diff cut detection + highlight-box measurements
- `decompose.log` — rea-video failure log
