#!/bin/sh
# Start the game on this Mac and open it on the TV. Ctrl-C to stop.
#   ./play.sh               the default TV (see common.sh)
#   DEVICE=name ./play.sh   a TV registered with ares-setup-device under that name
#   ./play.sh --no-tv     just the server
. "$(dirname "$0")/common.sh"
if [ "$1" != "--no-tv" ]; then
  # installs (or updates) the app, then opens it; the game still starts if the TV is off
  if sh ./deploy.sh >/dev/null 2>&1; then ( sleep 1; ares-launch -d "$DEVICE" com.dvanders.hohohuh -p "{\"url\":\"$URL\"}" >/dev/null ) &
  else echo "Couldn't reach the TV ($DEVICE). Turn it on and run this again, or open the Ho Ho Huh? app on it."; fi
fi
# the natural voice, if it has been downloaded (see README); otherwise the Mac's built-in voice is used
if [ -f voice/kokoro-v1.0.onnx ] && command -v uv >/dev/null; then
  uv run -q --python 3.12 --with kokoro-onnx --with soundfile voice/tts.py $((PORT + 1)) & TTS=$!
  trap 'kill $TTS 2>/dev/null' EXIT INT TERM
fi
# caffeinate keeps the Mac awake while the game runs
caffeinate -i node server.js
