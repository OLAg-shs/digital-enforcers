// Render the "Beyond the Screen" event flyer: portrait (1080x1350) + square (1080x1080).
// Usage: node marketing/render-event.js
const { chromium } = require('playwright');
const path = require('path');

const base = __dirname;
const executablePath = process.env.CHROMIUM_PATH || undefined;

(async () => {
  const browser = await chromium.launch({ executablePath, args: ['--no-sandbox'] });

  let ctx = await browser.newContext({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  let page = await ctx.newPage();
  await page.goto('file://' + path.join(base, 'event-flyer.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.locator('.canvas').screenshot({ path: path.join(base, 'beyond-the-screen.png') });
  await ctx.close();

  ctx = await browser.newContext({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: 2 });
  page = await ctx.newPage();
  await page.goto('file://' + path.join(base, 'event-flyer.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.evaluate(() => document.querySelector('.canvas').classList.add('square'));
  await page.waitForTimeout(300);
  await page.locator('.canvas').screenshot({ path: path.join(base, 'beyond-the-screen-square.png') });
  await ctx.close();

  await browser.close();
  console.log('Rendered: beyond-the-screen.png, beyond-the-screen-square.png');
})();
