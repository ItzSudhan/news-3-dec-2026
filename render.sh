#!/bin/sh
# Render layout/map.html to entry.png (1024x1024) with headless Chrome.
# If the PNG is over 1 MiB, re-encode it as a high-quality JPEG that keeps the name entry.png.
set -eu
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
OUT="$PWD/entry.png"
"$CHROME" --headless --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1024,1024 --screenshot="$OUT" "file://$PWD/layout/map.html" 2>/dev/null
SIZE=$(stat -f %z "$OUT")
echo "entry.png: $SIZE bytes"
if [ "$SIZE" -gt 1048576 ]; then
  sips -s format jpeg -s formatOptions 92 "$OUT" --out "$OUT.jpg" >/dev/null
  mv "$OUT.jpg" "$OUT"
  echo "re-encoded as JPEG: $(stat -f %z "$OUT") bytes"
fi
sips -g pixelWidth -g pixelHeight "$OUT" | tail -2
