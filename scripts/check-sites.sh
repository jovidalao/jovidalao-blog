#!/usr/bin/env bash
# Builds and verifies the named sites (home, peelday, converloop), or all three.
# They share .next and out, so one checkout can only build them in turn.
set -euo pipefail
cd "$(dirname "$0")/.."
[ $# -gt 0 ] || set -- peelday converloop home
pnpm test
for site in "$@"; do
  export SITE=$site
  pnpm build
  pnpm typecheck
  pnpm check:static
done
