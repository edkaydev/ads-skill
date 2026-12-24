#!/usr/bin/env bash
# Check a rendered Soko ad video against its spec.
#
# Usage:
#   check-deliverable.sh <video.mp4> [expectedWidth expectedHeight expectedSeconds]
#
# Examples:
#   check-deliverable.sh out/soko-trial-1080x1920-15s.mp4 1080 1920 15
#   check-deliverable.sh out/soko-trial-square.mp4 1080 1080 15
#
# Exits 0 only when every hard check passes. Needs: ffprobe (and ffmpeg for loudness).
set -uo pipefail

FILE="${1:-}"
WANT_W="${2:-}"
WANT_H="${3:-}"
WANT_S="${4:-}"

if [ -z "$FILE" ] || [ ! -f "$FILE" ]; then
  echo "FAIL  file not found: ${FILE:-<none>}"
  echo "usage: $(basename "$0") <video.mp4> [expectedWidth expectedHeight expectedSeconds]"
  exit 2
fi

FAIL=0
ok()   { printf 'PASS  %s\n' "$1"; }
bad()  { printf 'FAIL  %s\n' "$1"; FAIL=1; }
note() { printf 'INFO  %s\n' "$1"; }

# ---------- probe -------------------------------------------------------------
PROBE="$(ffprobe -v error -print_format json -show_format -show_streams "$FILE" 2>/dev/null)" || {
  bad "ffprobe could not read $FILE"; exit 1;
}
read -r V_CODEC V_W V_H V_FPS V_DUR V_PIX A_CODEC AUDIO_PRESENT < <(printf '%s' "$PROBE" | python3 -c '
import json, sys
from fractions import Fraction
j = json.load(sys.stdin)
v = next((s for s in j.get("streams", []) if s.get("codec_type") == "video"), None)
a = next((s for s in j.get("streams", []) if s.get("codec_type") == "audio"), None)
if not v:
    print("none 0 0 0 0 none none 0"); sys.exit(0)
rate = v.get("avg_frame_rate") or v.get("r_frame_rate") or "0/1"
try:
    fps = float(Fraction(rate))
except Exception:
    fps = 0.0
dur = v.get("duration") or j.get("format", {}).get("duration") or "0"
print(v.get("codec_name", "none"), v.get("width", 0), v.get("height", 0), round(fps, 3), round(float(dur), 3), v.get("pix_fmt", "none"), (a or {}).get("codec_name", "none"), 1 if a else 0)
')

echo "== $FILE"
echo "   video: ${V_CODEC} ${V_W}x${V_H} ${V_FPS} fps ${V_DUR}s ${V_PIX}   audio: $([ "$AUDIO_PRESENT" = "1" ] && echo "${A_CODEC}" || echo "none")"

# ---------- video checks ------------------------------------------------------
if [ "$V_CODEC" = "h264" ]; then ok "video codec is h264 (MP4 H.264)"; else bad "video codec is '${V_CODEC}', expected h264"; fi
case "$V_PIX" in yuv420p|yuvj420p) ok "pixel format is ${V_PIX}";; *) bad "pixel format is '${V_PIX}', expected yuv420p";; esac

if [ -n "$WANT_W" ] && [ "$V_W" != "$WANT_W" ]; then bad "width ${V_W} != expected ${WANT_W}"; else ok "width ${V_W}${WANT_W:+ (expected $WANT_W)}"; fi
if [ -n "$WANT_H" ] && [ "$V_H" != "$WANT_H" ]; then bad "height ${V_H} != expected ${WANT_H}"; else ok "height ${V_H}${WANT_H:+ (expected $WANT_H)}"; fi

read -r FPS_OK FPS_MSG < <(python3 - "$V_FPS" <<'PY'
import sys
fps = float(sys.argv[1])
ok = abs(fps - 30) < 0.02 or abs(fps - 60) < 0.02 or abs(fps - 25) < 0.02 or abs(fps - 24) < 0.02
print(1 if ok else 0, f"{fps:.3f} fps")
PY
)
if [ "$FPS_OK" = "1" ]; then ok "frame rate ${FPS_MSG}"; else note "frame rate ${FPS_MSG} (unusual — confirm it is intended)"; fi

if [ -n "$WANT_S" ]; then
  read -r DUR_OK DUR_MSG < <(python3 - "$V_DUR" "$WANT_S" <<'PY'
import sys
got, want = float(sys.argv[1]), float(sys.argv[2])
ok = abs(got - want) <= 0.12
print(1 if ok else 0, f"duration {got:.3f}s vs expected {want:.3f}s (±0.12s)")
PY
)
  if [ "$DUR_OK" = "1" ]; then ok "$DUR_MSG"; else bad "$DUR_MSG"; fi
else
  ok "duration ${V_DUR}s"
fi

# full decode check (catches corrupt tails / broken streams)
if ffmpeg -v error -xerror -i "$FILE" -f null - >/dev/null 2>&1; then ok "full decode without errors"; else bad "ffmpeg reported decode errors"; fi

# ---------- audio + loudness --------------------------------------------------
if [ "$AUDIO_PRESENT" = "1" ]; then
  ok "audio track present (${A_CODEC})"
  LN="$(ffmpeg -hide_banner -nostats -i "$FILE" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')"
  read -r LN_OK LN_MSG < <(printf '%s' "$LN" | python3 -c '
import json, sys
raw = sys.stdin.read().strip()
try:
    j = json.loads(raw)
    i = float(j["input_i"]); tp = float(j["input_tp"]); lra = float(j["input_lra"])
except Exception:
    print("0", "could not measure loudness"); sys.exit(0)
ok = (-16.5 <= i <= -12.5) and (tp <= -1.4)
print(1 if ok else 0, f"integrated {i} LUFS (target ≈ −14, web −16 ok) · true peak {tp} dBTP (≤ −1.5) · LRA {lra}")
')
  if [ "$LN_OK" = "1" ]; then ok "$LN_MSG"; else bad "$LN_MSG"; fi
else
  note "no audio track — loudness check skipped (silent cut: fine for drafts; finished social ads usually carry music/SFX)"
fi

echo
if [ "$FAIL" = "0" ]; then echo "RESULT: PASS"; exit 0; else echo "RESULT: FAIL — fix the FAIL lines and re-check"; exit 1; fi
