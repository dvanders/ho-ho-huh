#!/bin/sh
# Package the TV app and install it. Does not open it.   DEVICE=name ./deploy.sh
# To make the TV app open the copy on Cloudflare:   GAME_URL=https://… ./deploy.sh
set -e
. "$(dirname "$0")/common.sh"
echo "window.GAME_URL = '$URL';" > app/config.js
V=$(node -p "require('./app/appinfo.json').version")
ares-package --no-minify -o build app
ares-install -d "$DEVICE" "build/com.dvanders.hohohuh_${V}_all.ipk"
