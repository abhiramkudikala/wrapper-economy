# The Workflow — Abhiram's operating doctrine (his order, voice note upload-51, 2026-11-09 ~12:04 IST)

Transcribed locally (tiny, no-VAD, 217s). This is how the whole content operation runs from now on.

## The pipeline

For the main channel's December swing cadence, use the [account routing table](../Accounts/wrapper-economy/skill-routing.md) and [editorial checks](../../tools/editorial/README.md) alongside the stages below. The hook-test decision is read at 72h. The paired editing experiments are evaluated at 7d.

1. **He shares a thought.**
2. **I understand it and confirm SHORT.** "Are you thinking in this way? Are you speaking about this topic?" — a few words, never a long paragraph. He approves, or corrects me if I'm going the wrong way. (He does not like long paragraph text.)
3. **Research team** researches the topic completely — all of his thoughts on it.
4. **Write the story** — how we present it to the users. **Gate A (script-first, upload-61/63):** before anything is built, he gets the proper script — short, just what the video is going to target. He marks his changes, the script is redone from his feedback, and the video is edited from that approved script. Nothing gets built before he has seen the script. Scripts come from HIS thoughts, never invented (upload-61). **New-model checklist (2026-11-10 04:42):** a video on a newly launched model covers all four in the script — (1) what people will use it for, (2) benchmarks with honest losses + cost alongside score, (3) pricing per-token AND cost per task, (4) how/where to access it. Missing any of the four = script not done.
5. **Validate all the data** — only facts go in the video.
6. **Script ready → creative team.** They go beat by beat: "here you can use this effect, here you can use that effect, here it demands a video, here it demands [cinematic] elements, here it demands storyboard-type concepts." **B-roll check at storyboard (2026-11-10 04:36):** every beat that owns real evidence — a benchmark table, chart, screenshot, press image, official graphic — must SHOW it as B-roll at the exact moment the VO talks about it, readable and held long enough to read. A beat with a real image in `03-assets/evidence/` and no visual using it is a storyboard bug. A rebuilt chart component IS the B-roll (never just zoom a screenshot — upload-49).
7. **Where the story demands a video:** stock video or generated images/videos. AI video generation fills the gap.
8. **Build. QA. Deliver.** Nothing published or queued without his go (standing rule). **Watermark at build (2026-11-10 03:40):** every NEW build carries "@thewrapper.economy", bottom-right, Inter 700 ~30px, white 55–65% opacity, no box/animation, never over faces/captions. Finished videos are NOT rebuilt for it. **QA gates — any of these is a FAIL:** moving/animated background anywhere (backgrounds are static solid colours only, upload-77); flood-box caption highlight (active word = BOLD + restrained selection-style box only, upload-77); hero (wordmark/logo/name/answer) in frame 1 — hold the reveal (upload-69); missing watermark on a new build; a beat owning real evidence with no B-roll showing it. **Promise rule at publish (upload-70):** the video must not promise "link in the description" unless the link actually goes in the description at post time, and no "comment X and I'll DM you the link" until comment-to-DM automation is actually live (ManyChat + Business/Creator — not live yet).

## Permanent rules wired into this workflow (2026-11-10 sweep, upload-85)

Every permanent rule now has a home in a pipeline step above or a named skill — none lives only in MEMORY.md. Full index: `videos/ref-batch-2026-11-08/own-style.md` §16.
- **Step 2 (confirm short):** his thought, confirmed in a few words — never a long paragraph.
- **Step 4 (story/script):** Gate A script-first (upload-61/63); scripts from HIS thoughts; new-model 4-item checklist (2026-11-10 04:42).
- **Step 5 (validate):** only facts go in — claim-verifier pass against official sources before the full build (upload-49); evidence-first — every claim's proof is named for the exact moment it is spoken (upload-48); build the real thing + how-to doc before the video talks about it (upload-57/58).
- **Step 6 (creative/storyboard):** B-roll check — a beat owning real evidence must show it (2026-11-10 04:36); hold the reveal — no hero in frame 1 (upload-69); every plot point gets a storytelling visual (upload-49); one caption system everywhere (upload-49); static solid backgrounds only, no animated backdrops (upload-77); vary transitions, camera movement in every shot, visuals must LOOK like the thing (DeepSeek v1).
- **Step 8 (build/QA/deliver):** watermark on all new builds (2026-11-10 03:40); QA fail list (moving background / flood-box caption / hero-in-frame-1 / missing watermark / missing B-roll); promise rule at publish (upload-70); no-rebuild rule — delivered videos are not rebuilt for minor feedback, feedback is a note for future videos (upload-73).
- **Across all steps:** no "The Wrapper Economy" name in any video; no on-screen source/credit text (credits in the description/publish pack); real photo/press-render for a physical hero object; privacy SHOWN as a blurred face; never just zoom a screenshot.

## The gaps it closes
- **Video generation was missing — and is STILL missing.** We had code-built motion graphics but no AI-generated video/stock video where a beat demands real footage. Built-in video generation is BLOCKED for his account in India (region restriction, lasting — do not retry); Veo API is dead; Runway is not connected. Until Runway is connected, beats that demand video use real stock / B-roll only.
- **Tools reality (checked 2026-11-09):**
  - **Meta Imagine: NO access.** There is no Meta Imagine connector. Do not claim it.
  - **Image generation WORKS:** built-in `media.generate_image` (verified with a test render) + Canva `generate-image`. Written into the asset-hunter skill (his order, upload-53).
  - **Video generation BLOCKED:** built-in video gen region-blocked for his account in India (do not retry); Veo API dead (404s); **Runway** (`runway_mcp`: generate/edit video, images, music, SFX, speech) is NOT connected (needs his connect + credits; generations ask approval each call).
  - **Canva: CONNECTED 2026-11-09 ~12:10 IST** (OAuth, verified: create-design, generate-image, brand templates all available). Ready for the meme page template.

## House style (all channels)
- **One subtle style across ALL channels** — nobody notices it casually, but if people think deeply they can understand the style we use in every channel. The style is the signature; it stays invisible on the surface.

## Intake classification
- When a thought arrives: **check all the skills we have**, classify it — entertainment / explainer / kids / etc. — and **segregate the information and the editing style by the topic's genre/niche**. The per-niche skill system is how this is executed (see `references/STYLE-SKILLS.md`).

## Meme page (same voice note)
- Canva connector (connect when ready) or image generation for the text-image template. See `meme-page/MEME-PAGE-IDEA.md` (parked under the Focus rule; batch of four is active).

## Founder and company films | owner feedback, 28 November 2026

At script review, give Abhi a complete spoken draft, alternative hooks, proposed cover compositions and an example of what changes on screen during the first 30 seconds. Identify the exact script revision under review. After script approval, present the visual board for approval, then render the approved cut. Put the final film, cover, captions, sources and editable project in the episode delivery path. Abhi handles publishing in Muse.

- **Brand at the spoken cue.** Put a recognizable product, matching-period mark, verified founder portrait or actual filing on screen when that entity enters the narration. Distinguish the founder from a CEO, an investor from an owner and a product from its maker. Stock can establish place or atmosphere. Use a genuine identity or product to make the identification.
- **Readable opening.** Play the opening muted at phone size. The viewer should be able to tell what changed and what question is open by five seconds. Pay off one piece of the promise within the opening 30 seconds. Plan an observable change roughly every 3–5 seconds in the opening and 5–10 seconds later as useful to the explanation. A deliberate reading hold can stay longer. A zoom alone does not advance a claim.
- **Type and sound.** Give the number, action or ownership change the largest type on its cue. Keep the approved word-synced captions legible in their own area. Plan sound for a concrete action such as a scan, upload or completed order and leave room for silence. Verify comprehension with sound both off and on.
- **Cover and outcome.** Each cover needs a recognizable subject, a brief legible promise and a payoff in the opening. Evaluate long-form thumbnails using CTR by traffic source, watch time and the 0:30 audience. On Shorts, track stayed-to-watch and average percentage viewed. Abhi’s Shorts floor is 60% stayed-to-watch, with 70% and 90% as target and stretch. His 80–130% APV aspiration applies to Shorts, including possible repeat viewing. His nine-minute AVD ambition on a ten-minute film is a separate long-form stretch target.
- **Learn from the actual release.** Record format, run time, traffic source, new viewers, denominator or sample size if available, observation age, timestamp, owner feedback and the next edit in the existing measurement and feedback records. Compare matched windows. Use the new-viewer and impressions reports before diagnosing distribution. Append the date and the specific reusable change when the evidence or the owner’s decision warrants it.

[Worked founder-network scripts and hook tests](../../Scripts/Script%20Writer%20Briefs/founder-networks-2026-11-28.md) · [Reference breakdown and metric definitions](../../Channel%20Strategy/Competitor%20Research/founder-networks-2026-11-28.md)
