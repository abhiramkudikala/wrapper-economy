# Apple Harbor — Storyboard (DRAFT)

**Gate A:** approved 2026-11-11 21:25 IST ("Go for it"). Hook H1 confirmed.
**Script:** 207 words (em dashes excluded). Draft timing at 3.0 wps = ~69s VO + 1.4s end hold = **~70.4s total**. Timings are DRAFT — re-time to real whisper word timestamps after the Chatterbox VO lands.
**Accent:** Apple blue #0A84FF (Thunderbolt / Apple). Stage: dark #0B0D10, white flip at S06 (~46%, the pattern interrupt).
**Watermark:** @thewrapper.economy, bottom-right, every frame.
**Captions:** locked system — Inter 800 word-synced, max 2 lines, active word BOLD + restrained selection-style box (accent blue outline + corner dots). No yellow flood box.
**Leak rule (his order):** sources shown on screen at the moment each claim is made — outlet name + date, leaker handle @aaronp613. This is a deliberate exception to the no-source-text rule; for a leak, the source IS the credibility.
**Hold the reveal:** frame 1 has NO Mac photo, NO "Harbor" name, NO wordmark. The hero (Mac photo + "HARBOR" name) gets its reveal in S02.
**No Wrapper Economy brand name in the video. Static solid backgrounds only. Every display lands exactly on its VO word, never before.**

## Shots

| Shot | Time (draft) | VO (exact) | Visual | On-screen text | Source on screen |
|---|---|---|---|---|---|
| S01 HOOK | 0.0–4.7 | "Your Mac is about to become an AI server. And Apple hasn't announced it." | Dark stage. Kinetic text pops word by word. A faint server-rack silhouette in shadow (not a Mac, not a product). No hero. | YOUR MAC IS ABOUT TO BECOME AN AI SERVER / AND APPLE HASN'T ANNOUNCED IT | LEAK · @aaronp613 · 10 NOV 2026 (lands on "announced") |
| S02 REVEAL | 4.7–11.0 | "It's called Harbor — leaked this week. An app that turns your Mac into a private AI inference server." | HERO REVEAL. Real Mac Studio press photo appears (push-in). Big name HARBOR lands on "Harbor". | HARBOR / LEAKED THIS WEEK | 9TO5MAC · 10 NOV 2026 |
| S03 PRIVACY | 11.0–14.7 | "Your data never leaves your hardware. Nothing reaches the cloud." | Diagram: Mac with a lock, data dots staying inside; a cloud icon with a red X. | YOUR DATA NEVER LEAVES YOUR HARDWARE / NOTHING REACHES THE CLOUD | LEAKED COPY · 9TO5MAC |
| S04 CLUSTERING | 14.7–21.4 | "And if one Mac isn't enough, you plug in another over Thunderbolt 5, and they pool their memory into one machine." | Diagram: two Macs joined by a Thunderbolt cable, memory bars merging into one big pooled bar. Big number 80 Gbps. | POOL THEIR MEMORY / 80 Gbps | LEAKED COPY · INTEL TB5 BRIEF |
| S05 UNIFIED MEMORY | 21.4–32.4 | "Here's why the Mac is accidentally the best box for this. A normal PC gives its graphics card a small slice of memory. A Mac shares one pool." | Comparison diagram, drawn to scale: PC (small GPU VRAM slice + separate RAM) vs Mac (one shared pool, all of it for the model). | SMALL SLICE vs ONE POOL | — |
| S06 BANDWIDTH | 32.4–43.4 | "A Mac Studio with 512 gigabytes gives all of it to the model. And AI doesn't care about raw speed — it cares about memory bandwidth. Every single token means reading the entire model. So bandwidth is everything." | WHITE stage (pattern interrupt). Big count-up numbers: 512 GB, then 1.2 TB/s. Diagram: one token reading the whole model. | 512 GB / 1.2 TB/s / EVERY TOKEN READS THE WHOLE MODEL | — |
| S07 ALREADY EXISTS | 43.4–55.7 | "But here's the part Apple won't tell you. This already exists. Free. A tool called Exo already clusters Macs. Ollama already runs local models. Harbor's only trick is making it easy — no command line, no config." | Evidence cards: Exo, Ollama, LM Studio logos + FREE tag. "NO COMMAND LINE, NO CONFIG" as the punch. | EXO / OLLAMA / LM STUDIO / FREE / NO COMMAND LINE, NO CONFIG | — |
| S08 CLARIS CAVEAT | 55.7–63.4 | "And one more thing. Apple announced nothing. This is a leak, sitting under Claris — their business subsidiary. It might never reach you." | Claris logo card. Big "LEAK" tag. "APPLE ANNOUNCED NOTHING" + "MAY NEVER REACH YOU". | LEAK / APPLE ANNOUNCED NOTHING / MAY NEVER REACH YOU | MACRUMORS / APPLEINSIDER · 10 NOV 2026 |
| S09 CLOSER | 63.4–70.4 | "So the real question isn't whether your Mac can be an AI server. It's whether Apple will let you have it." | Dark stage, Mac photo again (echoes the hook). Closing question as kinetic text. Loop-friendly last frame. | WILL APPLE LET YOU HAVE IT? | — |

## Notes

- **Continuity device:** the Mac photo returns (S02 reveal, S09 closer) and the source pill recurs on every leak claim. The video is ~70s, so the returning hero + recurring source pill carry continuity.
- **Transitions (vary, never the same twice in a row):** S01 none, S02 punch, S03 slide, S04 whip, S05 slide, S06 punch (white flip), S07 whip, S08 slide, S09 punch.
- **Camera movement in every shot:** slow push-in/drift on the photo/diagram layer, strictly monotonic scale stops.
- **Numbers on screen:** 80 Gbps (Thunderbolt 5 data, Intel confirmed; never 120 Gbps for AI), 512 GB (M5 Ultra unified memory), 1.2 TB/s (M5 Ultra bandwidth). All from the research brief, all REPORTED except the 80 Gbps figure (CONFIRMED by Intel).
- **What the video does NOT claim:** no release date, no price, no model list, no performance numbers, no "120 Gbps for AI", no MLX claim, no "replaces Ollama/Exo" claim. See research brief "What the video CANNOT claim".
- **Asset gaps (pending asset-hunter):** Mac Studio press photo, MacBook Pro photo, Exo/Ollama/LM Studio/Claris logos. If the Mac photo fails the 1600px gate, the S02 reveal and S09 closer fall back to the MacBook Pro photo; if both fail, flag at Gate B and do NOT substitute a drawn vector for the hero.
