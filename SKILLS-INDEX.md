# Skills Index: The Wrapper Economy

How to pick a skill. Pick the skill BEFORE building anything, and read its
`SKILL.md` first. The skill carries the craft for that job: the steps, the
commands, the locked rules, and the mistakes already made. Do not start a
build from memory and do not invent a workflow the skill already documents.

The video stack is the core of this repo. The content, Instagram, and design
skills support it. Skills marked "in daily use" are the ones this operation
actually runs on. The rest are in the library and stay available.

## The video stack (pick one first for every video)

| Skill | Pick it when | In daily use |
|---|---|---|
| [local-longform-documentary](custom-skills/local-longform-documentary/SKILL.md) | The main channel's 8–12 minute swings. Pair it with local-short-video for the hook test and the [editorial checks](tools/editorial/README.md) for proof and measurement. | Yes, swing workflow |
| `video-pipeline` | News or tech story, photos plus evidence. The master workflow for faceless AI-made tech and explainer shorts, 9:16, 45-60s, from raw thoughts to final video. | Yes |
| `explainer-video` | A concept that needs diagrams and flat-vector motion graphics, 9:16, 60-90s. | Yes |
| `local-short-video` | A short-form reel, scripted and produced end to end. | Yes |
| `cinecode` | Long form: short films, long YouTube documentaries and video essays (10+ min), ads, explainers. Films made entirely in code. | Yes, YouTube lane |
| `hypit` | Reference ingest: rebuild a reference video as an editable SVML project, and code-rendered template builds. Free mode only, no HypiHub, no signup, no paid generation. | Yes |
| `remotion` | The local Remotion skill. Remotion 4.0.541 is the renderer for publishable videos. | Yes |
| `remotion-extras` | New capabilities from the official Remotion skills that the local skill does not cover. | Yes |
| `storyboard-builder` | Turn an approved script, verified claims, asset manifest, and style spec into a shot-by-shot storyboard with the visuals locked to the words. | Yes |
| `video-qa-gate` | The quality gate for a rendered video: resolution, loudness, black and frozen frames, sync, transcript against the locked script. | Yes |
| `video-design-system` | Typography, colour, captions, highlight-text animation, evidence-card treatment, motion vocabulary, safe areas. The design tokens every video uses. | Yes |
| `editing-style-profile` | Abhiram's editing style profile: beat structure, typography, motion, sound, evidence. Groups Q4-Q16 are HIS verbatim answers to give. Never fill them from references. | Yes |
| `raw-to-script` | Turn his raw, messy thoughts (often dictated speech) into a high-retention spoken script for a 45-60s video. | Yes |
| `claim-verifier` | Fact-check every claim in his raw thoughts and the draft script against primary and reputable sources. | Yes |
| `womens-health-explainer` | Faceless women's-health explainer reels, 9:16, 60-85s, in the @she.explained and @femalebrief style. The Sakhi channel skill. | Yes, Sakhi |
| `cinematic-director` | Directorial craft for shot planning inside the video pipeline: turn an approved script into a beat sheet. | Yes |
| `hyperframes-build` | Builds and renders the final video with HeyGen's HyperFrames (HTML to MP4) from the approved storyboard. Historical: the overnight batch of Nov 9 was built with Remotion, not HyperFrames. Prefer Remotion. | No |
| `local-short-form-video-script` | Short-form video script writing. | Yes |
| `faceless-shorts-tsx` | Faceless short-form video builds in TSX. | Yes |
| `broll-loop` | B-roll looping for video builds. | Yes |
| `video-broll` | Find real video footage (not still images) for B-roll, download it, trim it to the exact beat, crop it to 9:16, and catalog it in the asset manifest. The video half of `asset-hunter`. | Yes |
| `paper-reel-local` | Paper-style reel builds, local. | Yes |

## Content and writing

| Skill | Use it for |
|---|---|
| `local-content-writing` | Every draft: hooks, pacing, platform-native formats, Abhiram's voice. The writing doctrine lives here. |
| `local-viral-hooks` | Opening lines that earn the next beat. |
| `local-hook-writer` | Hook writing. |
| `local-caption-writer` | Working captions for The Wrapper Economy: first line wins the tap, one goal per caption, voice-native, mechanics correct per platform. Deliver 2-3 distinct options, recommend one. |
| `local-content-calendar` | The sustainable posting rhythm: cadence sized to capacity, pillar by format by slot buckets, named series, reactive room. |
| `local-content-pillars` | Content pillars. |
| `local_content_strategy` | The strategic foundation: brand profile, audience research, content pillars, voice guide. Read before drafting at scale, or when the feed starts feeling off. |
| `niche-brain` | Generate an account profile (niche, audience, voice, skill routing) from the existing operation docs. Built `accounts/wrapper-economy/` and `accounts/_template/`. |
| `local-audience-research` | Audience research. |
| `local-brand-profile` | Brand profile. |
| `local-cross-platform-repurposing` | Turn one idea into many platform-native posts. Atomize the core insight, then rebuild it natively per platform. Repurposing is NOT reposting. |
| `local-platform-writing-engines` | Platform writing engines. |
| `local-scheduling-and-queue` | Bridge finished content into the schedulers, Buffer for X, LinkedIn, and Instagram reels plus the Instagram native scheduler where it works. Schedule nothing without Abhiram's explicit approval. |
| `local-voice-builder` | Voice builder. |
| `local-frontend-design` | Distinctive, intentional visual design for new UI or reshaping an existing one. |
| `local-theme-factory` | Styling toolkit: 10 pre-set professional themes, or generate a new theme on the fly. |
| `local-ui-ux-pro-max` | UI/UX design intelligence: pages, components, design systems, accessibility, interaction, responsive layout, typography, colour, charts. |
| `local-wcag-2.2-aa` | WCAG 2.2 AA accessibility. |
| `local-webapp-testing` | Interact with and test local web applications using Playwright: verify frontend functionality, debug UI behaviour, capture screenshots, view browser logs. |

## Instagram operation

| Skill | Use it for |
|---|---|
| `local-ig-plan` | Build the week on Instagram: what to post, which format, when, who to engage with. |
| `local-ig-reel` | Write an Instagram Reel from a raw idea: hook options off 26 formulas, the spoken script, the on-screen text. Ships `hookscore.py` and `beats.py`, use them. |
| `local-ig-carousel` | Build an Instagram carousel: the cover that earns the swipe, slide-by-slide copy, 1080x1350. |
| `local-ig-caption` | Write the Instagram caption: the line that survives the "... more" cut, the body, the single ask. |
| `local-ig-story` | Write the day's Instagram Stories: the frame-by-frame sequence, which stickers to use where. |
| `local-ig-comment` | Write comments on other people's Instagram posts and reels that read as a person with an opinion, not a bot. |
| `local-ig-reply` | Handle the comments under his own reels and posts: draft replies to the ones worth answering. |
| `local-ig-dm` | Write Instagram DMs that get replies: the keyword delivery, the first message to someone who engaged. |
| `local-ig-profile` | Score an Instagram profile out of 100 against a 12-part rubric and rewrite the parts that lose points. |
| `local-ig-audit` | Post-mortem on what he already posted: which reels actually worked, why, and what to stop doing. |
| `local-ig-viral` | Find the reels that are actually working right now in his niche, rank them by how far they travelled. |
| `local-ig-repurpose` | Turn one long asset (YouTube video, podcast, livestream, newsletter, blog post, client call) into Instagram posts. |
| `local-ig-human` | Strip the machine fingerprint out of any draft: em dashes, AI slop words, invisible watermark characters. |

## Design, reference, and visual craft

| Skill | Use it for |
|---|---|
| `reference-style-extractor` | Analyse a reference video he provides and extract its editing style: cut rhythm, caption look, zooms, transitions. Style and format only, never copy a reference creator's topic, title, hook, or script. |
| `rea-video` | Reverse-engineer a video, shot by shot. |
| `asset-hunter` | Find, download, vet, and catalog real images, B-roll, logos, and evidence screenshots. Real media first, with credit. Generation is the worst-case last resort. |
| `brand-identity` | Brand identity sets from one brief: logo, typography, and colour palette built together, measured for contrast and consistency. |
| `anatomy` | Crafted, highly detailed, interactive isometric SVG figures that explain a technical idea as a real physical thing. |
| `dimensional-drawing` | Apple-style monochrome dimensional drawings of a UI component or physical product. |
| `stageshow` | Build faux product UI that looks like a real product, as a still illustration or an animated demo with a cursor. |
| `pixelfx` | 244 code-driven pixel-art effects (fire, explosions, lightning, weather, transitions, UI juice) as drop-in Remotion components. |
| `shader-skills` | Procedural GLSL fragment shaders as Remotion textures and diagram elements. |
| `emil-motion` | The animation decision framework: should it animate at all, why, with what easing, how fast. |
| `taste-dials` | Three dials for layout variety, motion, and density, plus the variety rules that stop every video and post looking the same. |
| `oil-directions` | Explore design directions side by side and pick one: one design north star, grey structure first, three directions. |
| `impeccable` | Design, redesign, critique, audit, polish, or animate a frontend: websites, landing pages, dashboards. |
| `animated-shorts` | A 55-70s vertical cartoon story short in the "2D characters in a colourful 3D world" style. |
| `drama-skills` | Serial storytelling craft for multi-episode video series: story engine, episode map, character sheets. |
| `claude-ai-music-skills` | Write music-bed briefs and mix and master finished video audio to -14 LUFS with free ffmpeg tooling. |
| `elevenlabs-skills` | Generate sound effects and music beds with ElevenLabs. Note: ElevenLabs is a paid service, so it is outside the zero-budget rule unless a genuinely free tier covers the use. Prefer the free ffmpeg route in `claude-ai-music-skills`. |

## How the skills relate to the pipeline

1. **Intake:** `raw-to-script` turns his thought into a draft. `claim-verifier` checks every fact.
2. **Gate A:** the script goes to Abhiram. Nothing is built before he approves the exact script.
3. **Gate B:** `storyboard-builder` turns the approved script into shots. `asset-hunter` finds the real media. `video-design-system` sets the tokens.
4. **Build:** pick the video skill first (`video-pipeline`, `explainer-video`, `local-short-video`, `cinecode`, or `hypit`), then build in Remotion. Voice is Kokoro af_heart. Word timings come from faster-whisper.
5. **QA:** `video-qa-gate` runs the checks. At most 2 fix loops after the full render, then deliver with remaining issues listed.
6. **Publish:** `local-caption-writer` and `local-ig-caption` write the caption. `local-scheduling-and-queue` bridges it into Buffer. Nothing is scheduled without his go.

## Notes

- A skill change is confirmed with Abhiram on its own, never bundled with a Gate A script in the same turn.
- Every piece of feedback updates the skills, and every video in production uses the updated rules. A delivered video is changed only if its storyboard is completely wrong.
- The `local-ig-*` skills and the `local-*` content skills were produced by the daily skill-review loop from recurring work for this user. Treat them like any other trusted playbook.
- Skills carry YAML frontmatter (`name` and `description`) so OpenCode advertises them when picking a skill. Do not strip the frontmatter. New skills get frontmatter at creation.
- 71 skills in `custom-skills/` as of 2026-11-18: 65 in the Nov 13 export, plus `hypit`, `niche-brain`, `faceless-shorts-tsx`, `broll-loop`, `paper-reel-local`, and `video-broll`. `recovered-skill-notes` holds notes, not a working skill, and is not a pickable entry.
- `recovered-skill-notes` holds recovered skill notes, not a working skill. Read it only when tracing where a rule came from.
