#!/usr/bin/env node
/**
 * Generates the block of reference/older-apps.md from the migration
 * registry in heisenware-cloud (mcp/src/core/migrationRules.json).
 *
 * That registry is the platform's single source of truth for what an App
 * built on an older version has to change: `check_migration` applies it to
 * one App's records, `describe_app` says in one line that an App leans on
 * it, and this page is the same list for people. A rule is added there when
 * a change breaks what older Apps do, never as a "was" in the platform law
 * - so this page must never be written by hand either.
 *
 * Which rules the page carries: those of a change after v93-0 (OLDEST), the
 * oldest version still in the field (Burkhard, 2026-12-11). The registry
 * keeps the older ones, for an App file from then that is imported; `--all`
 * renders them too.
 *
 * `refs` (issue numbers) is deliberately left out: it is internal.
 *
 * The division of labour, settled deliberately and meant to stay (2026-11-16):
 * this page and the release note BOTH speak about what breaks, and neither
 * absorbs the other.
 *  - Here belongs what the platform can check: one rule per change, in the
 *    registry's own words, complete, and applied to an App by
 *    `check_migration`. Nobody writes an entry here by hand; a missing one
 *    is a rule missing from the registry.
 *  - In release-notes/ belongs what a release note is for: the story of the
 *    release, the items no rule can carry (member roles at a first start,
 *    environment variables, a connector that changed throughout), and more
 *    context than a rule's two sentences. It links here for the full list.
 * So do not delete the note's prose because this page exists, and do not add
 * a note-only fact to the registry to make it appear here.
 *
 * Usage:
 *   node scripts/reference/migrations.mjs [--cloud <path>] [--check] [--all]
 * --cloud  the heisenware-cloud checkout (default: ../heisenware-cloud)
 * --check  write nothing; exit 1 when the page is stale
 * --all    include the changes up to v93-0
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const DOCS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const OUT = path.join(DOCS, 'reference', 'older-apps.md')

const args = process.argv.slice(2)
const argAfter = flag => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined)
const CLOUD = path.resolve(argAfter('--cloud') ?? path.join(DOCS, '..', 'heisenware-cloud'))
const CHECK = args.includes('--check')
const ALL = args.includes('--all')
const SOURCE = path.join(CLOUD, 'mcp', 'src', 'core', 'migrationRules.json')

const START = '<!-- generated -->'
const END = '<!-- /generated -->'

/** The oldest version in the field: what changed up to it, no App has to change any more. */
const OLDEST = [93, 0]

/** Whether a version comes after OLDEST: `v93-1` and `v94-0` do, `v93-0` and every `v93-beta34` do not. */
function isLater (version) {
  const [, major, pre, minor] = /^v(\d+)-([a-z]*)(\d+)$/.exec(version) ?? []
  if (major === undefined) throw new Error(`migrations: cannot read the version '${version}'`)
  if (Number(major) !== OLDEST[0]) return Number(major) > OLDEST[0]
  return pre === '' && Number(minor) > OLDEST[1]
}

/**
 * The areas in the order a reader meets them, with the heading each one
 * gets. The registry's own `area` values are engineering words; a reader
 * looks for the part of the App that breaks.
 */
const AREAS = [
  ['engine', 'Flows, triggers and values'],
  ['widgets', 'Widgets and pages'],
  ['database', 'Databases'],
  ['timeSeries', 'Time series'],
  ['files', 'Files'],
  ['utilities', 'Utility functions'],
  ['connectors', 'Connectors']
]

function render (registry) {
  const rules = registry.rules.filter(r => ALL || isLater(r.changedIn))
  const out = [
    START,
    '<!-- Source: heisenware-cloud/mcp/src/core/migrationRules.json.',
    '     Regenerate with scripts/reference/migrations.mjs; edit outside this block only. -->',
    ''
  ]

  const seen = new Set()
  for (const [area, heading] of AREAS) {
    const mine = rules.filter(r => r.area === area)
    if (!mine.length) continue
    mine.forEach(r => seen.add(r.id))
    out.push(`## ${heading}`, '')
    for (const r of mine) {
      // `was` and `is` are whole sentences; the pair reads as one item
      out.push(`* **Was:** ${r.was}`)
      out.push(`  **Now:** ${r.is}`)
      if (!r.recognise) {
        out.push('  *The records cannot show this one: check it yourself.*')
      }
      out.push('')
    }
  }

  const rest = rules.filter(r => !seen.has(r.id))
  if (rest.length) {
    out.push('## Other', '')
    for (const r of rest) {
      out.push(`* **Was:** ${r.was}`, `  **Now:** ${r.is}`, '')
    }
    console.warn(`migrations: ${rest.length} rule(s) in an area the script does not name: ${[...new Set(rest.map(r => r.area))].join(', ')}`)
  }

  out.push(END)
  return out.join('\n')
}

function main () {
  if (!fs.existsSync(SOURCE)) {
    console.error(`migrations: no registry at ${SOURCE} (use --cloud <path>)`)
    process.exit(2)
  }
  const registry = JSON.parse(fs.readFileSync(SOURCE, 'utf8'))
  const page = fs.readFileSync(OUT, 'utf8')
  const from = page.indexOf(START)
  const to = page.indexOf(END)
  if (from < 0 || to < 0) {
    console.error(`migrations: ${path.relative(DOCS, OUT)} has no ${START} … ${END} block`)
    process.exit(2)
  }
  const next = page.slice(0, from) + render(registry) + page.slice(to + END.length)
  if (CHECK) {
    if (next !== page) {
      console.error(`migrations: ${path.relative(DOCS, OUT)} is stale; run scripts/reference/migrations.mjs`)
      process.exit(1)
    }
    console.log('migrations: up to date')
    return
  }
  fs.writeFileSync(OUT, next)
  const kept = registry.rules.filter(r => ALL || isLater(r.changedIn)).length
  console.log(`migrations: wrote ${path.relative(DOCS, OUT)} (${kept} of ${registry.rules.length} rules)`)
}

main()
