---
name: pixelfx
description: 244 code-driven pixel-art effects (fire, explosions, lightning, weather, transitions, UI juice, pickups) as deterministic Remotion components or pre-rendered sprite sheets. Use when a video needs a burst, impact, celebration, glitch wipe, weather, or other pixel effect that CSS/GSAP cannot do — a firework over a milestone number, a frost nova or lightning strike as a metaphor, confetti on a win, a glitch transition between beats.
---

# pixelfx (adapted for our Remotion stack)

> ## House rules outrank this skill (Abhiram's orders — apply to every video build)
> - **Pixelfx effects are FOREGROUND / MOTION ELEMENTS ONLY, NEVER BACKGROUNDS.** An effect is a burst, impact, wipe, or drift element layered over a static solid stage — it is never the backdrop, never a full-frame ambient field, never a substitute for the stage ground.
> - **Static solid backgrounds ONLY in video** (upload-77, 2026-11-10): white / black / one solid colour per beat. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture as a video background. Camera movement lives on the photo/diagram layer, never the backdrop.
> - **Captions:** ONE system everywhere — Inter 800 word-synced; active word = BOLD + restrained selection-style box (thin corner-dotted outline), NEVER the black-on-#FFD400 yellow flood box (banned). (upload-77)
> - **Watermark on all NEW video builds:** "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. (2026-11-10 03:40)
> - **Hold the reveal** (upload-69): never show the hero in the opening frame of a video.
> - **B-roll = real evidence** (2026-11-10 04:36): real source material on screen as B-roll at the moment the VO talks about it; never just zoom a screenshot — rebuild its text as our own readable component.
> - **NEVER "The Wrapper Economy" name in a video; no source/credit text on any video frame** (credits in description only); **originality** — style/format/grammar only, never copy a reference creator's topic/title/hook/script.
> - **No-rebuild rule** (upload-73): delivered videos are NOT rebuilt for minor feedback; these rules apply to future videos only.

**Source:** https://github.com/patch-gg/pixelfx — MIT License, Copyright (c) 2026 Patch.
Cloned at `~/workspace/tools/pixelfx`. Upstream skill:
`~/workspace/tools/pixelfx/skills/pixelfx/SKILL.md` (read it for authoring
new effects; this file is the Remotion adaptation — it overrides the
game-engine framing). No install step: the library has zero dependencies,
plain ESM JS, Node 18+.

## Permanent rules (never overridden by this skill or the upstream one)

- Script first (Gate A), storyboard approved (Gate B) — effects are chosen
  at storyboard time, never improvised during the build.
- Sync exact: an effect's start frame is word-timed from whisper timings;
  it lands exactly when the voice says the word, never before.
- NEVER "The Wrapper Economy" in a video. NO source/credit text on any
  frame (credits go in the publish pack only).
- Real photos/PNGs for hero objects, never code-drawn vectors/emojis/SVG
  stand-ins. Code graphics are for diagrams and effects only — a pixel
  fireball is an effect, not a substitute for a real photo of a chip.
- Vary transitions, never the same twice in a row; camera movement in
  every shot; visuals must LOOK like the thing; first 3 seconds a
  top-notch showstopper.
- 9:16, 1080x1920, 30fps; -14 LUFS; no invented facts (every number maps
  to a verified claim id).

## What it is

244 effects, every one a small file in `src/fx/<category>/<name>.js`
drawing into a color + light (additive glow) pixel buffer. No images, so
any effect can be recolored, mirrored, reseeded, and rendered live or
exported as a sprite sheet. Full catalogue: `~/workspace/tools/pixelfx/docs/CATALOG.md`.

| Category | Count | Examples |
|---|---|---|
| moves | 12 | arrow shot, dash strike, fireball throw, holy smite |
| fire | 12 | campfire, fire breath, fire ring, fire tornado, torch |
| explosions | 12 | big explosion, cartoon pow, firework burst, firework rocket |
| water | 12 | bubbles, fountain, geyser, rain splash, ripples |
| ice | 10 | blizzard vortex, freeze, frost nova, ice crystal |
| lightning | 11 | ball lightning, chain lightning, lightning strike, plasma ball |
| sci-fi | 12 | emp blast, force field, glitch, hologram |
| melee | 12 | claw swipe, double slash, hammer smash |
| impacts | 11 | blunt hit, critical hit, ground slam, hit flash |
| projectiles | 13 | arrow, bullet tracer, energy disc, homing missile |
| spawn & death | 10 | coin drop, disintegrate, poof, respawn beam |
| arcane | 12 | arcane beam, magic circle cast, portal, rune circle |
| holy | 10 | blessing, divine shield, heal, sunburst |
| shadow | 12 | black hole, curse, dark explosion, eclipse |
| status | 13 | bleeding, burning, frozen, poisoned |
| nature | 13 | earth spike, healing bloom, leaf storm, poison cloud |
| weather | 12 | aurora, blizzard, cherry blossoms, clouds, fireflies, rain, snow |
| ui | 12 | achievement, coin collect, combo counter, confetti, countdown, crit number |
| pickups | 11 | chest open, coin spin, crystal shard, gem spin |
| transitions | 10 | blinds, burn away, crt off, diamond wipe, glitch wipe, iris, pixel dissolve, shatter wipe |
| critters | 12 | bat, butterfly, ghost, jellyfish, wisp |

## When to use it (which videos, which shots)

Fit for our explainers — use sparingly, one or two moments per video,
always tied to a spoken beat:

- **Celebration / milestone:** `explosions/firework-burst`, `ui/confetti`,
  `pickups/coin-spin` when the VO lands a big number or a win.
- **Impact / emphasis:** `impacts/hit-flash`, `impacts/ground-slam`,
  `lightning/lightning-strike` on a "banned / blocked / crashed" beat.
- **Metaphor bursts:** `ice/frost-nova` for a freeze, `fire/fire-tornado`
  for runaway growth, `shadow/black-hole` for capital/scale sucking
  everything in. The metaphor must be named in the storyboard.
- **Transitions:** `transitions/glitch-wipe`, `transitions/burn-away`,
  `transitions/diamond-wipe` — one per video max, and never the same
  wipe twice in a row (permanent rule).
- **Ambient weather:** `weather/rain`, `weather/snow`, `weather/fireflies`
  as a low-opacity foreground drift element over a static solid stage —
  NEVER as a backdrop layer (upload-77: effects are foreground/motion
  elements only, never backgrounds).

Do NOT use for our videos: `moves/` and the `act` system (stock pixel
characters acting out attacks — wrong for faceless explainers; the
character would read as a game sprite, not evidence), `critters/` as
hero visuals, and any effect as a stand-in for a real object photo.

Pixel-art look is a deliberate style choice: chunky pixels read as
"game/retro". Do not use it as the default look for a premium explainer —
use it where the retro burst IS the point.

## How it renders in Remotion (verified)

Two paths. Both are deterministic: pixelfx uses a seeded RNG
(`Rng` in `src/core/math.js`) and deterministic hash noise — there is
zero `Math.random` / `Date.now` anywhere in `src/`.

### Path 1 — live component (short bursts, ≤ ~4 s)

`~/workspace/content-creation/videos/shared-components/PixelfxEffect.tsx`
wraps any effect as a React component. The determinism contract:
**fresh instance per frame, re-simulated from t=0** (`createFx`, then
`fx.update(1/30)` once per frame up to the current frame), because
Remotion renders frames out of order and in parallel. Never keep a
running instance across frames.

```tsx
import * as fireworkBurst from "../../../tools/pixelfx/src/fx/explosions/firework-burst.js";
import { PixelfxEffect } from "../../shared-components/PixelfxEffect"; // path relative to your project src/

<PixelfxEffect effect={fireworkBurst} width={900} startFrame={45} />
```

Props: `effect` (the imported module), `options` (createFx options —
`seed`, `palette`, `flip`, `angle`, `light`, plus the effect's own
knobs in its `meta.options`), `width` (CSS width; buffer is the
effect's native `meta.size`, CSS-scaled with `image-rendering:
pixelated`), `startFrame` (absolute composition frame the effect
starts on — set from whisper timings), `background` (null =
transparent, so it layers over a static solid stage or a photo —
never over a shader background; shaders are banned as video
backdrops, upload-77).

Recolor to the video's accent: every effect takes a `palette` ramp
(dark-to-bright hex). `options={{ palette: ["#102", "#215", "#43a",
"#8cf", "#fff"] }}` turns a fire blue; use the video's accent ramp
from `04-design/style-spec.json`. `seed` gives a different but
equivalent take; `flip` mirrors it.

Cost note: re-simulation is O(frame) steps per rendered frame, so a
live component over a 1500-frame video is quadratic. Use Path 1 only
for short bursts. For anything long, use Path 2.

### Path 2 — pre-rendered sprite sheet (production default for long shots)

```bash
cd ~/workspace/tools/pixelfx
node tools/render.mjs explosions/firework-burst --sheet
# writes records/explosions/firework-burst/firework-burst.png + .json
# (Aseprite-style frames; meta.pixelfx has fps, loop, pivot)
```

Copy the PNG into the video project's `public/` (real file, never a
symlink — see the remotion skill) and play it as image frames driven
by `useCurrentFrame()` at `meta.pixelfx.fps`. Preview any effect first
with `node tools/render.mjs <category>/<name>` (writes a contact
sheet) and browse candidates with `node tools/list.mjs <words>`
(e.g. `node tools/list.mjs frost`, `node tools/list.mjs glitch`).

## Proof (smoke test, 2026-11-09)

`~/workspace/content-creation/videos/shared-components/proof/vfx-test-frame45.png`
— one Remotion still, frame 45 (t=1.5 s): `explosions/firework-burst`
over a GLSL aurora background, 1080x1920. NOTE (upload-77, 2026-11-10):
this proof frame predates the animated-background ban — the aurora
backdrop in it is pre-ban evidence of determinism only, NOT a pattern
to repeat; in current builds the burst layers over a static solid stage. Magenta/gold pixel stars
with trails, mid-burst. Rendered twice from the TeraFab Remotion
project (`npx remotion render VfxTest … --frames=45
--image-format=png`); both runs produced byte-identical PNGs
(sha256 `b007526f42c7f6c9854c6f69ccd3a6dc3a2533d886e5327eee20c88651afffe3`),
proving frame-exact determinism. Test composition:
`~/workspace/content-creation/videos/shared-components/VfxTestComposition.tsx`
(Root.tsx in the TeraFab project was restored afterwards — the test
composition is not part of any video).

## Authoring a new effect

Read `~/workspace/tools/pixelfx/docs/AUTHORING.md` first (the contract:
`meta`, `draw(p, t, o)` for pure effects or `create(o)` for simulated
ones, local coordinates, seamless loops, ending empty), then draft →
render → look → refine. Render the contact sheet and look at it before
calling it done; one-shot prompts make mediocre effects.
