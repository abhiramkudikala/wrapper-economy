# STORYBOARD — GPU in 3D: how a GPU really works

Status: APPROVED as drafted by Abhiram, 21 Nov 16:47. Anchor locked: RTX 4090. Build complete 21 Nov 17:56.
Anchor GPU: RTX 4090 (locked 21 Nov 16:46).
Voice: Kokoro af_heart (Chatterbox reinstall cancelled 21 Nov 16:48). Visuals: Blender 3D, camera moves per scene. Target ~75–90s, 8 scenes.

## Fact status (21 Nov)

- Verified this morning (CUDA video claims ledger): warp = 32 threads, SIMT; max 1,024 threads/block; CUDA introduced 2006; memory hierarchy (registers / shared / global); host copies data, launches kernel, waits; divergence rule.
- Verified 21 Nov (NVIDIA Blackwell whitepaper + multiple spec sources): RTX 4090 = 128 SMs, 128 CUDA cores per SM, 16,384 total, 24 GB GDDR6X, 384-bit, 76.3 billion transistors, boost 2.52 GHz.
- CAUTION: CUDA cores are FP32 arithmetic lanes, NOT 16,384 independent CPU-like processors. The script must call them lanes/workers, never mini-CPUs. The "16 vs 16,384" hook is a useful contrast, not a like-for-like count.
- To check before Gate A: scene 6 shelf sizes (register file / shared memory per SM, GDDR6X bandwidth).

## Scenes

### 1. HOOK — The die
- 3D object: GPU die, green silicon square with gold contacts, fills the frame.
- Camera: slow push-in, wide to close.
- VO draft: "Your CPU has 16 cores. This chip has 16,384 lanes that do math."
- On-screen: "16 vs 16,384"
- Fact: verified (RTX 4090).

### 2. THE PARADOX — One genius vs an army
- 3D object: one large CPU core beside a grid of tiny GPU lanes.
- Camera: dolly across the grid.
- VO draft: "A CPU core can do anything. A GPU lane does one thing, thousands of times at once."
- On-screen: none (the grid is the visual).

### 3. THE SM — The army's unit
- 3D object: one SM block, opens up to show 128 cores inside.
- Camera: push in, then slow orbit around the open block.
- VO draft: "The chip is split into 128 blocks. Each one runs the same order at the same time."
- On-screen: "128 blocks × 128 lanes = 16,384"
- Fact: verified (128 SMs × 128 cores).

### 4. THE WARP — 32 in lockstep
- 3D object: 32 small cubes light up in step, one row.
- Camera: tracking shot along the row.
- VO draft: "Inside each block, threads march in groups of 32. One instruction, 32 workers, same step. That is a warp."
- On-screen: "WARP = 32"
- Fact: verified (warp = 32, SIMT).

### 5. THE WAIT — Divergence
- 3D object: one cube steps out of line, the row waits, red WAITING stamp.
- Camera: hold, then push in on the straggler.
- VO draft: "If one thread takes a different path, all 32 wait. The army moves at the speed of its slowest member."
- On-screen: red "WAITING" stamp.
- Fact: verified (divergence rule).

### 6. MEMORY — The shelves
- 3D object: three shelves. Registers on the core, shared memory inside the block, GDDR chips off the die.
- Camera: crane up, pull back revealing the layers.
- VO draft: "Data lives on shelves. The closest is fastest and smallest. The far shelf holds everything, and it is slow."
- On-screen: "REGISTERS / SHARED / GDDR6X"
- Fact: hierarchy verified; shelf sizes to check.

### 7. THE PAYOFF — Why AI runs on this
- 3D object: numbers flowing through lit cores, an image forming.
- Camera: wide pull-back, the whole die lit.
- VO draft: "AI is the same math, again and again, on different data. That is exactly what this army was built for."
- On-screen: none.
- Flag: interpretive framing (same line as the CUDA video).

### 8. CLOSER — The question
- 3D object: the die, pull back to black.
- Camera: slow pull-back.
- VO draft: "16,384 lanes. One order at a time. What would you point them at?"
- On-screen: none.

## How to mark it up

Reply keep / change / cut per scene, or send a voice note with the changes. Open questions:
- Scene 6: keep the shelf sizes out until checked, or cut the numbers entirely?
- Scene 5: keep the red WAITING stamp?
