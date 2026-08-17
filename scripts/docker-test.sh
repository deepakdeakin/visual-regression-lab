#!/usr/bin/env bash
# Runs the visual suite inside the official Playwright container.
#
# Font rasterisation differs between operating systems, so a baseline is only
# meaningful against the renderer that produced it. Running here means a
# developer on macOS, a developer on Windows and CI all compare identical
# pixels.
set -euo pipefail

IMAGE="mcr.microsoft.com/playwright:v1.62.1-noble"

exec docker run --rm \
  -v "$(pwd)":/work \
  -w /work \
  -e CI="${CI:-}" \
  -e INJECT_REGRESSION="${INJECT_REGRESSION:-}" \
  --ipc=host \
  "$IMAGE" \
  npx playwright test "$@"
