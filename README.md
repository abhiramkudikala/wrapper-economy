# The Wrapper Economy — Content Operation Export

This is the full working copy of Abhiram's AI content operation ("The Wrapper Economy"),
exported from Muse's workspace so it can be run independently in VS Code with
OpenCode (or any coding agent) if Muse is unavailable or its system is rebuilt.

**Brand:** The Wrapper Economy — AI, explained from underneath. The models, the chips,
the money. One video a day, plus fast-update carousels, LinkedIn daily, and a
weekly YouTube documentary.

**Accounts:** Instagram @thewrapper.economy · X AbhiAbhyyy559 · LinkedIn Abhiram Kudikala

---

## How to use this with OpenCode (VS Code)

1. Clone this repo and open the folder in VS Code.
2. Install the OpenCode extension (or run `opencode` in the terminal).
3. Point OpenCode at the rules first. Tell it:
   - "Read `content-creation/README.md` for the operation brief and writing doctrine."
   - "Read the skill files in `custom-skills/` before doing any content work."
   - "Follow the permanent rules in `content-creation/WORKFLOW.md` and the Gate A / Gate B process."
4. For a new video, OpenCode should: pick the skill first (`video-pipeline` for news/tech,
   `explainer-video` for concepts, `cinecode` for long YouTube, `local-short-video` for reels),
   then research from primary sources, write the script for Gate A approval, build the
   visual track, render the voiceover, mix to -14 LUFS, and run the QA gate.
5. For a fast-update carousel, OpenCode should: use the UPDATES template in
   `content-creation/carousels/templates/updates/` (Python + HTML/CSS + Playwright Firefox),
   fill `post.json`, render the slides, and deliver the caption.

**Do not skip the rules.** The skills carry the permanent rules: no em dashes in any
audience-visible text, Gate A script approval before any build, real media first with
credit, sources on screen for leak videos, one locked caption system, hide counts on
every Instagram post, and zero budget (free and open-source tools only).

---

## What is in this export

| Folder | What it is |
|---|---|
| `content-creation/README.md` | The operation brief: 13 pillars, 5 core questions, writing doctrine, voice, zero budget, hardware limits. Start here. |
| `content-creation/WORKFLOW.md` | The build pipeline: script, verify, Gate A, assets, design, storyboard, Gate B, build, QA. |
| `content-creation/STRUCTURE.md` | How the content-creation folder is organised. |
| `content-creation/videos/` | One folder per video: `00-raw/` (research), `01-script/` (Gate A script), `02-claims/` (verified claims), `03-assets/` (real media + manifest), `06-remotion/` (Remotion source), `07-qa/` (QA reports). The finished `final.mp4` files are NOT included (too large); they are rebuilt from the source here. |
| `content-creation/carousels/` | Carousel templates (`templates/updates/`, `templates/explainer/`, `templates/roundup/`) and built carousels. UPDATES is the approved template. |
| `content-creation/linkedin/` | The Tharun Naik style guide and the 10-day queue (text-only; media rule: exact image only). |
| `content-creation/references/` | Breakdown reports for the 50 reference reels that taught the style. The reference video files are NOT included; each report lists the source URL to re-download. |
| `content-creation/buffer-queue/` | The Instagram Buffer queue (19:00 IST daily). |
| `content-creation/content-calendar/` | The weekly content calendar image and mapping. |
| `content-creation/brand/` | Brand assets (profile picture, logo). |
| `content-creation/voice-test/` | Voice comparison work (Chatterbox default is the locked voice; Kokoro af_heart is the fallback). |
| `custom-skills/` | The playbooks. Read the SKILL.md of the skill you need before starting that kind of work. |

## Key skills (in `custom-skills/`)

| Skill | Use it for |
|---|---|
| `local-content-writing` | Every draft: hooks, pacing, platform-native formats, Abhiram's voice. |
| `local-viral-hooks` | Opening lines that earn the next beat. |
| `local-caption-writer` | Captions for Instagram, LinkedIn, X. |
| `local-short-video` | Short-form reel scripts and the production pipeline. |
| `video-pipeline` | News/tech story videos (photos + evidence). |
| `explainer-video` | Concept explainers (flat-vector, diagram-first). |
| `cinecode` | Long-form documentary / YouTube (10+ min). |
| `video-design-system` | The design system: fonts, colours, caption grammar, watermark, loudness. |
| `video-qa-gate` | The QA gate every finished video must pass. |
| `local-content-calendar` | The posting rhythm and weekly rotation. |
| `local-cross-platform-repurposing` | One idea, many platform-native posts. |
| `local-scheduling-and-queue` | Buffer scheduling (X + LinkedIn; Instagram via native scheduler or cron). |
| `womens-health-explainer` | The Sakhi brand channel (women's health). |
| `storyboard-builder`, `raw-to-script` | Script and storyboard craft. |

---

## What was left out (and how to get it back)

- **Finished videos (`final.mp4`) and voiceover audio.** Too large for git. They are rebuilt
  from the source in each video folder (Remotion + Chatterbox/Kokoro). The 26 canonical
  videos were delivered to Abhiram as attachments on 2026-11-11.
- **Reference reel video files.** Re-download from the Instagram URLs in each breakdown report.
- **Large QA frame dumps, stills, and render intermediates.** Regenerated by the QA scripts.
- **High-resolution source images over 2 MB.** The manifests in each video folder list the
  source URL and licence for every image, so they can be re-downloaded.
- **API keys, passwords, and credentials.** Never in this repo. Buffer, Instagram, and Canva
  are connected through Muse's secure vault; in OpenCode, set them up the same way (never
  paste a key into a file or chat).

---

## Permanent rules (the short list — the skills have the full text)

1. **No em dashes** in any text the audience sees. Use commas or full stops.
2. **Gate A:** script first, from Abhiram's thoughts. Nothing built before he approves the script.
3. **Gate B:** storyboard and visuals approved before the full build.
4. **Real media first, with credit.** Generate an image only as the last resort.
5. **Leak videos show the source on screen** (outlet + date, leaker handle) at the moment of the claim.
6. **One locked caption system** everywhere. Do not redesign it.
7. **Hide counts** on every Instagram post (share count via connector; like/view counts in the app).
8. **Zero budget.** Free and open-source tools only. No paid APIs or subscriptions.
9. **Fast updates are carousels, not reels.** Facts and media from the official announcement.
10. **Approval before scheduling anything.** Topic, exact text, and visual all need his go-ahead.
11. **Never present an assistant draft as his words.** Label assistant drafts clearly.
12. **Benchmarks come from Artificial Analysis** (artificialanalysis.ai, X @ArtificialAnlys).
13. **Best-of posts cover four cuts:** best quality, best cheap, best closed source, best open source.

---

## Export info

- Exported: 2026-11-13 from Muse's workspace (`~/workspace/content-creation/` + `~/workspace/custom-skills/`).
- Size: ~318 MB, 3,497 files. The full operation on disk is ~11 GB; the rest is finished
  videos and render intermediates, excluded per the list above.
- This export is a snapshot. The live operation continues in Muse; keep this repo in sync
  when the rules or skills change.
