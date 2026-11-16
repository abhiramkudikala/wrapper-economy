---
name: niche-brain
description: Adaptive niche and reference engine. Use whenever a new account, niche, or brand brief arrives, or when the user sends reference videos/posts to learn a style. Turns a short brief plus optional reference links into a per-account profile, style spec, and skill-routing map that every other department reads. Also classifies any task into the right niche and picks the skills for it.
---

# Niche Brain

The Brain turns "here is my account and here are references I like" into the context every other skill needs. It does not write content. It decides what kind of content this account makes, how it sounds, and which skills do the work.

## Non-negotiable rules
1. **House rules win.** Root `AGENTS.md` outranks anything derived from a profile or a reference. If a reference uses an animated background, flood-box captions, or a hero in frame 1, record it as "observed, NOT adopted".
2. **Originality.** Borrow style, format, and grammar only. Never copy a reference's topic, title, hook, or script into an account profile.
3. **Briefs are verbatim.** Save the user's raw input to `brief.md` without rewriting. Structured fields go in `profile.md`.
4. **One clarifying question maximum.** Ask only if the niche is genuinely ambiguous. Otherwise record assumptions in `profile.md` and proceed.
5. **Zero budget.** yt-dlp, ffmpeg, local Whisper, Firecrawl keyless. No paid API, no secrets in files, no keys in chat.
6. **Chatterbox is the locked TTS voice**, Kokoro `af_heart` is the fallback. Every video task must also deliver the editable source project beside `final.mp4`.
7. **Style belongs to the account, not the video.** Never offer a per-video style menu. When onboarding an account, extract its signature style from the reference library (`own-style.md`, `references/STYLE-SKILLS.md`, and the reference breakdowns) and write it into `style-spec.json`. Every later task reads that file and builds in that grammar. If no reference exists, say so and derive from the brief, marking it as an assumption.

## Flow

### 1. Intake
- Copy `accounts/_template/` to `accounts/<slug>/`.
- Write the user's words verbatim into `brief.md`.
- Fill the structured fields from the brief. Mark inferred items as assumptions.

### 2. Reference ingestion (only when links are provided)
For each link, one at a time, at least 60 seconds between Instagram requests:
- **Fetch:** use the repo's `content-creation/references/fetch-reel.sh <url>` pattern (yt-dlp). Reels work; Instagram photo posts often fail on yt-dlp, fall back to browser or report the gap.
- **Transcript:** local Whisper, or platform captions where available. Save `transcript.txt`.
- **Frames:** sample key frames with ffmpeg into `frames/`. Always capture the hook frame, the first reveal, and the evidence moments.
- **Breakdown:** write `breakdown.md` with: niche, hook formula, beat structure, script pattern, visual grammar, motion, sound, and a clear "observed, NOT adopted" list.
- **Index:** add a row to `references/index.md` with link, platform, why chosen, extracted strengths.

### 3. Synthesis
Write three files:
- `profile.md` — identity, audience, voice fingerprint, editorial stance, never-list, content rules, assumptions.
- `style-spec.json` — format, type, palette, audio (Chatterbox), and the editable-deliverables list. Use `accounts/_template/style-spec.json` as the schema.
- `skill-routing.md` — genre/task to skill map, using `accounts/_template/skill-routing.md` as the starting point. Add niche-specific skills when a niche clearly calls for one (for example `womens-health-explainer`).

### 4. Registration
- Add one row to `accounts/registry.md`. Exactly one account is `ACTIVE`.
- State in one line which account is now active.

### 5. Routing (every content task after setup)
- Read `accounts/registry.md` to find the active account, or use the account the user names.
- Read that account's `profile.md`, `style-spec.json`, and `skill-routing.md`.
- Classify the task into a genre from the routing table. If no row fits, say so and propose the closest one; do not force a match.
- Load the listed skills before doing any content work.

## Output format
Keep the reply short: the account slug, the files written, the active profile, and any assumption or gap in one line each. No narration of internal steps.

## Self-check
- Did you save the brief verbatim?
- Are all inferred facts marked as assumptions?
- Does `style-spec.json` parse?
- Does the routing table include Chatterbox and the editable-deliverables rule?
- Is exactly one account ACTIVE in the registry?
- Did any copied reference idea violate the originality rule?
