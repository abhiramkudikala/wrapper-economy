---
name: broll-loop
description: Turn an approved script and its SRT into editable B-roll through an independent direction pass, focused chapter builds, and a separate visual review. Use when a beat-by-beat storyboard needs real B-roll built from evidence and assets, when a rendered video fails the B-roll gate, or when the user asks for an SRT-to-video production pass. Works with real sourced media first, never invented footage for real events.
---

# B-roll loop

Make the spoken meaning visible. Picture quality comes first. Technical success never approves aesthetics.

## House rules (override the upstream method)
- **B-roll = real evidence.** A beat that owns a benchmark table, chart, screenshot, press image, or official graphic MUST show it, full-screen or large, readable, held long enough to read, at the exact moment the VO speaks it. Never just zoom a screenshot: rebuild its text as our own readable component; the rebuilt component IS the B-roll.
- **Real media first** with credit in the manifest and publish pack, never on a video frame. AI-generated visuals only as a labelled last resort, never for real events or people.
- **Static solid stages only.** No animated backdrops, shader washes, or Pixelfx backdrops. Camera movement lives on the photo or diagram layer.
- **Physical hero = real photo or press-render PNG**, never a drawn vector or emoji.
- **Voice:** Chatterbox locked, Kokoro `af_heart` fallback. Word-exact caption timing from the SRT.
- **Editable deliverables mandatory:** ordered shot files, source project, assets, preview, and final MP4.
- **Never publish or schedule** without Abhiram's go.

## Install (one time)
Upstream is MIT, pinned at `0f5aff9`:
```sh
git clone https://github.com/erduo1998-cell/erduo-broll-loop-engineering.git vendor/broll-loop
```
Read upstream `references/lean-production.md` and resolve the runnable commands once. Do not load the entire upstream skill catalog alongside this one.

## Flow
1. **Prepare:** keep the original SRT and the approved design brief unchanged. Build `assets/index.md` with paths and sources from `asset-hunter`. Add a material researcher only for real selection work.
2. **Independent direction:** one Director reads the originals and chooses the visual world, shot boundaries, material, action development, and seams. Outputs `broll-plan.json`, a short `direction.md`, and one shot card per shot.
3. **Fresh chapter creators:** each owns a continuous passage and its editable files. Group by narrative continuity, not a fixed shot count. Separate file ownership; run independent chapters in parallel where the visual contract is clear.
4. **Parent runs scripts** for plan checks, renders, decode, contact sheets, and assembly. Return a concise failed-shot error to its owner. Environment failures belong to the parent, not each creator.
5. **Independent visual review:** a separate review pass sees originals, direction, actual media, and relevant seams, without creator explanations. Technical success cannot approve aesthetics. Send specific time and shot feedback to the original creator, re-render only changed shots, and recheck affected seams.
6. **Deliver:** ordered shot files, editable source and assets, complete preview, actual output facts, and remaining limitations. A partial preview must name its missing shots. State what was actually viewed; frame sampling is not continuous playback.

## Honest constraint
If independent fresh contexts are unavailable, say so plainly. Do not label a same-context self-review "independent". If delegation is unavailable, run the pass inline and mark the review as same-context.

## Provenance
Adapted from `erduo1998-cell/erduo-broll-loop-engineering`, commit `0f5aff9`, MIT. Changes: real-evidence B-roll rule, static-solid stages, Chatterbox voice, Gate A/B, and editable deliverables added; upstream optional author-support/promotion section removed.
