// Every App Manager screen the docs show, in one signed-in pass.
// Each still is named after the asset the page references.
//
// The pictures are public: mail addresses are masked, and the Apps
// and Assistant screens show only what belongs to nobody (APPS, NOTES).
const APPS = [
  'Cool App', 'Counter', 'Docs demo', 'Form Lab', 'Grid Lab', 'Lampe', 'Live View Lab', 'PDF Lab',
  'Settings', 'Signature Sheet Test', 'Throw the Dice', 'Weather', 'Widget Gallery'
]
const NOTES = ['packaging-line-2.md', 'silo-dashboard.md', 'weather-app.md']

/** In the page: no mail address stands in it, and no App and no project note but the ones named. */
function mask ([apps, notes]) {
  const walker = document.createTreeWalker(document.body, window.NodeFilter.SHOW_TEXT)
  const named = []
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    node.textContent = node.textContent.replace(/([\w.+-]+)@[\w-]+(\.[\w-]+)+/g, (all, name) =>
      /heisen/.test(name) ? `${name.replace('bheisen', 'b.heisen')}@acme.example` : all)
    const text = node.textContent.trim()
    if (/^[\w-]+\.md$/.test(text) && !notes.includes(text)) {
      let row = node.parentElement
      while (row.parentElement && !row.querySelector('svg')) row = row.parentElement
      row.style.display = 'none'
    }
    if (/^[a-z0-9]{5}$/.test(node.textContent.trim())) named.push(node.parentElement)
  }
  if (!window.location.pathname.endsWith('/apps')) return
  let shown = 0
  for (const id of named) {
    let card = id
    while (card.parentElement && card.parentElement.children.length < 5) card = card.parentElement
    if (!apps.includes(card.innerText.split('\n')[0].trim())) card.style.display = 'none'
    else shown++
  }
  for (const line of document.querySelectorAll('p, span, div')) {
    if (!line.children.length) line.textContent = line.textContent.replace(/^\d+(?= of \d+ apps)/, shown)
  }
}

/** Opens the workspace by its name in the switcher, unless it is open. */
async function openWorkspace (page, name) {
  const switcher = page.getByRole('button', { name: /^Workspace:/ }).first()
  // the menu fills from the bus after the first paint
  await switcher.waitFor({ timeout: 60000 })
  if ((await switcher.getAttribute('aria-label')).endsWith(name)) return
  await switcher.click()
  await page.getByRole('menuitemradio', { name: new RegExp(`^${name}`) }).first().click()
  await page.waitForTimeout(3000)
}

module.exports = {
  name: 'manager-screens',
  description: 'The App Manager in acme.default: dashboard, assistant, apps, agents, MCP, members (PNGs)',
  login: true,
  viewport: { width: 1680, height: 950 },

  async run ({ page, m, env }) {
    // the Manager may come up in another workspace: manager-uns shoots acme.labs
    await page.goto(`${env.baseUrl}/manager/dashboard`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1500)
    await openWorkspace(page, 'Default')
    // a route, its asset, and how much of the window's height the picture takes
    const screens = [
      ['dashboard', 'manager-dashboard', 950],
      ['planning?first-app=heisenware.com', 'manager-assistant', 860],
      ['apps', 'manager-apps-overview', 664],
      ['agents', 'agents-panel', 544],
      ['ai-clients', 'manager-ai-clients', 950],
      ['members', 'manager-members', 524]
    ]
    for (const [route, asset, height] of screens) {
      // a conversation fills its window: a lower one leaves less of it empty
      await page.setViewportSize({ width: 1680, height: asset === 'manager-assistant' ? height : 950 })
      await page.goto(`${env.baseUrl}/manager/${route}`, { waitUntil: 'networkidle' })
      // the screens fill from the bus after the first paint
      await page.waitForTimeout(4000)
      await page.evaluate(mask, [APPS, NOTES])
      await page.waitForTimeout(300)
      m.clip = { x: 0, y: 0, width: 1680, height }
      await m.still(asset)
    }
  }
}
