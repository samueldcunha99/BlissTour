import { chromium } from 'playwright-core';
import { preview } from 'astro';
import { readdir, mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import assert from 'node:assert/strict';

const server = await preview({ server: { host: '127.0.0.1', port: 4396 }, logLevel: 'silent' });
const base = 'http://127.0.0.1:' + server.port;
const browser = await chromium.launch(
  process.env.BROWSER_PATH
    ? { executablePath: process.env.BROWSER_PATH }
    : process.platform === 'win32'
      ? { channel: 'msedge' }
      : {},
);
try {
  const states = await readdir('dist/destinations');
  const problems = [];
  await mkdir('.qa/guides', { recursive: true });
  for (const [width, height] of [
    [1900, 919],
    [360, 780],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: 'reduce',
      deviceScaleFactor: width === 360 ? 2 : 1,
    });
    page.setDefaultTimeout(4500);
    page.on('pageerror', (err) => problems.push(err.message));
    for (const state of states) {
      await page.goto(base + '/destinations/' + state);
      await page.evaluate(() => document.fonts.ready);
      const hero = page.locator('.cover-window img');
      const url = await hero.evaluate(async (el) => {
        await el.decode();
        return el.currentSrc;
      });
      const meta = await sharp('dist' + new URL(url).pathname).metadata();
      if (meta.width < Math.min(width, 1920))
        problems.push(state + ' insufficient width ' + meta.width);
      if (width === 1900 || state === 'kerala')
        await page.screenshot({
          path: '.qa/guides/' + state + width + '.jpg',
          quality: 89,
          scale: 'css',
        });
      await page.locator('.souvenir').click();
      await page.waitForFunction(() => !document.querySelector('[data-save]').disabled);
      if (state === 'kerala') {
        const downloadEvent = page.waitForEvent('download');
        await page.locator('[data-save]').click();
        const download = await downloadEvent;
        const output = '.qa/print-' + width + '.jpg';
        await download.saveAs(output);
        const info = await sharp(output).metadata();
        assert.equal(info.width, 2160);
        assert.equal(info.height, width === 360 ? 2600 : 1440);
        console.log(width, url, info.width, info.height);
      }
      await page.locator('[data-turn]').click();
      await page.waitForFunction(
        () => document.querySelector('.reverse').getAttribute('aria-hidden') === 'false',
      );
      const layout = await page.evaluate(() => {
        const card = document.querySelector('.reverse');
        const scroll = card.scrollHeight - card.clientHeight;
        const over = document.documentElement.scrollWidth - innerWidth;
        const right = card.scrollWidth - card.clientWidth;
        return { scroll, over, right };
      });
      if (Object.values(layout).some((x) => x > 1)) problems.push({ width, state, layout });
      await page.keyboard.press('Escape');
      assert(await page.locator('dialog').isHidden());
      assert(await page.locator('.souvenir').evaluate((el) => el === document.activeElement));
    }
    await page.close();
  }
  console.log(problems);
  assert.equal(problems.length, 0);
  console.log(
    'Verified all destination photographs and postcard backs at two widths, plus both Kerala downloads.',
  );
} finally {
  await browser.close();
  await server.stop();
}
