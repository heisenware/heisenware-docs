// Placing a widget: pick its tile in one of the three widget menus, then click
// the page. No drag - the toolbar arms the pointer and the next click on the
// canvas puts the widget there.
//
// Recorded on the "Docs: Flowboard and pages" app. The status lamp lands under
// the oven's gauge, and the storyboard deletes it again when it is done.
module.exports = {
  name: 'place-a-widget',
  description: 'Picking a widget from a widget menu and clicking the page to place it (GIF)',
  login: true,
  viewport: { width: 1680, height: 950 },

  async run ({ page, m, env }) {
    const q = new URLSearchParams({
      domain: 'acme.default',
      appId: '68edk',
      appName: 'Docs: Flowboard and pages'
    })
    await page.goto(`${env.baseUrl}/builder?${q}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(9000)
    const notNow = page.getByRole('button', { name: /not now/i })
    if (await notNow.count()) await notNow.first().click()
    await page.waitForTimeout(800)
    await page.getByRole('button', { name: 'Toggle Console' }).first().click()
    await page.waitForTimeout(1500)

    // the page canvas is a device frame; design coordinates map into it
    const screen = await page.evaluate(() => {
      const r = document.querySelector('.screen').getBoundingClientRect()
      return { x: r.x, y: r.y, width: r.width, height: r.height }
    })
    const DESIGN_WIDTH = 414
    const k = screen.width / DESIGN_WIDTH
    const at = (dx, dy) => ({ x: Math.round(screen.x + dx * k), y: Math.round(screen.y + dy * k) })

    // the menu of the display widgets opens over the Flowboard: the frame
    // holds it, the toolbar and the page
    const menu = page.getByRole('button', { name: 'Display Widgets' }).first()
    const tile = page.getByTestId('display-widget-statusLamp')
    await m.focus({ x: 908, y: 42, width: 764, height: 640 }, 0)
    await m.cursorAt([1500, 600])
    await m.hold(1200)

    await m.moveTo(menu, { steps: 14 })
    await m.hold(400)
    await m.click()
    await m.hold(1400)
    await m.moveTo(tile, { steps: 14 })
    await m.hold(1200)
    await m.click()
    await m.hold(1000)

    // the click that places it
    await m.moveTo(at(207, 470), { steps: 18 })
    await m.hold(700)
    await m.click()
    // its settings fade in: wait for them, then hold the result
    await page.waitForTimeout(1500)
    await m.hold(3000)

    // leave the App as it was: the widget just placed is the selected one
    await page.keyboard.press('Escape')
    await page.waitForTimeout(800)
    await page.mouse.click(at(207, 470).x, at(207, 470).y)
    await page.waitForTimeout(800)
    await page.getByRole('button', { name: 'Delete Widget' }).first().click()
    await page.waitForTimeout(2500)
  }
}
