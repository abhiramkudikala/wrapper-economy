"""Render one test still (frame 45) per scene, 1080x1920 Cycles CPU 16 samples.

Executed inside Blender via MCP execute_blender_code. Test stills only —
no animation is rendered here (a full video is ~30 h on this CPU-only box).
"""
import time

import bpy

SCENES = [
    ("Scene1_Hook", "scene-1.png"),
    ("Scene2_Paradox", "scene-2.png"),
    ("Scene3_SM", "scene-3.png"),
    ("Scene4_Warp", "scene-4.png"),
    ("Scene5_Wait", "scene-5.png"),
    ("Scene6_Memory", "scene-6.png"),
    ("Scene7_Payoff", "scene-7.png"),
    ("Scene8_Closer", "scene-8.png"),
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

print("RENDER_ALL_DONE")
