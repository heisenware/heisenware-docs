'use strict'
/**
 * The App "Live View Lab" (lvot2), page Cabinet, as released: a power supply
 * fails and the control cabinet turns red, then its doors open on it.
 *
 * Needs the page as it starts: doors closed, all fine.
 */
// the buttons "Fault in power supply 2" and "All fine" in this window
const FAULT = [1245, 159]
const ALL_FINE = [1329, 204]

module.exports = {
  name: 'live-view-3d-cabinet',
  description: 'A 3D control cabinet turns red and opens on the part in fault',
  viewport: { width: 1440, height: 810 },
  onePalette: true,

  async run ({ page, m, env }) {
    await page.goto(`${env.baseUrl}/app/acme.default/lvot2?page=Cabinet`, { waitUntil: 'load', timeout: 60000 })
    await page.waitForSelector('canvas:visible', { timeout: 60000 })
    await page.waitForTimeout(8000)
    const press = async () => {
      m.pressed = true
      await m.draw()
      await page.mouse.down()
      await page.waitForTimeout(150)
      await page.mouse.up()
      m.pressed = false
      await m.draw()
    }
    m.clip = { x: 190, y: 40, width: 700, height: 700 }
    await m.film(async () => {
      await page.waitForTimeout(800)
      // the buttons stand outside the picture: a real fault comes by itself
      await page.mouse.click(...FAULT)
      await page.waitForTimeout(1600)
      await m.cursorAt([620, 700])
      await m.glide([490, 440], 900)
      await press()
      await page.waitForTimeout(1300)
      await m.glide([690, 470], 700)
      await press()
      await page.waitForTimeout(1200)
      await m.glide([800, 700], 700)
      // something has to move for the film to go on
      for (let i = 0; i < 25; i++) {
        await page.mouse.move(800, 700 + i % 2)
        await m.draw()
        await page.waitForTimeout(100)
      }
    })
    // the Lab as we found it
    await page.mouse.click(...ALL_FINE)
    await page.waitForTimeout(1500)
  }
}
