'use strict'
/**
 * The App "Live View Lab" (lvot2), page Station, as released: the 3D model of
 * a station follows its values, nobody touches it.
 */
module.exports = {
  name: 'live-view-3d-station',
  description: 'A 3D station at work: tank, robot and conveyor follow their values',
  viewport: { width: 1440, height: 810 },
  onePalette: true,

  async run ({ page, m, env }) {
    await page.goto(`${env.baseUrl}/app/acme.default/lvot2?page=Station`, { waitUntil: 'load', timeout: 60000 })
    await page.waitForSelector('canvas:visible', { timeout: 60000 })
    await page.waitForTimeout(9000)
    m.clip = { x: 180, y: 150, width: 840, height: 540 }
    await m.film(() => page.waitForTimeout(8000))
  }
}
