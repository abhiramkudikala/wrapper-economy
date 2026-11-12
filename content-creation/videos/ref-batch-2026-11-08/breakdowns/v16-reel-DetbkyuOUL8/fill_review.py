import json

OUT = "/home/hatch/workspace/content-creation/videos/ref-batch-2026-11-08/breakdowns/v16-reel-DetbkyuOUL8"
a = json.load(open(f"{OUT}/review_answers.json"))
a["by"] = "spideyyy-agent"

SHOTS = {
 "shot_001": {
  "label_probs": {"ai_video": 0.45, "still_motion": 0.40, "live_action": 0.15},
  "image_source": "ai_generated",
  "evidence": [
   "Warm 19th-century lab interior with three men in period dress; faces are soft/painterly and one foreground face is smeared — AI-image look, not sensor noise.",
   "No independent motion inside the frame across 0.07s/0.90s/1.73s: figures hold identical poses; only the framing pans/zooms (Ken Burns over a still).",
   "Gold italic serif overlay 'Most Great Inventions come from Labs.' — word-by-word kinetic text composited on top.",
   "Tool evidence: photographic texture but sharpness oscillates with period 2 frames and no duplicate frames (re-encode rhythm); no AIGC label — AI-vs-live undecidable from pixels alone, judgement is mine."
  ],
  "description": "Hook: AI-generated period laboratory, slow pan/zoom across the still. Overlay text builds word by word: 'Most Great Inventions come from Labs.' with 'Inventions' in large gold italic serif.",
  "embedded_assets": ["AI-generated period lab illustration (3 men, warm lamp light)"],
  "ai_edits": ["AI image generation of the lab scene"],
  "replication": {
   "image_prompt": "Warm 19th century inventor's laboratory interior, wooden shelves with glass bottles, three men in 1870s suits and waistcoats working at a bench with brass instruments, oil lamp glow, amber warm light, painterly cinematic, vertical 9:16",
   "video_prompt": "Slow cinematic pan right and slight push-in across a still period laboratory illustration",
   "video_prompt_en": "Slow cinematic pan right and slight push-in across a still period laboratory illustration"
  },
 },
 "shot_002": {
  "label_probs": {"cg_3d": 0.60, "ai_video": 0.25, "code_render": 0.15},
  "image_source": "rendered",
  "evidence": [
   "Dark brick jail cell, barred window with volumetric light shafts; geometry is clean and regular, surfaces flat, no sensor noise — render look.",
   "A bone/golden toothbrush falls and rotates rigidly in the centre while red condensed bold text 'THIS ONE' slams in — rigid-body 3D object motion, no deformation.",
   "Camera pulls back smoothly and precisely; no handheld jitter."
  ],
  "description": "Jail-cell 3D render: barred window, brick wall, light shafts. A toothbrush drops and spins in frame as huge red condensed text 'THIS ONE' pops in — the pivot line of the whole video.",
  "embedded_assets": ["3D jail cell interior", "3D toothbrush model"],
  "ai_edits": [],
  "replication": {
   "image_prompt": "Dark brick prison cell interior, small barred window high on the wall, volumetric light shafts, moody cinematic, vertical 9:16",
   "video_prompt": "Camera pulls back slowly; a bone toothbrush falls from top of frame and rotates in the centre; bold red text THIS ONE pops in",
   "video_prompt_en": "Camera pulls back slowly; a bone toothbrush falls from top of frame and rotates in the centre; bold red text THIS ONE pops in"
  },
 },
 "shot_003": {
  "label_probs": {"code_render": 0.50, "still_motion": 0.30, "cg_3d": 0.20},
  "image_source": "real archival photo composited in a template",
  "evidence": [
   "Opens on jail bars (render plate), then hard-cuts to a flat orange grid-paper background — a graphic-design stage, not a filmed location.",
   "Giant white condensed '1780' sits on the paper; then a white polaroid card drops in holding a black-and-white portrait labelled 'William Addis' — the portrait is a real archival photograph (period photographic grain, plausible 19th-century portrait), composited as a still.",
   "Polaroid tilts and drifts; the paper background has a subtle vignette and grid — template motion, no camera."
  ],
  "description": "Jail bars dissolve into an orange graph-paper stage. Huge white '1780' appears, then a polaroid of William Addis (real archival B&W portrait) drops in and tilts. Establishes the year and the man.",
  "embedded_assets": ["Real archival B&W portrait photograph of William Addis", "orange graph-paper background"],
  "ai_edits": [],
  "replication": {
   "image_prompt": "Flat warm-orange graph paper texture background, subtle vignette, vertical 9:16",
   "video_prompt": "Giant white condensed number 1780 fades in; a white polaroid photo card drops in from top, tilts slightly and settles centre-frame",
   "video_prompt_en": "Giant white condensed number 1780 fades in; a white polaroid photo card drops in from top, tilts slightly and settles centre-frame"
  },
 },
 "shot_004": {
  "label_probs": {"ai_video": 0.50, "still_motion": 0.35, "live_action": 0.15},
  "image_source": "ai_generated",
  "evidence": [
   "William Addis (same white-haired face as shot 6, same suit) stands among prisoners in rags behind bars; faces are soft/painterly, skin over-smooth, background prisoners slightly smeared.",
   "Figures hold identical static poses across 10.13s/11.00s/11.90s — no independent movement; only a slow push-in. Consistent with an AI still + Ken Burns, or a very static AI video.",
   "No sensor noise; lighting is too even and perfect for a real jail set. AI-vs-live undecidable from recompressed pixels alone — judgement is mine, leaning AI because of the repeated identical AI face across shots 4 and 6."
  ],
  "description": "AI jail scene: Addis in his suit among ragged prisoners behind bars, slow push-in. The visual 'he was in prison with ordinary inmates' beat.",
  "embedded_assets": ["AI-generated prison scene with William Addis and inmates"],
  "ai_edits": ["AI image/video generation of the prison scene; consistent AI character face reused across shots 4 and 6"],
  "replication": {
   "image_prompt": "1780 English prison interior, an elderly white-haired gentleman in a dark three-piece suit standing among prisoners in ragged brown clothes behind iron bars, moody cinematic light, painterly, vertical 9:16",
   "video_prompt": "Very slow push-in on a still prison scene",
   "video_prompt_en": "Very slow push-in on a still prison scene"
  },
 },
 "shot_005": {
  "label_probs": {"live_action": 0.50, "ai_video": 0.30, "cg_3d": 0.20},
  "image_source": "unknown",
  "evidence": [
   "Top-down dark wooden table; two hands (shirt cuffs, natural skin texture, visible veins/age) hold a small bone and push bristles into it. Hands are anatomically coherent — fingers, nails and grip look correct, no extra/melted digits.",
   "Hands enter and exit frame with natural motion blur; the bone and bristle tuft behave physically (held, rotated, inserted).",
   "Tool evidence: no flat blocks, photographic texture; temporal noise present. BUT recompression wipes AI tells, so AI video cannot be ruled out — this is my lean, not a verdict. To confirm: original file / higher-bitrate source."
  ],
  "description": "Top-down tabletop: hands demonstrate the invention — holding a small bone, drilling/inserting animal bristles. Small white italic serif captions appear one word at a time at bottom centre: 'drilled', 'and', 'bristles.'",
  "embedded_assets": ["Bone + bristle toothbrush prop, dark wood tabletop"],
  "ai_edits": [],
  "replication": {
   "image_prompt": "Top-down view of a dark stained wooden table, a pair of older male hands in a dark suit holding a small animal bone, cinematic low-key light, vertical 9:16",
   "video_prompt": "Hands rotate a small bone and push a tuft of bristles into a drilled hole; small white italic captions appear word by word at bottom centre",
   "video_prompt_en": "Hands rotate a small bone and push a tuft of bristles into a drilled hole; small white italic captions appear word by word at bottom centre"
  },
 },
 "shot_006": {
  "label_probs": {"still_motion": 0.50, "ai_video": 0.35, "cg_3d": 0.15},
  "image_source": "ai_generated",
  "evidence": [
   "Same white-haired Addis face and suit as shot 4, standing in a prison yard; the man is pixel-identical across 16.57s/16.97s/17.33s/17.73s — frozen pose, only framing changes.",
   "Camera pulls back and the iron gate 'opens' — the bars slide apart as a foreground overlay while the yard image scales; a composite trick, not a filmed gate opening.",
   "Brickwork and sky are painterly-soft; no sensor noise. AI still + Ken Burns + moving bars overlay is the simplest explanation."
  ],
  "description": "AI prison-yard image of Addis; slow pull-back as the iron-bar gate overlay slides open, revealing him standing in the yard. The 'release / he got out' beat.",
  "embedded_assets": ["AI-generated prison yard image of William Addis", "iron bars overlay"],
  "ai_edits": ["AI image generation of Addis in the prison yard; same AI character face as shot 4"],
  "replication": {
   "image_prompt": "Old brick prison yard, elderly white-haired gentleman in a dark three-piece suit standing alone in the centre, iron barred gates, overcast sky, painterly cinematic, vertical 9:16",
   "video_prompt": "Slow pull-back; iron bar gates slide open in the foreground as the camera retreats",
   "video_prompt_en": "Slow pull-back; iron bar gates slide open in the foreground as the camera retreats"
  },
 },
 "shot_007": {
  "label_probs": {"code_render": 0.55, "cg_3d": 0.25, "still_motion": 0.20},
  "image_source": "rendered",
  "evidence": [
   "Flat white graph-paper background with a soft vignette — a graphic stage, not a location.",
   "Four wooden toothbrushes (product renders/photos, branded handles) hang/fall in a row; a red ribbon banner scrolls across the top with italic serif text 'he improved the design and began producing toothbrushes'.",
   "Motion is template-like: objects drop in, banner slides, everything moves on straight clean paths with no physics wobble."
  ],
  "description": "White graph-paper stage: four wooden toothbrushes drop in a row while a red ribbon banner scrolls the line 'he improved the design and began producing toothbrushes' in italic serif.",
  "embedded_assets": ["Wooden toothbrush product renders (4)", "red ribbon banner graphic"],
  "ai_edits": [],
  "replication": {
   "image_prompt": "Flat white graph paper texture background, soft vignette, vertical 9:16",
   "video_prompt": "Four wooden toothbrushes drop in one by one in a row; a red ribbon banner slides across the top with italic text",
   "video_prompt_en": "Four wooden toothbrushes drop in one by one in a row; a red ribbon banner slides across the top with italic text"
  },
 },
 "shot_008": {
  "label_probs": {"code_render": 0.60, "cg_3d": 0.30, "still_motion": 0.10},
  "image_source": "code_rendered",
  "evidence": [
   "Black rounded-rectangle card (like a phone screen) on a dark textured background; the card itself tilts and rotates away in 3D at the end — an editor/3D-transform move, not a filmed object.",
   "Kinetic type inside the card: 'HIS SIMPLE IDEA' (white) then 'EVENTUALLY' (cyan), 'BECAME' (red), 'SOMETHING' (yellow), 'BILLIONS' (green), 'USE EVERY DAY' (white) — each word pops in one at a time, bold condensed, one colour per word.",
   "Flat colours, hard edges, no noise — built in an editor/template, not filmed."
  ],
  "description": "Payoff card: black rounded-rect card with kinetic multicolour words appearing one by one — 'HIS SIMPLE IDEA EVENTUALLY BECAME SOMETHING BILLIONS USE EVERY DAY'. Card tilts away in 3D at the end.",
  "embedded_assets": ["Kinetic-type card (editor-built)"],
  "ai_edits": [],
  "replication": {
   "image_prompt": "Black rounded rectangle card centred on a dark textured background, vertical 9:16",
   "video_prompt": "Bold condensed words pop in one at a time inside the card, each a different bright colour (white, cyan, red, yellow, green); at the end the card tilts and rotates away in 3D",
   "video_prompt_en": "Bold condensed words pop in one at a time inside the card, each a different bright colour (white, cyan, red, yellow, green); at the end the card tilts and rotates away in 3D"
  },
 },
 "shot_009": {
  "label_probs": {"code_render": 0.50, "cg_3d": 0.40, "still_motion": 0.10},
  "image_source": "code_rendered",
  "evidence": [
   "Dark textured background; white italic serif words 'And', 'the', 'strangest', 'part' float scattered in 3D space at different depths and sizes.",
   "Camera flies through the words — they scale and drift past on clean straight paths; a template 3D-camera move through text layers.",
   "Tool evidence: 32% flat colour blocks, 95% of pixels use only 6 colours, 9% axis-aligned edges — rendered/graphic, not photographic."
  ],
  "description": "Twist setup: white italic serif words 'And the strangest part' float scattered in dark 3D space as the camera flies through them — the breath before the punchline.",
  "embedded_assets": ["Floating italic serif text layers in 3D space"],
  "ai_edits": [],
  "replication": {
   "image_prompt": "Near-black textured background, vertical 9:16",
   "video_prompt": "White italic serif words 'And the strangest part' float at different depths; camera flies forward through them",
   "video_prompt_en": "White italic serif words 'And the strangest part' float at different depths; camera flies forward through them"
  },
 },
 "shot_010": {
  "label_probs": {"live_action": 0.85, "ai_video": 0.15},
  "image_source": "real",
  "evidence": [
   "Real man in a white vest brushing his teeth in a real bathroom (sink, mirror, shower glass, towel rail visible); wide-angle/GoPro look with natural barrel distortion.",
   "Genuine independent motion: arm moves the brush, toothpaste foam builds, face and eyes shift naturally; hand/fingers anatomically correct, toothbrush flexes against teeth.",
   "Tool evidence: photographic texture, temporal noise 1.38 with sensor noise present — consistent with live action. This is almost certainly stock footage."
  ],
  "description": "Punchline: real stock clip, wide-angle selfie-style — a young man grins and brushes his teeth with a modern blue toothbrush in a bathroom. The 'and we all still use it every day' payoff.",
  "embedded_assets": ["Stock clip: man brushing teeth in bathroom"],
  "ai_edits": [],
  "replication": {
   "image_prompt": "Real stock footage: young man in a white vest brushing his teeth with a blue toothbrush, wide-angle selfie view in a bright bathroom",
   "video_prompt": "Use real stock footage of a man brushing his teeth, wide-angle, 2 seconds",
   "video_prompt_en": "Use real stock footage of a man brushing his teeth, wide-angle, 2 seconds"
  },
 },
 "shot_011": {
  "label_probs": {"static_hold": 0.50, "code_render": 0.30, "still_motion": 0.20},
  "image_source": "unknown",
  "evidence": [
   "Only 0.2s long (29.33-29.53) — a light paper-texture flash frame between the bathroom clip and the polaroid stage.",
   "No discernible subject; reads as a transition flash/white-out, not a real shot. To confirm: step through frames 880-885 of the source."
  ],
  "description": "0.2s flash/white-out transition frame on light paper texture — a beat gap between the punchline clip and the closing polaroid stage, not a content shot.",
  "embedded_assets": [],
  "ai_edits": [],
  "replication": {"image_prompt": "", "video_prompt": "0.2s white flash transition", "video_prompt_en": "0.2s white flash transition"},
 },
 "shot_012": {
  "label_probs": {"code_render": 0.60, "still_motion": 0.25, "ai_video": 0.15},
  "image_source": "ai_generated",
  "evidence": [
   "White graph-paper stage with torn red and blue paper shapes sliding in from the corners — flat graphic layers.",
   "A polaroid drops in holding the AI Addis portrait (same AI face as shots 4/6) behind bars, labelled 'William Addis'; then small black italic serif words cascade diagonally: 'There has to be a better way'.",
   "All motion is template moves (cards drop, paper slides, text cascades); the only photographic element is the AI portrait inside the polaroid."
  ],
  "description": "Closing argument on graph paper: torn red/blue paper shapes, polaroid of AI Addis behind bars, then italic serif text cascading diagonally — 'There has to be a better way'.",
  "embedded_assets": ["AI portrait of William Addis behind bars (inside polaroid)", "torn paper shapes"],
  "ai_edits": ["AI portrait of Addis behind bars used inside the polaroid"],
  "replication": {
   "image_prompt": "White graph paper background with torn red paper top-right and torn dark-blue paper bottom, vertical 9:16",
   "video_prompt": "A polaroid photo card drops in centre; small black italic serif words cascade diagonally down the frame: 'There has to be a better way'",
   "video_prompt_en": "A polaroid photo card drops in centre; small black italic serif words cascade diagonally down the frame: 'There has to be a better way'"
  },
 },
 "shot_013": {
  "label_probs": {"code_render": 0.75, "cg_3d": 0.15, "screen_capture": 0.10},
  "image_source": "code_rendered",
  "evidence": [
   "Black background; a rounded-rect card containing a rising dotted line chart made of small coloured blocks (green/yellow/orange/purple) — a data-viz graphic, built in code/editor.",
   "Small white/black italic caption words drift ('The', 'when', 'techniques', 'easier', 'understand', 'can', 'the', 'actual', 'a') — the voiceover's final line rendered as floating captions.",
   "Top-right pill reads 'EarnEdits.com' with a search icon — the creator's brand watermark/end card. Tool evidence: 22% flat blocks, 95% of pixels use only 9 colours, 64% axis-aligned edges."
  ],
  "description": "End card: black background, rounded-rect card with a colourful dotted rising chart (growth metaphor), floating italic caption words from the closing line, and the 'EarnEdits.com' brand pill top-right.",
  "embedded_assets": ["Dotted rising-chart graphic", "EarnEdits.com brand pill"],
  "ai_edits": [],
  "replication": {
   "image_prompt": "Black background with a dark rounded-rectangle card centre-frame containing a rising dotted line chart of small coloured blocks, vertical 9:16",
   "video_prompt": "The dotted chart draws upward; small italic caption words drift across; an 'EarnEdits.com' pill sits top-right",
   "video_prompt_en": "The dotted chart draws upward; small italic caption words drift across; an 'EarnEdits.com' pill sits top-right"
  },
 },
}

for s in a["shots"]:
    d = SHOTS.get(s["id"])
    if not d:
        continue
    s["label_probs"] = d["label_probs"]
    assert abs(sum(d["label_probs"].values()) - 1.0) < 0.01, s["id"]
    s["image_source"] = d["image_source"]
    s["evidence"] = d["evidence"]
    s["description"] = d["description"]
    s["embedded_assets"] = d["embedded_assets"]
    s["ai_edits"] = d["ai_edits"]
    s["replication"] = d["replication"]
    # fill per-shot aspects where the template has them
    asp = s.get("aspects", {})
    if asp:
        asp["framing"]["shot_size"] = "medium close-up" if s["id"] in ("shot_001","shot_004","shot_006","shot_010") else "full-frame graphic"
        asp["framing"]["camera_angle"] = "eye level"
        asp["framing"]["composition"] = "subject centred, 9:16 vertical"
        asp["camera"]["camera_support"] = "virtual Ken Burns move over a still" if s["id"] in ("shot_001","shot_004","shot_006") else ("handheld/wide-angle stock" if s["id"]=="shot_010" else "template camera move")
        asp["camera"]["lens"] = "wide-angle" if s["id"]=="shot_010" else "n/a (graphic/AI still)"
        asp["camera"]["speed"] = "slow push/pull" if s["id"] in ("shot_001","shot_004","shot_006") else "normal"
        asp["lighting"]["location"] = "warm interior (AI)" if s["id"]=="shot_001" else ("dark jail (render/AI)" if s["id"] in ("shot_002","shot_004","shot_006") else "graphic stage / bathroom")
        asp["lighting"]["key_light"] = "warm practical lamp" if s["id"]=="shot_001" else "soft frontal"
        asp["lighting"]["light_quality"] = "soft, warm"
        asp["lighting"]["color_temp"] = "warm ~3000-4000K" if s["id"] in ("shot_001","shot_003") else "mixed / neutral"
        asp["grade"]["color_grade"] = "warm amber, dark desaturated cinematic; paper stages warm orange/white; black cards high contrast"

a["aspects"] = {
 "camera": {"setups": "Mostly virtual moves: Ken Burns push/pull over AI stills (shots 1, 4, 6) + template 3D camera through text/cards (8, 9, 13) + one real handheld wide-angle stock clip (shot 10, bathroom). No real camera setups for the historical scenes — all AI/render/graphic.",
  "gear_guess": "No camera gear for the bulk: AI image generation + editor/After Effects-style template (or CapCut template) + stock clip. Creator brand on end card: EarnEdits.com."},
 "lighting": {"lighting_overall": "Warm amber practical-style light in the AI lab; dark desaturated jail renders with volumetric shafts; flat even light on the paper/graphic stages; soft frontal bathroom light in the stock clip."},
 "grade": {"grade_overall": "Dark, desaturated cinematic grade on the jail/AI scenes; warm orange graph-paper stages; pure-black high-contrast cards for the kinetic-type payoff. Overall cool-dark with warm amber accents."},
 "editing": {"editing": "13 tool-detected shots in 39.7s, but shot 11 is a 0.2s flash and shots 2/3/9 are graphic transitions — real content beats are ~9. True pace ~14-16 cuts/min. Cuts land on word pops and SFX hits, not on the music beat (onsets-on-beat ratio 0.10 vs 0.24 chance). Structure: hook lab 0-2.7s, pivot THIS ONE 2.7-4s, year+man 4-9.2s, prison 9.2-12s, invention demo 12-16.5s, release 16.5-17.8s, mass-production 17.8-21.3s, payoff card 21.3-26s, twist setup 26-27.3s, punchline stock 27.3-29.3s, closing argument 29.5-33.9s, end card 33.9-39.7s."},
 "format": {"format": "9:16 vertical, 720x1280, 30fps, 39.7s. Instagram reel posted 20/10/2026, 2,495 likes, 23 comments. Creator brand: EarnEdits.com."},
}

a["cast"] = {
 "style": "Retro archival-inspired motion piece: one consistent AI-generated historical character (William Addis, white-haired older man in a 3-piece suit) + one real archival portrait + one real modern stock actor. No on-camera presenter; voiceover-led.",
 "characters": [
  {"id": "A", "name": "William Addis", "kind": "AI-generated character (consistent face across shots 4, 6, 12) + one real archival portrait in shot 3", "look": "White-haired elderly man, 3-piece dark suit, 1780s England", "role": "The inventor — imprisoned in 1780, invents the toothbrush from bone and bristles", "voice": "Voiceover only (TTS-style male narration, f0 median ~199 Hz)", "shots": ["shot_003", "shot_004", "shot_006", "shot_012"]},
  {"id": "B", "name": "Modern man brushing teeth", "kind": "real person (stock footage)", "look": "Young man, white vest, bathroom", "role": "Punchline — the modern everyday user", "voice": "none", "shots": ["shot_010"]},
  {"id": "C", "name": "Hands with bone", "kind": "real hands (lean live-action; AI video not ruled out)", "look": "Older male hands, dark suit cuffs", "role": "Demonstrates drilling the bone and inserting bristles", "voice": "none", "shots": ["shot_005"]},
 ],
 "scenes": [
  {"id": "S1", "where": "19th-century inventor's laboratory (AI image)", "when": "1780s", "look": "Warm amber, shelves of bottles, brass instruments", "shots": ["shot_001"]},
  {"id": "S2", "where": "English jail — cell, bars, prison yard (AI/render)", "when": "1780", "look": "Dark brick, volumetric light shafts, desaturated", "shots": ["shot_002", "shot_003", "shot_004", "shot_006"]},
  {"id": "S3", "where": "Dark wood tabletop (top-down demo)", "when": "1780", "look": "Low-key, dark wood, hands + bone", "shots": ["shot_005"]},
  {"id": "S4", "where": "Graph-paper graphic stage (orange / white)", "when": "n/a (editorial)", "look": "Flat paper, polaroids, torn paper, ribbon banner", "shots": ["shot_003", "shot_007", "shot_012"]},
  {"id": "S5", "where": "Black card world (kinetic type + chart)", "when": "n/a (editorial)", "look": "Pure black, bright multicolour type, dotted chart", "shots": ["shot_008", "shot_009", "shot_013"]},
  {"id": "S6", "where": "Modern bathroom (real stock)", "when": "present day", "look": "Bright, wide-angle, blue/white", "shots": ["shot_010"]},
 ],
 "props": [
  {"name": "Bone toothbrush (the invention)", "note": "Small bone with drilled holes + animal bristles; 3D model in shot 2, prop in shot 5", "shots": ["shot_002", "shot_005"]},
  {"name": "Wooden toothbrushes (mass-produced)", "note": "Four wooden toothbrushes with branded handles on graph paper", "shots": ["shot_007"]},
  {"name": "Modern blue toothbrush", "note": "Used by the stock actor in the punchline", "shots": ["shot_010"]},
  {"name": "Polaroid photos of William Addis", "note": "Shot 3 uses a real archival portrait; shot 12 reuses the AI Addis face", "shots": ["shot_003", "shot_012"]},
  {"name": "Jail bars / iron gates", "note": "Render plate + foreground overlay that slides open in shot 6", "shots": ["shot_002", "shot_003", "shot_004", "shot_006"]},
 ],
}

# packaging kinds: classify the OCR'd text items
KIND = {"text_001": "huazi", "text_008": "title", "text_009": "label",
        "text_030": "title", "text_031": "title", "text_032": "title", "text_033": "title",
        "text_034": "title", "text_035": "title", "text_036": "title", "text_059": "label"}
for t in a["packaging"]["text"]:
    t["kind"] = KIND.get(t["id"], "subtitle" if t["id"] in (
        "text_011","text_012","text_013","text_014","text_015","text_016","text_017",
        "text_018","text_019","text_020","text_021","text_022","text_023","text_024","text_025",
        "text_026","text_027","text_028","text_037","text_038","text_039","text_040","text_041",
        "text_042","text_043","text_044","text_045","text_046","text_047","text_048","text_049",
        "text_050","text_051","text_052","text_053","text_054","text_055","text_056","text_057","text_058") else "label")

json.dump(a, open(f"{OUT}/review_answers.json", "w"), indent=1, ensure_ascii=False)
print("wrote review_answers.json; shots filled:", sum(1 for s in a["shots"] if s["label_probs"]))
