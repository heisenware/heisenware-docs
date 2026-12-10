#!/usr/bin/env node
/**
 * Generates the widget reference (reference/widgets/) from the widget
 * sources in heisenware-cloud - the single source of truth:
 *
 * - manifest.json: name, category, one-line description, the properties
 *   the General tab lists under Receives and Emits (with value shape and
 *   example), the settings pinned by nature;
 * - config.js: the settings tabs, folded per tab by the platform's own
 *   compilePropsSchema; value types are written by its schemaTypeText,
 *   so the page says what the App Builder's tooltips say;
 * - generalProps.js: the settings every widget that carries them shows
 *   once, on its General tab (Animate). compilePropsSchema folds them
 *   into every fold - right for one schema of the whole widget -, so
 *   they are listed once, under General, and left out of each tab's.
 *
 * The manifest is the AI's contract: it names a setting by its prop
 * (`props.colorField`), the word set_widget_props writes. A reader knows
 * the setting by the label the App Builder shows, so every `props.<name>`
 * a manifest text names is written as that label (inWords).
 *
 * A page has one generated block between `<!-- generated -->` and
 * `<!-- /generated -->`. Everything outside it - the GIF, a sentence on
 * when to use the widget - is written by hand and kept on every run;
 * front matter and title are regenerated.
 *
 * Usage:
 *   node scripts/reference/widgets.mjs [--cloud <path>] [--check] [--lint]
 * --cloud  the heisenware-cloud checkout (default: ../heisenware-cloud)
 * --check  write nothing; exit 1 and list the pages that are stale
 * --lint   write nothing; list what the sources leave the pages without
 *          (choices without labels, bindings without example or value
 *          shape) - fixes belong in heisenware-cloud
 */

import fs from 'node:fs'
import path from 'node:path'
import { register } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'

const DOCS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const OUT = path.join(DOCS, 'reference', 'widgets')

const args = process.argv.slice(2)
const argAfter = flag => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined)
const CLOUD = path.resolve(argAfter('--cloud') ?? path.join(DOCS, '..', 'heisenware-cloud'))
const CHECK = args.includes('--check')
const LINT = args.includes('--lint')
const WIDGETS = path.join(CLOUD, 'packages', 'widgets')

const START = '<!-- generated -->'
const END = '<!-- /generated -->'

/** Categories as the docs present them; `special` (the hidden App action widget) is no widget members place. */
const CATEGORIES = {
  display: { title: 'Display widgets', lead: 'Display widgets show data: values, lists, charts, media.' },
  input: { title: 'Input widgets', lead: 'Input widgets let users enter data: forms, files, photos, codes, signatures.' },
  trigger: { title: 'Trigger widgets', lead: 'Trigger widgets start something: run executors, switch pages, run App actions.' },
  layout: { title: 'Layout widgets', lead: 'Layout widgets hold other widgets.' }
}

/** How a property is linked, in the glossary's words. */
const KIND = {
  output: 'from an output',
  status: "from an executor's status",
  errorHandler: 'from an error handler',
  file: 'from a file',
  input: 'into an input',
  trigger: 'fires a trigger',
  page: 'switches to a page',
  action: 'runs an App action'
}
const RECEIVES = ['output', 'status', 'errorHandler', 'file']
const EMITS = ['input', 'trigger', 'page', 'action']

/* ------------------------------------------------------------------ *
 * Reading the widget sources
 * ------------------------------------------------------------------ */

async function loadWidgets () {
  if (!fs.existsSync(WIDGETS)) {
    console.error(`widgets: no widget sources at ${WIDGETS} (use --cloud <path>)`)
    process.exit(2)
  }
  // the platform's loader: plain Node imports the shared ESM sources and their JSON fragments
  register(pathToFileURL(path.join(CLOUD, 'scripts', 'lib', 'widgetConfigLoader.mjs')))
  const { compilePropsSchema } = await import(pathToFileURL(path.join(WIDGETS, 'propsSchema.js')))
  const { schemaTypeText } = await import(pathToFileURL(path.join(WIDGETS, 'schemaMeta.js')))
  const { generalPropsOf } = await import(pathToFileURL(path.join(WIDGETS, 'generalProps.js')))

  const folders = fs.readdirSync(WIDGETS, { withFileTypes: true })
    .filter(e => e.isDirectory() && fs.existsSync(path.join(WIDGETS, e.name, 'manifest.json')))
    .map(e => e.name)
    .sort()
  const manifests = {}
  for (const folder of folders) {
    const m = JSON.parse(fs.readFileSync(path.join(WIDGETS, folder, 'manifest.json'), 'utf8'))
    manifests[m.type] = m
  }
  const widgets = []
  for (const folder of folders) {
    const manifest = JSON.parse(fs.readFileSync(path.join(WIDGETS, folder, 'manifest.json'), 'utf8'))
    if (!CATEGORIES[manifest.category]) continue
    // a widget retired into an App action (the toast) is no widget
    // members place: its page is written by hand and says where it went
    if (manifest.retiredInto) continue
    const config = path.join(WIDGETS, folder, 'config.js')
    const general = Object.fromEntries(generalPropsOf(manifest.defaults))
    const tabs = []
    if (Object.keys(general).length > 0) {
      tabs.push({ title: 'General', schema: { type: 'object', properties: general } })
    }
    if (fs.existsSync(config)) {
      const mod = await import(pathToFileURL(config))
      for (const tab of mod.tabs) {
        const schema = compilePropsSchema([tab], manifest.defaults, manifests)
        for (const key of Object.keys(general)) delete schema.properties[key]
        tabs.push({ title: tab.title, schema })
      }
    }
    widgets.push({ folder, manifest, tabs, labels: labelsOf(tabs), slug: slugify(manifest.label) })
  }
  return { widgets, schemaTypeText }
}

const slugify = label => label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/* ------------------------------------------------------------------ *
 * Rendering
 * ------------------------------------------------------------------ */

/** Every setting's label by its prop path ('series.valueField', lists without their []). */
function labelsOf (tabs) {
  const labels = new Map()
  for (const tab of tabs) {
    for (const row of settingRows(tab.schema)) {
      const p = row.path.replace(/\[\]/g, '')
      if (!labels.has(p)) labels.set(p, oneLine(row.name))
    }
  }
  return labels
}

/** The label of a prop path, its groups' labels before it; null for a path no setting carries. */
function labelOf (labels, propPath) {
  const parts = propPath.split('.')
  const names = parts.map((_, i) => labels.get(parts.slice(0, i + 1).join('.')))
  return names.every(Boolean) ? names.join(' > ') : null
}

const PROP = /`?props\.([A-Za-z0-9_]+(?:\.[A-Za-z0-9_]+)*)`?/g

/**
 * A manifest text as a reader reads it: each `props.<name>` as the
 * setting's label - bold in running Markdown, as the Settings list names
 * it, plain in front matter. A path no setting carries stays as it is;
 * --lint names it.
 */
function inWords (text, labels, { bold = true } = {}) {
  return String(text ?? '').replace(PROP, (whole, propPath) => {
    const label = labelOf(labels, propPath)
    if (!label) return whole
    return bold ? `**${label}**` : label
  })
}

/** One line of running text. */
const oneLine = text => String(text ?? '').replace(/\s*\n\s*/g, ' ').trim()

const sentence = text => {
  const t = oneLine(text)
  return t && !/[.!?:)]$/.test(t) ? t + '.' : t
}

/** Text inside an HTML element (a summary). */
const html = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** A compact type: 'string | Array<string>'. */
const typeText = (schemaTypeText, schema) => schemaTypeText(schema).replace(/\|/g, ' | ')

/** An expandable block, the way GitBook writes one. */
const expandable = (summary, body) => ['<details>', '', `<summary>${summary}</summary>`, '', ...body, '', '</details>', '']

/** The labeled choices of a setting ('Infinite scrolling', not 'virtual'). */
function choices (schema) {
  const s = schema.items && !schema.properties ? schema.items : schema
  if (Array.isArray(s.oneOf) && s.oneOf.every(o => o.const !== undefined)) {
    return s.oneOf.map(o => o.title ?? String(o.const))
  }
  if (Array.isArray(s.enum)) return s.enum.map(v => `\`${v}\``)
  return null
}

/** "Show min/max is on", "Type is Line or Spline". */
function conditionText (props, siblings) {
  const parts = []
  for (const [key, cond] of Object.entries(props ?? {})) {
    const target = siblings[key] ?? {}
    const name = target.title ?? key
    const label = v => {
      const hit = target.oneOf?.find(o => o.const === v)
      if (hit?.title) return hit.title
      if (v === true) return 'on'
      if (v === false) return 'off'
      return `\`${v}\``
    }
    if (cond.const !== undefined) parts.push(`${name} is ${label(cond.const)}`)
    else if (Array.isArray(cond.enum)) {
      const vs = cond.enum.map(label)
      parts.push(`${name} is ${vs.length > 1 ? vs.slice(0, -1).join(', ') + ' or ' + vs.at(-1) : vs[0]}`)
    }
  }
  return parts.join(' and ')
}

/**
 * The settings of an object schema in panel order:
 * { path, name, depth, schema, condition, group }. An object or a list
 * of objects is a group row followed by its own settings one level
 * deeper.
 */
function settingRows (schema, prefix = [], basePath = '', condition = '') {
  const rows = []
  const props = schema.properties ?? {}
  const add = (entries, cond) => {
    for (const [key, sub] of Object.entries(entries)) {
      if (!sub || typeof sub !== 'object') continue
      const p = basePath ? `${basePath}.${key}` : key
      const name = sub.title ?? key
      const depth = prefix.length
      if (sub.type === 'object' && sub.properties) {
        rows.push({ path: p, name, depth, schema: sub, condition: cond, group: true })
        rows.push(...settingRows(sub, [...prefix, name], p, cond))
      } else if (sub.type === 'array' && sub.items?.properties) {
        rows.push({ path: p, name, depth, schema: sub, condition: cond, group: true })
        rows.push(...settingRows(sub.items, [...prefix, name], `${p}[]`, cond))
      } else {
        rows.push({ path: p, name, depth, schema: sub, condition: cond })
      }
    }
  }
  add(props, condition)
  for (const branch of schema.allOf ?? []) {
    if (branch.then?.properties) {
      const c = conditionText(branch.if?.properties, props)
      add(branch.then.properties, [condition, c].filter(Boolean).join(' and '))
    }
  }
  for (const [key, dep] of Object.entries(schema.dependencies ?? {})) {
    const branches = dep.oneOf ?? (dep.properties ? [dep] : [])
    for (const b of branches) {
      const extra = Object.fromEntries(Object.entries(b.properties ?? {}).filter(([k]) => k !== key))
      if (Object.keys(extra).length === 0) continue
      const cond = b.properties?.[key] ? conditionText({ [key]: b.properties[key].enum?.length === 1 ? { const: b.properties[key].enum[0] } : b.properties[key] }, props) : `${props[key]?.title ?? key} is set`
      add(extra, [condition, cond].filter(Boolean).join(' and '))
    }
  }
  // one row per setting, the first mention wins
  const seen = new Set()
  return rows.filter(r => (seen.has(r.path) ? false : seen.add(r.path)))
}

function settingsSection (widget) {
  const pins = new Set(widget.manifest.features?.pin ?? [])
  const blocks = []
  let pinned = false
  for (const tab of widget.tabs) {
    const rows = settingRows(tab.schema)
    if (rows.length === 0) continue
    const items = rows.map(r => {
      const bits = [sentence(inWords(r.schema.description, widget.labels))]
      const c = choices(r.schema)
      if (c && !r.group) bits.push(`Choices: ${c.join(', ')}.`)
      if (r.schema.minimum !== undefined && r.schema.maximum !== undefined) {
        bits.push(`Range ${r.schema.minimum} to ${r.schema.maximum}.`)
      }
      if (r.condition) bits.push(`Only when ${r.condition}.`)
      if (pins.has(r.path.replace(/\[\]/g, ''))) {
        bits.push('*Set per screen.*')
        pinned = true
      }
      const text = bits.filter(Boolean).join(' ')
      return `${'  '.repeat(r.depth)}* **${oneLine(r.name)}**${text ? ': ' + text : ''}`
    })
    blocks.push(...expandable(html(tab.title), items))
  }
  if (blocks.length === 0) return []
  return [
    '## Settings',
    '',
    'Double-click the widget in the Page editor to open its settings, grouped in these tabs.' +
      (pinned ? ' Settings marked *set per screen* are pinned by nature: every screen keeps its own value.' : ''),
    '',
    ...blocks
  ]
}

function propertiesSection (widget, schemaTypeText) {
  const accepts = widget.manifest.accepts ?? {}
  const rowsOf = kinds => kinds.flatMap(kind => (accepts[kind] ?? []).map(entry => ({ kind, entry })))
  const receives = rowsOf(RECEIVES)
  const emits = rowsOf(EMITS)
  if (receives.length === 0 && emits.length === 0) return []
  const entries = rows => rows.flatMap(({ kind, entry }) => {
    const hasValue = entry.valueSchema && Object.keys(entry.valueSchema).length > 0
    const type = hasValue || RECEIVES.includes(kind) ? `, \`${typeText(schemaTypeText, entry.valueSchema)}\`` : ''
    const out = [`**\`${entry.property}\`** (${KIND[kind]}${type}): ${sentence(inWords(entry.description, widget.labels))}`, '']
    if (entry.example !== undefined) {
      out.push(...expandable('Example', ['```json', JSON.stringify(entry.example, null, 2), '```']))
    }
    return out
  })
  const tab = (title, rows) => [`{% tab title="${title}" %}`, ...entries(rows), '{% endtab %}', '']
  return [
    '## Properties',
    '',
    "The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.",
    '',
    // commonAccepts.json: declared once for every widget, in no manifest
    'Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).',
    '',
    '{% tabs %}',
    ...(receives.length ? tab('Receives', receives) : []),
    ...(emits.length ? tab('Emits', emits) : []),
    '{% endtabs %}',
    ''
  ]
}

function goodToKnow (widget) {
  const f = widget.manifest.features ?? {}
  const facts = []
  if (f.container) facts.push('It holds other widgets and repeats them, one tile per data row.')
  if (f.groupChild === false) facts.push('It cannot be placed inside a group.')
  if ((widget.manifest.accepts?.page ?? []).length || (widget.manifest.accepts?.action ?? []).length) {
    facts.push('Drag a page or an App action from the Pages and actions explorer onto it to run it on click.')
  }
  return facts.length ? ['## Good to know', '', ...facts.map(t => `* ${t}`), ''] : []
}

function generatedBlock (widget, schemaTypeText) {
  return [
    START,
    `<!-- Source: heisenware-cloud/packages/widgets/${widget.folder}. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->`,
    '',
    ...propertiesSection(widget, schemaTypeText),
    ...settingsSection(widget),
    ...goodToKnow(widget),
    END
  ].join('\n')
}

/** Front matter and title are generated; the hand-written parts around the block are kept. */
function page (widget, schemaTypeText, existing) {
  const head = [
    '---',
    'description: >-',
    `  ${oneLine(inWords(widget.manifest.description, widget.labels, { bold: false }))}`,
    '---',
    '',
    `# ${widget.manifest.label}`,
    ''
  ].join('\n')
  let before = '\n'
  let after = '\n'
  if (existing && existing.includes(START) && existing.includes(END)) {
    const body = existing.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^\s*# .*\n/, '')
    before = body.slice(0, body.indexOf(START))
    after = body.slice(body.indexOf(END) + END.length)
  }
  return head + before + generatedBlock(widget, schemaTypeText) + after
}

function categoryPage (category, widgets, existing) {
  const { title, lead } = CATEGORIES[category]
  const block = [
    START,
    '<!-- Generated from the widget manifests. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->',
    '',
    '| Widget | What it does |',
    '|---|---|',
    ...widgets.map(w => `| [${w.manifest.label}](${w.slug}.md) | ${sentence(inWords(w.manifest.description, w.labels, { bold: false }))} |`),
    '',
    END
  ].join('\n')
  const head = ['---', 'description: >-', `  ${lead}`, '---', '', `# ${title}`, ''].join('\n')
  let before = '\n'
  let after = '\n'
  if (existing && existing.includes(START)) {
    const body = existing.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^\s*# .*\n/, '')
    before = body.slice(0, body.indexOf(START))
    after = body.slice(body.indexOf(END) + END.length)
  }
  return head + before + block + after
}

function overviewPage (byCategory, existing) {
  const block = [
    START,
    '<!-- Generated from the widget manifests. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->',
    '',
    ...Object.keys(CATEGORIES).filter(c => byCategory[c]).flatMap(c => [
      `## [${CATEGORIES[c].title}](${c}/README.md)`,
      '',
      CATEGORIES[c].lead,
      '',
      byCategory[c].map(w => `[${w.manifest.label}](${c}/${w.slug}.md)`).join(' · '),
      ''
    ]),
    END
  ].join('\n')
  const head = ['---', 'description: >-', '  Every widget, what it receives and emits, and its settings.', '---', '', '# Widgets', ''].join('\n')
  let before = '\n'
  let after = '\n'
  if (existing && existing.includes(START)) {
    const body = existing.replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^\s*# .*\n/, '')
    before = body.slice(0, body.indexOf(START))
    after = body.slice(body.indexOf(END) + END.length)
  }
  return head + before + block + after
}

/** What the sources leave the pages without: fixes belong in heisenware-cloud. */
function lint (widgets) {
  const findings = []
  for (const w of widgets) {
    const where = `packages/widgets/${w.folder}`
    // a prop a manifest text names that no setting carries keeps its internal name on the page
    const texts = [w.manifest.description, ...Object.values(w.manifest.accepts ?? {}).flat().map(e => e.description)]
    for (const text of texts) {
      for (const [, propPath] of String(text ?? '').matchAll(PROP)) {
        if (!labelOf(w.labels, propPath)) findings.push(`${where}/manifest.json  props.${propPath}: named in a text, no setting carries it`)
      }
    }
    for (const [kind, entries] of Object.entries(w.manifest.accepts ?? {})) {
      for (const e of entries) {
        const receives = RECEIVES.includes(kind)
        if (receives && e.example === undefined) findings.push(`${where}/manifest.json  ${kind} ${e.property}: no example`)
        if (receives && (!e.valueSchema || Object.keys(e.valueSchema).length === 0)) findings.push(`${where}/manifest.json  ${kind} ${e.property}: no valueSchema`)
      }
    }
    for (const tab of w.tabs) {
      for (const r of settingRows(tab.schema)) {
        const s = r.schema.items && !r.schema.properties ? r.schema.items : r.schema
        if (Array.isArray(s.enum) && !s.oneOf && !s.enum.every(v => typeof v === 'number')) findings.push(`${where}/config.js  ${r.path}: choices without labels (enum, not oneOf)`)
        if (!r.schema.description) findings.push(`${where}/config.js  ${r.path}: no description`)
      }
    }
  }
  return findings
}

/* ------------------------------------------------------------------ *
 * Writing
 * ------------------------------------------------------------------ */

async function main () {
  const { widgets, schemaTypeText } = await loadWidgets()
  if (LINT) {
    const findings = lint(widgets)
    console.log(findings.join('\n'))
    console.log(`\nwidgets: ${findings.length} gap(s) in the sources`)
    return
  }
  const files = new Map()
  const byCategory = {}
  for (const w of widgets) {
    const file = path.join(OUT, w.manifest.category, `${w.slug}.md`)
    const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null
    files.set(file, page(w, schemaTypeText, existing))
    ;(byCategory[w.manifest.category] ??= []).push(w)
  }
  for (const [category, list] of Object.entries(byCategory)) {
    list.sort((a, b) => a.manifest.label.localeCompare(b.manifest.label))
    const file = path.join(OUT, category, 'README.md')
    const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null
    files.set(file, categoryPage(category, list, existing))
  }
  const overview = path.join(OUT, 'README.md')
  files.set(overview, overviewPage(byCategory, fs.existsSync(overview) ? fs.readFileSync(overview, 'utf8') : null))

  const stale = []
  for (const [file, content] of files) {
    const current = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null
    if (current === content) continue
    stale.push(path.relative(DOCS, file))
    if (!CHECK) {
      fs.mkdirSync(path.dirname(file), { recursive: true })
      fs.writeFileSync(file, content)
    }
  }
  if (CHECK) {
    if (stale.length) {
      console.log(`widgets: ${stale.length} page(s) out of date:\n  ${stale.join('\n  ')}`)
      process.exit(1)
    }
    console.log(`widgets: ${files.size} pages up to date`)
  } else {
    console.log(`widgets: ${widgets.length} widgets, ${stale.length} of ${files.size} pages written`)
  }
}

main()
