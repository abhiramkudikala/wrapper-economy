# Motion numbers — draft for `video-design-system/SKILL.md` (Motion vocabulary section)

> **Merge note (parent):** paste into the Motion vocabulary section of
> `~/workspace/custom-skills/video-design-system/SKILL.md`, replacing the
> current loose lines ("Entrances 0.25–0.4s power3.out; exits 0.2s power2.in;
> stagger 0.06s"). Source: Florence's Motion Lab method as written up in
> the dev.to piece (arqamwd, "How I make motion videos with Claude Opus 5.5").
> All numbers below were verified against that article on 2026-11-09.
> Method extracted in our own words; no article prose copied.
> **Permanent rules this sits under:** word-timed sync (displays land exactly
> when the voice says the word, never before); real photo/PNG for hero objects;
> vary transitions; camera movement in every shot; 9:16, 1080×1920, 30 fps;
> −14 LUFS; no invented facts.

## Motion numbers (one tokens file, no inline numbers)

Put every value below in one tokens file (`04-design/tokens.css` /
`style-spec.json`, or a `motion.js` equivalent in a HyperFrames build) and
instruct the build agent: "use only these tokens, no inline numbers." A film
whose numbers all come from one file moves like one thing.

Frame maths at 30 fps: 1 frame ≈ 33 ms. A 400 ms move = 12 frames.
Always state durations in frames as well as ms in the storyboard.

### Easing — cubic-beziers (name them, never "smooth" or "snappy")

| Name | cubic-bezier | Use for |
|---|---|---|
| ease-out-expo | 0.16, 1, 0.3, 1 | text and logo reveals |
| ease-out-quint | 0.22, 1, 0.36, 1 | premium entrances |
| ease-in-out-quart | 0.76, 0, 0.24, 1 | moves and camera pushes |
| ease-in-expo | 0.7, 0, 0.84, 0 | fast exits |
| ease-out-back | 0.34, 1.56, 0.64, 1 | a playful pop with overshoot |

Rules:

- Enter with ease-out, exit with ease-in.
- Exits are 40–50% shorter than entrances (400 ms in → 200 ms out).
- Linear easing ONLY for rotation, progress bars, and the phase of a loop.
  Linear on a move is the fastest way to make a render look like a render.
- In Remotion, these map to `Easing.bezier(...)` inside `interpolate()`;
  in GSAP/HyperFrames they are the easing names on the timeline. Same numbers,
  same feel, either renderer.

### Springs — one number, the damping ratio

Every spring library names its knobs differently. The damping ratio
translates between them: `damping / (2 × sqrt(stiffness × mass))`.
Ask for the ratio, not library-specific stiffness/damping values.

| Damping ratio | Feel |
|---|---|
| 1.0 | never bounces |
| 0.7–0.85 | premium |
| 0.4–0.6 | playful |
| < 0.3 | cartoon |

Rules:

- Position and size MAY bounce. Opacity and color NEVER bounce.
- Tiny overshoot on UI, none on type.
- One spring personality per kind of object: small UI snaps, panels settle,
  the camera glides almost invisibly, headlines land hard and hold, mascots
  bounce on purpose. If everything overshoots, nothing feels precise.
- Springs must be closed-form functions of t (no simulation), so any frame
  can render on its own without computing the frames before it. In Remotion
  this is the native `spring()` / `Easing.spring()`; in GSAP, a seekable
  timeline the render seeks to `frame / fps`.
- Reference points from the article: Remotion's default spring works out to
  a damping ratio of 0.5; react-spring's default works out to 1.0.

### Durations and stagger (ms, and frames at 30 fps)

| What | Duration |
|---|---|
| UI feedback | 100–200 ms (3–6 frames) |
| UI moves | 200–500 ms (6–15 frames) |
| Hero reveals | 600–900 ms (18–27 frames) |
| Letters | 1 frame apart |
| Words | 60–120 ms apart (2–4 frames) |
| List items | 40–80 ms apart (1–2 frames) |

- The next element starts when the previous one is 30–50% done — never wait
  for a full stop, never start everything at once.
- Existing defaults this replaces: the old "stagger 0.06s" becomes
  words 60–120 ms / list items 40–80 ms (same ballpark, now named per element
  type); the old "entrances 0.25–0.4s power3.out" becomes ease-out-expo /
  ease-out-quint at 200–500 ms for UI and 600–900 ms for hero reveals.

### Hierarchy — one hero move per shot

- One hero move per shot. Everything else is secondary or ambient.
- Secondary moves travel 50–70% as far as the hero and start 100–200 ms
  later (3–6 frames).
- Ambient motion stays under 5% of the hero's travel, on a slow sine.
- Something new (a visual or a motion) every 2–4 s; no shot over 3 s
  without internal motion. The hook lands in the first 2 s.
- This replaces the vague "too busy" note: "too busy" now means "more than
  one hero move" or "secondary travel above 70% / starting under 100 ms late".

### Holds — let the viewer read

- On-screen text stays up at least **0.3 s per word + 0.5 s**.
  A two-word title needs 1.1 s. (Check this against the word-timed caption
  timings from the whisper transcript — the hold is a floor, the VO timing
  decides the actual on-screen window; a display never appears before its word.)
- Keep a slow 2% push going during the hold so the frame doesn't feel dead
  while people read. (Existing default "stills: push-in 1.00 to 1.08 over the
  shot" is the same idea at shot scale; the 2% push is the hold-scale version.)

### Beat grid — cut on the beat, change layout on the bar

- Frames per beat = fps × 60 / BPM. At 120 BPM and 30 fps that's 15 frames.
- Compute EACH beat from time and round each one separately — adding a
  rounded number again and again drifts off the music.
- Cut on the beat. Change the layout on the bar (every 4 beats). Changing
  everything on every beat wears people out.
- Sound hits land ONE frame AFTER their picture (see lab-loop-qa.md / sound
  rules), never before — the picture leads, the sound follows.

### Accessibility — two hard numbers

- Text at **4.5:1 contrast on every frame**, including over moving
  backgrounds. (Our existing scrim/stroke rule is how this is met; the ratio
  is now the check, not the technique.)
- Never more than **3 flashes per second**.
- For phone size, push key poses **10–30% further** than feels right — the
  feed shrinks everything. Verify readability at 360 px wide (see QA).

### Adjective → number translation (use in every brief)

| Adjective in a brief | Replace with |
|---|---|
| "premium" | materials roughness 0.38, clearcoat 0.35; ease-out-quint, no overshoot on text |
| "cool lighting" | key, fill and rim lights, each with a hex colour and an intensity |
| "modern camera" | fov 30, never parked, one push-in on ease-out-expo at 2.0 s |
| "snappy" | durations in frames + a spring damping ratio |
| "make it pop" | scale 1.0 → 1.08 → 1.0 over 6 frames, peak on the beat |
| "it drags" | cut each hold by one beat |
| "too busy" | one hero move, everything else 150 ms later at 60% of the travel |

If a brief, a storyboard note, or a fix request contains an adjective with no
number attached, it is not ready to build. Send it back for numbers first.

### Bans that belong with the numbers (full list in prompt-anatomy.md)

Ban by name, and grow the list after every render: centered title on a
gradient; everything fading in at once; fade-and-slide-up on every element;
centered-everything layouts; purple/blue gradients; glow/bloom/neon/lens
flares; decorative particles; corner labels, frame borders; generic spinning
turntables; text moving while it is being read; dead time.
