#!/usr/bin/env bash
# Lists the heisenware-cloud commits this branch's docs have not followed yet:
# those after the newest `Cloud: <ref>` line in a docs commit message, up to
# the ref in .cloud-ref. Commits that change only tests or CI are left out.
#
# A docs commit that follows the platform names the cloud commit it has
# followed up to in the last paragraph of its message (git's trailers):
#
#   Cloud: 2cb67f9e1
#   Co-Authored-By: ...
#
# Usage:
#   scripts/release/debt.sh [--ref <ref>] [--since <ref>]
# --ref    another cloud ref than .cloud-ref
# --since  start after this cloud ref instead of the newest Cloud: line

set -euo pipefail

DOCS=$(cd "$(dirname "$0")/../.." && pwd)
CLOUD_REPO=$(cd "${HEISENWARE_CLOUD:-$DOCS/../heisenware-cloud}" && pwd)

REF=$(sed -n '1p' "$DOCS/.cloud-ref")
# the branch's own line: on master, the Cloud: lines live brings in by a
# merge name the release, not how far master has followed
SINCE=$(git -C "$DOCS" log --first-parent --format='%(trailers:key=Cloud,valueonly)' | grep -m1 . || true)
while [ $# -gt 0 ]; do
  case $1 in
    --ref) REF=$2; shift ;;
    --since) SINCE=$2; shift ;;
    *) echo "debt.sh: unknown argument $1" >&2; exit 2 ;;
  esac
  shift
done
[ -n "$SINCE" ] || { echo "debt.sh: no Cloud: line in the docs history; name one with --since" >&2; exit 2; }

for r in "$SINCE" "$REF"; do
  git -C "$CLOUD_REPO" rev-parse --verify --quiet "$r^{commit}" >/dev/null \
    || { echo "debt.sh: '$r' is no commit in $CLOUD_REPO" >&2; exit 2; }
done

count=$(git -C "$CLOUD_REPO" rev-list --count --no-merges "$SINCE..$REF" -- . \
  ':!**/test/**' ':!**/tests/**' ':!**/*.test.*' ':!.github')
echo "debt.sh: $count cloud commit(s) after $SINCE up to $REF that the docs have not followed"
git -C "$CLOUD_REPO" log --reverse --no-merges --date=short --format='%h %ad %s' "$SINCE..$REF" -- . \
  ':!**/test/**' ':!**/tests/**' ':!**/*.test.*' ':!.github'
