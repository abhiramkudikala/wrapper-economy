# Daily video posting automation — plan (DRAFT, 2026-11-07)

Goal (Abhiram, voice note 2026-11-07): post a video every single day on the video-first
platforms, plus text posts on the text-based platforms (LinkedIn / X).

## Pipeline (one video per day)
1. Topic — from his reaction to a raw topic, or tier-1 radar. (Standing rule: no draft
   until he reacts to a raw topic with his own thought.)
2. Script — proper 30s or 60s script, dedicated script-writing step. Saved under
   `assets/<date>-<slug>/script-draft-vX.md`.
3. **Script approval — his, before any build.**
4. Style — rea-video breakdown of the reference ad if one exists; apply its
   typography / B-roll / pacing rules. (`~/workspace/custom-skills/rea-video/`)
5. Build — HyperFrames (9:16, captions one short line at a time, white bold on dark
   pill; real logos/media first, credited).
6. Voice — human-sounding TTS. PENDING PICK (ElevenLabs $6/mo recommended,
   Cartesia $5/mo fallback, Chatterbox Nano $0 local). Kokoro af_heart REJECTED as robotic.
7. **Visual approval — his, before anything is queued or posted.**
8. Publish / queue — per platform below.

## Platform matrix
| Platform | Automation can do | Stays manual |
|---|---|---|
| Instagram Reels | Prepare MP4 + caption + hashtags, hand him the file | UPLOAD — standing rule: Instagram uploads are Abhiram's own, never queued, unless he explicitly overrides |
| YouTube Shorts | TBD — verify upload route (Buffer supports Shorts scheduling; confirm) | — |
| TikTok | TBD — verify upload route (Buffer supports TikTok; confirm) | — |
| X + LinkedIn (text) | Queue via Buffer (existing setup), after his approval | — |

## Standing gates (do not weaken)
- Approval before scheduling EVERYTHING (breaking-news exception revoked 2026-09-29).
- Media mandatory on every post; he approves the visual before it is attached/queued.
- No text-only posts; no paid promos; no private-DM material in posts.
- Script-first: no build without an approved script.

## Open decisions (need Abhiram)
1. Which video platforms: Instagram Reels only, or + YouTube Shorts + TikTok?
2. Instagram override? Keep uploads manual (current rule) or allow auto-posting?
3. Voice model pick (ElevenLabs / Cartesia / Chatterbox).
4. Daily video slot time (text posts already run 9 AM flagship + 8 PM signal).
5. TeraFab Beat 4 fixed line — his word on the proposed fix, then build.
