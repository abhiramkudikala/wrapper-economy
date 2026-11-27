"""Schedule Buffer wave 1 (Days 1-2) for @thewrapper.economy via the custom Buffer connector."""
import subprocess

CHANNEL_ID = "6af2425062b70b94b0d6e700"  # Instagram thewrapper.economy
HELPER = "/home/hatch/workspace/custom-connectors/custom.buffer/bin/buffer.py"

POSTS = [
    {
        "day": 1,
        "due_at": "2026-11-10T13:30:00.000Z",  # 19:00 IST Tue Nov 10
        "video_url": "https://muse.ai/files/1308542612348655/2810982899340454/gjzb6d7z7cwbrjjbnfste0s0/final.mp4",
        "thumb_ms": 1000,
        "caption_file": "/home/hatch/workspace/content-creation/buffer-queue/captions/day-01.txt",
    },
    {
        "day": 2,
        "due_at": "2026-11-11T13:30:00.000Z",  # 19:00 IST Wed Nov 11
        "video_url": "https://muse.ai/files/1308542612348655/2644425172678091/wwho4bljnotsgrpk819o84cs/final.mp4",
        "thumb_ms": 2000,
        "caption_file": "/home/hatch/workspace/content-creation/buffer-queue/captions/day-02.txt",
    },
]

for post in POSTS:
    with open(post["caption_file"]) as f:
        text = f.read().strip()
    cmd = [
        "python3", HELPER, "create",
        "--channel-id", CHANNEL_ID,
        "--text", text,
        "--mode", "customScheduled",
        "--due-at", post["due_at"],
        "--video-url", post["video_url"],
        "--instagram-type", "reel",
        "--thumbnail-offset-ms", str(post["thumb_ms"]),
    ]
    r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    print(f"--- Day {post['day']} (due {post['due_at']}) ---")
    print("STDOUT:", r.stdout.strip())
    print("STDERR:", r.stderr.strip())
    print("EXIT:", r.returncode)
