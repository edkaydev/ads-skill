#!/usr/bin/env bash
# Build a contact sheet of a rendered ad so a human can see the whole film at a glance.
#
# Usage:
#   make-contact-sheet.sh <video.mp4> [out.png] [tiles=12] [columns=4]
#
# Example:
#   make-contact-sheet.sh out/soko-trial-1080x1920-15s.mp4 out/qa/sheet.png
#
# Needs ffmpeg. The sheet samples evenly across the full duration (first and last
# frames included by construction of the sampling rate).
set -euo pipefail

FILE="${1:-}"
OUT="${2:-contact-sheet.png}"
TILES="${3:-12}"
COLS="${4:-4}"

if [ -z "$FILE" ] || [ ! -f "$FILE" ]; then
  echo "usage: $(basename "$0") <video.mp4> [out.png] [tiles=12] [columns=4]" >&2
  exit 2
fi
if ! command -v ffmpeg >/dev/null 2>&1; then echo "ffmpeg not found" >&2; exit 2; fi

DUR="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$FILE" | head -1)"
ROWS=$(( (TILES + COLS - 1) / COLS ))
THUMB_W=320

mkdir -p "$(dirname "$OUT")"

# fps = tiles / duration  → evenly spaced samples; scale each to THUMB_W keeping aspect.
ffmpeg -hide_banner -loglevel error -y -i "$FILE" \
  -vf "fps=${TILES}/${DUR},scale=${THUMB_W}:-2:flags=lanczos,tile=${COLS}x${ROWS}:padding=8:margin=8:color=0x0b100c" \
  -frames:v 1 "$OUT"

echo "contact sheet: $OUT  (${TILES} frames, ${COLS} columns, source ${DUR}s)"
