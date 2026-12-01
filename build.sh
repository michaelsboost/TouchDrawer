
#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "$0")"

# Ensure Node.js and npm are installed
if ! command -v node >/dev/null || ! command -v npm >/dev/null; then
  pkg install nodejs-lts -y
fi

# Install dependencies with Android/Termux compatibility
echo "Installing dependencies..."
npm install \
  --no-bin-links \
  --ignore-scripts \
  --no-audit \
  --no-fund

# Build TouchDrawer
echo "Building TouchDrawer..."
node scripts/build.cjs

# Validate the build
echo "Running project checks..."
npm run check

echo ""
echo "TouchDrawer built successfully!"
