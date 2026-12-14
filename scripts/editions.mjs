import { chromium } from 'playwright-core';
import { preview } from 'astro';
import assert from 'node:assert/strict';
import { readdir, mkdir } from 'node:fs/promises';
import AxeBuilder from '@axe-core/playwright';

const server = await preview({ server: { host: '127.0.0.1', port: 4399 }, logLevel: 'silent' });
const browser = await chromium.launch(
  process.env.BROWSER_PATH
    ? { executablePath: process.env.BROWSER_PATH }
    : process.platform === 'win32'
      ? { channel: 'msedge' }
      : {},
);
const errors = [];
await mkdir('.qa', { recursive: true });
try {
  const ctx = await browser.newContext({
    reducedMotion: 'reduce',
    viewport: { width: 1440, height: 900 },
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (res) => {
    if (res.status() >= 400) errors.push(res.url());
  });
  page.setDefaultTimeout(5500);
  const go = async (path) => {
    await page.goto('http://127.0.0.1:4399' + path);
    await page.evaluate(() => document.fonts.ready);
  };
  const audit = async (label) => {
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    for (const v of violations)
      errors.push([label, v.id, v.nodes.map((n) => n.target).slice(0, 4)]);
  };
  const shot = async (name, selector) => {
    if (selector) await page.locator(selector).scrollIntoViewIfNeeded();
    await page.waitForTimeout(240);
    await page.screenshot({ path: '.qa/' + name + '.jpg', quality: 88 });
  };
  await go('/');
  const buttons = page.locator('.shelf button');
  for (let i = 0; i < 6; i++) {
    await buttons.nth(i).click();
    assert.equal(await buttons.nth(i).getAttribute('aria-expanded'), 'true');
    assert.equal(await page.locator('.shelf .open a').count(), 1);
  }
  await page.keyboard.press('ArrowRight');
  assert.equal(await buttons.first().getAttribute('aria-expanded'), 'true');
  await page.locator('.interest-links a').nth(2).focus();
  await page.locator('.interest-art .show').evaluate((el) => el.decode());
  await shot('interest-active', '.experience-band');
  assert.match(await page.locator('.interest-art .show').getAttribute('src'), /assam/);
  await go('/plan?destination=rajasthan');
  await shot('plan-active');
  await page.selectOption('select[name=destination]', 'sikkim');
  await page.locator('.plan-print img').evaluate((el) => el.decode());
  assert.match(await page.locator('.plan-print img').evaluate((el) => el.currentSrc), /sikkim/);
  await go('/journeys/kerala-by-water');
  await audit('Itinerary');
  const days = page.locator('.daybook nav a');
  for (let i = 0; i < 6; i++) {
    await days.nth(i).click();
    await page.waitForFunction(
      (n) => document.querySelectorAll('.day')[n].classList.contains('active'),
      i,
    );
    assert.equal(await days.nth(i).getAttribute('aria-current'), 'step');
    if (i === 2) await shot('tea-day');
  }
  await go('/journeys');
  await audit('Journeys');
  await go('/experiences');
  await audit('Experiences');
  await go('/about');
  await audit('About');
  for (const w of [1440, 390]) {
    await page.setViewportSize({ width: w, height: w === 390 ? 844 : 900 });
    await go('/destinations/kerala');
    for (const i of [2, 0, 1]) {
      const print = page.locator('[data-print]').nth(i);
      await print.focus();
      await page.keyboard.press('Enter');
      assert.equal(
        await page.locator('[data-choose]').nth(i).getAttribute('aria-expanded'),
        'true',
      );
      assert.match(
        await page.locator('place-book .active img').getAttribute('src'),
        new RegExp('kerala-' + i),
      );
    }
    await page.locator('[data-step="1"]').click();
    assert.equal(await page.locator('[data-choose]').last().getAttribute('aria-expanded'), 'true');
    await page.keyboard.press('ArrowRight');
    assert.equal(await page.locator('[data-choose]').first().getAttribute('aria-expanded'), 'true');
    await shot('stop-' + w, '#places');
  }
  const guides = (await readdir('dist/destinations', { withFileTypes: true })).filter((d) =>
    d.isDirectory(),
  );
  assert.equal(guides.length, 36);
  for (const d of guides) {
    await go('/destinations/' + d.name);
    await page.locator('place-book').scrollIntoViewIfNeeded();
    await page.waitForFunction(() => !document.querySelector('place-book img[srcset]'));
    const issues = await page.evaluate(async () => {
      const images = [...document.querySelectorAll('place-book img,.fan img,.local-note img')];
      await Promise.all(
        images.map((img) => {
          img.loading = 'eager';
          return img.decode();
        }),
      );
      return [
        document.documentElement.scrollWidth > innerWidth,
        document.querySelectorAll('place-book img').length !== 3,
        images.some((img) => !img.naturalWidth),
        [...document.querySelectorAll('place-book img')].some((img) => img.currentSrc !== img.src),
      ];
    });
    if (issues.some(Boolean)) errors.push([d.name, issues]);
  }
  console.log(
    'Checked six shelf panels and six daily selections, interest and planner art, 36 mobile guides, 108 stop images, print controls, keyboard access and four axe scans.',
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.stop();
}
