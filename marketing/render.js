// Re-render marketing flyers and the social share image.
// Usage: node marketing/render.js
// Needs: Playwright (`npm i playwright`) and a Chromium binary.
const { chromium } = require('playwright');
const path = require('path');

const base = __dirname;
const executablePath = process.env.CHROMIUM_PATH || undefined;

(async () => {
  const browser = await chromium.launch({
    executablePath,
    args: ['--no-sandbox'],
  });

  // Portrait flyer (4:5) and square flyer (1:1)
  let ctx = await browser.newContext({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 2 });
  let page = await ctx.newPage();
  await page.goto('file://' + path.join(base, 'flyer.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.locator('.canvas').screenshot({ path: path.join(base, 'flyer.png') });
  await page.evaluate(() => document.querySelector('.canvas').classList.add('square'));
  await page.waitForTimeout(300);
  await page.locator('.canvas').screenshot({ path: path.join(base, 'flyer-square.png') });
  await ctx.close();

  // Link preview image (1200x630)
  ctx = await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
  page = await ctx.newPage();
  await page.goto('file://' + path.join(base, 'og-image.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.locator('.canvas').screenshot({ path: path.join(base, 'og-image.png') });
  await ctx.close();

  await browser.close();
  console.log('Rendered: flyer.png, flyer-square.png, og-image.png');
})();
