# Live and Next

The docs come in two variants, from two branches of this repository:

| Branch   | GitBook space   | Address                              | Documents                                   | `.cloud-ref`    |
| -------- | --------------- | ------------------------------------ | ------------------------------------------- | --------------- |
| `live`   | Heisenware Docs | docs.heisenware.com, the default     | the release in use, e.g. v93-2              | the release tag |
| `master` | Next            | docs.heisenware.com/next             | heisenware-cloud's master: the next release | `master`        |

Both are variants of the one site; readers switch at the top of the table of
contents. Neither name carries a version: which release has what is the
release notes' job, so GitBook needs nothing at a release.

Each is correct in itself: `.cloud-ref` names the heisenware-cloud code the
branch documents, and the generated reference is built from exactly that code.
Older releases keep no docs: a new release replaces the live docs.

## Where a change goes

* Something that is true for the release in use (a wrong sentence, a missing
  explanation, a reference page behind its tag): commit it on `live`, then
  merge `live` into `master`. Where master rewrote the page, master's version
  wins the conflict.
* Something only the next release has: `master` only.
* Never merge `master` into `live`. A release moves `live` forward instead.

To know where a feature belongs, ask heisenware-cloud:
`git merge-base --is-ancestor <commit> <release tag>`.

## Following the platform

A docs commit that follows code changes names the newest cloud commit it
has followed in the last paragraph of its message, the one with
`Co-Authored-By:`. Git reads only that paragraph as trailers, so no blank line
between them:

```
Cloud: 2cb67f9e1
Co-Authored-By: ...
```

Always a commit or a tag, never a branch name. `scripts/release/debt.sh` then
lists the cloud commits after it that the docs have not followed yet: the docs
debt. `scripts/reference/run.sh` regenerates the reference against
`.cloud-ref`; `--check` only reports.

## A release

When heisenware-cloud tags a release, run on `master` in the main checkout:

```bash
scripts/release/release.sh v94-0
```

It stops when a docs commit follows a cloud commit after the tag, when docs
debt is left (`--force` goes on anyway), or when the reference is stale
against the tag. Otherwise it tags the docs `v94-0`, moves `live` forward to
that commit and gives `master` its `.cloud-ref` back. Then push:
`git push origin master live v94-0`. GitBook imports both branches by itself.

A docs fix for a patch release (v94-1) is the same: `release.sh v94-1` once
the cloud tag exists.
