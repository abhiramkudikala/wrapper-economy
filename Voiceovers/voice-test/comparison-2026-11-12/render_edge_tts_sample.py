#!/usr/bin/env python3
"""Try Edge TTS once with a fresh approach: proxy passed explicitly to
edge_tts.Communicate (not via env vars), SSL CA already appended to certifi.
Voice: en-US-ChristopherNeural (natural male narrator).
Output: ~/workspace/content-creation/voice-test/comparison-2026-11-12/edge-tts-sample.mp3
If the WebSocket handshake fails, report and stop (one attempt only).
"""
import asyncio
import os
import sys

OUT = os.path.expanduser("~/workspace/content-creation/voice-test/comparison-2026-11-12/edge-tts-sample.mp3")
TEXT = "The man who built the AI boom is gone. Nvidia announced today that Jensen Huang has resigned as president, CEO, and board member, effective immediately. The board met last night. Today, Huang was out."
VOICE = "en-US-ChristopherNeural"

# Proxy from env (same one the sandbox uses for egress)
PROXY = os.environ.get("https_proxy") or os.environ.get("HTTPS_PROXY")
print("proxy:", "set" if PROXY else "NOT SET", flush=True)

import edge_tts


async def main():
    communicate = edge_tts.Communicate(TEXT, VOICE, proxy=PROXY)
    await communicate.save(OUT)
    print(f"saved {OUT}", flush=True)


try:
    asyncio.run(main())
except Exception as e:
    print(f"EDGE TTS FAILED: {type(e).__name__}: {e}", flush=True)
    sys.exit(1)
