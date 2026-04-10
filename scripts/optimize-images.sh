#!/usr/bin/env bash
# ────────────────────────────────────────────────────────────────
# optimize-images.sh
# Converts portfolio & about images to WebP using sharp-cli.
#
# Usage:
#   ./scripts/optimize-images.sh          # optimize all images
#   ./scripts/optimize-images.sh --dry    # preview what would be done
# ────────────────────────────────────────────────────────────────
set -euo pipefail
shopt -s nullglob

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORTFOLIO_DIR="$ROOT/src/content/portfolio"
ABOUT_DIR="$ROOT/src/content/about"

PORTFOLIO_MAX_WIDTH=1200
ABOUT_MAX_WIDTH=800
DRY_RUN=false

[[ "${1:-}" == "--dry" ]] && DRY_RUN=true

# Check sharp-cli availability
if ! npx sharp-cli --version &>/dev/null; then
  echo "Error: sharp-cli not found. Install it with: npm i -D sharp-cli"
  exit 1
fi

converted=0
skipped=0

convert_image() {
  local src="$1"
  local max_width="$2"
  local base="${src%.*}"
  local dest="${base}.webp"
  local ext="${src##*.}"
  ext="${ext,,}"

  # Skip if already a .webp
  [[ "$src" == *.webp ]] && return

  # Skip markdown / non-image files
  [[ "$src" =~ \.(jpg|jpeg|png|gif|tiff|bmp|pdf)$ ]] || return

  if $DRY_RUN; then
    echo "[dry] $src -> $dest (max ${max_width}px)"
    ((converted++)) || true
    return
  fi

  echo "Converting: $src"
  if [[ "$ext" == "pdf" ]]; then
    if command -v pdftoppm >/dev/null 2>&1; then
      local tmp_png
      tmp_png="$(mktemp --suffix=.png)"
      local tmp_base="${tmp_png%.png}"
      rm -f "$tmp_png"

      pdftoppm -singlefile -f 1 -l 1 -png "$src" "$tmp_base" >/dev/null 2>&1 || true
      if [[ -s "$tmp_png" ]]; then
        npx sharp-cli -i "$tmp_png" -o "$dest" resize "$max_width" 2>/dev/null || true
      fi
      rm -f "$tmp_png"
    else
      npx sharp-cli -i "$src" -o "$dest" resize "$max_width" 2>/dev/null || true
    fi
  else
    npx sharp-cli -i "$src" -o "$dest" resize "$max_width" 2>/dev/null || true
  fi

  if [[ -s "$dest" ]]; then
    rm "$src"
    echo "  -> $(basename "$dest") ($(du -h "$dest" | cut -f1))"
    ((converted++)) || true
  else
    rm -f "$dest"
    echo "  ✗ failed, keeping original"
    ((skipped++)) || true
  fi
}

echo "── Portfolio ($PORTFOLIO_DIR) ──"
for f in "$PORTFOLIO_DIR"/*.{jpg,jpeg,png,gif,tiff,bmp,pdf}; do
  [[ -f "$f" ]] || continue
  convert_image "$f" "$PORTFOLIO_MAX_WIDTH"
done

echo ""
echo "── About ($ABOUT_DIR) ──"
for f in "$ABOUT_DIR"/*.{jpg,jpeg,png,gif,tiff,bmp,pdf}; do
  [[ -f "$f" ]] || continue
  convert_image "$f" "$ABOUT_MAX_WIDTH"
done

echo ""
echo "Done: $converted converted, $skipped failed"
