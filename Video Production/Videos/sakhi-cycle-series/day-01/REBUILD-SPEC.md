# Sakhi Cycle Series — Day 1 — REBUILD SPEC (v1 rejected)

**Date:** 2026-11-08 (late night, after owner's 23:41 IST feedback)
**Status:** STUDY ONLY — no video built. This spec is the input for the rebuild; the rebuild itself starts only after the owner answers the 3 questions in §6 and re-approves the re-sequenced script (Gate A again).
**Owner's verdict on v1:** captions good, storytelling and visuals "absolutely very dumb". Output must reach the reference creators' level.
**What v1 was:** 67 s, 1080×1920, 30 fps, QA-passed after 2 fix loops (loudness −14.1 LUFS, chips on their words, all 9 loop-1 visual must-fixes verified fixed). The owner still rejected it. The QA gate measured correctness; it did not measure whether the video is good. This spec is about good.

## Verdict up front

1. **The visual failure is object poverty + flatness + one scale.** v1 shows one flat pink oval for ~40 of 67 frames. The references change the PICTURE every ~5 s: a parade of distinct, concrete, glossy objects, at five different scales. The fix is not "better animation of the same oval" — it is a new asset set and a scale journey.
2. **The storytelling failure is lecture, not story.** The voice tells each mechanism while a static diagram sits behind it. In the references the visual LEADS — the camera goes inside the body, the flood arrives, the vessel pinches shut — and the voice narrates what you are already seeing. The fix is a re-sequenced beat map (metaphor at 2 s, first number by ~8 s, Anu woven through the mechanism, not bookending it).
3. **Code CAN reach the she.explained level. Code CANNOT reach the femalebrief 3D level.** The rebuild baseline is the she.explained grammar in Remotion/GSAP/SVG — 2D vector with 3D-look materials. That is itself a reference-level look (their 33K–53K-like reels are 2D vector, not true 3D). The femalebrief glossy-3D hero shots need generated video (Flow web app — Veo API is dead) or a Three.js build. See §5 for the per-shot split and the fallback.
4. **Anu as a drawn character is the weakest part of v1 and should not survive as illustration.** The references prove a reel works with no human character at all — the ORGAN is the protagonist. Recommendation: Anu stays in the voice; the visual carries the body. Her three illustrated scenes (S01/S04/S14) are cut as code illustrations and replaced with reference techniques (burst, body silhouette). If the owner insists on seeing Anu, those three shots are Flow-generated — they are not rebuilt in code. See §6, question 1.

## Evidence base (what was actually studied)

- **Frame-by-frame direct review (this study, 2026-11-08 late night):** 14 full-res frames of the femalebrief cramps reel (`reel-De5Y2qURyfR.mp4`, 59.4 s, 720×1280, 30 fps) at t = 0/2/4/6/8/12/16/20/26/32/38/44/50/56; 12 full-res frames of the she.explained pain reel (`reel-DfIFjTYsiCE.mp4`, 59.1 s, 1080×1920, 25 fps) at t = 0/2/4/8/12/18/24/30/36/42/48/54; full 1 fps contact sheets of all four reference reels (heart `DfBquCSh9cH` 56.1 s, longevity `De8N852Bo3E` 68.7 s, pain, cramps) and of v1 (`out/final.mp4`, 67 s). Frames kept in `~/workspace/content-creation/assets/2026-11-08-day1-rebuild/frames-fb/` and `frames-shepain/`, sheets in `sheets/`.
- **Existing breakdowns (read, not redone):** `breakdowns/she-explained/SHE-EXPLAINED-BREAKDOWN.md` (§4 visual grammar, 184 frames) and `breakdowns/femalebrief/FEMALEBRIEF-BREAKDOWN.md` (§4 visual grammar). Their numbers are cited below where reused.
- **v1 evidence:** `05-storyboard/storyboard.md` (16 shots), `07-qa/qa-report.md` (loops 1 + 2, with measured evidence — squeeze widths, gold-pixel counts, chip timings) and the v1 1 fps contact sheet.
- **rea-video decomposes:** launched per the skill on both closest analogues (`femalebrief-cramps/`, `she-pain/`) — both still running at spec-writing time (audio stems done, shot forensics pending; machine load). Their summaries should be folded into this spec when they land; nothing in this spec depends on them, because the direct frame review above already settles every conclusion. Do not treat "decompose pending" as "study incomplete".

---

## 1. The reference visual grammar, distilled

These are rules, not vibes. A builder following them produces a reel that looks like it belongs on those accounts. Every rule is evidenced by a frame cited in brackets.

### 1.1 One object per shot — the object IS the explanation

- Each beat is a single object doing a single thing, filling 40–60% of frame height, centred in the lower two-thirds. The caption band (top ~12–25%) is kept clear of the object at all times. [fb_2: uterus alone; fb_4: stomach alone; fb_26: fibre stack alone; sp_12: volume knob alone; sp_36: head + magnifier]
- The object is never a diagram with labels on it. It is a thing with material: gloss, fibre texture, shadow, weight. The mechanism is something the object DOES: the uterus squeezes, the vessel pinches shut, the knob turns, the cup scoops, the particles flood. [fb_32: vessel narrowed to a point, cells dammed above it; sp_18: prolactin molecule docking into the knob's socket]
- **v1 violation:** one flat oval, ~30% of frame height, same position, same rendering, for ~40/67 frames. The mechanism is a label (`UTERUS — A MUSCLE AT WORK`) on a static shape.

### 1.2 A scale journey, not a single shot size

The femalebrief cramps reel runs five scales in 59 s, and the camera travels between them:

| Scale | When | What you see |
|---|---|---|
| Energy / texture | 0–1 s | Full-screen radial burst (red muscle fibres + white light rays) |
| Organ exterior | 2–6 s | Whole glossy uterus; then the stomach alone |
| Organ interior | 8–20 s | Camera flies INTO the cavity; the lining up close; the prostaglandin flood |
| Tissue / cells | 26–32 s | Macro stack of muscle-fibre bundles + a blood vessel with red cells, pinched shut |
| Whole body | 38 s | Neon body silhouette, small uterus glowing inside the pelvis |
| Comparison | 44 s | Two uteri stacked + `×10` pill |
| Payoff | 50–59 s | Hero uterus again, small then large, colour back to red |

The she.explained heart reel does the same: two hearts → single heart → boy/girl figures → balance scale → heart cross-sections → bathtub + cup → giant heart + pacemaker → smartwatch → cycle dial → two emptying hearts → payoff. **A new object every ~5 s. 12 scenes per reel, ~5 s each** (both accounts, measured in the breakdowns).
- **v1 violation:** one scale (medium shot of the oval) for the whole 67 s. The only scale changes are the S12 cup and the S14 stretch figure. The viewer never goes inside anything.

### 1.3 Colour does narrative work — it is never decoration

- **femalebrief:** red = normal uterus; purple/mauve = choked / no oxygen (the whole organ AND the muscle fibres change colour); gold = prostaglandins (glowing particles); dark red/maroon vignetted background throughout. The colour change IS the mechanism: at fb_6 the uterus is purple because it is choking; at fb_32 the fibres are purple and the vessel is pinched because there is no oxygen; at fb_56 it is red again for the payoff. [fb_2 red → fb_6 purple → fb_32 purple → fb_56 red]
- **she.explained:** HER = solid hot pink + glow; HIM = hollow pale-blue outline; gold = labels/chips. The female side is always the saturated, filled one. The knob re-skins per side: gold for her, silver/blue for him. [sp_18 gold knob + pink molecule vs sp_24 silver knob + blue molecule]
- **v1 violation:** pink throughout, one maroon flash at ~28 s that QA measured as real but "subtle and easy to miss in a still". Colour never changes state, so it never tells the viewer anything.

### 1.4 Texture is what makes an organ read as a muscle

- The femalebrief uterus has **horizontal muscle striations wrapping the whole organ** — dozens of fine fibre lines, a specular highlight, and a marbled vein texture. You know it is a muscle before anyone says so. The macro shot (fb_26) makes it literal: stacked cylindrical fibre bundles with fine vertical striations, like a stack of logs. [fb_2, fb_26]
- The stomach (fb_4) is equally textured: peach/tan, J-shaped, oesophagus tube up, pylorus tail, marble veining, fibre lines. A real stomach shape, not an outline.
- **v1 violation:** the uterus is a smooth flat vector shape with a radial glow and a white triangle cavity. No fibres, no gloss, no material. That is why loop-1 QA (before the fix) read it as a beetle, and why even after the pear-shape fix it reads as a diagram, not a muscle. The fix loop fixed the silhouette; it never added the material.

### 1.5 The hook is a showstopper in the first second — a burst, not a scene

- Both creators open with a **full-screen radial energy burst**: femalebrief red muscle fibres + white light rays converging to a bright point [fb_0]; she.explained gold/pink streaks radiating from a point on dark plum [sp_0]. The first word ("Why") lands on pure energy. The central metaphor object arrives at ~2 s. [fb_2, sp_2]
- **v1 violation:** frame 0 (after fix loop 1) is a flat bedroom illustration fading in. No energy, no metaphor until 9 s. QA rated the hook 7.4/10 with visual 7 — the words are fine, the picture is not a hook.

### 1.6 Myth-bust as a visual gag, not just a line

- she.explained crosses out the wrong word: a gold chip reading `DRAMATIC` with a strikethrough line through it, next to the mosaic woman. The correction is DRAWN. [sp_4]
- femalebrief shows the wrong suspect as a full glossy object (the stomach) and then removes it — the object itself is the myth. [fb_4]
- **v1:** the stomach fades out as a grey outline with a small `STOMACH?` label. The idea is right; the execution is a grey outline, not an object. The label is the joke, not the picture.

### 1.7 The metaphor is ONE object, returned in 3–4 states

- she.explained pain: the **volume knob** is the whole reel. Introduced at 12 s (gold, `VOLUME KNOB` + `FIRE` labels), prolactin docks into it at 18 s, the him-version (silver, orexin-B) at 24 s, it becomes a cycle dial with a travelling bead at 42 s, and it sits at the mosaic woman's hip for the payoff at 54 s. Same object, five states. [sp_12/18/24/42/54]
- femalebrief cramps: the **uterus** is the whole reel, in red/purple states, exterior/interior/macro.
- The number is always the punchline of a state change, and it is COUNTED visually: 34 fibres are 34 visible dots in a magnifier circle with a `FIBRES 34` chip below [sp_36]; `×10` is two uteri stacked with a gold `×10` pill [fb_44]; 79/74 is two hearts with chips.
- **v1 violation:** the "workout" metaphor has no object. There is no gym, no effort, no strain, no rest between sets — just the word "workout" in a gold label over the same oval. The metaphor is an analogy told by the voice, not a thing that behaves on screen.

### 1.8 The human figure, when it appears, is a diagram — and the visual IS the science

- The mosaic woman (she.explained): a female silhouette made of small pink mosaic squares, because her body IS a patchwork of X-inactivated cells. The visual is the explanation. She recurs in every beat (HER/HIM comparison, the cheek close-up, the ER waiting room, the payoff). [sp_2/4/36/48/54]
- The body silhouette (femalebrief): a neon pink outline, faceless, uterus glowing inside the pelvis — the viewer maps the organ to herself. [fb_38]
- No faces, no presenter, no photos, no stock. Faceless throughout, both accounts.
- **v1 violation:** Anu is drawn as a flat cartoon (bed mound + black hair blob; vase torso + gold mitten hand; stretch figure with ball hands). QA loop-2: "the person herself is still abstract". She is neither a diagram (no science in her drawing) nor a real person (no face, no expression, no acting). She is decoration that the story does not need.

### 1.9 Captions — the one thing v1 got right (keep exactly)

- Word-by-word karaoke, top-centre, active word bold white, rest of the line dimmed grey; the active KEY word sits in a thin corner-handled selection box (blue outline in femalebrief, grey/blue in she.explained); max ~2 lines, ~32 chars/line; cap-height ~45–55 px ≈ 2.3–2.9% of frame height; caption is the full narration; short phrases (2–4 words per line). [fb_6 "choking" in blue box; sp_18/sp_24/sp_42 "prolactin"/"orexin"/"period." in corner-handled boxes]
- Gold annotation layer: small-caps gold labels with thin leader lines (`HER`, `HIM`, `FIRE`, `VOLUME KNOB`, `PERIOD`, `PROLACTIN`) + gold-outline stat chips for every number (`♥ 48 HOURS — PEAK`, `♥ 400 mmHg`, `♥ 30–40 mL`, `×10`, `FIBRES 34`).
- **v1:** captions passed QA and the owner confirmed them good. Keep the system untouched. The only caption-adjacent fix is composition: never let a prop sit behind caption text (loop-1 F2, already fixed) and never let a caption line run over a bright object.

### 1.10 Motion and pacing (both accounts, measured)

- **Zero hard cuts.** 12 scenes/reel, ~5 s each, all soft cross-dissolves/morphs; scene changes land on sentence boundaries. Slow push-in/drift continues across the change; no locked-off shots. v1 already does this — keep it.
- **Camera moves through space, not just zoom.** The femalebrief camera flies INTO the uterus (exterior → interior is a dolly, not a cut) [fb_8]; it tracks along the vessel; it pulls back out to the whole body [fb_38]. v1's camera only does a slow push-in that QA measured resetting smaller at each shot boundary (fixed in loop 1 to a continuous scale, but still only a zoom).
- **Pace:** 148–173 wpm voice, one number per beat, self-check at ~60% ("check your smartwatch", "touch your cheek" / our "press your lower belly"), payoff restating the metaphor at ~85%, follow CTA in the final 2 s. v1's structure already approximates this; the re-sequence in §4 tightens it.
- **Audio:** one female narrator, beatless ambient pad well under the voice, no SFX spikes. Keep.

---

## 2. The reference arcs, scene by scene (the proof the grammar is real)

### 2.1 femalebrief — "Why period cramps hurt" (59.4 s, 12 scenes, ~5 s each)

| t | What you see | What it teaches |
|---|---|---|
| 0 s | Full-screen radial burst: red muscle fibres + white light rays | Energy. The hook is visual before it is verbal. |
| 2 s | Glossy 3D uterus, fibre striations, horizontal tubes, ovaries on stalks | The hero object. You know it is a muscle from the texture. |
| 4 s | Glossy 3D stomach, peach, J-shaped, vein texture. Caption: "It's not your stomach." | Myth-bust as an object. The wrong suspect, shown. |
| 6 s | Same uterus, now PURPLE. Caption: "muscle choking itself!" ("choking" in blue selection box) | Colour = the mechanism. Purple means choking. |
| 8 s | Camera flies INTO the cavity — cross-section, muscle wall left, dark cavity right | A journey. You are now inside the body. |
| 12 s | Interior: the lining as a textured, torn-edged layer with red vein marbling | The lining is visible, tangible, and about to shed. |
| 16 s | Golden glowing particles flood the cavity | Prostaglandins as a FLOOD, not dots. |
| 20 s | Cavity FULL of hundreds of golden particles. "And they give one order:" | Density = dose. The flood is the message. |
| 26 s | Macro: stacked muscle-fibre bundles + a vertical blood vessel with red cells | Scale change. Tissue level. |
| 32 s | Same macro, fibres PURPLE, vessel PINCHED SHUT to a point, cells dammed above | The pinch, SHOWN. Purple = no oxygen. "oxygen" in blue box. |
| 38 s | Neon body silhouette, uterus glowing inside the pelvis. "Now imagine" | Embodiment. The organ maps to her body. |
| 44 s | Two uteri stacked + gold `×10` pill. "Some bodies make about ten" | The number, counted visually. |
| 50 s | Purple uterus, small in frame. "stops" | Colour + scale wind the story down. |
| 56 s | Red uterus, LARGE, filling the frame. "They're your uterus squeezing" | Payoff. Hero returns, red again, big. |

Note what is NOT in this reel: no human character, no bedroom, no hand, no lifestyle shot. The organ is the protagonist, it has a problem (it is choking itself), and it goes on a journey (exterior → interior → tissue → body → payoff). 550,841 likes, 3,849 comments.

### 2.2 she.explained — "Why pain feels different for women" (59.1 s, 12 scenes)

| t | What you see | What it teaches |
|---|---|---|
| 0 s | Full-screen radial burst: gold/pink streaks on dark plum | Energy. Same opening device as femalebrief. |
| 2 s | Mosaic woman (HER, pink squares + glow) vs hollow man (HIM, blue outline). `HER`/`HIM` chips | The central metaphor at 2 s: her body IS a patchwork. |
| 4 s | Mosaic woman alone. Gold chip `DRAMATIC` with a strikethrough | Myth-bust as a visual gag. |
| 8 s | Side-by-side nerve trees in a card: HER dense glowing pink branches vs HIM sparse blue. `HER`/`HIM` chips | Comparison IS the explanation. |
| 12 s | Giant gold VOLUME KNOB, 3D-look, tick marks, `FIRE` + `VOLUME KNOB` gold labels with leader lines | The metaphor object. A real thing with weight. |
| 18 s | Same knob; pink prolactin molecule docks into a hexagonal socket. `PROLACTIN` label | Mechanism as a physical action: a key turning a knob. |
| 24 s | Same knob, re-skinned silver/blue; blue orexin-B molecule docks. `OREXIN B` label | Same object, other side. The metaphor recurs. |
| 30 s | Mouse + monkey, mosaic-pink neon outlines. `SPOTTED IN 2024` stamp | Evidence as an exhibit, with a timestamp. |
| 36 s | Mosaic profile head; leader line from cheek to a magnifier circle of ~34 glowing dots; `FIBRES 34` chip | The number, counted visually. |
| 42 s | The knob as a cycle dial: dashed track, pink bead travelling, `PERIOD` label | Same object, third state. The metaphor evolves. |
| 48 s | Two ER waiting-room clocks (HER pink / HIM blue) above two seated figures | Evidence as a little scene. |
| 54 s | Mosaic woman full-frame, small gold knob at her hip. "Your pain was…" | Payoff. The metaphor object returns, attached to her. |

### 2.3 she.explained — heart reel (56.1 s, contact sheet)

Same grammar, different metaphor object (cup vs bucket): two hearts + ECG → single heart (`SMALLER` chip) → boy/girl figures (`BEFORE PUBERTY`) → balance scale (`+25%`) → heart cross-sections (`PER SQUEEZE`) → bathtub + bucket/cup (the cup scoops faster — the metaphor SHOWN) → giant heart + pacemaker spark → two hearts with `79`/`74` chips → smartwatch self-check ("Check your smartwatch") → cycle dial → two emptying hearts (`EMPTIES MORE`) → payoff (heart + cup + bathtub). 53,210 likes. The self-check shows the actual object (a smartwatch) and the number to look for.

---

## 3. Why v1 felt dumb — the diagnosis

### 3.1 Visual diagnosis (measured, from the v1 contact sheet + QA report)

The v1 contact sheet (67 frames, 1 fps) is the evidence. Read it left to right, top to bottom: the same flat pink oval appears in ~40 frames. The bedroom is a pink mound with a black blob. The hand-on-belly is a pink vase with a gold mitten. The abdomen is an egg outline. The only frames that change the picture are the measuring cup (S12 — the best shot in the video, QA's words), the stretch figure (S14), and the Day 2 card (S16). The captions change every ~0.4 s; the picture changes every ~15 s. The viewer is reading, not watching.

| # | Gap | Reference | v1 | Why it reads as dumb |
|---|---|---|---|---|
| V1 | **Object poverty** | ~12 distinct objects per reel (heart reel sheet) | ~4 distinct visuals in 67 s (bedroom, oval, cup, stretch figure) | The picture never surprises. After 10 s you have seen everything the video has. |
| V2 | **Flatness — no material** | Fibre striations, gloss, specular highlight, subsurface shading, cast shadow | Smooth flat vector oval + radial glow, no texture | The uterus reads as a diagram/balloon, not a muscle. Loop-1 QA: "reads as a beetle". The pear-shape fix changed the silhouette, never the material. |
| V3 | **One scale** | 5 scales: burst → organ → interior → tissue → body | 1 scale: medium shot of the oval, slow zoom | No journey. The viewer never goes inside anything, never sees the tissue, never maps the organ to her body. |
| V4 | **Colour is static** | Red → purple = choking/no oxygen; gold = the chemical | Pink throughout; one maroon flash, QA: "subtle and easy to miss in a still" | Colour tells the viewer nothing, so the mechanism has to be told by the voice instead. |
| V5 | **No camera journey** | Dolly INTO the uterus; track along the vessel; pull back to the body | Slow push-in that (loop 1) reset smaller at each boundary | The camera never travels anywhere. The "movement" is a zoom on a static picture. |
| V6 | **The metaphor has no object** | Knob that turns; cup that scoops; muscle that chokes | The word "workout" in a gold label over a static oval | A metaphor you only hear is a simile. A metaphor you see is an explanation. |

### 3.2 Storytelling diagnosis

**The structure is a lecture outline, not a story.** Hook → myth-bust → metaphor (told) → messengers → blood supply → amount → self-check → validation → tease. Each beat is a paragraph the voice delivers while a diagram sits behind it. In the references, the visual leads and the voice follows: the camera goes inside, the flood arrives, the vessel pinches — the voice narrates what you are already seeing. v1 inverts this: the voice tells, the visual illustrates (weakly). That inversion is the "dumb" feeling — the viewer is being lectured at by a slideshow.

**The central metaphor arrives too late and never behaves.** The workout metaphor is introduced at 9 s (references introduce theirs at ~2 s) and then does nothing: no effort, no strain, no rest between sets. The first concrete number lands at 20.26 s (references land their first number by ~8 s). The first 20 seconds of v1 are: bedroom → oval → grey stomach outline → oval → oval. Nothing has happened yet.

**Anu has no dramatic function.** She wakes up (S01), disappears for ~40 seconds while a lecture plays, presses her belly in a drawing that does not read as a body (S04/S13), stretches (S14), disappears. She discovers nothing, reacts to nothing, changes in no way. The Anu scenes and the explanation are two different videos spliced together: a lifestyle intro, a biology lecture, a lifestyle outro. The references have no human character in the cramps reel and work better for it — because the ORGAN is the protagonist with a problem and a journey. In v1 the uterus has no problem (it just sits there being squeezed at a constant rate by an invisible hand) and no journey (it never changes scale, state, or place).

**The self-check does not map to the viewer's body.** S13's egg outline with a ring around the uterus tells the viewer to "press your lower belly" while showing her an oval, not a belly. The references' self-checks show the actual object (a smartwatch reading 79/74; a cheek with 34 fibres) and the number to look for. Ours shows an abstraction and asks for a physical action.

**The payoff does not restate the metaphor as an image.** S15 returns to the same oval at rest. The references return the metaphor object in a new state (the knob at her hip; the red uterus large in frame) so the payoff is a picture, not a sentence.

### 3.3 What is NOT the problem (do not "fix" these)

- **Captions.** Owner confirmed good; QA passed sync on all 12 spot-checks and all three chips. Keep the system exactly.
- **The facts.** All numbers verified (48 h, 400 mmHg, 30–40 mL with "about" restored). Keep.
- **The voice.** Kokoro placeholder is fine for the rebuild draft; real female voice for the final. Keep.
- **The hook words.** "Nobody tells you period pain isn't stomach pain" is a good line (QA 7.4/10, curiosity 8, clarity 9). The problem is the picture under it, not the words.
- **The measuring cup (S12).** The best shot in v1. Keep, polish the spoons only (P4 remainder).
- **The Day 2 card (S16).** Passed QA loop 2 (luminance 54.3, holds at full brightness). Keep.
- **No hard cuts / morphs / slow drift / plum stage / gold annotation layer.** All correct per the grammar. Keep.

---

## 4. Shot-by-shot rebuild plan (all 16 shots)

**New assets that must be built first (before any shot):**
- **A1 — The fibre uterus (the single most important build).** A 2D vector uterus (pear shape, wide fundus, tapering cervix — loop-2 fix kept) with: horizontal muscle-striation lines wrapping the body (SVG paths, varying opacity, following the body's curve — the femalebrief fibre texture, drawn in 2D); a specular gloss highlight (soft white ellipse, top-left, low opacity); a subtle marbled vein texture (a few low-opacity branching paths); tubes extending horizontally from the top corners, ovaries tucked below the tube ends on thin stalks. Two colour states built in: red `#C94B6B`-ish normal, purple `#7A4A8A`-ish choked — the whole asset re-skins by a state variable, including the tubes. Squeeze = width −6–8% + colour deepening + glow pulse, on a ~1.4 s cycle, continuous across shot boundaries (no scale resets — loop-1 F4 lesson).
- **A2 — The interior cross-section.** The same uterus cut open: muscle wall as a thick striated ring, the cavity inside, the lining as a distinct textured layer (pale pink, torn/jagged edge, red vein marbling) on the inner wall. Built so the camera can dolly from A1 (exterior) into A2 (interior) as one continuous move.
- **A3 — The fibre-stack macro.** Horizontal cylindrical muscle-fibre bundles (rounded bars with fine vertical striations, glossy) stacked in two columns with a vertical blood vessel between them; red blood cells (small discs) inside the vessel; the vessel narrows to a point when the muscle clenches and the cells dam above it. Two states: pink fibres + open vessel; purple fibres + pinched vessel.
- **A4 — The body silhouette.** A faceless female silhouette (neon pink outline, soft fill, no features) with the small fibre uterus glowing inside the pelvis. Code-built, same language as the she.explained mosaic woman but ours is a clean outline (not a mosaic — the mosaic is THEIR visual, and the originality rule says style, not clone).
- **A5 — The burst.** A full-screen radial energy burst: fine pink/red fibre streaks + white light rays converging to a bright point, on the plum stage. Code-built (canvas/SVG lines with glow), 0–1 s.
- **A6 — The glossy stomach.** A real stomach shape (J-shaped, oesophagus tube up, pylorus tail), peach/tan, gloss highlight, marble veining, fibre lines. The wrong suspect, as an object — not an outline.

**Technique key:** `CODE` = Remotion/GSAP/SVG/canvas (the rebuild baseline). `FLOW` = generated video via the Flow web app only (Veo API dead). `CUT` = remove the shot's visual; its VO line is carried by a neighbouring shot.

| Shot | Beat | Time | v1 visual (what is dumb about it) | Rebuild (what changes) | Technique |
|---|---|---|---|---|---|
| S01 | B1 Hook | 0.0–1.5 | Flat bedroom: pink mound + black hair blob + gold window colliding with captions. No energy, no metaphor. | **CUT the bedroom as an illustration. Replace with the burst (A5) + the hero fibre uterus (A1) already squeezing, large in frame, as the hook lands.** The first frame is energy + the organ, not a room. Anu stays in the VO ("Nobody tells you…") — the voice carries her. If the owner insists on seeing Anu's morning, this shot is FLOW-generated (see §5), not rebuilt in code. | CODE (burst + A1). FLOW only if owner demands Anu on screen. |
| S02 | B1 Hook | 1.5–3.0 | Same flat oval, slow zoom. | **A1 large (50% frame height), squeezing visibly (width + colour + glow pulse), gloss catching the light.** The hook lands on a muscle that is already working. | CODE (A1) |
| S03 | B2 Myth-bust | 3.0–6.0 | Grey stomach outline fades out; small `STOMACH?` label. | **A6 glossy stomach, full object, centre frame — then it dims/shrinks away while A1 stays bright.** Add the visual gag: the word `STOMACH?` in a gold chip with a strikethrough once the voice says "not her stomach" (their technique, our words). The wrong suspect is an object that is dismissed, not an outline that fades. | CODE (A6 + A1) |
| S04 | B2 Myth-bust | 6.0–9.0 | Pink vase torso + gold mitten hand; uterus ghosting at the edges (loop-1 F5, marginally fixed). | **CUT as an illustration. Replace with A4 body silhouette: the neon outline with the uterus glowing inside, the gold ring pulsing on the belly.** The "her uterus, doing its job" line lands on a body the viewer can map to herself. The hand-on-belly idea survives as VO only. FLOW only if the owner demands a literal hand shot. | CODE (A4). FLOW only if owner demands the hand. |
| S05 | B3 Metaphor | 9.0–12.0 | Same oval; label `UTERUS — A MUSCLE AT WORK`. The metaphor is a label. | **A1 with fibre striations visibly compressing as it clenches — the fibres bunch and the gloss shifts, then release. The muscle IS the metaphor; the label is secondary.** Clench → release → clench on the ~1.4 s cycle, colour deepening at the clench. | CODE (A1) |
| S06 | B3 Metaphor | 12.0–15.5 | Same oval; "lining peel" was 3 gold-edged fragments (loop-1 F6, fixed but small). | **GO INSIDE: dolly from A1 exterior into A2 interior. The lining (textured, torn-edged, veined) visibly separates from the inner wall and drifts down/out through the cervix as the muscle squeezes.** This is the single biggest visual upgrade in the rebuild (their fb_12). The peel is the shot, not a detail inside a shot. | CODE (A1 → A2 dolly) |
| S07 | B4 Messengers | 15.5–19.0 | 5 gold dots (loop-1 F7 fixed from 2 dots, still a trickle). | **A FLOOD, interior view: 50–100 gold glowing particles stream in from the frame edges and fill the cavity, density rising across the shot. Each cluster that arrives triggers a squeeze pulse in the wall.** Particles vary in size and glow (bokeh-like), present for the full shot. | CODE (A2 + particles) |
| S08 | B4 Messengers | 19.0–23.0 | Same oval + `♥ 48 HOURS — PEAK` chip. | **Interior view, particles at maximum density, then visibly easing; the wall squeezes hardest at the start of the shot and softens. Chip pops on "48" as now.** The "peak" is a density the viewer sees fall, not a word she hears. | CODE (A2 + particles) |
| S09 | B5 Blood supply | 23.0–27.4 | Same oval; "pink blood-flow lines pinch shut" — lines on a flat shape. | **A3 macro: fibre bundles + vessel with red cells flowing. As the muscle clenches, the vessel visibly narrows and the cells slow/dam.** This is their fb_26 — the strongest technique in either reference reel, and it is code-buildable (rounded bars + discs + a narrowing path). | CODE (A3) |
| S10 | B5 Blood supply | 27.4–32.5 | Same oval + maroon flash (QA: real but subtle). | **A3, second state: fibres turn PURPLE, vessel pinched SHUT to a point, cells dammed above the pinch, empty below. The whole frame changes colour — the cramp is a colour state, not a flash.** Chip `♥ 400 mmHg` pops on "400" as now. | CODE (A3, purple state) |
| S11 | B5 Blood supply | 32.5–35.0 | Same oval, settles back to pink. | **A3: vessel reopens, cells flow again, fibres return to pink. The release is visible — the viewer sees the blood come back.** | CODE (A3) |
| S12 | B6 How much | 35.0–42.0 | Measuring cup — the best shot in v1. Spoons read as lollipops (P4 remainder). | **KEEP. Polish only: redraw the two spoons as real spoons (shallow bowl + handle, not oval + stick).** Everything else (cup fill, `LOOKS LIKE A LOT — MEASURES AS A LITTLE`, chip on "30") stays. | CODE (polish) |
| S13 | B7 Self-check | 42.0–47.0 | Egg outline with ring around the uterus (loop-1 F8, marginally fixed). | **A4 body silhouette, full frame, with the pulsing gold ring placed on the belly surface ABOVE the small glowing uterus inside.** The viewer maps "press here" to her own belly because she sees a body, not an oval. The small uterus inside keeps its slow squeeze rhythm. | CODE (A4) |
| S14 | B8 Validation | 47.0–51.0 | Stretch figure: reads as a person (QA) but hands are ball-shaped, arms over-long, muddy light shaft (P1, fixed to pink). | **CUT as an illustration. Replace with A4 silhouette at rest + A1 resting between squeezes, glow soft and steady.** The validation ("Anu's not being dramatic") lands on the body at rest, not on a cartoon stretch. FLOW only if the owner demands Anu on screen. | CODE (A4 + A1). FLOW only if owner demands Anu. |
| S15 | B8 Validation | 51.0–55.0 | Same oval at rest. | **A1 resting, glow soft and steady, slightly larger in frame than S02 — the payoff restates the metaphor as a picture.** Same muscle, same metaphor, restated (their rule: the payoff returns the metaphor object). | CODE (A1) |
| S16 | B9 Tease | 55.0–66.0 | Day 2 card — passed QA loop 2. | **KEEP.** Card morphs in ~61 s, holds at full brightness, wave fully risen, `DAY 2` in true gold. No change except: the morph-in starts from A1 (the uterus dissolves into the card) rather than from a blank. | CODE (keep) |

**Net shot count:** the rebuild keeps 16 shots and the same timings (VO unchanged in this plan — see §4.1), but the PICTURE changes in 13 of them. The three Anu illustrations are replaced, not removed as beats: the beats survive, the visuals become reference techniques.

### 4.1 The re-sequenced beat map (script structure — needs Gate A again)

The VO words can stay almost entirely — but their ORDER and the picture under them must change, because the current order is a lecture. The re-sequence below moves the metaphor to 2 s and the first number to ~8 s, and weaves Anu through the mechanism instead of bookending it. **This needs the owner's re-approval before the rebuild (Gate A), because it changes what the voice says when, and the VO is currently cut into 9 beat chunks — reordering beats means reordering audio chunks, which is feasible, but any rewording means re-recording those lines.**

| Block | Time | What happens (visual leads, voice follows) | Reference rule applied |
|---|---|---|---|
| Burst + hook | 0–3 s | A5 burst → A1 hero uterus squeezing. "Nobody tells you period pain isn't stomach pain." | Burst at 0 s, metaphor object at 2 s. |
| Myth-bust | 3–8 s | A6 stomach shown, struck through, dismissed; A1 stays. "Anu woke up to a cramp this morning — not her stomach. Her uterus, doing its job." | Wrong suspect as an object; visual gag. |
| Metaphor introduced | 8–12 s | A1 fibres compressing. "Her uterus is a muscle in a hard workout — squeezing, releasing," | The muscle IS the metaphor; fibres bunch on the clench. |
| Inside | 12–16 s | Dolly into A2; lining peels and drifts. "squeezing to push the old lining out." | Scale journey: exterior → interior. |
| Flood | 16–23 s | Gold particles flood the cavity, peak, ease. "Tiny messengers called prostaglandins… they peak in the first 48 hours, so day one squeezes hardest." + `♥ 48 HOURS — PEAK` | First number at ~20 s (unchanged) — but the flood is a visual number (density) from 16 s. |
| Pinch | 23–35 s | A3 macro: vessel narrows → pinched shut (purple) → reopens. "Each squeeze is so strong it pinches off its blood supply… In bad cramps, that pressure can top 400… No flow, no oxygen — that moment is the cramp." + `♥ 400 mmHg` | Colour = mechanism; the pinch is shown, not flashed. |
| Scale | 35–42 s | S12 cup (kept). "Just about 30 to 40 millilitres…" + `♥ 30–40 mL` | Best shot, untouched. |
| Self-check | 42–47 s | A4 silhouette, ring on the belly. "Quick check, babe — press your lower belly…" | The viewer maps it to her body. |
| Validation + payoff | 47–55 s | A4 at rest → A1 resting, large. "Anu's not being dramatic — and neither are you. Her body isn't broken. It's a muscle doing a hard workout, on schedule." | Payoff restates the metaphor as a picture. |
| Tease | 55–67 s | Day 2 card (kept). "…tomorrow, Anu wakes up to Day 2…" | Unchanged. |

**What this does to Anu:** she is no longer a character who appears in three disconnected drawings. She is the voice's "she" — the viewer hears about Anu's morning while watching Anu's body from the inside. The series bible's "every video opens on Anu" is honoured in the VO and in the body silhouette (A4 is Anu's body, faceless, as the bible requires). If the owner wants Anu literally visible, that is question 1 in §6 — it costs Flow credits and a separate generated-shot pipeline.

---

## 5. Code vs generated — the honest verdict

### 5.1 What Remotion/GSAP/SVG code CAN do at reference level

- **The entire she.explained grammar.** Their reels are 2D vector + 3D-look materials, not true 3D: the mosaic woman is a grid of squares; the volume knob is a radial-gradient disc with tick marks and drop shadows; the nerve trees are SVG paths with glow filters; the cheek magnifier is circles + dots; the ER clocks are circles + hands; the comparison cards are rounded rectangles with chips. Every one of those is SVG/CSS/canvas work. Remotion is the right tool for it, and the S12 cup already proved the team can land a clean code-built scale visual.
- **The whole Day 1 rebuild in §4 except the three Anu shots.** The fibre uterus (A1), the interior (A2), the fibre-stack macro (A3), the body silhouette (A4), the burst (A5), the glossy stomach (A6) are all 2D vector assets with gradients, glow, and state-driven colour. None of them needs a 3D engine. The squeeze, the flood, the pinch, the colour states are all GSAP/interpolated values.
- **The camera journey.** Dolly-into-the-body is a scale + clip-path move in Remotion (exterior asset scales up and cross-fades into the interior asset). It is not a real 3D camera, and at 1080×1920 with a 1–2 s move the viewer will not be able to tell.

### 5.2 What code CANNOT do at reference level

- **The femalebrief glossy 3D uterus.** A true 3D medical render — muscle striations as surface texture, subsurface scattering, specular highlights that move with the light, a camera that flies into a real cavity with a torn lining — is a Blender/3D render (or AI video). A 2D SVG can imitate the silhouette and suggest the texture with drawn fibre lines, but it cannot produce the depth, the moving specular, or the interior volume. The difference is visible in a still: fb_2 looks like an object you could pick up; v1's oval looks like a pictogram.
- **The Anu lived moments at reference level.** A bedroom, a hand on a belly, a stretch in morning light — drawn in code they are cartoons (v1 proved this three times). At reference level they are either generated video or not shown.
- **A Three.js middle path exists but is not recommended for this rebuild.** A striated uterus could be modelled in Three.js and rendered inside Remotion, but it is a multi-day build (modelling, texturing, lighting, camera paths, render performance at 1080×1920/30fps) for a gain the 2D she.explained grammar already delivers. Do not take this path for Day 1. Revisit it only if the series later needs a recurring 3D hero asset across all 28 days.

### 5.3 The verdict, per shot

| Group | Shots | Route | Fallback if generation is unavailable |
|---|---|---|---|
| Hero explanation (uterus, interior, flood, macro pinch, silhouette, cup, card) | S02, S03, S05–S13, S15, S16 | **CODE** — she.explained 2D grammar (A1–A6) | N/A — this IS the baseline. No generation needed. |
| Anu lived moments | S01, S04, S14 | **FLOW-generated** if the owner demands Anu on screen; otherwise **CUT as illustrations** and replaced with A5/A4 (the CODE column in §4) | The CODE replacements in §4. The reel works without Anu on screen — the cramps reel (550K likes) has no human in it at all. |
| Optional 3D upgrade | S02, S06, S09–S10 (the hero uterus exterior, the interior, the macro pinch) | **FLOW-generated** 3D clips, swapped into the same timings (captions/VO unchanged, per the Flow-upgrade rule) | The CODE versions in §4. The 2D versions are reference-level on their own (she.explained's standard); the 3D is an upgrade, not a requirement. |

**Bottom line:** the rebuild does not depend on generation. The code baseline in §4 reaches the she.explained level, which is a proven viral level (33K–53K likes on 6.7K followers). Generation is an optional upgrade for two things only: (a) Anu's three lived moments, if the owner wants her visible; (b) the femalebrief-style glossy 3D hero shots, if he wants that specific look. Neither blocks the rebuild.

### 5.4 Generation route — what is real right now

- **Veo API is dead.** The `custom.gemini-veo` connector cannot generate: Google shut down the Veo 3.1 Preview models in the Gemini API on Oct 22, 2026; all three Day 1 generations failed HTTP 404, $0 spent. Do not plan around it.
- **Flow web app free credits are the only generation route right now:** 50 credits/day per account, Veo 3.1 Fast 20 credits/clip, Lite 10 credits/clip — ~2 Fast or ~5 Lite 8-second clips per day. That covers the three Anu shots (S01/S04/S14) in ~2 days of credits, or one hero 3D uterus clip per day. It requires the owner's Google account in a browser (Flow has no API); the builder cannot do it from this sandbox alone.
- **Do not spend Flow credits on the explanation.** The medical diagrams must be exact and repeatable — code owns those permanently. Flow is for Anu's lived moments and, optionally, the hero 3D uterus. Every generated clip must match the storyboard/script exactly (Anu from behind/in silhouette, faceless, hot water bottle, 6:30 phone alarm, chai going cold) and must not copy any reference creator's shot or framing.

---

## 6. The 3 questions for the owner (he offered access — ask, do not guess)

The owner said at 23:41 IST: "ask me whatever you want, I'll be giving you the access for them." These are the only three things the rebuild cannot decide on its own. Everything else in this spec is decided.

1. **Anu on screen, or Anu in the voice only?** Recommendation: voice only (the §4 CODE column). The references prove the reel works with no human on screen, and the three illustrated Anu scenes were the weakest shots in v1. If he wants her visible, the three shots are Flow-generated — which needs his Google account for Flow (question 3) and ~2 days of free credits. This is a creative call only he can make: it changes what the series looks like for all 28 days, not just Day 1.
2. **Approve the re-sequenced beat map (§4.1)?** The VO words stay almost entirely, but their order and the picture under them change (metaphor at 2 s, first visual number at ~8 s, Anu woven through the mechanism). This is Gate A again — the script changes, so he must approve it before the rebuild. If he wants any rewording (not just reordering), say so now: rewording means re-recording those VO lines.
3. **Flow access — will he open Flow on his Google account for the Anu shots (and optionally the 3D hero upgrade)?** Only needed if the answer to (1) is "Anu on screen" or he wants the femalebrief 3D look. The rebuild does not wait for this — the code baseline in §4 starts regardless, and generated clips drop in later without re-timing (captions/VO unchanged).

**What NOT to ask him:** which references to use (already have them), the script words (already approved, only the order changes), the caption system (he confirmed it good), the facts (verified). Do not ask him to solve the visual problem — that is what this spec is for.

---

## Appendix

### A. Frame evidence index (this study)

- `assets/2026-11-08-day1-rebuild/frames-fb/fb_0.jpg` … `fb_56.jpg` — femalebrief cramps reel, t = 0/2/4/6/8/12/16/20/26/32/38/44/50/56.
- `assets/2026-11-08-day1-rebuild/frames-shepain/sp_0.jpg` … `sp_54.jpg` — she.explained pain reel, t = 0/2/4/8/12/18/24/30/36/42/48/54.
- `assets/2026-11-08-day1-rebuild/sheets/` — 1 fps contact sheets: `DfBquCSh9cH.jpg` (heart), `De8N852Bo3E.jpg` (longevity), `DfIFjTYsiCE.jpg` (pain), `De5Y2qURyfR.jpg` (cramps), `v1.jpg` (our Day 1 v1).
- `assets/2026-11-08-day1-rebuild/femalebrief-cramps/` + `she-pain/` — rea-video decompose outputs (running at spec time; fold summaries in when they land).

### B. What v1's QA already proved (do not re-litigate)

- Captions word-timed correctly (12 spot-checks); chips pop on "48" (20.26 s), "400" (29.46 s), "30" (38.50 s); loudness −14.1 LUFS, peak −1.6 dBTP (final file); no hard cuts; no on-screen sources; no brand name; frame 0 has image + text; Day 2 card holds at full brightness (luminance 54.3); squeeze oscillates 195–213 px (6.6–8.5% swing); messenger stream ~4,400 gold px; lining peel visible. All of that is correct and stays. The owner's rejection is about quality, not correctness — this spec is the quality plan.

### C. Originality guardrail (permanent, owner's 19:00 IST rule)

References teach style/format/visual grammar ONLY. Nothing in this spec copies a reference creator's topic, title, hook, or script. Techniques borrowed (burst opening, scale journey, colour-as-mechanism, visual myth-bust gag, counted numbers, one metaphor object in multiple states) are format/grammar, not content. The Day 1 topic (one video per cycle day), the hook ("Nobody tells you period pain isn't stomach pain"), the Anu framing, and the numbers (48 h, 400 mmHg, 30–40 mL) are ours. The "muscle choking itself" line and the volume-knob object belong to the reference creators and are NOT used here — our mechanism is the pinch (vessel narrowing, cells dammed), which is in our own script already.

### D. Rebuild acceptance bar (for the QA gate on the rebuild)

The rebuild is not done when it is correct — v1 was correct and got rejected. It is done when a cold viewer can say, from stills alone: frame 0 is energy + the organ (not a room); the uterus reads as a muscle at first glance (fibres visible); the lining peel, the flood, and the pinch are each legible in a single still; the colour states (red normal / purple choked) are obvious; the picture is a different object every ~5 s; and the Anu question (§6.1) is answered in the picture, not just the voice. Re-QA must include a cold-still test at t = 0, 2, 6, 12, 16, 26, 32, 38, 44 s: each still must be describable in one sentence without the voice.

### E. Addendum — rea-video decompose: femalebrief cramps reel (landed after the spec was written)

**Source:** `assets/2026-11-08-day1-rebuild/femalebrief-cramps/` — `decompose` run 2026-11-08, 885.9 s. Tools-only (no VLM), confidence 0.575 — pixel statistics only, so treat the 3D/AI labels as provisional. The visual review below was done by direct frame inspection (26 full-res frames + contact sheet, §Evidence base), not via `review_answers.json`.

**Tool verdict:** "Mixed production: 3D render 68% + AI-generated video 32%". 16 shots detected, 15.2 cuts/min, 3.7 s average shot. **Over-segmentation applies** (skill warning): the tool splits graphic transitions into separate shots; the real edit pace is ~12 scenes at ~5 s each, as mapped in §2.1. Shot boundaries align with the manual arc: shot 3 (2.17–6.93 s) = hero uterus + stomach; shot 4 (6.93–12.07 s) = choke + fly-in; shot 5 (12.07–21.70 s) = interior + flood; shot 7 (25.13–32.30 s) = macro fibres + vessel; shot 13 (42.73–49.10 s) = ×10 comparison; shot 14 (49.10–57.40 s) = purple uterus + payoff.

**My judgement where it differs from the tool:** the tool labels shots 5, 7, 8, 16 "AI video" (0.49–0.67) with open question ① — AI vs live action undecidable from pixels alone after recompression. I lean **3D render throughout**: zero deformation or flicker across 184 frames in the earlier pass, the same asset library recurring identically, perfectly formed on-screen type, consistent 3D shading and perspective. The "AI" labels are low-confidence pixel-statistics calls, not evidence. **Either way, the conclusion for §5.2 stands and is strengthened:** those shots (interior cavity, prostaglandin flood, macro fibre stack, pinched vessel) are rendered moving imagery, not code — they are the shots code cannot match at that level, whether they were rendered in Blender or generated.

**Three corrections/refinements to §1 from the decompose:**
- **SFX — §1.10 needs a qualifier.** femalebrief has **17 SFX, 10 landing on text/label pops** (5 on subtitle-in, 4 on text-label-in, 1 on counter-in). The she-pain decompose (below) finds **24 SFX, 19 landing on text/sticker pops** — so soft pops on text entrances are in-grammar for BOTH creators, and the earlier "no percussive SFX detected" line (from a mixed-track probe, not separated stems) was wrong as a blanket statement. Rebuild: subtle pops on chip/label entrances are allowed, never a beat or a whoosh.
- **Voice is likely TTS** (tool: "TTS voice-over", 0.708). No music track detected (the beatless pad sits below the detector's threshold). Neither changes the rebuild — Kokoro placeholder + ambient pad is the same setup.
- **Packaging numbers:** 59 subtitle lines (up to 2 rows, white text, black outline, keywords highlighted as spoken; entrances hard-in ×20, type-on ×8, scale-pop ×6, fade ×6, slide ×4); styled text ×1 — the `×10` in large yellow fill; text labels ×7; counters ×4 ("120", "0:13", "0:44", "1:00"). Note: their pressure figure is **120 mmHg** — that is THEIR number, not ours; our verified figure is 400 mmHg (c7) and stays. Do not copy their number.
- **Framing/camera:** medium close-up 54%, medium 24%, close-up 22%; camera fixed 70%, moving 27%, typical move pull-out; grade high saturation, natural. Consistent with §1.10 (slow push-in/drift, morphs only).

**Still pending:** the she-pain decompose (`she-pain/`, still running at this writing). Fold its summary in here when it lands; nothing in the spec depends on it.

**Addendum 2 — rea-video decompose: she.explained pain reel (landed after Addendum 1)**

**Source:** `assets/2026-11-08-day1-rebuild/she-pain/` — `decompose` run 2026-11-08, 903.8 s. Tools-only (no VLM), confidence 0.465. Same caveats as Addendum 1.

**Tool verdict:** "Mixed production: code / template render **96%** + 3D render 4%". Only **4 shots detected** (3.0 cuts/min, 14.78 s average) — heavy UNDER-segmentation, the opposite failure mode from the femalebrief run: the soft morphs/dissolves do not register as cuts, so the tool merged ~12 real scenes into 4 (shot 3 alone spans 8.40–53.52 s at 0.41 confidence). The shot count is not usable; the material verdict is. **This is the strongest confirmation of §5.1 in the whole study: the she.explained grammar is code-built, not 3D.** The rebuild baseline in §4 does not need a 3D engine — the reference itself was made in code/a template editor.

**What it adds:**
- **SFX, confirmed for both creators:** 24 SFX, 19 landing on text/sticker pops (10 on text-label-in, 7 on subtitle-in, 2 on styled-text-in). See the corrected SFX bullet above — soft pops on text entrances are in-grammar for both accounts.
- **Voice likely TTS** (0.879); no music track detected (beatless pad below threshold). Same setup as the rebuild (Kokoro placeholder + ambient pad).
- **Packaging numbers:** 64 subtitle lines (up to 2 rows, white text, line height 4.1%; entrances hard-in ×19, type-on ×9, scale-pop ×7, fade ×3, slide ×2; keywords change colour as spoken); styled text ×6 ("COMPLAINING", "FOR YRS", "YRS", …); text labels ×24 (HER, HIM, DRAMATIC, complaining, …). This quantifies the gold annotation layer + selection-box system in §1.9 — the labels are doing heavy lifting (24 in one reel).
- **Framing/camera:** medium shot 100%; camera moving 100% — slow push-in/drift in every scene, exactly as §1.10 says. Grade: high saturation, low contrast, cool overall.
- Both decomposes are now landed. No further decompose work is pending for this spec.
