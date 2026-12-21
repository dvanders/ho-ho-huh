#!/bin/sh
# Render the puppets and the set with Blender, then pack them for the game.
# Needs blender, ImageMagick (magick) and cwebp. Takes about 15 minutes on a laptop.
set -e
cd "$(dirname "$0")/.."
T=${TMPDIR:-/tmp}/hohohuh-art; mkdir -p "$T" public/pup
for i in 0 1 2 3 4 5 6 7; do
  [ -f "$T/${i}_7.png" ] || blender -b -P art/puppets.py -- char $i "$T" > /dev/null
  magick "$T/${i}_0.png" "$T/${i}_1.png" "$T/${i}_2.png" "$T/${i}_3.png" "$T/${i}_4.png" "$T/${i}_5.png" "$T/${i}_6.png" "$T/${i}_7.png" +append "$T/$i.png"
  cwebp -quiet -q 84 -alpha_q 90 "$T/$i.png" -o public/pup/$i.webp
done
[ -f "$T/set.png" ] || S=96 blender -b -P art/puppets.py -- set "$T/set.png" > /dev/null
cwebp -quiet -q 86 -alpha_q 90 "$T/set.png" -o public/pup/set.webp
[ -f "$T/logo.png" ] || blender -b -P art/puppets.py -- logo "$T/logo.png" > /dev/null
magick "$T/logo.png" -trim +repage -bordercolor none -border 24 "$T/logo_t.png"   # even margins all round
cwebp -quiet -q 86 -alpha_q 90 "$T/logo_t.png" -o public/pup/logo.webp
ls -la public/pup
