import { chromium } from 'playwright-core';
import { preview } from 'astro';
import assert from 'node:assert/strict';
const server = await preview({ server: { host: '127.0.0.1', port: 4397 }, logLevel: 'silent' });
const base = 'http://127.0.0.1:' + server.port;
const launch = process.env.BROWSER_PATH
  ? { executablePath: process.env.BROWSER_PATH }
  : process.platform === 'win32'
    ? { channel: 'msedge' }
    : {};
const browser = await chromium.launch({ ...launch, headless: true });
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 900 },
      reducedMotion: 'no-preference',
      hasTouch: width === 390,
    });
    const session = await page.context().newCDPSession(page);
    if (width === 390) await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(850);
    assert(
      await page
        .locator('.scene-rail')
        .evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight + 1),
      'The controls must fit the first screen',
    );
    const dimensional = await page.evaluate(() =>
      ['.binding', '.signature', '.bookmark', '.cast', '.leaf', '.fold', '.illustration'].every(
        (selector) => {
          const part = document.querySelector('.volume ' + selector);
          return getComputedStyle(part).position === 'absolute' && part.clientHeight > 0;
        },
      ),
    );
    assert(dimensional, 'The full book, cover and paper stack must be rendered');
    await page.screenshot({ path: '.qa/book-' + width + '.jpg', quality: 92 });
    const run = await page.evaluate(async () => {
      const delays = [];
      const longTasks = [];
      const observer = new PerformanceObserver((list) =>
        longTasks.push(...list.getEntries().map((entry) => entry.duration)),
      );
      observer.observe({ type: 'longtask' });
      const steps = [1, 2, 0, 2, 1];
      const start = performance.now();
      let last = start;
      let index = 0;
      await new Promise((resolve) => {
        function measure(now) {
          const elapsed = now - start;
          if (last > start) delays.push(now - last);
          last = now;
          if (index < steps.length && elapsed > index * 790) {
            document.querySelector('[data-scene-index="' + steps[index] + '"]').click();
            index++;
          }
          if (elapsed < 4070) requestAnimationFrame(measure);
          else resolve();
        }
        requestAnimationFrame(measure);
      });
      observer.disconnect();
      delays.sort((a, b) => a - b);
      return {
        frames: delays.length,
        medianMs: delays[Math.floor(delays.length * 0.5)],
        p95Ms: delays[Math.floor(delays.length * 0.95)],
        over33ms: delays.filter((ms) => ms > 33.5).length,
        longTasks,
      };
    });
    console.log(width, run);
    assert.equal(await page.locator('.spread.opened').getAttribute('data-pop'), 'kerala');
    await page.evaluate(() => {
      for (const i of [2, 0, 1, 0, 2])
        document.querySelector('[data-scene-index="' + i + '"]').click();
    });
    await page.waitForTimeout(950);
    assert.equal(await page.locator('.spread.opened').getAttribute('data-pop'), 'ladakh');
    await page.locator('.view-mode').click();
    await page.waitForTimeout(700);
    await page.screenshot({ path: '.qa/panorama-' + width + '.jpg' });
    for (const index of [0, 1, 2]) {
      await page.evaluate((i) => {
        const section = document.querySelector('.passages');
        const target = section.offsetTop + ((section.offsetHeight - innerHeight) * (i + 0.45)) / 3;
        window.scrollTo({ top: target, behavior: 'instant' });
      }, index);
      await page.waitForTimeout(720);
      assert.equal(
        await page.locator('.passage.current').getAttribute('data-chapter'),
        String(index),
      );
      if (index === 1) await page.screenshot({ path: '.qa/scroll-' + width + '.jpg' });
    }
    await page.close();
  }
} finally {
  await browser.close();
  await server.stop();
}
