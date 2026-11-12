# Content operation — full structure map
Owner: Abhiram. Updated: 2026-11-09 ~20:50 IST. Everything below is verified from disk today.

Root: `~/workspace/content-creation/` (videos are 5.5 GB, references 334 MB).

## 1. Reference videos he sent — `references/`
- **33 MP4 files**: reels v1–v30 (v1–v6 under `v1-…mp4` … `v6-…mp4` names, v7–v30 as `reel-<id>.mp4`) + 3 @she.explained files (she-1/2/3: DfBquCSh9cH, De8N852Bo3E, DfIFjTYsiCE). No Saveo/Sakhi MP4 lives here — Saveo's other episodes were never downloaded.
- **Links:** `references/LINKS.md` (every reference link, v1–v30) — the links are the permanent collection; files can be deleted on his go.
- **Index:** `references/README.md` (what each reel is, niche, status).
- **Breakdowns:** `videos/ref-batch-2026-11-08/breakdowns/` (34 entries: v1–v30, plus 3 profile breakdowns — femalebrief, saveo-house, she-explained — plus a second v23 entry) + `videos/ref-batch-2026-11-08/own-style.md` (the house style distilled from all 30).
- **Style by niche:** `references/STYLE-SKILLS.md` (10 niches, flagship reference per niche).
- **Fetch:** `references/fetch-reel.sh <url>` (yt-dlp, one at a time, ~60s pause — Instagram rate-limits).
- **Storage rule (his order):** after a reference is fully reverse-engineered AND its strength is folded into the style, DELETE the MP4 on his go only. Links + breakdowns stay forever.

## 2. Skills in use — `~/workspace/custom-skills/` (57 total)
Video stack (the ones that make videos):
- `video-pipeline` (orchestrator) · `raw-to-script` · `claim-verifier` · `asset-hunter` · `video-design-system` · `storyboard-builder` · `hyperframes-build` · `video-qa-gate` · `reference-style-extractor` · `remotion` · `remotion-extras`
- Adapted 2026-11-09: `pixelfx` · `shader-skills` · `animated-shorts` · `cinematic-director` · `drama-skills` · `elevenlabs-skills` · `claude-ai-music-skills`
- By genre: `explainer-video` (concepts) · `cinecode` (films) · `local-short-video` (reels) · `anatomy` (AI-concept machines) · `womens-health-explainer` (Sakhi channel)
- Instagram (13): `local-ig-*` — reel, viral, caption, human, plan, profile, story, carousel, comment, reply, dm, audit, repurpose.
- Content/ops: `local-content-writing` · `local-viral-hooks` · `local-caption-writer` · `local-content-calendar` · `local-content-strategy` · `local-cross-platform-repurposing` · `local-scheduling-and-queue` · `local-frontend-design` · `local-theme-factory` · `local-ui-ux-pro-max`
- System skills live in `/opt/muse/skills/` (read-only). Full inventory (114 skills, 82 connectors): `~/workspace/your_files/capabilities-inventory.md`.

## 3. Videos made — `videos/` (13 finished, ~14 min 14 s + harness = 14 videos total)
One folder per video, same layout every time:
```
videos/<slug>/
  project.json  00-raw/  01-script/  02-claims/  03-assets/  04-design/
  05-storyboard/  06-build/ (or 06-remotion/)  07-qa/  out/ (final.mp4, final-light.mp4, thumbnail.png, publish-pack.md)
```
Exception: deepseek-architecture's `out/` is empty — its v2 final lives at `06-remotion/out/final-v2-light.mp4`; terafab's `out/` also holds an extra `final-prenorm.mp4`.

Finished: midterms-ai-race · ecosystem-bottleneck · amazon-no-frontend-lab · china-power-space · us-pause-china-agi · labs-election-spending · terafab-pipeline (v1+v2) · deepseek-architecture (v2) · meta-astryx · rsi-recursive-self-improvement · apple-siri-agent · nvidia-huang-affair · coding-agent-harnesses. AI-race v2 lives in `assets/2026-11-07-ai-race-chinese-models/`.
- **Queue + status:** `videos/IDEAS-BANK.md` (the LIVE bank, #1–#16). Next: #14 dead internet theory → #15 dot-com bubble → #16 AI bubble.
- **Feedback:** `videos/FEEDBACK-LOG.md` (single consolidated log — every feedback, the rule it became, where it's written).
- **Shared build pieces:** `videos/shared-components/` (Pixelfx/Shader components, VFX proof frame).
- **Parked:** `videos/series-01/` + `videos/one-wrong-tap/` (series pilot, dropped on his order) · `videos/sakhi-cycle-series/` (Sakhi channel, other thread) · `videos/skill-adaptation/` (Dumble/Florence adaptation log + scraper tests).

## 4. Other folders at the root
- `README.md` — the standing content brief (brand, pillars, voice). `WORKFLOW.md` — his operating doctrine (thought → short confirm → research → story → validate → creative → build).
- `meme-page/` — meme template v1 + v2 (Canva links), 12 Pinterest references, `MEME-PAGE-IDEA.md`. Example post wordings still unconfirmed.
- `dm-automation/` — `manychat-comment-to-dm.md` (ManyChat = the plug-in; free = 25 contacts/mo; needs Business/Creator + his connect).
- `instagram/` — voice profile; `voice.md` at root.
- `calendar/` — content calendar, weekly plan, pilot plan (Sept–Oct era, parked pipeline).
- `research/` + `briefs/` — strategy docs from Sept–Oct (creator styles, playbooks, account audit).
- `drafts/` — old Sept–Oct post drafts (parked pipeline, kept for history).
- `automation/` + `platforms/` — daily-posting plan, platform notes (parked).
- `sakhi-channel/` — Sakhi brand-channel material (other thread).
- `assets/` — AI-race video + shared media.
- `ideas-bank.md` (root) — OLD post-ideas bank generated 2026-10-02, NOT live. The live video bank is `videos/IDEAS-BANK.md`. Kept for history, do not confuse the two.

## 5. Where feedback lives (single source of truth)
`videos/FEEDBACK-LOG.md` indexes everything. Originals: per-video `07-qa/qa-report.md` and `08-feedback/` folders, `~/MEMORY.md` permanent rules, `~/memory/2026-11-09.md` daily notes. Rule: feedback is a NOTE for future videos — delivered videos are NOT rebuilt for minor feedback; a rebuild happens only if the storyboard is completely wrong (his order, upload-73).
