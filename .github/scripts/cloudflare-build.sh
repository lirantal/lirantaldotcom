#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/../.."

bash .github/scripts/setup-npm.sh

# Workers Builds restores Astro's output before the build command. npm ci
# cleans node_modules, so move only the generated image caches out of its way.
cache=$(mktemp -d)
for dir in assets social-cards; do
  if [[ -d node_modules/.astro/$dir ]]; then
    mv "node_modules/.astro/$dir" "$cache/"
  fi
done
npm ci
mkdir -p node_modules/.astro
for dir in assets social-cards; do
  if [[ -d $cache/$dir ]]; then
    mv "$cache/$dir" node_modules/.astro/
    echo "Restored Astro $dir cache"
  fi
done
rmdir "$cache"

npm run cf:install
npm run build:cloudflare
