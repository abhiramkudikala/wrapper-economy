> **Repo layout (28 Nov 2026):** this repo was reorganized around the Faceless YouTube layout. See [REORG-2026-11-28.md](REORG-2026-11-28.md) for the full old-path to new-path map. Note: SKILLS-INDEX.md, VIDEOS-INDEX.md, AGENT-GUIDE.md and tools/editorial/README.md still use pre-reorg paths and need a path-refresh pass.

# The Wrapper Economy, Content Operation Repo

Private repo. Owner: Abhiram. Content manager: Musebot (this agent, or any AI
coding agent working from this repo).

This repo is the whole content operation for **The Wrapper Economy**: AI
explained from underneath. The models, the chips, the money, what actually
powers it. It also holds the planned multi-account studio and the Sakhi
women's-health brand channel. Everything in it runs on free and open-source
tools only. No paid tool, API, or subscription is required to build, QA, or
publish from this repo.

## Start here with any AI coding agent

Clone the repo, then paste this one line as the brief:

```
You are the content manager for The Wrapper Economy. Read AGENT-GUIDE.md,
then the account profile in accounts/wrapper-economy/ and the style profile
in styles/ for the account you are building for, then the skills in
custom-skills/ that the guide names. Do not build anything before Gate A.
Do not guess facts, numbers, or Abhiram's answers.
```

That is the whole onboarding. The guide carries the pipeline, the locked
rules, and the open questions. The account profiles carry the niche,
audience, and skill routing per account. The style profiles carry the look
and voice per account. The skills carry the craft.

For the main channel, start each pitch in the [editorial workflow](tools/editorial/README.md). It uses the checked-in research kit and connects topic proof, the script, the Gate B board, the final encode and post-release measurements. The [TSMC pilot](tools/editorial/examples/tsmc.md) shows the decisions on a real cut.

## What lives here

| Path | What it is |
|---|---|
| `AGENT-GUIDE.md` | The full how-to-make-a-video guide. Read this first. |
| `accounts/` | Per-account profiles: niche, audience, voice, skill routing. `accounts/registry.md` lists the accounts; `accounts/wrapper-economy/` is the active account. A new account starts from `accounts/_template/`. |
| `styles/wrapper-economy.md` | Style profile for the main account, @thewrapper.economy. |
| `styles/sakhi.md` | Style profile for the Sakhi brand channel (planned, separate account). |
| `styles/studio.md` | Style profile for the planned multi-account studio. |
| `custom-skills/` | The skill library. Video stack, Instagram skills, content skills. |
| `content-creation/videos/` | One folder per finished video, same layout every time. |
| `content-creation/videos/IDEAS-BANK.md` | The live video ideas bank, queued to done. |
| `content-creation/videos/FEEDBACK-LOG.md` | Every feedback Abhiram gave and the rule it became. |
| `content-creation/references/` | Reference reels he sent, plus breakdowns of each. |
| `content-creation/README.md` | The standing brand brief (pillars, 5 questions, house rules). |
| `content-creation/WORKFLOW.md` | His operating doctrine, thought to publish. |
| `content-creation/STRUCTURE.md` | Full structure map of the operation. |
| `content-creation/POSTING-PLAN-wrapper-economy.md` | The posting plan and the Buffer queue. |
| `content-creation/own-style.md` | The house style distilled from all references. |
| `VIDEOS-INDEX.md` | Index of every video project: status, duration, voice, style note. |
| `SKILLS-INDEX.md` | Index of skills and when to use each. |

## Pipeline at a glance

1. **Research.** Verify every fact against a primary or official source.
   Unverified means labelled "reportedly" or dropped. Never invent a number.
2. **Gate A, script approval.** The script comes from Abhiram's own thought.
   Short, just what the video targets. He marks changes, the script is
   redone from his feedback. Nothing is built before he approves the exact
   script.
3. **Gate B, storyboard approval.** Storyboard plus visuals approved before
   the build. Every beat names its one visual and its evidence.
4. **Build.** Use the approved episode's pinned HyperFrames or Remotion project. Hypit for reference
   ingest and code-rendered template builds. Kokoro af_heart voice.
   Word timings from faster-whisper. Final mix -14 LUFS, true peak below
   -1.0 dBTP.
5. **QA gate.** Transcript against the locked script, black and frozen
   frame checks, sync frame checks, loudness. At most 2 fix loops after the
   full render, then deliver with remaining issues listed.
6. **Publish pack.** Caption, hashtags, pinned sources comment, thumbnail.
   Nothing is scheduled or published without his go.
7. **Release cadence for The Wrapper Economy.** The existing daily queue ends
   1 December 2026. From 2 December, plan three hook-test or trailer Shorts
   per week and one proof-qualified film every 10–14 days. Use the main
   account's release slots and Abhiram's approval for the exact package.

The full version, with commands, file layout, and every locked rule, is in
`AGENT-GUIDE.md`.

## Setup (free tools only)

- **Node.js v24** and **pnpm** (verified in this operation: Node v24.22.1,
  pnpm 10.33.4, npm 10.9.4). npm global installs land in
  `~/.npm-global/bin`, which is not on the default PATH. Export
  `PATH="$HOME/.npm-global/bin:$PATH"` before invoking global CLIs.
- **Remotion 4.0.541 + GSAP**, the renderer for published videos. Run
  `pnpm install` inside each `06-remotion/` project before rendering;
  `node_modules/` is gitignored and not in the repo.
- **Kokoro TTS, voice af_heart**, the working voice. Local, free,
  `~/kokoroenv` with kokoro_onnx. Chatterbox was deleted on 2026-11-17 on
  Abhiram's order. Do not reinstall it.
- **faster-whisper** for word timings, in `~/whispenv` (tiny model for
  voice notes, small model for video word timings, `word_timestamps=True`).
  If model download fails, unset the malformed proxy vars:
  `env -u no_proxy -u NO_PROXY -u NODE_USE_ENV_PROXY HF_HUB_DISABLE_XET=1`.
- **ffmpeg 8.1.2 + ffprobe** on PATH, for loudness, frame checks, and
  contact sheets.
- **Hypit 0.3.2** (`npm install --global @hypit/hypit@0.3.2`), code-rendered
  mode only. No HypiHub, no signup, no paid generation.
- **Chrome headless shell**, manually installed at
  `~/.remotion/chrome-headless-shell/`. Remotion's own downloader stalls
  in this sandbox.
- **TMPDIR:** set `TMPDIR=$HOME/workspace/.hyperframes-tmp` on every render.
  `/tmp` is full.
- **Buffer** (free plan) for scheduling. No paid scheduler is required.
  SocialPilot is the recorded pick for the future studio only, and it is a
  paid tool, so it is not part of this setup. See `styles/studio.md`.

## The rules that never bend

- Zero budget. Free and open-source tools only.
- No em dashes in any text the audience sees. Use commas, full stops, or
  restructure the sentence.
- Scripts come from Abhiram's thoughts, never invented.
- Approval before scheduling everything: topic, exact text, visual.
- Evidence on screen at the exact moment the claim is spoken.
- One locked caption system everywhere. Static minimal backgrounds only.
- Hold the reveal: no hero, wordmark, name, or answer in frame 1.
- No brand name inside any video.
- Delivered videos are not rebuilt for minor feedback. Feedback becomes a
  rule for future videos, unless the storyboard is completely wrong.

## Status notes

- The Instagram queue runs at 19:00 IST daily via Buffer. The 365-day
  challenge (365 videos in 365 days) started Tue Nov 10, 2026.
- The Sakhi channel and the studio are planned, not yet running. Their
  profiles say so plainly, with the decisions still open.
