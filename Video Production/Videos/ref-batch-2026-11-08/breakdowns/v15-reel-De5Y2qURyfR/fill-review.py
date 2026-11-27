import json

OUT = "/home/hatch/workspace/content-creation/videos/ref-batch-2026-11-08/breakdowns/v15-reel-De5Y2qURyfR"
p = OUT + "/review_answers.json"
a = json.load(open(p))

CG = "cg_3d"
AI = "ai_video"
LA = "live_action"

# Per-shot verdicts. Judgement (mine, not the tool's): the whole reel is ONE
# coherent 3D medical animation. Same uterus model, same muscle-fiber set,
# same palette and lighting recur across every shot; geometry is perfectly
# stable frame-to-frame (fist fingers, vessel pinch, uterus shape), no AI
# morphing/flicker/texture-boiling anywhere I looked. The tool's ai_video
# labels on shots 5/7/8/16 are most plausibly false positives from the
# smooth low-texture gradients. I keep a minority ai_video share on those
# shots because recompression wipes noise evidence, so AI assistance cannot
# be ruled out from pixels alone.
shots = {
 "shot_001": ({CG: 0.80, AI: 0.15, LA: 0.05},
   ["Extreme close-up of glowing white starburst/pain flash over red muscle tissue; hard radial light streaks, no deformation across the 1s flash"],
   "Hook flash: extreme close-up of a glowing white pain starburst over red muscle fibres; caption 'Why' top-left. One second, then cuts to the uterus.",
   "rendered by the creator"),
 "shot_002": ({CG: 0.85, AI: 0.10, LA: 0.05},
   ["Same 3D uterus model as shots 3/6/13/14/16: identical shape, fallopian tubes, ovaries, pink ribbed shading; white radiating pain lines pulse from its centre; title text overlaid"],
   "Title shot: 3D uterus model centre-frame with pulsing white pain lines radiating out; on-screen title 'Why do period cramps hurt so much?' with 'cramps' keyword-highlighted.",
   "rendered by the creator"),
 "shot_003": ({CG: 0.90, AI: 0.07, LA: 0.03},
   ["Same uterus model, continuous camera move from shot 2 (no cut in the model, only a reframing); pain lines keep pulsing with stable geometry; muscle surface shading consistent"],
   "Same uterus scene, slow push-in: 'It's not your stomach. It's a muscle choking itself!' The pain lines pulse in time with the words.",
   "rendered by the creator"),
 "shot_004": ({CG: 0.85, AI: 0.10, LA: 0.05},
   ["Camera glides along the uterus wall into the lining; layered tissue strata move with smooth parallax, no warping; same pink/red palette as the rest"],
   "Camera travels into the uterus wall: 'Every month, your uterus builds a soft, thick lining, ready for a baby.' Layered lining strata slide past with smooth parallax.",
   "rendered by the creator"),
 "shot_005": ({CG: 0.75, AI: 0.25},
   ["Uterus cross-section: lining visibly peels/shedds in a clean animated wipe; golden prostaglandin particles flood in as discrete glowing dots with stable trajectories; geometry of the cavity is identical at 12.1s and 21.6s — no AI morphing, only scripted motion. Tool said ai_video 53%: I disagree, the cross-shot model consistency and particle behaviour read as a 3D particle system, but smooth gradients leave residual doubt, hence 0.25 ai_video"],
   "Cross-section payoff: the lining peels away ('No baby? Then out.') and golden glowing prostaglandin particles flood the cavity ('tiny messengers called prostaglandins... one order: squeeze!'). Longest shot, 9.6s.",
   "rendered by the creator"),
 "shot_006": ({CG: 0.90, AI: 0.07, LA: 0.03},
   ["Full uterus model contracts visibly (scale/squash motion); counter '120' + label 'mmHg' appear bottom-centre as flat overlay graphics; same model as shots 2/3"],
   "The whole uterus squeezes: 'The uterus squeezes as hard as a heart pumps blood.' Counter graphic '120 mmHg' pops in bottom-centre — the pressure number made visible.",
   "rendered by the creator"),
 "shot_007": ({CG: 0.75, AI: 0.25},
   ["Procedural muscle-fibre wall: parallel fibres contract and pinch the central blood vessel shut, red blood cells stall above the pinch; fibres then shift red-to-purple (oxygen starvation) as a clean colour grade change, not a texture morph. Fibre geometry is identical across all four frames in the sheet — no flicker or boiling. Tool said ai_video 50%: I disagree for the same consistency reasons as shot 5, keeping 0.25 ai_video for the residual recompression doubt"],
   "Mechanism close-up: muscle fibres pinch their own blood vessel shut, blood cells stop flowing, fibres turn purple. 'So it pinches its own blood vessels shut. No blood means no oxygen, and a muscle without oxygen hurts.'",
   "rendered by the creator"),
 "shot_008": ({CG: 0.70, AI: 0.30},
   ["1.03s flash frame: same uterus model with radiating pain lines as shots 2/3 — a transition beat, not new material; geometry matches shot 3 exactly. Tool said ai_video 67% but this is the same asset reused, so 3D; ai_video share kept only because the frame is short and heavily graded"],
   "Flash/transition beat: the uterus-with-pain-lines image flashes back for ~1s as the narration pivots to the fist analogy.",
   "rendered by the creator"),
 "shot_009": ({CG: 0.90, AI: 0.07, LA: 0.03},
   ["Stylised 3D fist: four fingers + thumb with clean toon shading; thumb presses in, a flat '1:00' timer chip appears, fist reddens progressively (scripted colour ramp); fingers keep exact shape/count across all four frames — no AI hand deformation, which is the classic AI failure and is absent here"],
   "The analogy demo: a 3D fist squeezes and holds while a '1:00' timer counts; the fist slowly turns red. 'Squeeze your fist... hold it... it starts to burn.' The viewer feels the mechanism in their own hand.",
   "rendered by the creator"),
 "shot_010": ({CG: 0.85, AI: 0.10, LA: 0.05},
   ["Flat neon-outline human body, uterus glowing in the pelvis; same uterus asset miniaturised; clean vector-like 3D outline, no texture noise"],
   "Scale-up: a neon body outline with the uterus glowing in the pelvis. 'Now imagine that deep in your belly, again and again, for days.'",
   "rendered by the creator"),
 "shot_011": ({CG: 0.80, AI: 0.12, LA: 0.08},
   ["Same body-outline scene as shot 10, camera pushing in on the pelvis; uterus asset identical; low tool confidence (31%) is a framing artefact of the dark background, not a different production method"],
   "Continuation of the body-outline shot: slow push-in on the glowing uterus as 'again and again' repeats.",
   "rendered by the creator"),
 "shot_012": ({CG: 0.80, AI: 0.12, LA: 0.08},
   ["Same scene as 10/11, now the uterus fills the frame; 'DAY 3' label appears; stable geometry throughout"],
   "Same push-in ends on the uterus filling the frame; 'DAY 3' label lands — the multi-day duration made concrete.",
   "rendered by the creator"),
 "shot_013": ({CG: 0.90, AI: 0.07, LA: 0.03},
   ["Two identical uterus models stacked vertically for comparison; huge yellow '×10' graphic mid-frame; same asset duplicated, which is a 3D-scene operation, not a generated image"],
   "Comparison: two uterus models stacked, giant yellow '×10' between them. 'Some bodies make about 10× more prostaglandins, so their cramps are way worse.'",
   "rendered by the creator"),
 "shot_014": ({CG: 0.90, AI: 0.07, LA: 0.03},
   ["White ibuprofen pill in a glowing ring over the uterus, golden particles rising; a stomach model appears as the 'not your stomach' callback; all assets match the earlier shots' style and palette"],
   "The fix: an ibuprofen pill glows in a ring above the uterus, particles rising. 'That's why ibuprofen helps: it stops the messengers before the squeeze.' A stomach model flashes as the callback to 'not your stomach'.",
   "rendered by the creator"),
 "shot_015": ({CG: 0.80, AI: 0.15, LA: 0.05},
   ["Uterus squeeze close-up, same model and pain-line treatment as the hook (shots 1-3) — a deliberate bookend; short 0.6s beat, low tool confidence is a duration artefact"],
   "Bookend: the squeezing uterus returns for the closing line — 'So cramps aren't your stomach. They're your uterus squeezing...'",
   "rendered by the creator"),
 "shot_016": ({CG: 0.70, AI: 0.30},
   ["Final squeeze flash, same uterus asset with radiating pain lines as the opening; geometry matches shots 2/3/8. Tool said ai_video 53%; same reuse argument as shot 8, residual 0.30 ai_video for the heavy grade + short duration"],
   "Final beat: the uterus squeeze flash holds under '...so hard it chokes itself.' End of reel.",
   "rendered by the creator"),
}

for s in a["shots"]:
    probs, ev, desc, src = shots[s["id"]]
    assert abs(sum(probs.values()) - 1.0) < 1e-9, s["id"]
    s["label_probs"] = probs
    s["evidence"] = ev
    s["description"] = desc
    s["image_source"] = src
    s["replication"] = {
        "image_prompt": "3D medical animation still, stylised uterus / muscle-fibre model, deep red and pink palette on near-black background, soft studio lighting, clean toon-shaded 3D render (Blender-style), no photorealism",
        "video_prompt": "Slow push-in on the 3D model; one scripted motion per shot (squeeze, pinch, colour shift, particle flood); hold each beat 3-7s",
        "video_prompt_en": "Slow push-in on the 3D model; one scripted motion per shot (squeeze, pinch, colour shift, particle flood); hold each beat 3-7s",
    }

a["by"] = "spideyyy-agent"
a["aspects"] = {
    "camera": {"setups": "No real camera: all virtual. Virtual camera does slow push-ins / pull-outs and lateral glides through the 3D scene; no handheld shake. One continuous 3D scene re-framed across the tool's 16 'shots' — real edit pace is ~7 distinct scenes, not 16 cuts.",
              "gear_guess": "3D animation package (Blender / Cinema 4D style medical animation); no camera gear"},
    "lighting": {"lighting_overall": "In-picture lighting is soft frontal key with a warm glow from the model itself (uterus/pain lines emit light); deep red/pink palette on near-black background throughout; the purple shift in shot 7 is a scripted colour change, not a lighting change"},
    "grade": {"grade_overall": "High saturation, deep reds/pinks/magentas on near-black; consistent grade across all shots (same scene); captions white with dark outline so they read on any frame"},
    "editing": {"editing": "16 tool shots but only ~7 real scenes (hook 0-7s, lining 7-12s, prostaglandins 12-22s, squeeze+pressure 22-25s, vessel pinch 25-33s, fist analogy 33-37s, body/day-3 37-43s, 10x comparison 43-49s, ibuprofen + callback 49-59s). Real cuts ~10 + 3 dissolves + 2 jump cuts; average real scene ~6-7s, much slower than the 3.7s tool average. Cuts land on narration beats, not on a music beat (there is no music)."},
    "format": {"format": "9:16 vertical, 720x1280, 30fps, 59.3s; captions top-anchored (median y ~17% of frame height); single continuous voice-over, no music bed"},
}
a["cast"] = {
    "style": "Faceless 3D medical explainer: no human on screen, one narrator voice, one hero 3D asset (the uterus) plus supporting models (muscle fibres, blood vessel, fist, body outline, stomach, pill)",
    "characters": [
        {"id": "A", "name": "The uterus (hero 3D model)", "kind": "3D model",
         "look": "Stylised pink/red ribbed 3D uterus with fallopian tubes and ovaries; glows and pulses; radiating white pain lines when it squeezes",
         "role": "Protagonist: the thing the whole explanation is about; shown in every act",
         "voice": "None (narrated over)",
         "shots": ["shot_002", "shot_003", "shot_004", "shot_005", "shot_006", "shot_008", "shot_010", "shot_011", "shot_012", "shot_013", "shot_014", "shot_015", "shot_016"]},
        {"id": "B", "name": "Narrator", "kind": "voice-over",
         "look": "Never seen",
         "role": "Explains the mechanism in plain second-person language; TTS-leaning female voice (f0 median 225 Hz), calm and steady",
         "voice": "Female voice-over, present 71% of duration, TTS-leaning per tool (0.64 TTS vs 0.27 human)",
         "shots": ["shot_001", "shot_002", "shot_003", "shot_004", "shot_005", "shot_006", "shot_007", "shot_009", "shot_010", "shot_013", "shot_014", "shot_015", "shot_016"]},
    ],
    "scenes": [
        {"id": "S1", "where": "Abstract dark-red 3D space (the uterus)", "when": "Throughout", "look": "Near-black background, deep red/pink models, glowing accents", "shots": ["shot_001", "shot_002", "shot_003", "shot_004", "shot_005", "shot_006", "shot_008", "shot_013", "shot_014", "shot_015", "shot_016"]},
        {"id": "S2", "where": "Muscle-fibre wall with blood vessel (microscopic view)", "when": "25-33s", "look": "Parallel red fibres, central vessel with red blood cells, shift to purple", "shots": ["shot_007"]},
        {"id": "S3", "where": "Fist analogy (stylised hand on dark background)", "when": "33-37s", "look": "Toon-shaded 3D fist, timer chip 1:00, reddening ramp", "shots": ["shot_009"]},
        {"id": "S4", "where": "Neon body outline", "when": "37-43s", "look": "Glowing pink outline of a human figure, uterus glowing in pelvis", "shots": ["shot_010", "shot_011", "shot_012"]},
    ],
    "props": [
        {"name": "Prostaglandin particles (golden glowing dots)", "note": "Flood the uterus cavity in shot 5; rise from the pill in shot 14 — the visual shorthand for the chemical messengers", "shots": ["shot_005", "shot_014"]},
        {"name": "Counter graphics: '120 mmHg', timers '0:13 / 0:44 / 1:00', 'DAY 3', '×10'", "note": "Flat overlay numbers that turn abstract claims into visible quantities — pressure, duration, days, multiplier", "shots": ["shot_006", "shot_009", "shot_012", "shot_013"]},
        {"name": "Ibuprofen pill", "note": "White pill in a glowing ring above the uterus — the payoff visual for the solution", "shots": ["shot_014"]},
        {"name": "Stomach model", "note": "Appears once as the callback to the opening correction ('not your stomach')", "shots": ["shot_014"]},
    ],
}
a["packaging"]["stickers"] = [{"id": "sticker_01", "is_overlay": False, "what": "Not a sticker: a crop of the 3D uterus model's pink ribbed surface — part of the picture, not a composited overlay"}]
for t in a["packaging"]["text"]:
    t["kind"] = "subtitle"
# mark the known non-subtitle text ids by kind from timeline.json
kind_by_id = {"text_011": "label", "text_013": "label", "text_014": "label", "text_017": "label",
              "text_034": "counter", "text_035": "label", "text_036": "counter",
              "text_041": "label", "text_043": "label", "text_044": "label",
              "text_046": "counter", "text_047": "counter", "text_048": "counter",
              "text_061": "label", "text_065": "huazi", "text_066": "huazi"}
for t in a["packaging"]["text"]:
    if t["id"] in kind_by_id:
        t["kind"] = kind_by_id[t["id"]]

json.dump(a, open(p, "w"), ensure_ascii=False, indent=1)
print("OK shots:", len(a["shots"]))
for s in a["shots"]:
    print(s["id"], round(sum(s["label_probs"].values()), 3), s["label_probs"])
