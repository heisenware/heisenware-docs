'use strict'
/**
 * The App "Live View Lab" (lvot2), page Ready parts, as released: ten of the
 * parts a 3D model is put together from.
 */
const GROUP = process.env.GROUP || 'Machining'

module.exports = {
  name: 'live-view-3d-parts',
  description: 'Ready parts for 3D models',
  viewport: { width: 1500, height: 750 },
  scale: 2,

  async run ({ page, m, env }) {
    await page.goto(`${env.baseUrl}/app/acme.default/lvot2?page=Ready%20parts`, { waitUntil: 'load', timeout: 60000 })
    await page.waitForSelector('canvas:visible', { timeout: 60000 })
    await page.waitForTimeout(9000)
    await page.mouse.click(300, 94)
    await page.locator('.dx-list-item:visible').getByText(GROUP, { exact: true }).click()
    await page.mouse.move(800, 90)
    await page.waitForTimeout(6000)
    m.clip = { x: 130, y: 130, width: 1200, height: 446 }
    await m.frame()
  }
}
