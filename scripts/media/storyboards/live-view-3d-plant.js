'use strict'
/**
 * The App "Live View Lab" (lvot2), page Plant, as released: turns the 3D model
 * of the plant, then presses the machine that stands still.
 *
 * Needs the page as it starts: the pouching machine jammed.
 */
module.exports = {
  name: 'live-view-3d-plant',
  description: 'Turns a 3D plant and presses the machine in fault',
  viewport: { width: 1440, height: 810 },
  onePalette: true,

  async run ({ page, m, env }) {
    await page.goto(`${env.baseUrl}/app/acme.default/lvot2?page=Plant`, { waitUntil: 'load', timeout: 60000 })
    await page.waitForSelector('canvas:visible', { timeout: 60000 })
    await page.waitForTimeout(8000)
    m.clip = { x: 172, y: 110, width: 860, height: 600 }
    await m.cursorAt([330, 600])
    await m.draw()
    await m.film(async () => {
      await page.waitForTimeout(700)
      await page.mouse.down()
      m.pressed = true
      await m.glide([640, 560], 2200)
      await m.glide([330, 590], 2400)
      m.pressed = false
      await page.mouse.up()
      await page.waitForTimeout(300)
      const sign = page.getByText('Jammed').first()
      const at = await m.point(sign)
      await m.glide([at.x, at.y + 42], 1100)
      m.pressed = true
      await m.draw()
      await page.mouse.down()
      await page.waitForTimeout(150)
      await page.mouse.up()
      m.pressed = false
      await m.draw()
      await page.waitForTimeout(1500)
    }, { hold: 3200 })
  }
}
