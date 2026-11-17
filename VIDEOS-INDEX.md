# Videos Index: The Wrapper Economy

Inventory of every project directory under `content-creation/videos/`, checked 2026-11-17. Read-only checks only: directory listings, QA report text, publish-pack text, and `ffprobe` duration on existing `final.mp4` files. Nothing was rendered, re-encoded, or edited.

## How to read this index

- **Status** uses one label per project. PUBLISHED means there is evidence the video went live (an Instagram URL, a Buffer post id, or a live note in the project files). QA-PASSED means the QA report shows an explicit PASS verdict, or all checks passing (sync N/N, loudness in range) with no FAIL. BUILT means a `final.mp4` exists but QA did not pass or has no verdict. NOT BUILT means no `final.mp4` exists anywhere in the project.
- **Important correction to the naive rule:** a `publish-pack.md` file is NOT proof of going live. In this repo it is a pre-publish handover pack, and nearly every pack states "NOT published, NOT queued" in its own text. Only the two Nvidia videos below are marked PUBLISHED, from the operation record that they went live, and no Instagram URL or Buffer post id was found inside any project folder.
- **Duration** is the `ffprobe` duration of `out/final.mp4`, except where noted. Two projects keep their final render under `06-remotion/out/` instead of `out/`, and those are noted.
- **Voice** is what the project actually used, per its QA report or script notes, not the current default. Most videos use Kokoro `af_heart` as a placeholder voice (Abhiram voices finals himself). Four were re-voiced with Chatterbox default on 2026-11-11. Chatterbox was deleted on 2026-11-17, and Kokoro `af_heart` is now the working voice.
- **Layout** is not in the table. The standard layout is listed below the table. Projects that depart from it are noted in the style note column where the departure matters.

| Project | Status | Duration | Voice | Style note |
|---|---|---|---|---|
| ai-bubble | QA-PASSED | 62.9s | Kokoro af_heart | AI bubble thesis, evidence cards, sync 26/26, loudness minus 14.33 LUFS |
| ai-power-grid | NOT BUILT | | Unknown, no VO yet | Script and claims only, storyboard folder empty, no render |
| ai-steals-car-chips | QA-PASSED | 65.9s | Kokoro af_heart | Supply chain story, chip flow visuals, phone mockup evidence frames |
| amazon-no-frontend-lab | QA-PASSED | 71.2s | Kokoro af_heart | Org structure explainer, evidence grounded, verdict PASS all checks green |
| apple-harbor | NOT BUILT | | Chatterbox default, planned, VO blocked | Leak video, Harbor report, hold the reveal hook, Gate A approved, visual track complete, no final.mp4 |
| apple-siri-agent | QA-PASSED | 65.0s | Kokoro af_heart | Siri into a true AI agent, scorecard plus sync 33/33 |
| china-different-model | QA-PASSED | 70.8s | Chatterbox default, re-voiced 2026-11-11, original Kokoro | China competitive model comparison, re-voice PASS |
| china-power-space | QA-PASSED | 76.1s | Kokoro af_heart | Geopolitics, power advantage plus space dominance |
| claude-fable-5-2 | QA-PASSED | 67.2s | Kokoro af_heart | Claude Fable 5.2, Artificial Analysis index evidence, sync 37/37 |
| coding-agent-harnesses | QA-PASSED | 65.7s | Kokoro af_heart | Harness explainer, Gate A approved, sync 35/35 |
| dead-internet-theory | QA-PASSED | 61.4s | Kokoro af_heart | Dead internet theory explainer, sync 22/22 |
| deepseek-architecture | QA-PASSED | 83.8s | Kokoro af_heart | ELI5 architecture explainer, v2 rebuild, final lives in 06-remotion/out, not out/ |
| dot-com-bubble | QA-PASSED | 67.2s | Kokoro af_heart | Historical parallel explainer, sync 24/24 |
| ecosystem-bottleneck | QA-PASSED | 67.0s | Kokoro af_heart | Compute and orbital launch bottleneck, two domain thesis, verdict PASS |
| google-gemini-privacy-reversal | QA-PASSED | 51.2s | Kokoro af_heart | Fast update style privacy reversal, extra 06-build folder |
| labs-election-spending | QA-PASSED | 64.7s | Kokoro af_heart | Labs election spending, data led, verdict PASS, zero fix loops |
| leaderboard-is-branding | QA-PASSED | 28.7s | Kokoro af_heart, explicit go 2026-11-14, brief originally Chatterbox default | Hypit code-rendered clone of kayn. reel, serif wordmark, two-size text, thesis cards, non-standard Hypit layout, final render frame-by-frame verdict all PASS |
| meta-astryx | QA-PASSED | 62.1s | Kokoro af_heart | Meta Astryx, hold the reveal, 12 shots, no hero in the opening frame, verdict PASS ship it |
| meta-comeback | QA-PASSED | 68.8s | Chatterbox default, Kokoro variant also on disk | Narrative business case study, verdict PASS with one remaining nit |
| midterms-ai-race | QA-PASSED | 69.0s | Kokoro af_heart | Midterms x AI race, news driven thesis, verdict PASS ship it |
| model-you-cannot-use | DRAFT | ~58s | Chatterbox locked per project file, Kokoro af_heart fallback, voice not installed on that machine | Fable 5.2 tops the Artificial Analysis index but costs the most, Carbon access story, Gate A and Gate B approved 2026-11-17, account signature style v20 grammar, render pending, not published |
| muse-ember-launch | QA-PASSED | 52.0s | Kokoro af_heart | Muse Ember launch explainer, all PASS, extra 06-build folder |
| nvidia-future-after-huang | PUBLISHED | 53.8s | Kokoro af_heart | Jensen future after Huang, QA PASS, final lives in 06-remotion/out, not out/, went live per operation record, no URL in project files |
| nvidia-huang-affair | QA-PASSED | 70.9s | Kokoro af_heart | Huang affair, published apology letter and memo screenshots as evidence, sync 29/29 |
| nvidia-huang-board | PUBLISHED | 66.4s | Kokoro af_heart | Huang board resignation video, went live per operation record, no URL in project files, extra 08-feedback folder |
| nvidia-whats-wrong | QA-PASSED | 62.3s | Kokoro af_heart | Whats wrong with Nvidia, 7 shots, sync 34/34 |
| one-wrong-tap | NOT BUILT | | None yet | Visual system doc only, no script, no render |
| oracle-ai-risk | QA-PASSED | 66.6s | Chatterbox default, re-voice 2026-11-11, Kokoro variant also on disk | Oracle AI risk, who loses the AI race first, all PASS after one fix loop |
| ref-batch-2026-11-08 | N/A, support folder | | N/A | Reference library, reel breakdowns and style notes, not a video project |
| rsi-recursive-self-improvement | QA-PASSED | 76.8s | Kokoro af_heart | Recursive self-improvement explainer, sync 29/29 |
| sakhi-cycle-series | BUILT | 67.0s | Kokoro af_heart | Series container, Day 1 only, faceless protagonist Anu, v4 visuals, QA verdict NEEDS FIXES with 2 must-fix items, female final voice undecided |
| series-01 | NOT BUILT | | None yet | Series pilot in pre-production, persona, hooks, and pilot script only |
| shared-components | N/A, support folder | | N/A | Shared Remotion components (Pixelfx, shaders), not a video project |
| skill-adaptation | N/A, support folder | | N/A | Skill adaptation work and scraper tests, not a video project |
| spacex-xai-stack | QA-PASSED | 71.0s | Chatterbox default, re-voice 2026-11-11 | SpaceX plus xAI infrastructure stack, verdict PASS with one known nit |
| terafab-pipeline | QA-PASSED | 49.8s | Kokoro af_heart | TeraFab pipeline format, verified 10x figure, shortest standard build, extra 06-build folder |
| upi-how-it-works | QA-PASSED | 83.4s | Kokoro af_heart | How UPI actually works, corrected figures with evidence on screen, has 08-publish folder |
| upi-trap-pattern | QA-PASSED | 89.9s | Kokoro af_heart | Free-first distribution trap thesis, corrected UPI figures, longest build, has 08-publish folder |
| us-pause-china-agi | QA-PASSED | 68.5s | Kokoro af_heart | US post-midterms AI pause vs China AGI, all PASS, zero fix loops |

Counts: 39 directories indexed. 36 video projects plus 3 support folders. PUBLISHED 2, QA-PASSED 28, BUILT 1, NOT BUILT 4, DRAFT 1. (The earlier count line read QA-PASSED 27 and BUILT 2; the table itself shows 28 QA-PASSED and 1 BUILT, and this line now matches the table.)

## Standard project layout

```
<project>/
  00-raw/            raw notes and source material
  01-script/         script, target, spoken text
  02-claims/         claims.json, verified claims and sources
  03-assets/         images, audio, voiceover renders, word timings
  04-design/         design decisions
  05-storyboard/     shot by shot storyboard
  06-remotion/       Remotion source and render output
  07-qa/             qa-report.md, contact sheets, stills
  08-publish/        publish pack, only on the newest projects
  out/               final.mp4, final-light.mp4, thumbnail.png
  project.json       project metadata, when present
```

Older projects predate this layout and are listed as-is. Do not invent missing parts for them. Common variations seen in this inventory: an extra `06-build/` folder on deepseek-architecture, google-gemini-privacy-reversal, muse-ember-launch, terafab-pipeline, and both UPI projects; an `08-feedback/` folder on nvidia-huang-affair; final renders kept under `06-remotion/out/` instead of `out/` on deepseek-architecture and nvidia-future-after-huang; a fully non-standard Hypit layout on leaderboard-is-branding; and series containers (sakhi-cycle-series, series-01) that hold subprojects or pre-production docs instead of a single video.

## Style evidence: start here

Study these three first. They are the freshest complete examples of the current house style.

1. **upi-trap-pattern** (89.9s, QA-PASSED, Kokoro af_heart). The thesis video done right: a fightable claim, corrected figures shown as evidence on screen at the exact moment they are spoken, and word-timed captions throughout.
2. **upi-how-it-works** (83.4s, QA-PASSED, Kokoro af_heart). The explainer companion to the trap video: a mechanism explained step by step with real numbers, same caption system, same evidence discipline.
3. **leaderboard-is-branding** (28.7s, QA-PASSED, Kokoro af_heart). The Hypit style reference: a code-rendered clone of the kayn. reel, serif wordmark, two-size text, thesis cards, and a watermark that stays invisible on white beats.
