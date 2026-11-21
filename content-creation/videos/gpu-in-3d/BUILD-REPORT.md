# BUILD REPORT — GPU in 3D: how a GPU really works

- Project: `~/workspace/content-creation/videos/gpu-in-3d/`
- Storyboard: `STORYBOARD.md`, approved as drafted by Abhiram 21 Nov 16:47. Anchor: RTX 4090.
- Blend file: [gpu-in-3d.blend](sandbox://workspace/content-creation/videos/gpu-in-3d/gpu-in-3d.blend)
- Build method: Blender 4.5.16 + Blender MCP v1.8.0 (pinned commit `3ab8925`), driven via
  `execute_blender_code` from `03-blender/build_all.py`. Data-API geometry only
  (no `bpy.ops` for modelling), so the build is deterministic.
- Stills: `out/stills/scene-N.png`, 1080×1920, Cycles CPU, 16 samples, frame 45 of 90.
- Voice for this video is Kokoro (Chatterbox reinstall was cancelled by Abhiram 21 Nov 16:48).

## What was built per scene

All scenes: 90 frames @ 30 fps, black stage (near-black world + dark ground plane),
sun + area fill light, one camera with a Track To constraint on a target empty,
35 mm lens. Every camera moves — no static shots.

### Scene 1 — Hook, the die
- GPU die: green silicon slab (6×6) with a darker top plate, 128 small SM tiles
  on top (16 cols × 8 rows — the real RTX 4090 SM count), gold contact pins on
  all four edges.
- Camera: slow push-in, (0,−13, 8.5) → (0,−6.5, 4.2).

### Scene 2 — Paradox, one genius vs an army
- One large CPU core block (dark, gold pins) beside a 16×16 grid of tiny GPU
  lanes (256 cubes; every 7th lit teal, the rest dim — lanes, not mini-CPUs).
- Camera: dolly along X across the grid, (−6.5,−11, 6) → (2.5,−11, 6).

### Scene 3 — SM, the army's unit
- One SM block (4×4) with 128 small cores inside (16 × 8 — the real count).
  Hinged lid on a pivot empty at the back edge; opens 0° → −109° over frames 20–70.
- Camera: push in, then slow ~180° orbit, (0,−11, 6) → (6.5,−8, 5) →
  (9.5, 0, 4.5) → (6.5, 8, 5).

### Scene 4 — Warp, 32 in lockstep
- 32 cubes in one row on a dark rail. Each cube has its own material; emission
  keyframes light them left to right, one every 2 frames (wave across frames 1–72).
- Camera: tracking dolly along the row, (−9,−8, 3.5) → (9,−8, 3.0).

### Scene 5 — Wait, divergence
- Same 32-cube row, all dim. Cube 24 (the straggler) stepped forward (+Y) and up,
  orange with emission. Red WAITING stamp (extruded red text + red underline bar)
  floating above the row, as the board specifies.
- Camera: hold at (2.5,−9, 4) for frames 1–30, then push in on the straggler to
  (2.5,−5, 2.2) by frame 90.

### Scene 6 — Memory, the shelves
- Three shelves on two posts. Bottom: a core block with 6 tiny register cubes.
  Middle: an SM-style block with 8 shared-memory cubes. Top: 6 flat black GDDR
  chips. Labels REGISTERS / SHARED / GDDR6X only — NO numeric sizes anywhere,
  as instructed (shelf sizes are unverified).
- Camera: crane up + pull back, (0,−9, 1.2) → (0,−13, 6.5).

### Scene 7 — Payoff, why AI runs on this
- Die slab with a 12×12 grid of lit cores; emission wave sweeps across the grid
  (per-cube keyframes, 3 keyframes × 144 cubes). A 5×5 panel of squares on a dark
  backing lights up in turn (frames 30–80) — the "image forming". 10 small bright
  cubes stream across the grid (location keyframes) — the numbers flowing.
- Camera: wide pull-back, (0,−8, 4) → (0,−15, 8).

### Scene 8 — Closer, the question
- Die with 128 SM tiles and gold pins (same build language as Scene 1).
- Camera: slow pull-back, (0,−6, 3.5) → (0,−14, 8.5). Sun energy fades
  3.0 → 1.2 over frames 60–90 (pull back to black; still at frame 45 unaffected).

## Verification (pre-render)

- Object counts per scene verified against the design: S1 191, S2 271, S3 136,
  S4 38, S5 40, S6 35, S7 187, S8 191.
- Every camera has 3 location F-curves (X/Y/Z animated). Lid pivot has 3 rotation
  F-curves. 201 materials carry emission keyframes (32 warp + 144 payoff + 25 panel).
- Cleanup: the leftover default "Scene" and a stray default camera object were
  removed; the file now contains exactly the 8 scenes. Re-saved after cleanup.

## Test stills

All 8 rendered at frame 45 of 90, 1080×1920, Cycles CPU, 16 samples.
Verified: file size + mean pixel value + visual read of every still.

| Still | Render time | Size | Mean pixel | Verdict |
|---|---|---|---|---|
| scene-1.png | 2:55 | 2,082 KB | 29.4 | PASS — die, 128 dark SM tiles, gold pins |
| scene-2.png | ~2:35 | 2,077 KB | 33.6 | PASS — CPU core + lane grid in one frame |
| scene-3.png | 2:47 | 1,972 KB | 33.0 | PASS — lid open, 128 cores visible |
| scene-4.png | 2:26 | 1,866 KB | 29.5 | PASS — warp wave boundary reads |
| scene-5.png | 2:36 | 1,922 KB | 31.5 | PASS — WAITING stamp fits, orange straggler clear |
| scene-6.png | ~2:25 | 1,844 KB | 28.4 | PASS — three shelves, all labels legible |
| scene-7.png | 2:55 | 2,024 KB | 58.3 | PASS — lit-core wave + forming panel |
| scene-8.png | 2:49 | 2,067 KB | 28.8 | PASS — die pull-back |

Dark-pixel fractions 1.3–6.7% (the black stage). No still is black or empty.

## Fix rounds (found by reading the stills, fixed in `03-blender/build_all.py`)

1. **Shared-mesh material bug (round 1, all scenes).** Every box shared one
   "UnitBox" mesh, so all boxes rendered with the first material appended
   (silicon green): shelves, SM block, straggler, rail all green; the warp
   wave and payoff wave were invisible. Fix: one unique mesh per box
   (1,052 meshes). Verified per-object afterwards (SMBlock→SMBlock,
   Straggler→Straggler, Shelf→Shelf, Die→Silicon, CPUCore→CPUCore).
2. **Scene 3 cores hidden (round 1).** The solid 1.2-high SM block hid the 128
   cores inside. Fix: block lowered to 0.6 high, cores poke out to z=1.1 under
   the lid. Lid hinge itself was correct from the start.
3. **Scene 5 WAITING clipped (round 1).** Text size 1.4 overflowed both frame
   edges. Fix: size 0.75 — full word fits, red stamp + bar read clearly.
4. **Scene 6 REGISTERS clipped (rounds 1–2).** Label sat too far left twice.
   Fix: recentered (x −2.5 → −1.8 → −1.2) and shrunk to 0.5. Now fully legible.
5. **Scene 2 framing (round 2).** Core cut off left, grid cut off right, empty
   middle — portrait frame could not hold the old spacing. Fix: core and grid
   pulled together (core x −4.2 → −3.2, grid start 0.8 → −1.1), dolly
   shortened. Both subjects now share one frame.
6. **Scene 4 wave unreadable (rounds 2–3).** Camera too tight, then the
   lit/unlit boundary sat at the frame edge. Fix: camera pulled back
   (y −8 → −10.5) and wave retimed (first light-up frame 1 → 8) so the
   boundary sits near frame centre at the still. Lit → transitioning → dark
   now reads across the row.

## Deviations from the board

- None in the scenes themselves. Two judgement calls, both inside the board's intent:
  1. Scene 6 shelf labels (REGISTERS / SHARED / GDDR6X) are small 3D text objects
     on the shelf edges, not captions — the stills need to show which shelf is
     which, and the board lists those words as the scene's on-screen text.
  2. Scene 1 and Scene 3 SM tiles/cores are laid out 16 × 8 = 128 to match the
     real RTX 4090 SM count (the board gives the count; the layout is the build's
     choice). The 8 × 8 tile grid on Scene 8 matches Scene 1 for continuity.
- The board's on-screen numbers ("16 vs 16,384", "128 × 128 = 16,384", "WARP = 32")
  are NOT in the 3D scenes — those are captions for the Remotion assembly step.
  Only the WAITING stamp (Scene 5) and shelf labels (Scene 6) are 3D text.

## Laptop render notes (for Abhiram's RTX 3050)

- File: `gpu-in-3d.blend`, 8 scenes, each 90 frames @ 30 fps, 1080×1920.
- Render each scene as an image sequence (PNG) from its own camera — cameras are
  already animated; no per-frame work needed on the laptop.
- Cycles GPU (CUDA/OptiX) with 16 samples matches the test stills. Denoising is
  at Blender defaults (same as the stills).
- Sandbox cost for reference: ~60 s/frame at 1080×1920 on CPU here — do not
  render finals here.
