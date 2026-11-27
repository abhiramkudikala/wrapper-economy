# Build brief: The leaderboard is branding (kayn.-style video)
# Project: ~/workspace/content-creation/videos/leaderboard-is-branding/
# Status: APPROVED by Abhiram 02:01 IST Nov 14. Build it at ~30 seconds.

## What this is
A ~30s kinetic-typography video in the kayn. v13 editing style, on a new topic:
AI benchmarks as a status contest. Same skeleton as the v13 reel (secret, thesis,
proof, counter, close), all-new words and facts. This is the first original-content
build on the Hypit pipeline: reference ingest proved the style, this proves it
carries new content.

## Script and claims
- Script (Gate A draft): 01-script/spoken.txt + 01-script/gate-a-script.md
  (~66 words, 5 beats, ~20-25s). DO NOT build until Abhiram approves the script.
- Claims: 02-claims/claims.json (C1-C4 confirmed, C5 is the opinion close).

## Assets
- 03-assets/aa-intelligence-index-v501-source.jpg: the AA v5.0.1 chart (source
  reference only). Do NOT show the full chart in the video: too dense for a
  720-wide frame. Rebuild the top bars as a clean code component (Fable 65,
  Carbon 60, Opus 59, Hydrogen 54 with the green arrow, as in the source).
- No AI-generated images. Zero budget: no paid generation, no HypiHub, no signup.

## Build (on approval)
- Renderer: Hypit, code-rendered mode, $0, using the v13 v3 template (text band,
  slide-in stills, starburst wipe, end card) and the authoring rules in
  ~/workspace/custom-skills/hypit/SKILL.md (measure text with the real font,
  never share one frame between overlapping flows, settle = 15f slide + fade).
- Format: 9:16, 720x1280, 30fps for this test (matches the v13 test; 1080p is a
  separate step Abhiram has not picked yet).
- Voice: locked Chatterbox default. NOTE: Chatterbox needs ~4.5 GB free memory
  and this box usually has ~550 MB-1 GB free, so the VO render waits on a quiet
  window. Do NOT silently fall back to another voice; if memory blocks it, report
  it and wait for his pick (Kokoro af_heart is the named fallback only with his
  explicit go). Alternative: render the video silent first and add VO when memory
  allows, but only if he agrees to that order.
- Loudness: -14 LUFS, true peak under -1.0 dBTP (two-pass loudnorm, as in v3).

## QA (mandatory, before showing him)
Frame-by-frame at t=1, 3, 7, 10, 13, 18 against this brief: no mid-word breaks;
every image settled, sharp, fully in frame; starburst crisp; end card inside
margins; numbers 65/60/54/63.9/57.0 all readable and correct. Do not deliver a
render that fails any of these.

## Related work (parked)
- v13 v4 polish (serif wordmark + two-size text) is PARKED while this video is
  the priority. It stays on the list; do not drop it.
