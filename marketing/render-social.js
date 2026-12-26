// Render the 7-day social launch pack: 7 feed posts (1080x1080) + 7 stories (1080x1920).
// Usage: node marketing/render-social.js
// Needs: Playwright (`npm i playwright`) and a Chromium binary.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const base = __dirname;
const outDir = path.join(base, 'social');
const executablePath = process.env.CHROMIUM_PATH || undefined;

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch({
    executablePath,
    args: ['--no-sandbox'],
  });

  const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto('file://' + path.join(base, 'social.html'), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);

  const names = await page.$$eval('.canvas', els => els.map(el => el.dataset.post));

  for (let i = 0; i < names.length; i++) {
    const n = names[i];
    const el = page.locator('.canvas').nth(i);

    // Square feed post (Instagram, Facebook, WhatsApp, LinkedIn, X)
    await el.screenshot({ path: path.join(outDir, `post-${n}.png`) });

    // Story / Reel cover (9:16)
    await el.evaluate(node => node.classList.add('story'));
    await page.waitForTimeout(100);
    await el.screenshot({ path: path.join(outDir, `story-${n}.png`) });
    await el.evaluate(node => node.classList.remove('story'));
    await page.waitForTimeout(50);
  }

  await ctx.close();
  await browser.close();
  console.log(`Rendered ${names.length} posts + ${names.length} stories into marketing/social/`);
})();
