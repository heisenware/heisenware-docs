// The Pages and actions explorer at 2x, on the Widget Gallery: the page
// tree with the App actions at its foot, the marks under panels (Dialog,
// Sheet, In page view), and the settings that make a subpage a panel.
//
// Looks only: nothing on the App changes. The crops stay above the status
// bar, which names the member who is signed in.
module.exports = {
  name: 'builder-page-tree',
  description: 'Pages and actions explorer: page tree, panel marks, panel settings (PNGs)',
  login: true,
  viewport: { width: 1680, height: 950 },
  scale: 2,

  async run ({ page, m, env }) {
    const q = new URLSearchParams({
      domain: 'acme.default',
      appId: 'ohjg6',
      appName: 'Widget Gallery'
    })
    await page.goto(`${env.baseUrl}/builder?${q}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(9000)
    const notNow = page.getByRole('button', { name: /not now/i })
    if (await notNow.count()) await notNow.first().click()
    await page.getByRole('button', { name: 'Pages and actions' }).first().click()
    await page.mouse.move(900, 400)
    await page.waitForTimeout(2500)

    await m.focus({ x: 0, y: 41, width: 259, height: 880 }, 0)
    await m.still('builder-pages-explorer')

    // the explorer drawn wide, so that a row shows its subpages
    await m.unfocus()
    await page.mouse.move(260, 330)
    await page.mouse.down()
    await page.mouse.move(700, 330, { steps: 12 })
    await page.mouse.up()
    await page.waitForTimeout(800)
    const tile = name => page.getByText(name, { exact: true }).first()
    await tile('Report a fault').scrollIntoViewIfNeeded()
    await page.mouse.move(1000, 400)
    await page.waitForTimeout(1200)

    // the two rows that hold panels, next to each other
    await page.evaluate(() => {
      const find = text => [...document.querySelectorAll('span, p, div')]
        .filter(e => e.children.length === 0 && e.textContent.trim() === text)[0]
      const row = (text, next) => {
        let e = find(text)
        while (e.parentElement && !e.parentElement.contains(find(next))) e = e.parentElement
        return e
      }
      for (const e of [row('Markers (preview)', 'Sensors (preview)'), row('Sensors (preview)', 'Markers (preview)')]) {
        e.style.display = 'none'
      }
    })
    await page.waitForTimeout(600)
    await tile('Report a fault').scrollIntoViewIfNeeded()
    await page.waitForTimeout(600)
    const first = await tile('Key figures').boundingBox()
    const last = await tile('Capper C-202').boundingBox()
    const right = await tile('Maintenance').boundingBox()
    await m.focus({
      x: 36,
      y: first.y - 34,
      width: right.x + right.width - 36 + 50,
      height: last.y + last.height + 44 - (first.y - 34)
    }, 0)
    await m.still('builder-pages-panels')

    // the settings of the subpage that opens as a dialog
    await m.unfocus()
    await tile('Report a fault')
      .locator('xpath=ancestor::*[.//*[local-name()="svg"]][1]')
      .locator('svg').first().click()
    await page.waitForTimeout(2000)
    const box = await page.getByText('Opens over the page (panel)').first().evaluate(e => {
      const r = e.closest('.MuiPaper-root').getBoundingClientRect()
      return { x: r.x, y: r.y, width: r.width, height: r.height }
    })
    await page.mouse.move(1000, 900)
    await page.waitForTimeout(500)
    await m.focus(box, 0)
    await m.still('builder-panel-settings')
    await page.keyboard.press('Escape')
  }
}
