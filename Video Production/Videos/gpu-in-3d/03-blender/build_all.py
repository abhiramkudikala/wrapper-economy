"""Build all 8 scenes for 'GPU in 3D: how a GPU really works' (RTX 4090 anchor).

Executed inside Blender via MCP execute_blender_code:
  exec(open('/home/hatch/workspace/content-creation/videos/gpu-in-3d/03-blender/build_all.py').read())

Rules honoured:
- Storyboard approved as drafted; no creative changes.
- 128 SM tiles on the die (Scene 1) and 128 cores in the SM (Scene 3) — real counts.
- Warp = 32 cubes. CUDA cores shown as lanes (small cubes), never as CPU-like cores.
- Scene 6: three shelves, NO numeric sizes anywhere.
- Scene 5: red WAITING stamp kept.
- Every scene: 90 frames @ 30 fps, animated camera (push-in / dolly / orbit /
  tracking / crane / pull-back). Stills are rendered at frame 45.
- Renders are 1080x1920 Cycles CPU 16 samples. No animation is rendered here.
"""
import math

import bpy
from mathutils import Matrix, Vector

BLEND = "/home/hatch/workspace/content-creation/videos/gpu-in-3d/gpu-in-3d.blend"
FRAME_START, FRAME_END, STILL_FRAME = 1, 90, 45

# --- clean slate: clear the previous build so re-runs are idempotent ---
for _name in ("Scene1_Hook", "Scene2_Paradox", "Scene3_SM", "Scene4_Warp",
              "Scene5_Wait", "Scene6_Memory", "Scene7_Payoff", "Scene8_Closer"):
    _sc = bpy.data.scenes.get(_name)
    if _sc is not None:
        for _ob in list(_sc.collection.objects):
            bpy.data.objects.remove(_ob, do_unlink=True)
        _sc.camera = None
for _coll in (bpy.data.materials, bpy.data.worlds, bpy.data.meshes,
              bpy.data.curves, bpy.data.cameras, bpy.data.lights):
    for _block in list(_coll):
        _coll.remove(_block)

# ---------------------------------------------------------------- helpers
BOX_VERTS = [(-.5, -.5, -.5), (.5, -.5, -.5), (.5, .5, -.5), (-.5, .5, -.5),
             (-.5, -.5, .5), (.5, -.5, .5), (.5, .5, .5), (-.5, .5, .5)]
BOX_FACES = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4),
             (2, 3, 7, 6), (0, 4, 7, 3), (1, 2, 6, 5)]


def box_mesh(name):
    # NOTE: one mesh per box. Sharing a mesh across objects shares its
    # material slots too, so every box rendered with the first material
    # appended (all green). Unique meshes keep materials per object.
    me = bpy.data.meshes.new(name)
    me.from_pydata(BOX_VERTS, [], BOX_FACES)
    me.update()
    return me


def plane_mesh(name):
    me = bpy.data.meshes.new(name)
    me.from_pydata([(-.5, -.5, 0), (.5, -.5, 0), (.5, .5, 0), (-.5, .5, 0)],
                   [], [(0, 1, 2, 3)])
    me.update()
    return me


def box(sc, name, loc, scale, mat, mesh_name=None):
    ob = bpy.data.objects.new(name, box_mesh(name + "_Mesh"))
    sc.collection.objects.link(ob)
    ob.location = loc
    ob.scale = scale
    if mat is not None:
        ob.data.materials.append(mat)
    return ob


def plane(sc, name, loc, scale, mat):
    ob = bpy.data.objects.new(name, plane_mesh(name + "_Mesh"))
    sc.collection.objects.link(ob)
    ob.location = loc
    ob.scale = scale
    if mat is not None:
        ob.data.materials.append(mat)
    return ob


def empty(sc, name, loc):
    ob = bpy.data.objects.new(name, None)
    sc.collection.objects.link(ob)
    ob.location = loc
    return ob


def text(sc, name, body, loc, rot_x_deg, size, mat, extrude=0.08):
    cu = bpy.data.curves.new(name, type='FONT')
    cu.body = body
    cu.size = size
    cu.extrude = extrude
    cu.align_x = 'CENTER'
    ob = bpy.data.objects.new(name, cu)
    sc.collection.objects.link(ob)
    ob.location = loc
    ob.rotation_euler = (math.radians(rot_x_deg), 0, 0)
    ob.data.materials.append(mat)
    return ob


def make_mat(name, color, metallic=0.0, roughness=0.5,
             emission=None, emission_strength=0.0):
    mat = bpy.data.materials.get(name)
    if mat is None:
        mat = bpy.data.materials.new(name)
        mat.use_nodes = True
        bsdf = mat.node_tree.nodes["Principled BSDF"]
        bsdf.inputs["Base Color"].default_value = (*color, 1.0)
        bsdf.inputs["Metallic"].default_value = metallic
        bsdf.inputs["Roughness"].default_value = roughness
        if emission is not None:
            bsdf.inputs["Emission Color"].default_value = (*emission, 1.0)
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def new_scene(name):
    sc = bpy.data.scenes.get(name)
    if sc is None:
        sc = bpy.data.scenes.new(name)
    else:
        sc.camera = None
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = 16
    sc.render.resolution_x = 1080
    sc.render.resolution_y = 1920
    sc.render.resolution_percentage = 100
    sc.render.image_settings.file_format = 'PNG'
    sc.frame_start = FRAME_START
    sc.frame_end = FRAME_END
    sc.render.fps = 30
    sc.world = bpy.data.worlds.get("BlackWorld")
    return sc


def lights(sc, sun_energy=3.0, sun_rot=(50, 0, 30), fill_loc=(4, -6, 8)):
    sun_data = bpy.data.lights.new("Sun", 'SUN')
    sun_data.energy = sun_energy
    sun = bpy.data.objects.new("Sun", sun_data)
    sc.collection.objects.link(sun)
    sun.rotation_euler = (math.radians(sun_rot[0]), math.radians(sun_rot[1]),
                          math.radians(sun_rot[2]))
    fill_data = bpy.data.lights.new("Fill", 'AREA')
    fill_data.energy = 250.0
    fill_data.size = 6.0
    fill = bpy.data.objects.new("Fill", fill_data)
    sc.collection.objects.link(fill)
    fill.location = fill_loc
    fill.rotation_euler = (math.radians(55), 0, math.radians(-20))
    return sun, fill


def camera(sc, name, target, lens=35):
    cam_data = bpy.data.cameras.new(name)
    cam_data.lens = lens
    cam = bpy.data.objects.new(name, cam_data)
    sc.collection.objects.link(cam)
    sc.camera = cam
    con = cam.constraints.new('TRACK_TO')
    con.target = target
    con.track_axis = 'TRACK_NEGATIVE_Z'
    con.up_axis = 'UP_Y'
    return cam


def key_loc(ob, frame, loc):
    ob.location = loc
    ob.keyframe_insert(data_path="location", frame=frame)


def key_rot(ob, frame, rot_deg):
    ob.rotation_euler = (math.radians(rot_deg[0]), math.radians(rot_deg[1]),
                         math.radians(rot_deg[2]))
    ob.keyframe_insert(data_path="rotation_euler", frame=frame)


def key_emission(mat, frame, strength):
    inp = mat.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]
    inp.default_value = strength
    inp.keyframe_insert(data_path="default_value", frame=frame)


# ---------------------------------------------------------------- materials
M_SILICON = make_mat("Silicon", (0.04, 0.30, 0.10), 0.15, 0.35)
M_SILICON_DARK = make_mat("SiliconDark", (0.02, 0.18, 0.06), 0.15, 0.4)
M_GOLD = make_mat("Gold", (0.85, 0.62, 0.15), 1.0, 0.28)
M_DARK = make_mat("DarkMetal", (0.05, 0.05, 0.06), 0.85, 0.45)
M_CPU = make_mat("CPUCore", (0.10, 0.12, 0.18), 0.6, 0.4)
M_CPU_TOP = make_mat("CPUTop", (0.16, 0.20, 0.30), 0.7, 0.3)
M_SM = make_mat("SMBlock", (0.08, 0.10, 0.14), 0.7, 0.35)
M_LANE = make_mat("LaneLit", (0.05, 0.30, 0.35), 0.1, 0.4,
                  emission=(0.05, 0.75, 0.85), emission_strength=0.6)
M_LANE_DIM = make_mat("LaneDim", (0.10, 0.16, 0.18), 0.1, 0.5)
M_GROUND = make_mat("Ground", (0.008, 0.008, 0.01), 0.0, 0.9)
M_RED = make_mat("StampRed", (0.55, 0.02, 0.02), 0.0, 0.5,
                 emission=(1.0, 0.0, 0.0), emission_strength=1.0)
M_WHITE = make_mat("LabelWhite", (0.85, 0.85, 0.85), 0.0, 0.5,
                   emission=(0.9, 0.9, 0.9), emission_strength=0.35)
M_ORANGE = make_mat("Straggler", (0.55, 0.18, 0.03), 0.1, 0.4,
                    emission=(1.0, 0.35, 0.05), emission_strength=0.9)
M_CHIP = make_mat("MemChip", (0.03, 0.03, 0.035), 0.9, 0.3)
M_SHELF = make_mat("Shelf", (0.12, 0.12, 0.13), 0.6, 0.5)

# black world (shared)
if bpy.data.worlds.get("BlackWorld") is None:
    w = bpy.data.worlds.new("BlackWorld")
    w.use_nodes = True
    bg = w.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (0.005, 0.005, 0.006, 1.0)
    bg.inputs[1].default_value = 1.0

# clear the default scene's starter objects (kept as an unused scene otherwise)
default = bpy.data.scenes.get("Scene")
if default is not None:
    for ob in list(default.collection.objects):
        bpy.data.objects.remove(ob, do_unlink=True)

# ---------------------------------------------------------------- scene 1: hook, the die
sc = new_scene("Scene1_Hook")
plane(sc, "Ground", (0, 0, -0.6), (60, 60, 1), M_GROUND)
box(sc, "Die", (0, 0, 0), (6, 6, 0.5), M_SILICON)
box(sc, "DieTop", (0, 0, 0.29), (5.6, 5.6, 0.08), M_SILICON_DARK)
# 128 SM tiles: 16 cols x 8 rows (real count for the RTX 4090)
for r in range(8):
    for c in range(16):
        box(sc, "SMTile_%d_%d" % (r, c),
            (-2.63 + c * 0.35, -2.38 + r * 0.68, 0.36),
            (0.28, 0.55, 0.1), M_DARK)
# gold contact pins around the die edge
for i in range(14):
    x = -2.6 + i * 0.4
    box(sc, "PinN_%d" % i, (x, -3.15, 0), (0.22, 0.28, 0.14), M_GOLD)
    box(sc, "PinS_%d" % i, (x, 3.15, 0), (0.22, 0.28, 0.14), M_GOLD)
    box(sc, "PinW_%d" % i, (-3.15, x, 0), (0.28, 0.22, 0.14), M_GOLD)
    box(sc, "PinE_%d" % i, (3.15, x, 0), (0.28, 0.22, 0.14), M_GOLD)
tgt = empty(sc, "Target", (0, 0, 0.3))
cam = camera(sc, "Camera", tgt)
key_loc(cam, 1, (0, -13, 8.5))
key_loc(cam, 90, (0, -6.5, 4.2))
lights(sc)
print("SCENE1_DONE")

# ---------------------------------------------------------------- scene 2: paradox, one genius vs an army
sc = new_scene("Scene2_Paradox")
plane(sc, "Ground", (0, 0, -0.6), (60, 60, 1), M_GROUND)
# core and grid pulled together: the portrait frame could not hold both
# at the old spacing (core cut off left, grid cut off right, empty middle)
box(sc, "CPUCore", (-3.2, 0, 0.45), (2.6, 2.6, 0.9), M_CPU)
box(sc, "CPUTop", (-3.2, 0, 0.95), (2.2, 2.2, 0.1), M_CPU_TOP)
for i in range(4):
    box(sc, "CPUPin_%d" % i, (-4.6 + i * 0.9, -1.45, 0.45), (0.3, 0.25, 0.2), M_GOLD)
    box(sc, "CPUPinB_%d" % i, (-4.6 + i * 0.9, 1.45, 0.45), (0.3, 0.25, 0.2), M_GOLD)
# 16x16 grid of tiny GPU lanes
for r in range(16):
    for c in range(16):
        mat = M_LANE if (r * 16 + c) % 7 == 0 else M_LANE_DIM
        box(sc, "Lane_%d_%d" % (r, c),
            (-1.1 + c * 0.34, -2.55 + r * 0.34, 0.13),
            (0.26, 0.26, 0.26), mat)
tgt = empty(sc, "Target", (0, 0, 0.5))
cam = camera(sc, "Camera", tgt)
key_loc(cam, 1, (-5, -11, 6))
key_loc(cam, 90, (0.5, -11, 6))
lights(sc)
print("SCENE2_DONE")

# ---------------------------------------------------------------- scene 3: SM, the army's unit
sc = new_scene("Scene3_SM")
plane(sc, "Ground", (0, 0, -0.6), (60, 60, 1), M_GROUND)
# low block (top at z=0.6) so the cores poke out above it and are visible
# once the lid opens; previously the solid 1.2-high block hid them entirely
box(sc, "SMBlock", (0, 0, 0.3), (4, 4, 0.6), M_SM)
# 128 cores inside the block: 16 cols x 8 rows (real count), tops at z=1.1
for r in range(8):
    for c in range(16):
        mat = M_LANE if (r * 16 + c) % 5 == 0 else M_LANE_DIM
        box(sc, "Core_%d_%d" % (r, c),
            (-1.8 + c * 0.24, -1.58 + r * 0.45, 0.85),
            (0.18, 0.18, 0.5), mat)
# hinged lid: pivot empty at the back edge, lid parented to it.
# parent_inverse = pivot world matrix inverted; lid local loc = its world loc.
pivot = empty(sc, "LidPivot", (0, 2.0, 1.25))
lid = box(sc, "SMLid", (0, 0, 1.28), (4, 4, 0.15), M_SILICON_DARK)
lid.parent = pivot
lid.matrix_parent_inverse = Matrix.Translation(Vector((0, 2.0, 1.25))).inverted()
key_rot(pivot, 20, (0, 0, 0))
key_rot(pivot, 70, (-109, 0, 0))
tgt = empty(sc, "Target", (0, 0, 0.8))
cam = camera(sc, "Camera", tgt)
key_loc(cam, 1, (0, -11, 6))
key_loc(cam, 30, (6.5, -8, 5))
key_loc(cam, 60, (9.5, 0, 4.5))
key_loc(cam, 90, (6.5, 8, 5))
lights(sc)
print("SCENE3_DONE")

# ---------------------------------------------------------------- scene 4: warp, 32 in lockstep
sc = new_scene("Scene4_Warp")
plane(sc, "Ground", (0, 0, -0.6), (60, 60, 1), M_GROUND)
box(sc, "Rail", (0, 0, 0.06), (18.2, 0.9, 0.12), M_DARK)
for i in range(32):
    mat = make_mat("WarpMat_%02d" % i, (0.05, 0.30, 0.35), 0.1, 0.4,
                   emission=(0.05, 0.75, 0.85), emission_strength=0.05)
    box(sc, "WarpCube_%02d" % i, (-8.53 + i * 0.55, 0, 0.32),
        (0.4, 0.4, 0.4), mat)
    f0 = 8 + i * 2  # wave timed so the lit/unlit boundary sits near frame
    # centre at the still (frame 45): cubes <=14 lit, 15-17 turning on, 18+ dark
    key_emission(mat, f0, 0.05)
    key_emission(mat, f0 + 8, 2.0)
tgt = empty(sc, "Target", (0, 0, 0.3))
cam = camera(sc, "Camera", tgt)
# pulled back so the lit/unlit wave boundary reads (was too tight: only
# lit cubes filled the frame at 45, no context, no boundary visible)
key_loc(cam, 1, (-10, -10.5, 4.2))
key_loc(cam, 90, (10, -10.5, 3.8))
lights(sc)
print("SCENE4_DONE")

# ---------------------------------------------------------------- scene 5: wait, divergence
sc = new_scene("Scene5_Wait")
plane(sc, "Ground", (0, 0, -0.6), (60, 60, 1), M_GROUND)
box(sc, "Rail", (0, 0, 0.06), (18.2, 0.9, 0.12), M_DARK)
for i in range(32):
    if i == 24:
        # the straggler: stepped out of line (forward + up), orange
        box(sc, "Straggler", (-8.53 + i * 0.55, 1.2, 0.5),
            (0.4, 0.4, 0.4), M_ORANGE)
    else:
        box(sc, "WaitCube_%02d" % i, (-8.53 + i * 0.55, 0, 0.32),
            (0.4, 0.4, 0.4), M_LANE_DIM)
# red WAITING stamp above the row (board specifies it); size 0.75 so it
# fits the portrait frame (1.4 overflowed both edges at frame 45)
text(sc, "WAITING", "WAITING", (2.5, 0, 2.4), 65, 0.75, M_RED)
box(sc, "StampBar", (2.5, 0, 1.55), (6.5, 0.1, 0.12), M_RED)
tgt = empty(sc, "Target", (2.5, 0, 0.5))
cam = camera(sc, "Camera", tgt)
key_loc(cam, 1, (2.5, -9, 4))
key_loc(cam, 30, (2.5, -9, 4))
key_loc(cam, 90, (2.5, -5, 2.2))
lights(sc)
print("SCENE5_DONE")

# ---------------------------------------------------------------- scene 6: memory, the shelves (NO numeric sizes)
sc = new_scene("Scene6_Memory")
plane(sc, "Ground", (0, 0, -0.6), (60, 60, 1), M_GROUND)
for z in (0.5, 2.5, 4.5):
    box(sc, "Shelf_%.1f" % z, (0, 0, z), (10, 2.2, 0.15), M_SHELF)
box(sc, "PostL", (-4.9, 0, 2.5), (0.25, 0.25, 5.0), M_DARK)
box(sc, "PostR", (4.9, 0, 2.5), (0.25, 0.25, 5.0), M_DARK)
# bottom shelf: registers on the core (recentered: x=-2.5 clipped the label)
box(sc, "RegCore", (-1.8, 0, 0.85), (2.0, 1.2, 0.5), M_CPU)
for i in range(6):
    box(sc, "Reg_%d" % i, (-2.5 + i * 0.3, 0, 1.22), (0.22, 0.22, 0.22), M_LANE)
# middle shelf: shared memory inside the block
box(sc, "SharedBlock", (0.5, 0, 2.85), (3.0, 1.6, 0.6), M_SM)
for i in range(8):
    box(sc, "Shared_%d" % i, (-0.7 + i * 0.42, 0, 3.32), (0.35, 0.35, 0.35), M_LANE_DIM)
# top shelf: GDDR chips off the die
for i in range(6):
    box(sc, "GDDR_%d" % i, (-3.75 + i * 1.5, 0, 4.65), (1.0, 0.5, 0.12), M_CHIP)
# shelf labels only (no numbers)
text(sc, "LabelRegisters", "REGISTERS", (-1.2, -1.15, 0.75), 70, 0.5, M_WHITE, extrude=0.04)
text(sc, "LabelShared", "SHARED", (0.5, -1.15, 2.75), 70, 0.55, M_WHITE, extrude=0.04)
text(sc, "LabelGDDR", "GDDR6X", (0, -1.15, 4.75), 70, 0.55, M_WHITE, extrude=0.04)
tgt = empty(sc, "Target", (0, 0, 2.5))
cam = camera(sc, "Camera", tgt)
key_loc(cam, 1, (0, -9, 1.2))
key_loc(cam, 90, (0, -13, 6.5))
lights(sc)
print("SCENE6_DONE")

# ---------------------------------------------------------------- scene 7: payoff, why AI runs on this
sc = new_scene("Scene7_Payoff")
plane(sc, "Ground", (0, 0, -0.6), (60, 60, 1), M_GROUND)
box(sc, "Die", (0, 0, 0.2), (7, 7, 0.4), M_SILICON)
box(sc, "DieTop", (0, 0, 0.44), (6.6, 6.6, 0.08), M_SILICON_DARK)
# 12x12 grid of lit cores, emission wave sweeping across columns
for r in range(12):
    for c in range(12):
        mat = make_mat("PayoffMat_%02d_%02d" % (r, c), (0.05, 0.30, 0.35),
                       0.1, 0.4, emission=(0.05, 0.75, 0.85),
                       emission_strength=0.3)
        box(sc, "Core_%02d_%02d" % (r, c),
            (-3.03 + c * 0.55, -3.03 + r * 0.55, 0.65),
            (0.35, 0.35, 0.35), mat)
        peak = 5 + c * 4 + int(r * 1.5)
        key_emission(mat, max(1, peak - 6), 0.3)
        key_emission(mat, peak, 2.2)
        key_emission(mat, peak + 6, 0.3)
# "image forming": 5x5 panel of squares on a dark backing, lighting up in turn
box(sc, "PanelBack", (0, 3.2, 2.4), (3.4, 0.1, 3.4), M_DARK)
for r in range(5):
    for c in range(5):
        mat = make_mat("PanelMat_%d_%d" % (r, c), (0.05, 0.30, 0.35),
                       0.1, 0.4, emission=(0.1, 0.8, 0.9),
                       emission_strength=0.0)
        box(sc, "Panel_%d_%d" % (r, c),
            (-1.28 + c * 0.64, 3.14, 1.12 + r * 0.64),
            (0.5, 0.08, 0.5), mat)
        f0 = 30 + (r * 5 + c) * 2
        key_emission(mat, f0, 0.0)
        key_emission(mat, f0 + 6, 1.8)
# numbers flowing: small bright cubes streaming across the grid
for i in range(10):
    mat = make_mat("FlowMat_%02d" % i, (0.05, 0.30, 0.35), 0.1, 0.4,
                   emission=(0.1, 0.85, 0.95), emission_strength=1.6)
    cube = box(sc, "Flow_%02d" % i, (-3.0 + i * 0.66, -3.0, 1.2),
               (0.22, 0.22, 0.22), mat)
    key_loc(cube, 1 + i * 4, (-3.0 + i * 0.66, -3.0, 1.2))
    key_loc(cube, 70 + i * 2, (-3.0 + i * 0.66, 3.0, 1.2))
tgt = empty(sc, "Target", (0, 0, 0.8))
cam = camera(sc, "Camera", tgt)
key_loc(cam, 1, (0, -8, 4))
key_loc(cam, 90, (0, -15, 8))
lights(sc)
print("SCENE7_DONE")

# ---------------------------------------------------------------- scene 8: closer, the question
sc = new_scene("Scene8_Closer")
plane(sc, "Ground", (0, 0, -0.6), (60, 60, 1), M_GROUND)
box(sc, "Die", (0, 0, 0), (6, 6, 0.5), M_SILICON)
box(sc, "DieTop", (0, 0, 0.29), (5.6, 5.6, 0.08), M_SILICON_DARK)
for r in range(8):
    for c in range(16):
        box(sc, "SMTile_%d_%d" % (r, c),
            (-2.63 + c * 0.35, -2.38 + r * 0.68, 0.36),
            (0.28, 0.55, 0.1), M_DARK)
for i in range(14):
    x = -2.6 + i * 0.4
    box(sc, "PinN_%d" % i, (x, -3.15, 0), (0.22, 0.28, 0.14), M_GOLD)
    box(sc, "PinS_%d" % i, (x, 3.15, 0), (0.22, 0.28, 0.14), M_GOLD)
    box(sc, "PinW_%d" % i, (-3.15, x, 0), (0.28, 0.22, 0.14), M_GOLD)
    box(sc, "PinE_%d" % i, (3.15, x, 0), (0.28, 0.22, 0.14), M_GOLD)
tgt = empty(sc, "Target", (0, 0, 0.3))
cam = camera(sc, "Camera", tgt)
key_loc(cam, 1, (0, -6, 3.5))
key_loc(cam, 90, (0, -14, 8.5))
sun, fill = lights(sc)
# fade toward black at the end (still at frame 45 is unaffected)
sun_data = sun.data
sun_data.keyframe_insert(data_path="energy", frame=60)
sun_data.energy = 1.2
sun_data.keyframe_insert(data_path="energy", frame=90)
print("SCENE8_DONE")

# ---------------------------------------------------------------- save
try:
    bpy.ops.wm.save_as_mainfile(filepath=BLEND)
    print("SAVE_OK " + BLEND)
except Exception as e:
    print("SAVE_FAIL " + str(e))

print("BUILD_ALL_DONE")
print("SCENES: " + ", ".join(sorted(bpy.data.scenes.keys())))
