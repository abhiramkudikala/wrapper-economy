#!/usr/bin/env bash
# Watcher for the ai-steals-car-chips Chatterbox re-voice.
# Waits until no other render_voiceover_chatterbox.py is running AND
# MemAvailable > 3000 MB, then launches this video's chunked render.
# (Five sibling re-voice jobs share one 8GB VM; a single-shot generate
# OOM-kills when run concurrently, and parallel runs split the 1.5 CPUs,
# so serialized execution is faster overall. The chunked render is
# resumable from vo_chunks/, so an interruption loses at most one chunk.)
# Gives up after 300 minutes without starting anything.
# Mirrors meta-comeback / oracle-ai-risk watch_and_render.sh (same batch
# convention). Three launches were OOM-killed before this watcher existed
# (two single-shot, one chunked during a concurrent sibling render, one
# chunked at 84s into model load with only 1905MB available) — the
# MemAvailable gate is what was missing.
set -u
BASE="$HOME/workspace/content-creation/videos/ai-steals-car-chips/03-assets/audio"
LOG="$BASE/watcher.log"
echo "$(date -u +%FT%TZ) watcher started (pid $$)" >> "$LOG"
for i in $(seq 1 300); do
  others=$(pgrep -f "render_voiceover_chatterbo[x]" || true)
  # Count ONLY real python render processes: sibling agents also leave
  # bash wrappers/watchers whose cmdlines merely CONTAIN the script name.
  # A real render has comm == python and cwd under a video's audio dir.
  n_other=0
  for p in $others; do
    comm=$(cat "/proc/$p/comm" 2>/dev/null || echo "?")
    [ "$comm" = "python" ] || continue
    cwd=$(readlink "/proc/$p/cwd" 2>/dev/null || echo "?")
    case "$cwd" in
      *ai-steals-car-chips*) ;;
      *) n_other=$((n_other + 1));;
    esac
  done
  avail=$(awk '/MemAvailable/ {print int($2/1024)}' /proc/meminfo)
  echo "$(date -u +%FT%TZ) check $i: other_renders=$n_other avail=${avail}MB" >> "$LOG"
  if [ "$n_other" -eq 0 ] && [ "$avail" -gt 3000 ]; then
    echo "$(date -u +%FT%TZ) window open (avail ${avail}MB) — starting ai-steals-car-chips render" >> "$LOG"
    cd "$BASE" || exit 1
    env -u no_proxy -u NO_PROXY -u NODE_USE_ENV_PROXY HF_HUB_DISABLE_XET=1 \
      TMPDIR="$HOME/tmp" "$HOME/chatterbox-env/bin/python" \
      render_voiceover_chatterbox.py > render-chatterbox.log 2>&1
    echo "$(date -u +%FT%TZ) render exited $?" >> "$LOG"
    exit 0
  fi
  sleep 60
done
echo "$(date -u +%FT%TZ) watcher timed out after 300 min without starting" >> "$LOG"
exit 0
