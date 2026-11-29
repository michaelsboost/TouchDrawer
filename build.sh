#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
command -v node >/dev/null || { echo 'Install Node.js: pkg install nodejs-lts'; exit 1; }
if ! node -e "require('acorn');require('postcss')" >/dev/null 2>&1; then npm install --ignore-scripts --no-audit --no-fund; fi
node scripts/build.cjs
npm run check
