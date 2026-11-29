#!/usr/bin/env sh
set -eu

ROOT="$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)"
PAGEFIND="$ROOT/node_modules/.bin/pagefind"
if [ ! -e "$PAGEFIND" ]; then
	echo "postbuild: pagefind not found at $PAGEFIND (run npm install)" >&2
	exit 1
fi

SITE="$ROOT/dist"

"$PAGEFIND" --site "${SITE}/"
node "$ROOT/scripts/generate-markdown-pages.mjs"
node "$ROOT/scripts/restore-legacy-images.mjs" "$SITE"

# Ahrefs (and browsers) request both; one deploy artifact must include the full Pagefind bundle.
for f in pagefind-ui.css pagefind-ui.js; do
	if [ ! -f "$SITE/pagefind/$f" ]; then
		echo "postbuild: missing $SITE/pagefind/$f after pagefind" >&2
		exit 1
	fi
done
