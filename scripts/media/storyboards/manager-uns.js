// The App Manager's MQTT & UNS, Access and Developers screens, in the
// workspace acme.labs, where the "UNS Lab" App publishes lab/line1/press1..3
// with live values and keeps the history of two of them.
//
// Nothing is changed on the platform: Set access is opened, one box is
// ticked for the picture, and Cancel leaves the login as it was.
//
// The logins press-gateway (a device) and shift-report (an API key) were
// made for these pictures. press-gateway is online, with a kept value and
// an event under gateway/press4, only while a demo device signs in with it
// (a small MQTT client on 8883, run beside the storyboard); without one its
// dot is grey or red.
//
// The pictures are public: mail addresses are masked, and only the logins
// named in LOGINS are shown.
const WORKSPACE = 'Labs'
const LOGINS = ['press-gateway', 'test-gateway-2', 'shift-report']
// the topic picked for the main picture, lab/line1/press1/temperature (the
// first at the fourth level): kept, with a history to draw
const PICKED = 'temperature'

/** In the page: no mail address, and no login but the ones named. */
function mask (logins) {
  // the menu's handle sits on the edge of a picture cut beside the menu
  const handle = document.querySelector('[aria-label="Collapse the menu"]')
  if (handle) handle.style.visibility = 'hidden'
  const walker = document.createTreeWalker(document.body, window.NodeFilter.SHOW_TEXT)
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    node.textContent = node.textContent.replace(/([\w.+-]+)@[\w-]+(\.[\w-]+)+/g, (all, name) =>
      /heisen/.test(name) ? `${name.replace('bheisen', 'b.heisen')}@acme.example` : all)
  }
  // the cards' lists: Devices and systems, API keys
  for (const item of document.querySelectorAll('ul[aria-label] > li')) {
    const name = item.querySelector('.font-medium')?.textContent.trim()
    if (name && !logins.includes(name)) item.style.display = 'none'
  }
  // the Access table
  for (const row of document.querySelectorAll('tbody tr')) {
    const name = row.querySelector('td .font-medium')?.textContent.trim()
    if (name && !logins.includes(name)) row.style.display = 'none'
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
  name: 'manager-uns',
  description: 'The App Manager in acme.labs: MQTT & UNS (a kept topic, Set access), Access, Developers (PNGs)',
  login: true,
  viewport: { width: 1680, height: 950 },

  async run ({ page, m, env }) {
    await page.goto(`${env.baseUrl}/manager/dashboard`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1500)
    await openWorkspace(page, WORKSPACE)

    // MQTT & UNS: a kept temperature picked, its value, publisher and history
    await page.goto(`${env.baseUrl}/manager/uns`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(5000)
    await page.locator('[role=treeitem][aria-level="4"]', { hasText: PICKED }).first().click()
    // the chart reads the history after the card opened; an hour of a
    // simulated signal draws a line, a day of it a solid band
    await page.waitForTimeout(3000)
    await page.getByRole('tab', { name: 'Hour', exact: true }).click()
    await page.waitForTimeout(4000)
    await page.evaluate(mask, LOGINS)
    await page.waitForTimeout(300)
    m.clip = { x: 0, y: 0, width: 1680, height: 950 }
    await m.still('manager-mqtt-and-uns')

    // Set access: the tree as tick boxes, one branch ticked for subscribing
    await page.getByRole('button', { name: `Set what ${LOGINS[0]} may do` }).click()
    await page.waitForTimeout(800)
    await page.getByRole('checkbox', { name: 'Subscribe lab/line1/press1', exact: true }).click()
    await page.waitForTimeout(500)
    await page.evaluate(mask, LOGINS)
    m.clip = { x: 282, y: 0, width: 1398, height: 720 }
    await m.still('manager-mqtt-set-access')
    await page.getByRole('button', { name: 'Cancel', exact: true }).click()

    // Access and Developers: what signs in, and the API keys
    for (const [route, asset, height] of [['access', 'manager-access', 300], ['developers', 'manager-developers', 560]]) {
      await page.goto(`${env.baseUrl}/manager/${route}`, { waitUntil: 'networkidle' })
      await page.waitForTimeout(4000)
      await page.evaluate(mask, LOGINS)
      await page.waitForTimeout(300)
      m.clip = { x: 282, y: 0, width: 1398, height }
      await m.still(asset)
    }
  }
}
