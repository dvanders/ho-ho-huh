#!/bin/sh
# Render the puppets and the set with Blender, then pack them for the game.
# Needs blender, ImageMagick (magick) and cwebp. Takes a good 20 minutes.
set -e
cd "$(dirname "$0")/.."
T=${TMPDIR:-/tmp}/hohohuh-art; mkdir -p "$T" public/pup
for i in 0 1 2 3 4 5 6 7; do
  [ -f "$T/${i}_think_7.png" ] || blender -b -P art/puppets.py -- char $i "$T" > /dev/null
  for c in idle walk cheer wave think; do
    f=; for k in 0 1 2 3 4 5 6 7; do f="$f $T/${i}_${c}_$k.png"; done
    n=$i-$c; [ $c = idle ] && n=$i
    magick $f -resize 200x200 +append "$T/$n.png"; cwebp -quiet -q 82 -alpha_q 90 "$T/$n.png" -o public/pup/$n.webp
  done
done
[ -f "$T/set.png" ] || S=96 blender -b -P art/puppets.py -- set "$T/set.png" > /dev/null
cwebp -quiet -q 86 -alpha_q 90 "$T/set.png" -o public/pup/set.webp
[ -f "$T/logo.png" ] || blender -b -P art/puppets.py -- logo "$T/logo.png" > /dev/null
magick "$T/logo.png" -trim +repage -bordercolor none -border 24 "$T/logo_t.png"   # even margins all round
cwebp -quiet -q 86 -alpha_q 90 "$T/logo_t.png" -o public/pup/logo.webp
ls -la public/pup
