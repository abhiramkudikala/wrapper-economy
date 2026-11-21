# Voice script — GPU in 3D: how a GPU really works

Voice: Kokoro af_heart (Chatterbox install cancelled by Abhiram 21 Nov — see STORYBOARD.md). Render sentence by sentence; do NOT render until the test stills are approved, so a scene cut does not waste a render.

| Scene | VO line (approved storyboard wording) |
|---|---|
| 1 — Hook | Your CPU has 16 cores. This chip has 16,384 lanes that do math. |
| 2 — Paradox | A CPU core can do anything. A GPU lane does one thing, thousands of times at once. |
| 3 — SM | The chip is split into 128 blocks. Each one runs the same order at the same time. |
| 4 — Warp | Inside each block, threads march in groups of 32. One instruction, 32 workers, same step. That is a warp. |
| 5 — Wait | If one thread takes a different path, all 32 wait. The army moves at the speed of its slowest member. |
| 6 — Memory | Data lives on shelves. The closest is fastest and smallest. The far shelf holds everything, and it is slow. |
| 7 — Payoff | AI is the same math, again and again, on different data. That is exactly what this army was built for. |
| 8 — Closer | 16,384 lanes. One order at a time. What would you point them at? |

Target total: ~75–90s. On-screen caption numbers (16 vs 16,384; 128 × 128; WARP = 32) are added in the Remotion assembly step, not in the voice.
