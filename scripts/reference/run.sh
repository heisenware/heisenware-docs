#!/usr/bin/env bash
# Runs every reference generator against the heisenware-cloud code this branch
# documents: the ref named in .cloud-ref (live: the release tag, master: master).
#
# The code is exported from the cloud repository at that commit - never read
# from its working tree, which may hold work nobody has committed - into
# ~/.cache/heisenware-docs/cloud/<sha>. The export borrows the node_modules of
# the cloud checkout and builds mcp/dist, which mcp-tools reads. The three
# newest exports are kept.
#
# Usage:
#   scripts/reference/run.sh [--check] [--ref <ref>]
# --check  write nothing; exit 1 when a page is stale or functions finds drift
# --ref    another cloud ref than .cloud-ref, e.g. a tag before releasing it
#
# HEISENWARE_CLOUD names the cloud checkout (default: ../heisenware-cloud).

set -euo pipefail

DOCS=$(cd "$(dirname "$0")/../.." && pwd)
CLOUD_REPO=$(cd "${HEISENWARE_CLOUD:-$DOCS/../heisenware-cloud}" && pwd)
CACHE=${XDG_CACHE_HOME:-$HOME/.cache}/heisenware-docs/cloud

CHECK=()
REF=$(sed -n '1p' "$DOCS/.cloud-ref")
while [ $# -gt 0 ]; do
  case $1 in
    --check) CHECK=(--check) ;;
    --ref) REF=$2; shift ;;
    *) echo "run.sh: unknown argument $1" >&2; exit 2 ;;
  esac
  shift
done

SHA=$(git -C "$CLOUD_REPO" rev-parse --verify --quiet "$REF^{commit}") \
  || { echo "run.sh: '$REF' is no commit in $CLOUD_REPO" >&2; exit 2; }
CLOUD=$CACHE/$SHA

if [ ! -f "$CLOUD/.ready" ]; then
  echo "run.sh: exporting heisenware-cloud $REF (${SHA:0:9})"
  rm -rf "$CLOUD" && mkdir -p "$CLOUD"
  git -C "$CLOUD_REPO" archive "$SHA" | tar -x -C "$CLOUD"
  for dir in . connectors mcp; do
    ln -sfn "$CLOUD_REPO/$dir/node_modules" "$CLOUD/$dir/node_modules"
  done
  (cd "$CLOUD/mcp" && npm run --silent build >/dev/null)
  touch "$CLOUD/.ready"
  # keep the three newest exports
  ls -1dt "$CACHE"/*/ | tail -n +4 | xargs -r rm -rf
fi

echo "run.sh: the docs against heisenware-cloud $REF (${SHA:0:9})"
failed=0
for generator in glossary widgets migrations mcp-tools; do
  node "$DOCS/scripts/reference/$generator.mjs" --cloud "$CLOUD" "${CHECK[@]}" || failed=1
done
# functions is a drift report, not a generator: it writes nothing either way
node "$DOCS/scripts/reference/functions.mjs" --cloud "$CLOUD" "${CHECK[@]}" || failed=1
exit $failed
