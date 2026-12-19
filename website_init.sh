#!/usr/bin/env bash
# Turn exampleSite into your own site: config, sample posts, Makefile and scripts in one go.
#
# Usage (run from the root of a Hugo site):
#   hugo new site my-blog && cd my-blog
#   git init
#   git submodule add https://github.com/hollson/hugo-theme-dooz themes/hugo-theme-dooz
#   ./themes/hugo-theme-dooz/website_init.sh
set -euo pipefail

THEME_DIR="${THEME_DIR:-themes/hugo-theme-dooz}"
SRC="$THEME_DIR/exampleSite"

if [ ! -d "$SRC" ]; then
  echo "x $SRC not found"
  echo "  Run this from the root of your site, after adding the theme:"
  echo "  git submodule add https://github.com/hollson/hugo-theme-dooz $THEME_DIR"
  exit 1
fi

if [ ! -f config.toml ] && [ ! -f hugo.toml ]; then
  echo "x This does not look like a Hugo site root (no config.toml / hugo.toml)"
  echo "  Run: hugo new site my-blog && cd my-blog"
  exit 1
fi

# hugo new site writes hugo.toml, which clashes with exampleSite's config.toml; back it up first.
if [ -f hugo.toml ] && [ ! -f hugo.toml.bak ]; then
  mv hugo.toml hugo.toml.bak
  echo "- hugo.toml backed up as hugo.toml.bak (the example site uses config.toml)"
fi

# Copy the example site, skipping build artifacts and the build lock.
if command -v rsync >/dev/null 2>&1; then
  rsync -a \
    --exclude 'public' \
    --exclude 'resources' \
    --exclude '.hugo_build.lock' \
    --exclude '.DS_Store' \
    "$SRC/" ./
else
  (cd "$SRC" && tar --exclude=public --exclude=resources --exclude=.hugo_build.lock -cf - .) | tar -xf -
fi

echo "ok Example site copied into the current directory"
echo
echo "Next:"
echo "  1. Open config.toml and set baseURL, title, params.author and params.avatar"
echo "  2. make run        preview at http://localhost:1313"
echo "  3. Sample posts in content/post are yours to keep or delete"
