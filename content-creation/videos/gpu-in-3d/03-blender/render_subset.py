"""Re-render stills for scenes 2, 4, 6 only (framing fixes, round 2).

Same 180 s MCP socket limit applies: the client call will time out, but
Blender keeps rendering — poll out/stills/ for the files.
"""
import time

import bpy

SCENES = [
    ("Scene2_Paradox", "scene-2.png"),
    ("Scene4_Warp", "scene-4.png"),
    ("Scene6_Memory", "scene-6.png"),
]
OUT = "/home/hatch/workspace/content-creation/videos/gpu-in-3d/out/stills/"

for name, fn in SCENES:
    sc = bpy.data.scenes[name]
    try:
        bpy.context.window.scene = sc
    except Exception:
        bpy.context.window_manager.windows[0].scene = sc
    sc.frame_set(45)
    sc.render.filepath = OUT + fn
    t0 = time.time()
    bpy.ops.render.render(write_still=True)
    print("RENDERED %s in %.0fs" % (fn, time.time() - t0))

print("RENDER_SUBSET_DONE")
