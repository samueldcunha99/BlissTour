import { chromium } from 'playwright-core';
import { preview } from 'astro';
import { mkdir, readdir } from 'node:fs/promises';
import assert from 'node:assert/strict';
const server = await preview({ server: { host: '127.0.0.1', port: 4401 }, logLevel: 'silent' });
const browser = await chromium.launch(
  process.env.BROWSER_PATH
    ? { executablePath: process.env.BROWSER_PATH }
    : process.platform === 'win32'
      ? { channel: 'msedge' }
      : {},
);
const errors = [];
try {
  await mkdir('.qa', { recursive: true });
  const trips = (await readdir('dist/journeys', { withFileTypes: true })).filter((f) =>
    f.isDirectory(),
  );
  for (const width of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 900 },
      reducedMotion: 'reduce',
    });
    page.setDefaultTimeout(6000);
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    const go = async (path) => {
      await page.goto('http://127.0.0.1:4401' + path);
      await page.evaluate(() => document.fonts.ready);
    };
    const shot = async (name) => {
      await page.waitForTimeout(150);
      await page.screenshot({ path: '.qa/' + name + '-' + width + '.jpg', quality: 89 });
    };
    for (const trip of trips) {
      await go('/journeys/' + trip.name);
      const pins = page.locator('[data-bearing]');
      for (let i = 0; i < (await pins.count()); i++) {
        await pins.nth(i).click();
        const lens = page.locator('.view.selected');
        assert.equal(
          (await lens.locator('b').innerText()).trim(),
          (await pins.nth(i).innerText()).trim(),
        );
        await lens.locator('img').evaluate((img) => img.decode());
        assert.equal(await page.locator(await lens.getAttribute('href')).count(), 1);
      }
      await page.keyboard.press('ArrowRight');
      assert.equal(await pins.first().getAttribute('aria-pressed'), 'true');
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        trip.name,
      );
    }
    await go('/journeys/kerala-by-water');
    await page.locator('[data-bearing]').nth(1).click();
    await shot('lens');
    await page.locator('.view.selected').click();
    await page.waitForURL(/#day-03$/);
    await page.locator('#day-03 .mark').click();
    await shot('marked');
    await page.locator('#day-05 .mark').click();
    await page.locator('.summary a').click();
    assert.equal(await page.locator('.journey-picked li').count(), 2);
    await shot('selected-plan');
    await page.fill('[name=name]', 'Pitch guest');
    await page.fill('[name=contact]', 'visitor@example.test');
    await page.locator('#preview-btn').click();
    assert.match(
      await page.locator('#brief-output').inputValue(),
      /Days to include: The climb to Munnar, Down to Alappuzha/,
    );
    await go('/destinations/kerala');
    await page.locator('.expand').click();
    await page.locator('.screen .uncut').evaluate((img) => img.decode());
    await page.keyboard.press('ArrowRight');
    await page.locator('.screen .uncut').evaluate((img) => img.decode());
    assert.match(await page.locator('.screen strong').innerText(), /Munnar/);
    await shot('fullscreen');
    await page.keyboard.press('Escape');
    assert(await page.locator('.expand').evaluate((el) => el === document.activeElement));
    await go('/journal/bridges-that-grow');
    await shot('story');
    await page.close();
  }
  assert.deepEqual(errors, []);
  console.log(
    'All six compasses, day selections, planner transfer, viewer arrows and Escape passed at both widths.',
  );
} finally {
  await browser.close();
  await server.stop();
}
