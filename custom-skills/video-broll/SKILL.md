---
name: video-broll
description: Find real video footage (not still images) for a video's B-roll, download it, trim it to the exact beat, crop it to 9:16 vertical, and catalog it in the asset manifest. Use whenever a script or storyboard needs moving footage, when the user says "find videos", "find B-roll footage", "trim this video", or when a beat's visual note says VIDEO. This is the video half of asset-hunter: asset-hunter finds images, evidence, and logos; this skill finds and cuts moving footage.
---

# Video B-roll

Real moving footage first. A beat that owns a real video clip plays that clip, not a still image with a push-in. The user's rule (18 Nov 2026): never depend on images alone for visuals or storytelling. Find the long video, trim it to the use case.

## House rules (permanent, Abhiram's orders)

- **Mixture, never one visual type alone (his order, 2026-11-18).** Video is one of three visual types (video, image, visualization), not the whole video. A beat gets the type that fits it best: moving footage for action, a still image for a person or a moment, a built visualization for a number or a process. Never a video that is all stock video. This skill finds the video half; asset-hunter finds the image half; the build assembles the mixture.
- **Video over stills for the hook and proof beats.** The hook (first 3 seconds) and every proof beat must be moving footage when real footage exists. A still image with a push-in is a fallback, never the first choice.
- **Real footage only for real people and real events.** Never AI-generate video of a real person, a real event, or evidence. Built-in video generation is blocked for his account in India (region restriction, lasting, do not retry). Veo API is dead. For beats that demand video, use real stock or B-roll only.
- **Trim to the beat, never dump the whole clip.** Every clip is cut to the exact seconds the beat needs (usually 2-4s). A 10-minute source video becomes a 3-second B-roll clip.
- **9:16 vertical, 1080x1920, 30fps.** All B-roll clips are cropped and scaled to the house format before they enter the build. Never hand the renderer a landscape clip.
- **Credit in the manifest, never on the frame.** No source or credit text on any frame. Credits live in `03-assets/manifest.json` and the publish pack only.
- **Originality:** source real footage for the video's own topic. Never copy a reference creator's topic, title, hook, or script. Style, format, and grammar only.
- **Zero budget.** Free sources only. No paid stock, no paid APIs.

## Tools (all verified working in this sandbox)

- **yt-dlp**: downloads video from YouTube, Instagram reels, Pinterest video pins, and hundreds of other sites. Installed: `~/workspace/.ytdlp-venv/bin/yt-dlp` (v2026.10.26). Also available as `yt-dlp` via pip user install. Use the venv path for consistency.
- **ffmpeg**: trims, crops, scales, converts. Installed system-wide. Use for all cutting.
- **ffprobe**: verifies duration, resolution, fps before a clip enters the manifest.

## Source priority (video)

1. **Official channels (YouTube):** company press/newsroom YouTube, official keynote streams, congressional hearing recordings (C-SPAN), TED talks. Credit the channel.
2. **Wikimedia Commons (video):** public domain and CC-licensed video. Search with `gsrsearch` + `gsrnamespace=6`, filter for `.webm` / `.ogv` files. No key needed.
3. **Pexels Videos / Pixabay Videos (stock):** free stock footage, no account needed for direct file download. Pexels video files have direct `videos.pexels.com` URLs; Pixabay has direct `cdn.pixabay.com` URLs. Record the licence (Pexels Licence / Pixabay Licence, both free for commercial use).
4. **Instagram reels:** via yt-dlp (works). One fetch at a time, 60s+ pause between fetches (rate-limit rule from asset-hunter).
5. **Pinterest video pins:** via yt-dlp (works). Trace the pin to its original source before reuse.

Never: behind paywall or login, watermarked previews, anything whose terms forbid reuse. Quote and show only the excerpt needed for commentary, with the publisher credited.

## Workflow

### 1. Find the footage (per beat)

For each beat in the script whose visual note says VIDEO, collect 3 candidates, pick the best, flag gaps.

Query patterns:
- `<person> keynote` / `<person> testimony` / `<person> interview`
- `<company> factory` / `<product> launch` / `<event> footage`
- `<place> drone footage` / `<topic> documentary`
- For historical events: `<person> <year> <event>` (e.g. "Steve Jobs Stanford 2005", "Musk PayPal 2000")

YouTube search via yt-dlp (no API key needed):
```sh
~/workspace/.ytdlp-venv/bin/yt-dlp --no-playlist --flat-playlist --print "%(id)s | %(title)s | %(duration)s" "ytsearch5:<query>"
# Pick the best id, then download it:
~/workspace/.ytdlp-venv/bin/yt-dlp --no-playlist -f "bestvideo[height<=1080]+bestaudio/best[height<=1080]" -o '<stem>-%(id)s.%(ext)s' 'https://www.youtube.com/watch?v=<id>'
```

Pexels Videos (free stock, direct download):
```sh
# Search the Pexels video page, take the direct videos.pexels.com URL from the page.
curl -fsSL -A 'Mozilla/5.0' -o '<stem>.mp4' '<videos.pexels.com direct URL>'
```

Wikimedia Commons video:
```sh
curl -fsSL --max-time 30 -A 'VideoBroll/1.0' \
 'https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrsearch=<query>&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url%7Cextmetadata%7Csize&iiurlwidth=1600'
# Filter results for .webm / .ogv files, take the full-resolution URL.
```

### 2. Find the moment (watch, don't guess)

Never trim blind. Watch the source (or read its transcript / description) and note the exact timestamp where the moment happens. For a YouTube video, use `--write-auto-subs` or the description to locate the moment, or scrub with ffprobe + frame extraction:
```sh
# Extract a frame every 10 seconds to find the moment visually:
ffmpeg -v error -y -i <source>.mp4 -vf "fps=1/10,scale=320:-1" frames/frame-%03d.jpg
```

### 3. Trim to the beat

Cut the exact seconds the beat needs. Always re-encode (never `-c copy` when cropping or scaling).

```sh
# Trim + crop to 9:16 vertical + scale to 1080x1920 + 30fps:
ffmpeg -v error -y -ss <start> -t <duration> -i <source>.mp4 \
 -vf "crop=ih*9/16:ih,scale=1080:1920,fps=30" \
 -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 128k \
 <beat-id>.mp4

# Trim only (no crop), when the source is already vertical:
ffmpeg -v error -y -ss <start> -t <duration> -i <source>.mp4 \
 -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 128k \
 <beat-id>.mp4

# Verify the cut:
ffprobe -v error -show_entries format=duration -show_entries stream=width,height,r_frame_rate -of default=noprint_wrappers=1 <beat-id>.mp4
```

Crop notes:
- `crop=ih*9/16:ih` crops the centre 9:16 slice from a landscape source. If the subject is off-centre, add an x offset: `crop=ih*9/16:ih:x:y`.
- If the source is 4K, add `scale=1080:1920` after the crop. If the source is already 1080p, the crop alone gives 608x1080, so scale up to 1080x1920.
- Keep the audio if the clip's natural sound matters; drop it (`-an`) if the video's VO will cover it.

### 4. Catalog it (manifest entry)

Same manifest format as asset-hunter (`03-assets/manifest.json`). Every clip gets an entry:
```
{ "id":"v01", "beat":"HOOK", "type":"video",
  "path":"03-assets/video/v01.mp4", "source_url":"", "publisher":"",
  "license":"press|CC-BY|PD|stock|fair-use-commentary", "credit":"Source: ...",
  "width":1080, "height":1920, "duration":3.0, "claim_id":"c1|null",
  "crop":"centre 9:16", "notes":"Trimmed 01:23-01:26 from source." }
```
Verify each file with `ffprobe` before listing it. Record the source timestamp range in `notes` so the cut is reproducible.

## Quality gate

- Video: 1080p or higher source, at least 3 seconds usable after the trim, no visible watermark, no burned-in captions that clash with ours, no tiny text.
- The trimmed clip must match its beat: the right person, the right moment, the right action. A generic clip that merely shows the topic is a gap, not a pick.
- If no real footage exists for a beat, say so in the gap list. Never silently substitute a still image and call it B-roll.

## Output

- `03-assets/video/`: the trimmed clips, named `<beat-id>.mp4` (e.g. `v01-hook.mp4`, `v02-coup.mp4`).
- `03-assets/manifest.json`: one entry per clip (see above).
- `03-assets/contact-sheet.png`: grid of one frame per clip, labeled with ids (for Gate B). Build with ffmpeg tile or ImageMagick montage.
- Gap list: beats with no good real footage, and what you tried.

## When to use this skill vs asset-hunter

- **video-broll (this skill):** the beat needs MOVING footage. Finding a video, trimming it, cropping it to 9:16.
- **asset-hunter:** the beat needs a still image, a logo, an evidence screenshot, or a chart rebuild.
- Both write to the same `03-assets/` folder and the same `manifest.json`. A video project uses both.
