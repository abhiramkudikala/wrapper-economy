---
name: local-scheduling-and-queue
description: Approval-first bridge from finished post to scheduled post: Buffer queues, approval rules, and cadence. Use when scheduling or queueing content.
---

# Scheduling and Queue

## Approve before you schedule anything

- Never schedule, publish, or delete anything without Abhiram seeing exactly what will happen and saying yes.

- Treat tier 1 AI moments as draft first and queue only after his explicit approval, where tier 1 means a frontier model release, more than 1B dollars in AI funding or an IPO, landmark AI law or regulation, a major AI safety incident, or Stargate scale infrastructure news.

- Draft a tier 1 moment immediately and message him at once with the topic, the drafts, and the proposed times, then wait for his yes.

- Treat a moment as not tier 1 when you are in doubt, draft it, and wait for approval.

## Know the stack and the cadence

- Use Buffer free under account abhyyy559 for Instagram at thewrapper.economy as a Creator account, X as AbhiAbhyyy559, and LinkedIn as Abhiram Kudikala, all in Asia/Kolkata time.

- Remember that Buffer caps each channel queue at 10 posts and that all three channels are full with no spare channel, so refills happen as posts publish.

- Remember that the Buffer API has no upload endpoint, so upload reel and video files through the Buffer dashboard only and never claim an API upload happened.

- Use the LinkedIn CSV fallback only when Buffer LinkedIn fails, and rewrite the post by hand before uploading it.

- Schedule LinkedIn once a day at 10:00 IST through Buffer, in Tharun Naik style with a hook of one short punchy line alone, one sentence per line, 60 to 80 words, one emoji at the end, and no hashtags.

- Send a LinkedIn post as text only when no exact image describes the post, and attach only the exact image when one exists, with no generic image.

- Keep X at two posts a day, a 9:00 IST flagship and a 20:00 IST signal, since the November 11 change to once daily applied to LinkedIn only.

- Schedule Instagram reels for one a day at 19:00 IST for 365 days, and set shouldShareToFeed to true for reels.

- Send fast breaking news updates as Instagram carousels, not as full reel videos.

- Prefer the Instagram native scheduler over Buffer for Instagram because Buffer caps the queue at about 10 posts, and remember that the connector cannot list, edit, or cancel a scheduled post so he manages those in the Instagram app.

- Do not assume the native scheduler works, because it returned 403 for the Jensen future video on November 12, so try it, fall back to Buffer or the auto post path when it fails, and report the 403 plainly.

- Ask him before moving existing Buffer posts to the native scheduler, because the move decision is still open between moving them now and using the native scheduler only for new posts from November 20 onward.

- Treat Reddit as added as a fourth platform on November 11 with no connector or posting setup yet, so do not queue any Reddit post until that setup exists.

- Follow this skill when it disagrees with another skill on scheduling cadence or queue scope. This skill supersedes local_content_calendar on LinkedIn cadence, so schedule LinkedIn once a day at 10:00 IST and not two posts a day at 9:00 and 20:00, and it supersedes the Reddit parked lines in local_content_calendar and local_cross_platform_repurposing for queue status, so treat Reddit as an added fourth platform awaiting a posting setup and not as permanently parked.

- Keep this precedence to scheduling and queueing only. It does not change local_content_calendar ownership of planning rhythm, buckets, series, and reactive room, and it does not authorize local_cross_platform_repurposing to produce Reddit outputs. Do not queue any Reddit post until that setup exists.

- Treat the Saturday YouTube documentary in the weekly calendar as outside this skill, since it is not a Buffer slot here.

- Use no WoopSocial, no FeedHive, and no auto posting tools, and use no paid scheduler without his explicit approval.

## Check the connection first

- Check the Buffer connection with the Buffer connector first and confirm which channels are connected before loading anything.

- Say plainly when a channel has disconnected, and never claim a post was queued when it was not.

## Gather, validate, and confirm

- Gather finished content with text and media approved, the exact target accounts and platforms, and the schedule time with the timezone pinned to Asia/Kolkata.

- Stop and route incomplete or off brand content back to the content skills instead of scheduling it.

- Validate each platform before committing, including X thread length and breaks, Instagram carousel image specs, the LinkedIn 60 to 80 word limit with no hashtags, no em dashes in X cuts, and every hard number sourced.

- Reject any post that promises a link in the description or a DM reply from a comment unless it is true at post time, because comment to DM is not live.

- Show him what will go out, where it will go, and when it will go out with date, time, and timezone, get an explicit yes, then schedule it and report back exactly what was queued with timestamps.

## Keep the queue topped up

- Keep Buffer at least 3 days ahead as part of the daily drafting loop.

- Treat a channel dropping below 3 posts as the signal to draft the next batch.

## Available connectors

- Buffer, for listing channels, checking the queue, and scheduling posts through the Buffer API instead of the browser. The Buffer connector doc lives at custom.buffer under the custom connectors folder.

- Use muse.connector_search to find other connectors and muse.skill_search to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with Custom Connectors and MCPs, or build a custom connector.

## Alternatives for better results

- Use the Instagram native scheduler for new Instagram posts only after he picks how to handle the existing Buffer posts, since the move decision is still open.

- Fall back to Buffer or the auto post path when the native scheduler fails with 403, and tell him plainly that it failed instead of retrying silently.

- Draft a time sensitive post and message him at once with the topic and the draft when approval is still pending, rather than queueing it without his yes.
