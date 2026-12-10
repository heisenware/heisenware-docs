// The menu of the display widgets at 2x: tiles in groups, the search on top
// and at the foot what the widget under the pointer does. Looks only.
module.exports = {
  name: 'page-editor-widget-menu',
  description: 'Page editor: the menu of the display widgets (PNG)',
  login: true,
  viewport: { width: 1680, height: 950 },
  scale: 2,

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
    await page.getByRole('button', { name: 'Display Widgets' }).first().click()
    await page.waitForTimeout(1200)
    await page.getByTestId('display-widget-scheduler').hover()
    await page.waitForTimeout(700)
    await m.focus(await page.locator('#display-menu .MuiPaper-root').boundingBox(), 0)
    await m.still('page-editor-widget-menu')
  }
}
