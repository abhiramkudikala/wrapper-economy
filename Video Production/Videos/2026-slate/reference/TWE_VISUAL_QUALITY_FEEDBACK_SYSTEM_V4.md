# The Wrapper Economy | Visual Quality & Editorial Feedback System V4.0
Director: Abhiram | Execution: Muse / Hermes | Scope: remaining Shorts and eight long-form documentaries

## 1. Authority and change control
This is a mandatory overlay to Storytelling V3, TWE_58_PRODUCTION_PLAN.md and TWE_LONGFORM_EDITING_SYSTEM_V1.md. Preserve factual clearance, rights, Gate A, Gate S/S-LF, Gate B and final release approval. V4 supersedes conflicting stock, caption and opening rules: stock may be used but must be faceless; captions use Inter 800 in both formats; the first three seconds are engineered first in both formats. The prior long-form V1 subtitle weight of 500–600 and 0–5s hook window are replaced. Other V1 rules remain. No silent narration rewrites. All numeric layout and timing defaults below are proposed engineering starting points, not measured creator benchmarks. Director approval is required to lock presets.

## 2. Six hard requirements
| ID | Rule | Pass evidence | Fail |
|---|---|---|---|
| V01 | Relevant licensed faceless stock only | Asset manifest and full clip review | Any visible stock face, unknown rights, unrelated filler |
| V02 | Precise composition | Collision report and visual contact sheet | Unintended overlap, clipping, obscured subject or unreadable text |
| V03 | Single typography system | Token audit, caption proof | Unapproved font, weight, placement or mixed caption style |
| V04 | Opening first | Three concepts, selected 3s motion proof and blind review | Slow setup, unclear situation, no curiosity, mismatch with packaging |
| V05 | Visuals tell story | Beat map, muted review, evidence links | Decorative footage, redundant text, disconnected scenes |
| V06 | Format-specific editing | Format preset and approved reference proof | Long-form looks like a stretched Short or Shorts lose immediate clarity |
All six must pass. A score cannot override a hard failure. Factual accuracy and rights remain hard gates.

## 3. Stock footage policy
Stock is permitted, not mandatory. Prefer authentic named people/products, primary evidence, original diagrams and relevant stock. Stock clips must contain no visible human face, including partial recognizable faces, background crowds, reflections, screens or posters. Use hands, backs, silhouettes without visible facial features, machines, objects, landscapes and relevant environments. Review the entire used interval including transitions, crop and zoom; a thumbnail alone is insufficient. Face detection may flag candidates but cannot certify absence; manually inspect all footage at normal speed and scrub uncertain intervals. Replace or crop only if the final used frames remain faceless and composition works. No AI-generated fake archive. Authentic rights-cleared documentary portraits or footage of named people are not generic stock and remain permitted; do not substitute anonymous actors for real people. If asset category is ambiguous, block pending review. Stock cannot prove a specific historical event or facility; label illustrative material when confusion is plausible. Record asset_id, category, URL, creator, license/permission, attribution, source date, used interval, crop, scene_id, claim_id if applicable, face review and reviewer. A press release is not automatically a license.

## 4. Composition and collision engineering
Create shared layout tokens. Proposed 1080x1920 Shorts safe bounds: left 72, right 150, top 120, bottom 300 px; 1920x1080 long-form: horizontal 96 and vertical 86 px. Verify current platform UI on actual device; adjust per platform if needed. Use 24px minimum foreground gap as initial token at native resolution; optical spacing may need more. Reserve a caption lane, evidence lane and subject region. Keep labels, captions, logos, charts and independent foreground objects apart. Use actual glyph bounds including stroke, shadow, rotation, scale and transforms. No clipped text, collisions, obscured faces/products, caption covering evidence or player UI interference. Deliberate background layers, intrinsic diagram connections, image masks and composited depth are allowed only when declared and visually clear; never use exceptions to hide text collisions. For a transition, sequence exit before entry or use spatially separate paths. Intentional crossfade of equivalent layers is permitted only if readability is preserved.

Implementation: inspect renderer and use existing scene APIs to export frame-indexed transformed bounds, active intervals, layer, role and allowed relationship. At 30fps evaluate every active frame (or conservative swept bounds proven to cover all frames). Check safe-zone containment and pairwise foreground intersection including required gap; flag each violation with frame, time, scene, element IDs, bounds and screenshot. Check text wrapping/overflow and font loading. For 3D use projected screen-space bounds plus manual occlusion review. Pixel-only footage and semantic subject occlusion require manual review. Do not claim automated detection if no checker exists; implement it or report manual-only status and block until adequate evidence. Inspect representative frames, transitions and flagged intervals at native resolution and mobile preview. No unresolved collision flags; exceptions must be narrowly documented and approved. Render a low-res proof before expensive full export.

## 5. One typography system
Single family Inter; caption weight Inter 800 in both formats, consistent casing, spacing, contrast, accent, shadow/backplate and line-break rules. No per-video font improvisation. Proposed Shorts 64–76px and long-form 40–48px at respective native 1080x1920 and 1920x1080 canvases; max two lines. Use phrase-level synchronization, not arbitrary word-by-word bouncing. Long-form uses restrained placement and selective emphasis, not giant kinetic captions throughout. Full accurate SRT/VTT required; avoid duplicate on-screen captions and labels. Inter 500–600 may remain for non-caption editorial labels and evidence text within the same type hierarchy; Inter 800 for key titles. Source-document typography and authentic logos are not restyled. Lock tokens in one shared config with format overrides only for size, spacing and placement. Check actual font files loaded, caption alignment against final VO, contrast on every background, mobile legibility, no overlaps, spelling and pronunciation. No forced highlight on every word. If a caption cannot fit, rebreak or re-time without changing meaning.

## 6. Gate H: opening first
Before full production, propose three distinct hook concepts tied to the same title/cover promise. Select one using clarity, curiosity, credibility and visual action. Build a lightweight 0–3s motion proof with actual intended narration and sound; review muted and with sound. Shorts: 0–1s recognizable situation, 1–2s contradiction, 2–3s curiosity, flexible when natural. Long-form: 0–3s immediate visual hook, 3–15s subject/stakes, 15–30s first meaningful discovery, 30–60s first causal development. No logo intro, slow setup, jargon-first explanation or misleading shock. Show the subject early. Independent reviewer sees only proof and packaging; ask what is happening, why it matters and what question they expect answered. Pass if situation and expected question match intended story without coaching; curiosity judgment is qualitative, not a guaranteed retention prediction. If failed, revise only opening and dependent transitions; substantive narration changes return to editorial approval. Long-form also requires a first-60s animatic and first-30s promise check. Lock the opening version before full build.

## 7. Visual storytelling system
Each beat must specify exact VO, viewer_before, viewer_after, narrative purpose, visual action, subject continuity, asset/claim IDs, camera, composition, caption lane, sound and transition. Use familiar object > problem > action > consequence > technical name. A visual should show what changes, not merely display the spoken noun. Use authentic receipts on the relevant claim, readable for actual reading time. Maintain object identity and screen direction; match cuts, scale changes and recurring objects connect beats. Cut decorative networks, random server footage, logo-card lists and unrelated stock. A scene may establish atmosphere if it genuinely locates the story. Muted test: reviewer can identify subject, direction of change and sequence of key beats; not every nuance must be understandable without narration. Audio-only test: story remains coherent. Independent reviewer retells conflict, cause, stakes and payoff. If not, revise beat map before animation. No invented evidence, dialogue or private motives.

## 8. Format profiles
| Dimension | Shorts | Long-form |
|---|---|---|
| Canvas | 1080x1920, 30fps | 1920x1080, 30fps |
| Runtime | 40–65s typical | 8–12min typical; no padding |
| Opening | 3s proof, immediate conflict | 3s proof + 60s animatic, value by 30s |
| Rhythm | 1.5–4s typical beats | 3–8s typical shots; evidence 5–12s or reading time; diagrams 8–20s with reveals |
| Captions | Prominent Inter 800 | Same identity, smaller and restrained |
| B-roll | Brief purposeful context | Establishing shots, atmosphere, continuity; faceless stock in both |
| Diagrams | One fast causal demonstration | Progressive stable composition, one variable at a time |
| Sound | Motivated immediate accents | Chapter-level atmosphere, silence, tension and resolution |
| Narrative | One conflict and payoff | Chapter discoveries, counter-case and final callback |
Timing ranges are defaults, not quotas. No constant zooms, whooshes or decorative resets. Long-form uses wide/medium/detail sequences and sound bridges. Chapters answer a question and raise the next naturally. Thumbnail: three original 1280x720 concepts, one focal conflict, zero to four words when useful, test at 160px width. No fake monopoly, quotes or charts. Preserve actual VO alignment and source ledgers. Long-form Gate S-LF retains all V1 checks with 3s hook override. Narration conversational; actual audio determines timing. Sound mix starting target -14 LUFS integrated, true peak <= -1 dBTP; verify intelligibility and no clipping, not a loudness guarantee.

## 9. Gates and evidence
| Gate | Required before proceeding | Failure routing |
|---|---|---|
| A/S or S-LF | Cleared claims, approved narration, plain-language story, independent comprehension, chapter map for LF | Editorial revision |
| H | Three concepts, selected motion proof, blind review; LF 60s animatic | Opening only unless story problem |
| B | Beat map, storyboard, asset rights and faceless review, actual audio alignment, director visual approval | Asset/scene correction |
| V | Shared token audit, frame collision report, safe zones, low-res proof, muted review | Layout/animation correction |
| R | Full export watched normal speed, phone and headphones, caption sync, no black/missing frames, rights/facts unchanged, audio and export integrity | Affected stage, then dependent gates |
| Release | Director approval for exact version | Hold scheduling |
Gate H may use temporary audio for concept tests; final proof uses approved aligned audio. No full expensive render before A/S, H, B, V pass. R is after render. Preserve existing approval authorities. Record reviewer, date, version/hash, evidence path, PASS/FAIL/BLOCKED, reason and remediation for each gate. Never mark untested checks PASS. AI review is a proxy; use real nontechnical viewers when possible.

## 10. Per-video acceptance checklist
- [ ] Manifest ID, format, version and current status reconciled.
- [ ] Facts, rights, narration and title/cover promise cleared.
- [ ] General audience understands subject, conflict, stakes and payoff.
- [ ] Three hook concepts and selected 0–3s proof reviewed muted and audible.
- [ ] LF only: first 60s animatic and chapter questions approved.
- [ ] Every stock clip reviewed over entire used interval; no visible faces.
- [ ] Authentic named-person footage distinguished from stock.
- [ ] Every scene has viewer-before/after and narrative purpose.
- [ ] Diagrams and evidence readable, accurate and purposeful.
- [ ] Actual VO alignment and pronunciation checked.
- [ ] Inter 800 captions use shared tokens; no overflow or mixed styles.
- [ ] Safe zones, minimum gaps and frame-wise collision checks passed.
- [ ] All intentional compositing exceptions documented and approved.
- [ ] Low-res proof and storyboard approved before full render.
- [ ] Final export reviewed for visual/audio/caption/technical defects.
- [ ] Exact final version approved before release.
For Shorts mark LF-only item N/A with reason. Any other N/A requires coordinator justification. All applicable items mandatory.

## 11. Inventory rollout without unnecessary rework
Reconcile live tracker first. Last confirmed earlier count was 8 complete and 50 pending out of 58; current count and TRACE inclusion unknown. Do not assume all 50 are Shorts. Published: preserve, log feedback and analytics; no automatic deletion/reupload. Approved final exports: preserve; check V4 before release, patch only hard failures with director approval. In editing: run targeted delta audit; retain approved assets, narration and scenes unless affected. Storyboard approved but not rendered: validate H/V and stock, update only affected beats. Unstarted: full V4. TRACE: prioritize if still timely and pending, recheck facts. Pilot one pending Short (Wrappers if still pending) and LF01 NVIDIA; approve shared tokens and distinct format profiles before scaling. Use four existing/proposed threads, 4–5 videos per wave, isolated worktrees and coordinator-owned manifest. Assign only reconciled pending IDs; no duplicate work. Prioritize near-release hard failures, then high-risk technical scripts, infrastructure, economics and human stories. Long-form research may run in parallel, but full builds follow NVIDIA pilot approval. No mass rerender.

Long-form order: LF01 NVIDIA, LF02 DeepSeek, LF03 OpenAI competition, LF04 Free AI, LF05 Nuclear, LF06 Eight Researchers, LF07 DeepMind, LF08 Wrappers. NVIDIA pilot: three thumbnails, 3s hook proof, 60s animatic, 20–30s CUDA mechanism proof, evidence/character sequence, complete chapter board, rights/claim ledger and gate report. Use hypothetical faster-chip comparison only as illustration; explain switching costs before CUDA. Do not substitute the Wrappers Short narration for LF08. Exact Muse creator-reference breakdowns still need attachment; do not claim measured reference timings.

## 12. Repository implementation and feedback loop
Inspect existing repo before changing paths. Suggested additions: context/VISUAL_QUALITY_V4.md; shared typography/safe-area/layout tokens; separate short/long presets; scene and gate-report schemas; collision validator and tests; approved hook proofs and reference scenes; asset manifest face-review fields; operations/DECISIONS.md and KNOWN_FAILURES.md. Update AGENTS.md precedence. Keep actual build commands, dependency versions, model adapters and rights records; no credentials or unauthorized assets. Preserve existing successful components. Add regression fixtures for crossing objects mid-transition, text overflow, missing font, unsafe captions and valid background compositing. Test fresh Hermes agent with repo only: reproduce approved Short hook and NVIDIA scene, run validators, compare outputs, document gaps. No claim of identical creative quality across models.

Feedback record: video_id, version, timestamp/frame, rule_id, observed defect, severity, expected behavior, screenshot, owner, fix, retest evidence, status. Hard failures block release; aesthetic preferences become tracked improvements, not blanket rebuilds. Coordinator deduplicates repeated feedback and updates shared presets only after pilot validation. Reopen only affected gates and downstream dependencies when a version changes. Track Shorts chose-to-view, engaged views, AVD/APV and retention dips; LF CTR by traffic source, first 30s retention, chapter dips, AVD/APV and watch time at 24h/72h/7d. Compare similar videos and sample sizes; no guaranteed views. Use observed defects and audience data to improve next wave, not to invent causal explanations.

## 13. Immediate Muse response
Return reconciled status counts and IDs, selected Short pilot, NVIDIA pilot plan, shared token proposal, validator capability (implemented vs manual vs missing), three hook concepts per pilot, gate evidence paths, patch-only queue, thread assignments and blockers. After approval, execute remaining inventory and report actual commits and exports. This document is a specification; it has not changed the repository, launched threads, rendered videos or validated any actual footage. Existing V1 and production plan were consulted; exact reference breakdowns and live production status were not independently available.
