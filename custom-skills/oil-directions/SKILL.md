---
name: oil-directions
description: Explore design directions side by side and pick one — one design north star, grey structure first, three direction cards to compare, an independent reviewer, and verification against real screenshots. Use when a poster, page, or video visual needs a direction (not a tweak), when the user says "show me options", or for the meme-page template. Distilled from oil-ui v0.33.2 (oil-oil/oil-ui, MIT); the upstream is a full website-design workflow in Chinese — this is only its direction layer, rewritten in English for our 9:16 video + poster stack.
---

# Oil directions — pick a direction, then build it

> ## House rules outrank this skill (Abhiram's orders — apply to every video build)
> - **Static solid backgrounds ONLY in video** (upload-77, 2026-11-10): white / black / one solid colour per beat. NO ShaderBackground, Pixelfx backdrop, animated gradient, particles, or drifting texture as a video background. Camera movement lives on the photo/diagram layer, never the backdrop.
> - **Captions:** ONE system everywhere — Inter 800 word-synced; active word = BOLD + restrained selection-style box (thin corner-dotted outline), NEVER the black-on-#FFD400 yellow flood box (banned). (upload-77)
> - **Watermark on all NEW video builds:** "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. (2026-11-10 03:40)
> - **Hold the reveal** (upload-69): never show the hero in the opening frame of a video.
> - **B-roll = real evidence** (2026-11-10 04:36): real source material on screen as B-roll at the moment the VO talks about it; never just zoom a screenshot — rebuild its text as our own readable component.
> - **NEVER "The Wrapper Economy" name in a video; no source/credit text on any video frame** (credits in description only); **originality** — style/format/grammar only, never copy a reference creator's topic/title/hook/script.
> - **No-rebuild rule** (upload-73): delivered videos are NOT rebuilt for minor feedback; these rules apply to future videos only.
> - **Direction / motion rules that touch this skill:** a direction card may NOT propose an animated/gradient/shader background — the stage ground is a static solid, always. Vary transitions, never the same twice in a row; camera movement in every shot; pattern interrupt = a solid-to-solid colour flip, never a new background treatment.

One design north star first, then let composition, type, colour, material and motion all serve it. Restraint is keeping the strongest choice and deleting what contributes nothing — not sanding every style into the middle.

## The one rule

**Default to ONE recommended direction.** Only build multiple directions when the user explicitly asks to compare. When they do, show **3 direction cards side by side** and let them pick — never build all three out.

## Workflow

### 1. Product facts (write them down first)
User, brand, task, real content, device, assets, technical limits. Product references and interaction references are separate lists. If the brief gives no real content, say so — do not invent copy, metrics, or testimonials for the visual.

### 2. The north star (one sentence)
One sentence the whole direction hangs from: what it should feel like, what the first screen shows, how the main action completes. Example: "A broadsheet that shouts — one word enormous, everything else small and quiet."

### 3. Grey structure first
Draw the main viewport in grey only — content hierarchy, objects, main action, states. If the structure or the core interaction doesn't work in grey, go back; colour, type, and the hero image never cover for a broken structure. Only add a second viewport when it would change the layout or the input.

### 4. Direction cards (only when comparing)
Each card: north-star sentence + what the first screen looks like + type + colour + hero material + what the main action feels like. Three cards maximum, and they must stand apart on at least two axes (e.g. loud vs quiet, dense vs airy, warm vs cold). One mechanism per card — a single visual idea that produces the type, the colour, and the layout together. Present the cards and STOP. Never pick for the user; mark the one you would defend and say why in one line.

### 5. Build the pick only
Build the chosen direction's representative screen (or the one poster) first. Check it, then spread to the rest. Representative first, breadth second.

### 6. Independent review (one round)
A reviewer who did not build it looks at the real screen only — not the process, not the code. Score 1–10, list the gap. Fix what it finds, then deliver. If no independent reviewer is available, self-review and label it "not independently reviewed".

### 7. Verify against the real thing
Look at the real rendered screen at the size it ships at (1080×1920 for video frames, 1080×1350/1440 for posters, 360px wide for the phone check). A screenshot file existing is not verification — a human or a vision pass must have looked at it. Motion is judged from a frame sequence or the real render, never from a still alone.

## What this skill does NOT do
- No paid upsells, no version-check phone-home, no credit systems. The upstream's Pro prompts and `check_update` calls are stripped — this skill is complete as written.
- No image generation of its own — images come from the asset-hunter skill (real media first, credited; generation last resort).
- It does not write business logic, wire APIs, or build the video itself — it decides the direction; the video-pipeline / Remotion build does the making.

## Adaptation notes (our stack)
- **Video:** a "direction" is per video, not per shot — one accent, one type system, one stage language per video. Direction cards at storyboard time (Gate B) are cheap; rebuilding a rendered video is not.
- **Meme page:** this is the v3 engine — 3 direction cards for the template (see the test artifact in `videos/skill-adaptation/design-skills-2026-11-10/tests/oil-meme-v3-directions.md`), then build the pick in Canva.
- **Our bans outrank everything here:** static solid backgrounds only; no purple/blue gradients; no "The Wrapper Economy" as on-screen text in a video; real photo/PNG for a hero object, never a drawn stand-in.
- **Language:** the upstream skill is written in Chinese and defaults to replying in the user's language. This adaptation is English; the deliverable's copy follows the product's language, never the skill's.
