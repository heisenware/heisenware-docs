#!/usr/bin/env bash
# Makes the docs of master the live docs when heisenware-cloud releases <tag>.
# Run it on master in the main checkout, after the cloud tag exists.
#
#  1. Every `Cloud:` line in the docs commits since live must be part of the
#     tag: a docs change that follows a later cloud commit would describe
#     something the release does not have. The script stops and names them.
#  2. It lists the docs debt: cloud commits up to the tag the docs have not
#     followed (scripts/release/debt.sh). With debt it stops, unless --force.
#  3. .cloud-ref becomes <tag>, and the reference must be up to date against
#     the tag (scripts/reference/run.sh --check).
#  4. That commit gets the docs tag <tag>, and live moves forward to it.
#  5. A second commit gives master .cloud-ref = master again: Next follows
#     the platform's master.
#
# Nothing is pushed; the script prints the push at the end.
#
# Usage:
#   scripts/release/release.sh <tag> [--force]

set -euo pipefail

DOCS=$(cd "$(dirname "$0")/../.." && pwd)
CLOUD_REPO=$(cd "${HEISENWARE_CLOUD:-$DOCS/../heisenware-cloud}" && pwd)
TAG=${1:?usage: release.sh <tag> [--force]}
FORCE=${2:-}
cd "$DOCS"

[ "$(git branch --show-current)" = master ] || { echo "release.sh: run it on master" >&2; exit 2; }
[ -z "$(git status --porcelain)" ] || { echo "release.sh: the working tree is not clean" >&2; exit 2; }
git -C "$CLOUD_REPO" rev-parse --verify --quiet "refs/tags/$TAG" >/dev/null \
  || { echo "release.sh: heisenware-cloud has no tag $TAG" >&2; exit 2; }
git rev-parse --verify --quiet "refs/tags/$TAG" >/dev/null \
  && { echo "release.sh: the docs already have a tag $TAG" >&2; exit 2; }
git merge-base --is-ancestor live master \
  || { echo "release.sh: live has commits master lacks; merge live into master first" >&2; exit 2; }

echo "== 1. docs commits that follow cloud commits after $TAG"
late=0
while read -r commit; do
  for ref in $(git log -1 --format='%(trailers:key=Cloud,valueonly)' "$commit"); do
    if ! git -C "$CLOUD_REPO" merge-base --is-ancestor "$ref" "$TAG" 2>/dev/null; then
      echo "  $(git log -1 --format='%h %s' "$commit")  (Cloud: $ref)"
      late=1
    fi
  done
done < <(git rev-list live..master)
[ $late = 0 ] && echo "  none" || { echo "release.sh: these describe more than $TAG; release from master only once they are" >&2; exit 1; }

echo "== 2. docs debt up to $TAG"
debt=$("$DOCS/scripts/release/debt.sh" --ref "$TAG")
echo "$debt"
if [ "$(echo "$debt" | sed -n '1s/^debt.sh: \([0-9]*\).*/\1/p')" != 0 ] && [ "$FORCE" != --force ]; then
  echo "release.sh: follow these commits first (or record what needs no docs), or run with --force" >&2
  exit 1
fi

echo "== 3. the reference against $TAG"
echo "$TAG" > .cloud-ref
if ! "$DOCS/scripts/reference/run.sh" --check; then
  git checkout -- .cloud-ref
  echo "release.sh: regenerate with scripts/reference/run.sh --ref $TAG and commit first" >&2
  exit 1
fi

echo "== 4. tag $TAG, live moves forward"
git commit -q -m "The docs describe $TAG" -m "Cloud: $TAG" .cloud-ref
git tag -a "$TAG" -m "The docs of heisenware-cloud $TAG"
livetree=$(git worktree list --porcelain | awk '/^worktree /{w=$2} /^branch refs\/heads\/live$/{print w}')
if [ -n "$livetree" ]; then
  git -C "$livetree" merge -q --ff-only "$TAG"
else
  git branch -f live "$TAG"
fi

echo "== 5. Next follows master again"
echo master > .cloud-ref
git commit -q -m "Next follows the platform's master again" .cloud-ref

echo
echo "Done. Push with:"
echo "  git push origin master live $TAG"
echo "Then rename the Next variant in GitBook to the version that comes after $TAG."
