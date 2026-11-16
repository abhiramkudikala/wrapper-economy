#!/usr/bin/env bash
# Fast preview cut using ffmpeg only. The Remotion build is the editable final source.
set -euo pipefail
cd "$(dirname "$0")"

FONT="fonts/arialbd.ttf"
F="fontfile=$FONT:fontcolor=white:fontsize=78:x=(w-text_w)/2"

ffmpeg -y -f lavfi -i "color=c=0x0B0D10:s=1080x1920:r=30:d=58" \
  -vf "drawtext=$F:y=620:text='NUMBER ONE IN THE WORLD.':enable='between(t,0,3)',drawtext=$F:y=740:text='YOU CANNOT USE IT.':enable='between(t,1,3)',drawtext=fontfile=$FONT:fontcolor=0x2E6BFF:fontsize=52:x=(w-text_w)/2:y=560:text='FABLE 5.2  =  65':enable='between(t,12,25)',drawtext=fontfile=$FONT:fontcolor=white:fontsize=96:x=(w-text_w)/2:y=700:text='\$26.54 / TASK':enable='between(t,18,25)',drawtext=fontfile=$FONT:fontcolor=white:fontsize=64:x=(w-text_w)/2:y=600:text='GEMINI 4 CARBON':enable='between(t,25,38)',drawtext=fontfile=$FONT:fontcolor=0x2E6BFF:fontsize=44:x=(w-text_w)/2:y=720:text='AT LAUNCH - LIMITED ACCESS':enable='between(t,27,38)',drawtext=$F:y=600:text='RANKING IS NOT THE PRODUCT.':enable='between(t,38,50)',drawtext=fontfile=$FONT:fontcolor=white:fontsize=66:x=(w-text_w)/2:y=680:text='THE BEST MODEL IS THE ONE YOU CAN CALL.':enable='between(t,50,58)',drawtext=fontfile=$FONT:fontcolor=0x8A94A6:fontsize=40:x=(w-text_w)/2:y=820:text='EVERYTHING ELSE IS A SCREENSHOT.':enable='between(t,53,58)',drawtext=fontfile=$FONT:fontcolor=white@0.6:fontsize=28:x=w-text_w-56:y=h-text_h-52:text='@thewrapper.economy':enable='gte(t,0)'" \
  -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -movflags +faststart ../out/preview.mp4

echo "preview written: ../out/preview.mp4"
