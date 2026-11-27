---
name: video-qa-gate
description: Quality gate for a rendered faceless explainer video: technical checks (resolution, loudness, black/frozen frames), caption-vs-script match, fact and credit audit, hook and retention review, then a publish pack (titles, description with sources, thumbnail). Use after every render, whenever the user asks "is this ready?", "check the video", "QA", or before publishing.
---

# Video QA gate

Run after render. Output `07-qa/qa-report.md` with PASS/FAIL per item and the exact fix. Max 2 fix loops, then deliver with remaining issues listed.

## Automated checks
```bash
ffprobe -v error -show_entries stream=width,height,r_frame_rate,duration -of json out/final.mp4   # 1080x1920, 30fps, 45-60s
ffmpeg -i out/final.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -n 12                         # ~-14 LUFS, peak under -1 dBTP
ffmpeg -i out/final.mp4 -vf blackdetect=d=0.1:pix_th=0.1 -an -f null - 2>&1 | grep black_start    # no black frames
ffmpeg -i out/final.mp4 -vf freezedetect=n=-60dB:d=1.5 -an -f null - 2>&1 | grep freeze_start     # no frozen frames
ffmpeg -i out/final.mp4 -vf "select='eq(n,0)+eq(n,15)+eq(n,45)+eq(n,90)'" -vsync 0 07-qa/hook_%02d.png
```
View the hook frames: frame 0 must already have image + text — but NEVER the hero (no wordmark/logo/name/answer in frame 1, upload-69; hero in frame 1 is a FAIL).
Transcribe the render and diff against the locked script; any mismatch in words or captions fails.

## Audit
- Every on-screen number/name/quote maps to a claim with status `verified` (no `contradicted` or `unverified`).
- **Backgrounds are static solid colours only** — white, black, or one solid colour per beat. Any moving/animated backdrop (shader wash, Pixelfx backdrop, animated gradient, particles, drifting texture) in ANY frame FAILS the video. (Permanent rule, his feedback, voice note upload-77, 2026-11-10.)

## QA FAIL conditions — canonical (2026-11-10 update; ANY one = FAIL, fix or list as a remaining issue after max 2 fix loops)
- **Moving background:** any animated/moving backdrop in any frame (shader wash, Pixelfx backdrop, animated gradient, particles, drifting texture). (upload-77)
- **Flood-box caption:** active caption word on a heavy flood box (black text on solid #FFD400) — only the speedy_devv selection-style box (bold + thin corner-dotted outline) passes. (upload-77)
- **Missing B-roll for an evidence-owned beat:** a beat that owns real source material (benchmark table, chart, screenshot, press image, official graphic in `03-assets/evidence/`) plays over a bare solid stage with only text, or its evidence asset never appears. (2026-11-10 04:36, #17/#18)
- **Missing watermark on a new build:** "@thewrapper.economy" absent from any frame, wrong position/style, or over a face/caption. (2026-11-10 03:40; finished videos are exempt — no-rebuild rule, upload-73.)
- **Hero in frame 1:** wordmark/logo/name/answer visible in the opening frame. (upload-69)
- **New-model video missing any of the four:** (1) use cases, (2) benchmarks with honest losses + cost alongside score, (3) pricing per-token AND cost per task, (4) how/where to access — or missing proper launch images as B-roll. (2026-11-10 04:42)
- **Promise the post can't keep:** "link in the description" or "comment X and I'll DM you the link" when it isn't true at post time; comment-to-DM is NOT live. (upload-70)
- **Evidence not shown at the spoken moment:** a proof claim with no on-screen evidence, or evidence landing before its word. (upload-48)
- **Physical hero drawn, not real:** hero object is a code-drawn vector/emoji/SVG instead of a real photo/press-render PNG. (upload-37)
- **"The Wrapper Economy" name in the video** (VO or on-screen); **same transition twice in a row; parked camera in any shot; first 3 seconds not a showstopper; visuals that don't LOOK like the thing.** (DeepSeek v1, 2026-11-08)
- **Privacy exposed:** a face that must not appear is shown unblurred. (upload-49)
- **Source/credit text on any frame** (credits live in the publish pack only); **unverified/contradicted claim on screen; script built from an invented perspective rather than his approved Gate A script** (upload-61/63).
- **House defaults broken:** not 9:16 1080×1920 30fps; loudness not ~−14 LUFS; a number that changes over time printed static instead of ticking; video >~90s with no continuity device. (v35–v39, 2026-11-10)
- **Caption highlight is the speedy_devv grammar** — word-synced, active word bold + restrained minimal selection-style box (thin corner-dotted outline) on a clean solid stage. A heavy flood box behind the active word (black text on a solid #FFD400 box) FAILS the video. (Permanent rule, voice note upload-77, 2026-11-10.)
- Qualifiers carried over (up to, proposed, reportedly, as-of date).
- Every third-party asset has a manifest entry with license; its credit appears in the publish pack, NEVER as on-screen text.
- Text within safe zones; nothing under 28px; no text over busy footage without a scrim.
- **Continuity device (v35–v39, 2026-11-10).** A video over ~90s must have one: a persistent nav/pipeline bar (system-explainer) or a recurring proof object (news story). A number that changes over time must be shown moving (ticking counter), not printed static.
- **Caricature label (v38).** A drawn caricature of a public figure must carry an "Illustration" label on screen. A private person's face must be blurred / never shown — check both, they are different rules.
- **Talking-head captions (v39, only when Abhiram films himself).** Small mono caps at the seam, big labels for punches — the selection-box highlight must NOT sit over the face.
- **Talking-head dosage (v39 + v40, 2026-11-10).** The storyboard must name its dosage — persistent split (evidence top ~55% / host bottom ~45%) or bookend host (host at open + close only, evidence montage in the middle). FAIL if the host vanishes with no plan, or appears mid-video with no open/close framing.
- **Animated explainer coverage (v41, 2026-11-10).** In an animated explainer, every sentence/claim must have its own scene in the world — FAIL if a sentence plays over a bare stage or a recycled scene with no reason. Camera must move inside each scene; cuts between scenes are hard. A single continuous take (v41's 34.7s orbit) is allowed once per video at most.

## Lab loop — stills scorecard (BEFORE the full render; see video-pipeline)
Render stills at named frames + a contact sheet. Score 1–10, keep going until everything is 8+:
| # | Item | What 8+ means |
|---|---|---|
| 1 | Hook in the first 2 s | Frame 0 already has image + text; hook lands in 2 s |
| 2 | Readability at 360 px wide (phone) | Every text element legible at 360 px; key poses pushed 10–30% further than feels right |
| 3 | Motion quality | Easing/springs/durations from the tokens file only; no linear moves, no everything-at-once, no dead beats |
| 4 | Variety | Transitions vary (never the same twice in a row); no shot over 3 s without internal motion |
| 5 | Composition | Safe zones respected; one hero move per shot; text inside safe zones, nothing under 28 px |
| 6 | Brand accuracy | Real assets, right colours; identity lock held; no invented UI/numbers |
| 7 | Sound sync | Every display on its word (whisper timings); SFX hits one frame AFTER their picture; −14 LUFS |
Fix the 3 worst things, WITH frame numbers; repeat 2–4 rounds; then render the full thing. Stills rounds do NOT count as fix loops. Hunt list on every pass: text overlapping during swaps; sliding where it should ease; corner labels/frame borders sneaking back; centered-on-gradient; blurry scaled text; dead beats; a stutter at the loop seam; any moving/animated background (static solid only — upload-77); any flood box behind the active caption word (speedy_devv selection-box highlight only — upload-77). When a fix doesn't hold, render frames N−1 and N+1 side by side, list the differences, fix only that line. Measure where possible: onion skins (even spacing = robotic motion), speed graphs (sharp corners = dead starts/stops).
Sharpness check (part of QA, not a loop): full-size closest shot + end card, crop text at 200%; text/UI on its own layer after any blur; crf ≤ 18 on the final encode; sharpness score per text box ≥ 0.50 (0.60+ for big type) — internal bar from the Motion Lab QA script, not an industry standard.
Sound checks: picture works muted first; each hit ONE frame AFTER its picture; hits 3–6 dB over the music bed; master −14 LUFS; check the phone band (200 Hz–6 kHz); limit the WAV to about −2.2 dBTP so the AAC-encoded MP4 stays under −1 dBTP; ~5 designed effects per 10 s (cursor moves and hard cuts get nothing); blindfold test — listen with eyes closed, if the audio has no shape on its own, it's not finished. Existing mux line (keep): loudnorm `I=-14:TP=-1:LRA=11`, AAC 192k.

## Fixes table — verified pairs only
> Status flag — do NOT delete: the "fixes table" as a Florence artifact was NOT found in any readable source (the dev.to piece contains no flicker fix and no fixes table; x.com/flxrnc is blocked for direct fetch). The table below is built ONLY from failure→fix pairs stated in the dev.to piece. Anything not in it is listed under "Not verified" — do not present those as Florence's fix.
| Symptom | Cause (as stated) | Fix (as stated) |
|---|---|---|
| Loop seam hiccup / jump at the loop point | Frame N of a loop renders frame 0 twice; motion doesn't return to where it started; a rotation of 1.5 turns jumps | Render frames 0 to N−1 only. Drive everything from one phase (0..1, wraps exactly), whole cycles only (2 full turns loop, 1.5 jumps). Sample organic drift noise around a circle so it ends where it began. Verify with the loop check (`-stream_loop 2`) |
| Wrong font in the first frames | First frames render before fonts load (fallback font flashes) | Wait for `document.fonts.ready` before frame 0 (HyperFrames); in Remotion, fonts loaded at module scope via `loadFont()` with local woff2 |
| Blurry / unreadable text, grey halos on letters | Text goes through depth-of-field / blur; texture captured at too low a resolution; `will-change` on a camera-scaled element rasterises once and stays blurry | Text/UI on their own layer AFTER any DOF/blur pass. Capture screens/textures at ≥ 1 texel per output pixel at the closest shot (2x+, 3x for close-ups). Never put `will-change` on anything the camera scales. Snap resting text to whole pixels or render at 2x and scale down. Check full-size frames, crop text at 200% |
| Fast moves strobe / look like strobing | A seekable frame is frozen at one instant; a real camera's shutter stays open while things move | 4 subframes per output frame, spread over half a frame (180° shutter), blended with `tmix`. Final render only (4× cost), not while iterating |
| Gradients band | Gradients band in GIFs | Avoid gradients in GIF exports (purple/blue gradients are banned outright) |
| Text moves while being read | Text animated during its read window | Banned by name. Hold rule: text stays ≥ 0.3 s/word + 0.5 s, with a slow 2% push during the hold |
| Everything moving at once | No hierarchy; all elements start together | One hero move per shot; secondary 50–70% travel, 100–200 ms later; ambient < 5% of hero travel |
| Motion drifts off the music / cuts land off-beat | Beat times computed by adding a rounded per-beat number again and again | Compute EACH beat from time (`frames/beat = fps × 60 / BPM`), round each one separately. Cut on the beat, layout change on the bar (every 4 beats) |
| A fix doesn't hold / can't see what changed | Fix notes are vague; the difference is one frame | Render frames N−1 and N+1 side by side, list the differences, fix only that line |
**Not verified — do not present as Florence's fix:** flicker (no flicker cause/fix stated in the piece; the "seeded noise only" contract rule prevents per-frame jitter by construction, but the article does not present it as the flicker fix); audio drift / clock drift (not covered — beat drift and hit timing are, clock drift isn't; diagnose from first principles and record the fix); general jank (no general jank row beyond the strobe fix and the measurement tools — use onion skin / speed graph to diagnose); in-video banding (only the GIF-gradient note is verified; grain ≤ .02 and PNG-only frames are sharpness rules, not a stated banding fix).

## Disney principles audit — OUR adaptation, NOT Florence's 71-check
> Status flag — do NOT delete: the "Disney principles experiment with a 71-check numeric audit" was NOT found in any readable source. Do NOT claim this checklist is Florence's, and do NOT quote "71 checks" as a verified fact. What follows is OUR construction: the 12 principles of Thomas & Johnston, *The Illusion of Life* (1981), mapped onto our shots using ONLY numbers already verified in video-design-system. Numbers that are NOT verified are left as fields to fill per shot, not invented here. If the original X article or a readable secondary source with the 71-check list is later obtained, replace this table with the verified list and delete this flag.
Run on the stills round (before the full render), one row per hero move. Each row: PASS / FAIL + frame number(s). A FAIL is a fix note with a frame number, and counts toward the "3 worst" for that round.
| # | Principle | Check on our shots | Pass bar (verified numbers only) |
|---|---|---|---|
| 1 | Anticipation | Before each hero move, is there a small opposite-direction wind-up that primes the eye? | Present on every hero move. Wind-up is small and fast — exact frames/distance set per shot in the storyboard, NOT a global number. FAIL if a hero move starts cold with no wind-up |
| 2 | Squash and stretch | Do landing/impact moments deform the object (flatten on impact, stretch in flight) while keeping its volume? | Present on playful/physical landings only — never on type, never on evidence cards. Deformation is a few percent of scale; exact % per shot in the storyboard. FAIL if a landing is a dead stop with no settle |
| 3 | Follow-through | After the main move stops, do attached/secondary parts keep moving briefly and settle after the leader? | Secondary elements lag the leader (100–200 ms later, 50–70% travel). FAIL if everything stops on the same frame |
| 4 | Overlapping action | Do different parts of a shot start/stop at different times instead of all at once? | Next element starts when the previous is 30–50% done; stagger words 60–120 ms, list items 40–80 ms. FAIL if two or more elements share an identical start frame without a reason |
| 5 | Arcs | Do moving elements travel on curved paths, not straight lines? | Camera pushes and object moves use an arc or an eased curve (ease-in-out-quart for moves/camera); FAIL if a hero move is a straight linear translate. Linear is allowed ONLY for rotation, progress bars, loop phase |
| 6 | Slow in and slow out | Does every move ease in and out (more frames near the start/end, fewer in the middle)? | Enter ease-out, exit ease-in, exits 40–50% shorter; easing from the tokens table only. FAIL if any move is linear (except the three allowed cases) or uses an unlisted curve |
| 7 | Staging | Is there exactly one clear focal point per shot? | One hero move per shot. FAIL if two elements compete for attention in the same frames |
| 8 | Secondary action | Does a secondary motion support the main action without stealing it? | Secondary travel 50–70% of hero, ambient < 5% of hero travel on a slow sine. FAIL if secondary travel exceeds 70% or ambient exceeds 5% |
| 9 | Timing | Does each move's duration match its importance? | UI feedback 100–200 ms, UI moves 200–500 ms, hero reveals 600–900 ms. FAIL if a hero reveal is under 600 ms or a UI feedback over 200 ms |
| 10 | Exaggeration | Are key poses pushed far enough to read on a phone? | Key poses pushed 10–30% further than feels right; readability at 360 px wide. FAIL if the phone test sheet can't read the pose/text |
| 11 | Solid drawing / appeal | Does the shot look like the thing it shows, with real imagery where it matters? | Hero object is a real photo/PNG (permanent rule); visuals must LOOK like the thing. FAIL if a hero object is a code-drawn stand-in |
| 12 | Straight-ahead vs pose-to-pose | (Process check) Was each shot's key poses set before the in-betweens were filled? | Storyboard lists entry state, exit state, and reason per beat; no beat without a reason. FAIL if a shot has no stated entry/exit state |

## Retention review (be harsh)
- Hook scores 7/10 or higher (curiosity, specificity, stakes, clarity, visual) and lands in 3s.
- No stretch over 3s without a visual or motion change.
- Evidence shown for each proof claim, highlight lands on the spoken word.
- Pattern interrupt near the midpoint.
- Jargon explained or cut; no repeated on-screen text vs VO.
- Closer is one quotable line that echoes the hook; last frame loops cleanly to the first.

## Publish pack (`out/publish-pack.md`)
3 title/caption options (specific, curiosity-driven, no clickbait the video doesn't pay off), description with source links, pinned-comment text listing sources, thumbnail/cover frame pick, 5 hashtags max.
