---
name: emil-motion
description: The animation decision framework — should it animate at all, why, with what easing, how fast — plus the review-table format for motion fixes. Use when adding motion to any visual (video shots, UI graphics, poster animation), when reviewing motion, or when motion feels off and you cannot say why. Distilled from emilkowalski/skills (emil-design-eng, animate, review-animations); the upstream is written for web UI — this is the same rules translated to our 9:16 video / Remotion + GSAP stack.
---

# Emil motion — motion that earns its place

> ## House rules outrank this skill (Abhiram's orders — apply to every video build)
> - **Static solid backgrounds ONLY in video** (upload-77, 2026-11-10): white / black / one solid colour per beat. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture as a video background. Camera movement lives on the photo/diagram layer, never the backdrop.
> - **Captions:** ONE system everywhere — Inter 800 word-synced; active word = BOLD + restrained selection-style box (thin corner-dotted outline), NEVER the black-on-#FFD400 yellow flood box (banned). (upload-77)
> - **Watermark on all NEW video builds:** "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. (2026-11-10 03:40)
> - **Hold the reveal** (upload-69): never show the hero in the opening frame of a video.
> - **B-roll = real evidence** (2026-11-10 04:36): real source material on screen as B-roll at the moment the VO talks about it; never just zoom a screenshot — rebuild its text as our own readable component.
> - **NEVER "The Wrapper Economy" name in a video; no source/credit text on any video frame** (credits in description only); **originality** — style/format/grammar only, never copy a reference creator's topic/title/hook/script.
> - **No-rebuild rule** (upload-73): delivered videos are NOT rebuilt for minor feedback; these rules apply to future videos only.
> - **Motion rules that touch this skill:** animated backgrounds are banned outright — no amount of good easing saves a moving backdrop. Vary transitions, never the same twice in a row; camera movement in every shot; pattern interrupt = a solid-to-solid colour flip. One hero move per shot.

> "The best animations are the ones you don't notice." — Emil Kowalski

Motion should be invisible. When it works, the viewer notices the interface feels good, not the animation. Every rule below exists because unseen correctness compounds.

## The decision framework (answer in order, before writing any motion)

### 1. Should this animate at all?
How often will the viewer see this move?

| Frequency | Decision |
|---|---|
| Every shot / every beat (a caption pop, a bar move, a camera push used identically each time) | No animation, or reduce it to almost nothing. Repetition turns motion into noise. |
| Several times per video (a recurring transition, a repeated card entrance) | Reduce drastically — one treatment, same timing, never a new idea each time. |
| Once or twice (the hook reveal, the pattern interrupt, the payoff) | Standard animation — this is where the budget goes. |
| Once, first time only (the opening, a celebration, a reveal) | Delight is allowed. |

**Video translation of the keyboard rule:** the upstream bans animation on keyboard-initiated actions because they repeat hundreds of times a day. In video, the equivalent is any move the viewer sees on every shot — captions, lower-thirds, the hero number treatment. If it repeats, it must be quiet.

### 2. What is the purpose?
Every move must answer "why does this animate?" Valid purposes:
- **Spatial consistency** — an element enters and exits from the same direction, so the eye trusts where things live.
- **State indication** — a change of state is shown, not just stated (a number rolling, a bar growing).
- **Explanation** — the motion shows how something works (layers lifting into an exploded view).
- **Feedback** — a press, a tap, a selection confirms it happened.
- **Preventing a jarring change** — an element appearing or disappearing without a transition feels broken.

If the purpose is only "it looks cool" and the viewer sees it often, do not animate.

### 3. What easing?
- Entering or exiting → **ease-out** (starts fast, feels responsive).
- Moving or morphing on screen → **ease-in-out**.
- Hover or colour change → **ease**.
- Constant motion (marquee, progress bar, count-up) → **linear**.
- Default → ease-out.

**Never use ease-in for entrances.** It starts slow, which makes the move feel sluggish — it delays the exact moment the viewer is watching most closely. **Use custom curves, not built-ins** — built-in easings are too weak to feel intentional. Our curves (video-design-system): ease-out-expo `0.16, 1, 0.3, 1` for reveals; ease-out-quint `0.22, 1, 0.36, 1` for premium entrances; ease-in-out-quart `0.76, 0, 0.24, 1` for moves and camera pushes. Emil's UI curves (`--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`, drawer `cubic-bezier(0.32, 0.72, 0, 1)`) are the same family — use either, but name the curve, never write "smooth".

### 4. How fast? (ms and frames at 30 fps)
| What | Duration |
|---|---|
| UI feedback (a press, a tick) | 100–200 ms (3–6 frames) |
| UI moves | 200–500 ms (6–15 frames) |
| Hero reveals | 600–900 ms (18–27 frames) |
| Words (stagger) | 60–120 ms apart (2–4 frames) |
| List items | 40–80 ms apart (1–2 frames) |

**UI motion stays under 300 ms** unless the move is the explanation itself (a diagram building, an exploded view). A 180 ms move feels more responsive than a 400 ms one — perceived speed matters as much as actual speed.

## Springs (one number: the damping ratio)
Damping ratio = `damping / (2 × sqrt(stiffness × mass))`. 1.0 never bounces; 0.7–0.85 premium; 0.4–0.6 playful; <0.3 cartoon. Position and size MAY bounce; opacity and colour NEVER bounce. One spring personality per kind of object. Springs must be closed-form functions of t (no simulation) so any frame renders on its own — Remotion native `spring()`; in GSAP, a seekable timeline.

## Component rules (translated to video graphics)
- **Never animate from scale(0).** Nothing in the real world appears from nothing. Start from `scale(0.9–0.97)` + opacity.
- **Origin-aware:** a popover/card scales from its trigger point, not from centre. (Modals/centred titles stay centred.)
- **Interruptible:** a move that can be re-triggered (a toast, a toggle, a repeated card) must retarget from its current state — CSS transitions or springs, never keyframes that restart from zero.
- **Transform + opacity only.** Never animate width, height, top, left, margin, or padding — they force layout recalculation and look wrong on render. Use `transform: scale()` / `translate()` instead.
- **Subsequent hovers are instant:** the first tooltip/card delays; once one is open, adjacent ones open with no animation. In video terms: the first instance of a repeated element gets the entrance; repeats get none.

## Review format (required)
When reviewing motion, output a markdown table with Before / After / Why columns — one row per problem. Never a "Before:" / "After:" list.

| Before | After | Why |
|---|---|---|
| `transition: all 300ms` | `transition: transform 200ms ease-out` | Specify exact properties; avoid `all` |
| `transform: scale(0)` | `transform: scale(0.95); opacity: 0` | Nothing appears from nothing |
| `ease-in` on entrance | `ease-out` with a custom curve | `ease-in` delays the moment the viewer watches most |

## Adaptation notes (our stack)
- This skill ADDS the decision gate to our motion numbers: video-design-system already has the easings, durations, and springs (from Florence's Motion Lab). Emil's contribution is the framework — ask "should it animate" before "how", and the review-table format for QA fix loops.
- **Our bans outrank everything here:** animated backgrounds are banned outright (upload-77) — no amount of good easing saves a moving backdrop; camera movement lives on the photo/diagram layer; one hero move per shot; vary transitions, never the same twice in a row.
- Upstream companions not installed: `animate` (build-from-scratch recipes), `review-animations` (full audit method), `animation-vocabulary` — their rules are folded into this file; the repos stay in `~/workspace/tools/emilkowalski-skills/` for reference.
