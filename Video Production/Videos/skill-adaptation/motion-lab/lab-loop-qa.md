# Lab loop + QA — draft for `video-pipeline/SKILL.md` (stage 7) and `video-qa-gate/SKILL.md`

> **Merge note (parent):** paste the loop + scorecard into stage 7 of
> `video-pipeline/SKILL.md` and the fixes table + Disney audit into
> `video-qa-gate/SKILL.md` (new sections after "Retention review").
> Source: Florence's Motion Lab loop/scorecard as written up in the dev.to
> piece (arqamwd). Method extracted in our own words; no article prose copied.
> **How this fits our max-2-fix-loops rule (read first):** the stills rounds
> (2–4 rounds) happen BEFORE the full render — at storyboard/build time, on
> still frames and a contact sheet — and do NOT count as fix loops. A fix
> loop is a change + full re-render AFTER the full video exists. The loop
> below is designed so the full render is already good: by the time we render
> the whole thing, the stills have scored 8+ on every item. After the full
> render, the existing rule stands: at most 2 fix loops, then deliver with
> remaining issues listed. The sharpness check is part of QA, not a loop.
> **Permanent rules this sits under:** Gate A (script) and Gate B
> (storyboard) still gate the work; word-timed sync is checked in QA (every
> display on its word, never before); no "Wrapper Economy" text; no
> source/credit text on frames; real hero imagery; −14 LUFS.

## The loop: stills, score, fix, repeat

The first render is a draft. The loop that finishes a film:

1. Render stills at named frames + a contact sheet. NOT the full video.
2. Score them like a harsh motion director, not a proud author.
3. Fix the 3 worst things, WITH frame numbers.
4. Repeat 2–4 rounds. Then render the full thing.
5. Run the sharpness check (render-contract.md) on full-size frames.

### Scorecard — each item 1–10, keep going until everything is 8+

| # | Item | What 8+ means for us |
|---|---|---|
| 1 | Hook in the first 2 s | Frame 0 already has image + text; the hook lands in 2 s (our existing QA already requires frame 0 to have image + text and hook ≥ 7/10 — this raises the bar to 8+ on stills before the full render) |
| 2 | Readability at 360 px wide (phone) | Phone test sheet (see ffmpeg below): every text element legible at 360 px; key poses pushed 10–30% further than feels right |
| 3 | Motion quality | Easing/springs/durations from the tokens file only; no linear moves, no everything-at-once, no dead beats |
| 4 | Variety | Transitions vary (never the same twice in a row — our standing rule); no shot over 3 s without internal motion |
| 5 | Composition | Safe zones respected; one hero move per shot; text inside safe zones, nothing under 28 px |
| 6 | Brand accuracy | Real assets, right colours; identity lock held (logo proportions, real product look); no invented UI/numbers |
| 7 | Sound sync | Every display on its word (whisper timings); SFX hits one frame AFTER their picture; −14 LUFS |

### Hunt list — look for these on every pass

Text overlapping during swaps; sliding where it should ease; corner labels
and frame borders sneaking back in; centered-on-gradient; blurry scaled text;
dead beats; a stutter at the loop seam.

### Notes point at frames, not feelings

"The punch at frame 84 peaks late, move it 2 frames earlier" works.
"Make it better" doesn't. Every fix note carries: frame number(s), what is
wrong in one line, the changed number. When a fix doesn't hold, render
frames N−1 and N+1 side by side, list the differences, and fix only that line.

### Measure instead of eyeballing, where possible

- **Onion skin:** frames stacked at low opacity — even spacing means
  robotic motion.
- **Speed graph:** plot of position per frame — sharp corners mean dead
  starts and stops.
- **Playhead + frame labels on screen** while iterating, pinned to frames:
  a move that runs late shows up as a label that lights before its move.
  Remove them for the final.
- The article's measurement examples (for scale, not as targets): a glint
  flooding 178,864 pixels, and an anticipation pose landing ONE frame late —
  both caught by measuring, not by watching.

### ffmpeg review one-liners (run from the project folder, outputs to `07-qa/`)

```
# contact sheet: 2 frames a second, tiled
ffmpeg -i out/final.mp4 -vf "fps=2,scale=270:-1,tile=6x5" -frames:v 1 07-qa/contact.png
# strip around a fast action (starting at 4.1 s)
ffmpeg -ss 4.1 -i out/final.mp4 -vf "scale=320:-1,tile=12x1" -frames:v 1 07-qa/strip.png
# phone test: does it read at 360 px wide?
ffmpeg -i out/final.mp4 -vf "fps=1,scale=360:-1,tile=5x3" -frames:v 1 07-qa/phone.png
# loop check: play it 3 times and watch the seam
ffmpeg -stream_loop 2 -i out/anim.mp4 -c copy 07-qa/loop_check.mp4
```

For stills-only review (before any full render), use the freeze-frame
`?t=` trick (render-contract.md) or
`npx remotion render [id] out/frames --frames=0,30,90 --image-format=png`.

### Sound checks (fold into the QA sound section)

- Picture works muted first. Most feeds autoplay without sound.
- Each hit lands ONE frame AFTER its picture, never before.
- Hits sit 3–6 dB over the music bed. Master −14 LUFS.
- Check the phone band (200 Hz–6 kHz). (Article example: a first mix had
  80% of its energy under 60 Hz, which a phone speaker doesn't play.)
- Limit the WAV to about −2.2 dBTP so the AAC-encoded MP4 stays under −1 dBTP.
- Fewer sounds than you think: about 5 designed effects per 10 s. Cursor
  moves and hard cuts get nothing. One click voice per film. The reveal is
  the music's drop. The logo gets a short near-silence, then one soft note
  in key.
- Blindfold test: listen with eyes closed. If the audio has no shape on its
  own, it's not finished.
- Existing mux line (keep): loudnorm `I=-14:TP=-1:LRA=11`, AAC 192k.

### Every fix becomes a rule

After every video, any fix that worked goes into the project's ban list
(`04-design/banned.md`) and, if it generalises, into the skill files — so
the next video starts with it. This is the same "studio CLAUDE.md" habit as
the article's rig: the fix list matters more than any single prompt.

---

## Fixes table — VERIFIED part only

> **Status flag (parent, do not delete on merge):** the "fixes table" as a
> Florence artifact was NOT found in any readable source. The dev.to piece
> contains no flicker fix and no fixes table (a find for "flicker" in the
> article returns nothing); x.com/flxrnc is blocked for direct fetch and
> web searches for the fixes table / Disney 71-check audit returned only
> generic animation material, no Florence table. The table below is therefore
> built ONLY from failure→fix pairs that ARE stated in the dev.to piece.
> Anything not in it is listed under "Not verified — do not present as
> Florence's fix" at the end. Do not invent the missing rows.

| Symptom | Cause (as stated in the article) | Fix (as stated in the article) |
|---|---|---|
| Loop seam hiccup / jump at the loop point | Frame N of a loop renders frame 0 twice; motion doesn't return to where it started; a rotation of 1.5 turns jumps | Render frames 0 to N−1 only. Drive everything from one phase (0..1, wraps exactly), whole cycles only (2 full turns loop, 1.5 jumps). Sample organic drift noise around a circle so it ends where it began. Verify with the loop check (`-stream_loop 2`) |
| Wrong font in the first frames | First frames render before fonts load (fallback font flashes) | Wait for `document.fonts.ready` before frame 0 (HyperFrames); in Remotion, fonts loaded at module scope via `loadFont()` with local woff2 |
| Blurry / unreadable text, grey halos on letters | Text goes through depth-of-field / blur; texture captured at too low a resolution; `will-change` on a camera-scaled element rasterises once and stays blurry | Text/UI on their own layer AFTER any DOF/blur pass. Capture screens/textures at ≥ 1 texel per output pixel at the closest shot (2x+, 3x for close-ups). Never put `will-change` on anything the camera scales. Snap resting text to whole pixels or render at 2x and scale down. Check full-size frames, crop text at 200% |
| Fast moves strobe / look like strobing | A seekable frame is frozen at one instant; a real camera's shutter stays open while things move | 4 subframes per output frame, spread over half a frame (180° shutter), blended with `tmix`. Final render only (4× cost), not while iterating |
| Gradients band | Gradients band in GIFs | Avoid gradients in GIF exports (and: purple/blue gradients are banned outright) |
| Text moves while being read | Text animated during its read window | Banned by name. Hold rule: text stays ≥ 0.3 s/word + 0.5 s, with a slow 2% push during the hold |
| Everything moving at once | No hierarchy; all elements start together | One hero move per shot; secondary 50–70% travel, 100–200 ms later; ambient < 5% of hero travel |
| Motion drifts off the music / cuts land off-beat | Beat times computed by adding a rounded per-beat number again and again | Compute EACH beat from time (`frames/beat = fps × 60 / BPM`), round each one separately. Cut on the beat, layout change on the bar (every 4 beats) |
| A fix doesn't hold / can't see what changed | Fix notes are vague; the difference is one frame | Render frames N−1 and N+1 side by side, list the differences, fix only that line |

### Not verified — do not present as Florence's fix (gaps to close later)

- **Flicker:** no flicker cause/fix is stated in the dev.to piece. The
  contract rule "seeded noise only (mulberry32), never Math.random" prevents
  per-frame jitter by construction, but the article does not present it as
  the flicker fix — do not claim it as one.
- **Audio drift (sample-rate / clock drift):** not covered in the dev.to
  piece. The article covers beat drift (above) and hit timing (one frame
  after the picture), not clock drift. If audio drift appears, diagnose from
  first principles (sample rates, WAV vs AAC stages) and record the fix —
  don't attribute it to Florence.
- **Jank (general):** no general jank row exists in the article beyond the
  strobe/motion-blur fix and the measurement tools (onion skin, speed graph).
  Use those tools to diagnose; don't invent a jank fix.
- **Banding (in-video, non-GIF):** only the GIF-gradient note is verified.
  Grain ≤ .02 and PNG-only frames are sharpness rules, not a stated
  banding fix.

---

## Disney principles audit — OUR adaptation, not Florence's 71-check

> **Status flag (parent, do not delete on merge):** the "Disney principles
> experiment with a 71-check numeric audit" was NOT found in any readable
> source. Searches for "Florence Motion Lab Disney principles 71 check audit",
> "71 checks animation motion audit Florence", and "flxrnc Disney 12
> principles" returned generic Disney-principles material and unrelated
> audit tools — no Florence 71-item list, no per-check numbers. Do NOT claim
> this checklist is Florence's, and do NOT quote "71 checks" as a verified
> fact. What follows is OUR construction: the 12 principles of Thomas &
> Johnston, *The Illusion of Life* (1981), mapped onto our shots using ONLY
> numbers already verified in motion-numbers.md. The five principles the
> task named (anticipation, squash and stretch, overlapping action,
> follow-through, arcs) are the core; the rest of the 12 are included where
> they map to a check we can actually run on a still or a speed graph.
> Numbers that are NOT verified are left as fields to fill per shot, not
> invented here.

Run this audit on the stills round (before the full render), one row per
hero move. Each row: PASS / FAIL + frame number(s). A FAIL is a fix note
with a frame number, and counts toward the "3 worst" for that round.

| # | Principle | Check on our shots | Pass bar (verified numbers only) |
|---|---|---|---|
| 1 | Anticipation | Before each hero move, is there a small opposite-direction wind-up that primes the eye? (e.g. a card pulls back before sliding out, a number dips before it pops) | Present on every hero move. Wind-up is small and fast — exact frames/distance are set per shot in the storyboard, NOT a global number (no verified global value exists; do not invent one). FAIL if a hero move starts cold with no wind-up. Article evidence that this is measured: an anticipation pose landing ONE frame late was caught by measurement |
| 2 | Squash and stretch | Do landing/impact moments deform the object (flatten on impact, stretch in flight) while keeping its volume? | Present on playful/physical landings only — never on type, never on evidence cards. Deformation is a few percent of scale; exact % per shot in the storyboard (no verified global value; do not invent one). FAIL if a landing is a dead stop with no settle |
| 3 | Follow-through | After the main move stops, do attached/secondary parts keep moving briefly and settle after the leader? | Secondary elements lag the leader (hierarchy rule: 100–200 ms later, 50–70% travel). FAIL if everything stops on the same frame |
| 4 | Overlapping action | Do different parts of a shot start/stop at different times instead of all at once? | Next element starts when the previous is 30–50% done; stagger words 60–120 ms, list items 40–80 ms. FAIL if two or more elements share an identical start frame without a reason |
| 5 | Arcs | Do moving elements travel on curved paths, not straight lines? | Camera pushes and object moves use an arc or an eased curve (ease-in-out-quart for moves/camera); FAIL if a hero move is a straight linear translate. Linear is allowed ONLY for rotation, progress bars, loop phase |
| 6 | Slow in and slow out | Does every move ease in and out (more frames near the start/end, fewer in the middle)? | Enter ease-out, exit ease-in, exits 40–50% shorter; easing from the tokens table only. FAIL if any move is linear (except the three allowed cases) or uses an unlisted curve |
| 7 | Staging | Is there exactly one clear focal point per shot? | One hero move per shot (hierarchy rule). FAIL if two elements compete for attention in the same frames |
| 8 | Secondary action | Does a secondary motion support the main action without stealing it? | Secondary travel 50–70% of hero, ambient < 5% of hero travel on a slow sine. FAIL if secondary travel exceeds 70% or ambient exceeds 5% |
| 9 | Timing | Does each move's duration match its importance? | UI feedback 100–200 ms, UI moves 200–500 ms, hero reveals 600–900 ms. FAIL if a hero reveal is under 600 ms or a UI feedback over 200 ms |
| 10 | Exaggeration | Are key poses pushed far enough to read on a phone? | Key poses pushed 10–30% further than feels right (accessibility rule); readability at 360 px wide. FAIL if the phone test sheet can't read the pose/text |
| 11 | Solid drawing / appeal | Does the shot look like the thing it shows, with real imagery where it matters? | Hero object is a real photo/PNG (permanent rule); visuals must LOOK like the thing. FAIL if a hero object is a code-drawn stand-in |
| 12 | Straight-ahead vs pose-to-pose | (Process check, not a frame check) Was each shot's key poses set before the in-betweens were filled? | Storyboard lists entry state, exit state, and reason per beat; no beat without a reason. FAIL if a shot has no stated entry/exit state |

**What this audit is NOT:** it is not 71 checks, and it does not carry
Florence's per-check numbers, because neither was verifiable. If the parent
later obtains the original X article or a readable secondary source with the
71-check list, replace this table with the verified list and delete this
flag. Until then, this 12-row audit is the honest version: every number in
it is already verified elsewhere in this pack.
