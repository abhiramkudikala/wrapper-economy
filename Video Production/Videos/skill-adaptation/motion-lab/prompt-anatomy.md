# Prompt anatomy — draft for `video-pipeline/SKILL.md` (stage 4/5 brief) and `hyperframes-build`

> **Merge note (parent):** this is the brief template the storyboard-builder
> and hyperframes-build stages fill in BEFORE any build starts. It folds
> Florence's Motion Lab prompt template into our pipeline: our stages already
> produce a locked script (Gate A) and an approved storyboard (Gate B) — this
> template is the per-shot direction layer that sits between the storyboard
> and the build, and it is what the build agent receives instead of prose.
> Source: Florence's Motion Lab method as written up in the dev.to piece
> (arqamwd). Method extracted in our own words; no article prose copied.
> **Permanent rules this sits under (never overridden by this template):**
> script first + Gate A, storyboard + Gate B; word-timed sync (every display
> lands exactly when the voice says it, never before; one display per spoken
> phrase); NEVER "The Wrapper Economy" in a video; NO source/credit text on
> any frame (credits live in the publish pack only); real photo/PNG for hero
> objects, code graphics for diagrams only; vary transitions; camera movement
> in every shot; first 3 seconds a top-notch showstopper; 9:16, 1080×1920,
> 30 fps; −14 LUFS; no invented facts (every number maps to a verified
> claim id).

## The template — fill every line before the build starts

```
GOAL:    one sentence. What the viewer feels or does after watching.
OUTPUT:  renderer + size. e.g. "HyperFrames, 1080x1920, 30fps" or
         "Remotion 4.0.541 composition, 1080x1920, 30fps"
TIME:    seconds x fps = frames. Loop: yes / no.
LOOK:    hex palette, ONE accent colour, typeface / weight / size / tracking.
MOTION:  cubic-beziers for enter / move / exit, springs as damping ratios,
         durations in frames. (Numbers only — see motion-numbers.md.)
SHOTS:   frame ranges, one hero move per shot, and the handoff
         (cut / match cut / mask wipe). Default to the cut.
MODEL / CAMERA (3D only): what the object is, fov, the one camera move.
IDENTITY LOCK: what may never change (logo proportions, mascot shape,
         brand colours, the real product's look).
ASSETS:  real logo, real UI screens, real numbers — from 03-assets/manifest.json.
         If something is missing, stop and ask. Never draw a convincing fake.
BANNED:  see the ban list below.
QA:      stills at frames [..], a contact sheet, review, then the full render.
         (Stills review happens BEFORE the full render; it is not a fix loop.)
SYNC:    word timings from the whisper transcript (vo word timestamps).
         Every display lands exactly on its word's start time, never before.
         One display per spoken phrase.
```

Write GOAL first. If the goal can't be said in one sentence, the motion
can't be directed either, and no easing curve saves it. Then TIME, because
every other number hangs off the frame count.

### SHOTS — the default story shape (adapt the frame ranges to our 45–60 s)

Every beat needs an entry state, an exit state, and a reason. No reason, cut it.

```
0–2 s    HOOK      one thing that stops the scroll (showstopper in first 3 s)
2–5 s    PROBLEM   shown on screen, not told
5–9 s    REVEAL    the product / the answer, through a real interaction
9–13 s   PROOF     one screen or one number (verified claim id attached)
13–16 s  CLOSE     logo + a CTA people can actually read
```

For our 45–60 s explainers this shape stretches, it does not change: hook,
problem, reveal, proof (one verified claim per proof beat, evidence card on
screen), close. The storyboard already carries this; the template forces the
per-shot numbers (frame ranges, hero move, handoff) to be written down.

### ASSETS — never let the build invent the product

- Use the actual product screens, logo and assets from
  `03-assets/manifest.json`. Real numbers only — every on-screen number maps
  to a verified claim id (claim-verifier).
- If a real asset is missing, stop and ask. Never draw a convincing fake.
  (This is the same rule as our permanent "real photo/PNG for hero objects"
  rule; the template makes it a build-time stop condition, not a preference.)
- References: name the style to take (palette, type, grain, shot length) and
  what NOT to take (the subject). Take the grammar, never the content — and
  never copy a reference creator's topic, title, hook, or script.

### BANNED — ban the defaults by name (starter list; grows after every render)

```
BANNED
- centered title on a gradient
- everything fading in at once
- fade-and-slide-up on every element
- centered-everything layouts
- purple or blue gradients
- glow (incl. on UI), glow orbs, bloom, neon, lens flares
- decorative particles, particle bursts
- corner labels, frame borders
- generic spinning turntables
- text that moves while it's being read
- dead time
```

Plus our standing bans, which outrank this list: "The Wrapper Economy" as
on-screen text; any source/credit text on a frame; code-drawn vectors/emoji/
SVG standing in for a hero object; the same transition twice in a row; a
parked camera (camera movement in every shot).

After every first render, look at what defaults the build used anyway and add
them to the list. The list gets longer every video — that is the point. Keep
the live list in the project folder (`04-design/banned.md`) and copy it into
every build brief.

### The "one prompt" myth — say it in the brief

One-prompt motion video is a myth, and the brief should not pretend
otherwise. The source figures (verified against the dev.to piece): the best
"one-prompt" films started from briefs of roughly 9,500–19,000 characters
and ran for hours; Florence's own pieces took 4–15 follow-ups and around
2 hours each, plus 45–90 minutes for sound. Our pipeline already works this
way — script, verify, Gate A, assets, design, storyboard, Gate B, build, QA,
max 2 fix loops — and this template is the fix-loop fuel: a fix is a changed
number in the template plus a re-render, not a re-roll and a prayer.

### Where this template lives in our pipeline

- **Stage 5 (storyboard-builder):** fills GOAL / TIME / SHOTS (frame ranges,
  hero move per shot, handoff) and ASSETS (manifest references) as part of
  `05-storyboard/storyboard.md`. Gate B approves it.
- **Stage 6 (hyperframes-build / Remotion):** receives the filled template
  plus `style-spec.json` / `tokens.css` and builds from it. MOTION numbers
  come only from the tokens file (motion-numbers.md) — no inline numbers.
- **Stage 7 (video-qa-gate):** the QA line in the template is the lab loop
  (lab-loop-qa.md): stills + contact sheet first, score, fix the 3 worst
  with frame numbers, then the full render.
