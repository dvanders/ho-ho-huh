# Shared by the scripts here.
cd "$(dirname "$0")"
DEVICE="${DEVICE:-c2}"; PORT="${PORT:-8412}"; export PORT
# LG's webOS CLI, if it is installed next to this folder rather than globally
[ -d ../tools/node_modules/.bin ] && PATH="$(cd ../tools/node_modules/.bin && pwd):$PATH"
IP=$(ipconfig getifaddr en0 || ipconfig getifaddr en1) || { echo "No network found."; exit 1; }
URL="${GAME_URL:-http://$IP:$PORT}"   # GAME_URL=https://… uses the copy on Cloudflare instead
