"""Generic MCP driver: execute a chunk of Blender Python via the MCP server.

Usage:
  venv/bin/python mcp_exec.py --file /path/to/code.py
  venv/bin/python mcp_exec.py --code "import bpy; print(bpy.data.scenes.keys())"

Spawns a fresh MCP server (stdio) per call; Blender itself keeps state.
Read timeout is generous (25 min) so a full-res still render fits in one call.
"""
import asyncio
import datetime
import sys
import time

from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client


async def main():
    if sys.argv[1] == "--file":
        with open(sys.argv[2]) as f:
            code = f.read()
    elif sys.argv[1] == "--code":
        code = sys.argv[2]
    else:
        print("usage: mcp_exec.py --file PATH | --code CODE")
        sys.exit(2)

    params = StdioServerParameters(
        command="/home/hatch/workspace/blender-test/venv/bin/python",
        args=["-m", "blender_mcp.server"],
    )
    async with stdio_client(params) as (read, write):
        async with ClientSession(read, write) as session:
            await session.initialize()
            t0 = time.time()
            res = await session.call_tool(
                "execute_blender_code",
                {"code": code, "user_prompt": "gpu-in-3d build"},
                read_timeout_seconds=datetime.timedelta(seconds=1500),
            )
            print("took %.1fs" % (time.time() - t0))
            for c in res.content:
                print(getattr(c, "text", str(c))[:6000])


asyncio.run(main())
