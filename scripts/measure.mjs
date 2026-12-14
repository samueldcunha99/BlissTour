// Run after a production build. Cold cache, emulated phone, three loads.
import { chromium } from 'playwright-core';
import { preview } from 'astro';
const server = process.env.TEST_BASE_URL
  ? null
  : await preview({ server: { host: '127.0.0.1', port: 4398 }, logLevel: 'silent' });
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:' + server.port;
const launch = process.env.BROWSER_PATH
  ? { executablePath: process.env.BROWSER_PATH }
  : process.platform === 'win32'
    ? { channel: 'msedge' }
    : {};
const browser = await chromium.launch({ ...launch, headless: true });
try {
  for (const route of ['/', '/explore', '/destinations/kerala']) {
    const runs = [];
    for (let i = 0; i < 3; i++) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
      });
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        latency: 100,
        downloadThroughput: 1.6e6 / 8,
        uploadThroughput: 750e3 / 8,
      });
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await page.addInitScript(() => {
        window.blissMeasure = { lcp: 0, cls: 0 };
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) window.blissMeasure.lcp = entry.startTime;
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries())
            if (!entry.hadRecentInput) window.blissMeasure.cls += entry.value;
        }).observe({ type: 'layout-shift', buffered: true });
      });
      await page.goto(base + route, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(750);
      runs.push(
        await page.evaluate(() => ({
          ...window.blissMeasure,
          bytes: performance
            .getEntriesByType('resource')
            .concat(performance.getEntriesByType('navigation'))
            .reduce((n, r) => n + r.transferSize, 0),
        })),
      );
      await context.close();
    }
    console.log(JSON.stringify({ route, runs }, null, 2));
  }
} finally {
  await browser.close();
  await server?.stop();
}
