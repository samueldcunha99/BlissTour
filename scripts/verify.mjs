import assert from 'node:assert/strict';
import { preview } from 'astro';
import { access, mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';

const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:4391';
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const screenshots = path.resolve('.qa');
await mkdir(screenshots, { recursive: true });
await access('dist/index.html');
const server = process.env.TEST_BASE_URL
  ? null
  : await preview({ server: { host: '127.0.0.1', port: 4391 }, logLevel: 'silent' });
let browser;
try {
  let ready = false;
  for (let i = 0; i < 40; i++) {
    try {
      if ((await fetch(base)).ok) {
        ready = true;
        break;
      }
    } catch {}
    await pause(250);
  }
  assert(ready, 'Start a preview server or build first');
  const options = process.env.BROWSER_PATH
    ? { executablePath: process.env.BROWSER_PATH }
    : process.platform === 'win32'
      ? { channel: 'msedge' }
      : {};
  browser = await chromium.launch({ ...options, headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
    hasTouch: true,
    permissions: ['clipboard-read', 'clipboard-write'],
  });
  const page = await context.newPage();
  const errors = [],
    badResources = [],
    issues = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.location().url + ' ' + msg.text());
  });
  page.on('response', (r) => {
    if (r.status() >= 400 && !r.url().includes('deliberately-missing'))
      badResources.push(r.status() + ' ' + r.url());
  });
  async function go(url) {
    await page.goto(base + url);
    await page.evaluate(() => document.fonts.ready);
  }
  async function audit(label) {
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    for (const { id, nodes } of result.violations)
      issues.push({
        label,
        id,
        nodes: nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
      });
  }
  const states = await readdir('dist/destinations');
  const trips = (await readdir('dist/journeys', { withFileTypes: true }))
    .filter((e) => e.isDirectory())
    .map((e) => e.name);
  assert.equal(states.length, 36);
  assert.equal(trips.length, 6);
  const stories = (await readdir('dist/journal', { withFileTypes: true })).filter((entry) =>
    entry.isDirectory(),
  );
  assert.equal(stories.length, 6);
  const routes = [
    '/journal',
    ...stories.map((entry) => '/journal/' + entry.name),
    '/',
    '/about',
    '/explore',
    '/journeys',
    '/plan',
    '/privacy',
    '/experiences',
    ...states.map((s) => '/destinations/' + s),
    ...trips.map((s) => '/journeys/' + s),
    '/images/credits.html',
  ];
  const links = new Set();
  for (const route of routes) {
    await go(route);
    assert.equal(await page.locator('h1').count(), 1, route);
    assert.match(await page.locator('meta[name=robots]').getAttribute('content'), /noindex/);
    const resources = await page.evaluate(() =>
      [
        ...document.querySelectorAll('a[href],img[src],source[srcset],link[rel=icon],img[srcset]'),
      ].flatMap((el) => {
        if (el.tagName === 'A' && el.getAttribute('href')?.startsWith('#')) {
          if (!document.getElementById(el.getAttribute('href').slice(1)))
            throw Error('Broken anchor ' + el.getAttribute('href'));
          return [];
        }
        const attrs = ['href', 'src'].map((k) => el.getAttribute(k)).filter(Boolean);
        if (el.hasAttribute('srcset'))
          attrs.push(
            ...el
              .getAttribute('srcset')
              .split(',')
              .map((s) => s.trim().split(/\s+/)[0]),
          );
        return attrs
          .map((url) => new URL(url, location.href))
          .filter((u) => u.origin === location.origin)
          .map((u) => u.pathname);
      }),
    );
    for (const asset of resources) links.add(asset);
  }
  for (const url of links) {
    const r = await fetch(base + url, { method: 'HEAD' });
    assert(r.ok, url + ' ' + r.status);
  }
  assert.equal((await fetch(base + '/deliberately-missing')).status, 404);
  assert.equal((await fetch(base + '/sitemap.xml')).status, 200);
  await go('/explore?state=kerala');
  assert.equal(await page.locator('[data-card-name]').innerText(), 'Kerala');
  assert.equal(await page.locator('[data-shape]').count(), 36);
  const terrain = page.locator('.at-chart');
  assert.equal(
    await page.locator('[data-tilt],[data-orbit],[data-view],.at-camera,.at-region').count(),
    0,
  );
  assert.equal(await terrain.evaluate((el) => getComputedStyle(el).transform), 'none');
  const resolution = await page.locator('#atlas-relief').evaluate(async (el) => {
    const image = new Image();
    image.src = el.getAttribute('href');
    await image.decode();
    return image.naturalWidth;
  });
  assert(resolution >= 2400);
  const shape = page.locator('[data-shape=rajasthan]');
  await shape.scrollIntoViewIfNeeded();
  const point = await shape.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    for (let y = rect.top + 2; y < rect.bottom; y += 3) {
      for (let x = rect.left + 2; x < rect.right; x += 3) {
        if (document.elementFromPoint(x, y) === el) return { x, y };
      }
    }
    throw Error('No visible Rajasthan boundary hit target');
  });
  await page.mouse.move(point.x, point.y);
  assert.equal(await page.locator('[data-map-hint]').textContent(), 'Rajasthan');
  assert.equal(await page.locator('[data-card-name]').innerText(), 'Kerala');
  await page.mouse.click(point.x, point.y);
  assert.equal(await page.locator('[data-card-name]').innerText(), 'Rajasthan');
  const beforeDrag = await terrain.getAttribute('style');
  await page.mouse.down();
  await page.mouse.move(point.x + 90, point.y + 3, { steps: 6 });
  await page.mouse.up();
  assert.equal(await terrain.getAttribute('style'), beforeDrag);
  assert.equal(await page.locator('[data-card-name]').innerText(), 'Rajasthan');

  for (const slug of states) {
    const state = page.locator('[data-shape="' + slug + '"]');
    await state.focus();
    await page.keyboard.press('Enter');
    assert.equal(
      await page.locator('[data-raised-outline]').getAttribute('d'),
      await state.getAttribute('d'),
    );
    assert.equal(new URL(page.url()).searchParams.get('state'), slug);
    assert.equal(
      await page.locator('[data-shape="' + slug + '"]').getAttribute('aria-pressed'),
      'true',
    );
    assert.match(
      await page.locator('[data-card-link]').getAttribute('href'),
      new RegExp('/' + slug + '/?$'),
    );
  }
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('[data-shape][aria-pressed=true]').count(), 0);
  await page.locator('[data-shape=rajasthan]').focus();
  await page.keyboard.press('Space');
  assert.equal(await page.locator('[data-card-name]').innerText(), 'Rajasthan');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  assert.notEqual(await page.locator('[data-card-name]').innerText(), 'Rajasthan');
  await page.goBack();
  assert.equal(await page.locator('[data-card-name]').innerText(), 'Rajasthan');
  await page.locator('[data-island=lakshadweep]').click();
  assert.equal(await page.locator('[data-card-name]').innerText(), 'Lakshadweep');
  await page.getByRole('searchbox').fill('no match 9817');
  assert(await page.getByText('No matching destinations.').isVisible());
  await page.locator('[data-clear]').click();
  await page.getByRole('searchbox').fill('Jaipur');
  assert.equal(await page.locator('[data-pick]:visible').count(), 1);
  await page.locator('[data-pick=rajasthan]').click();
  assert.equal(await page.locator('[data-card-name]').innerText(), 'Rajasthan');
  await page.getByRole('searchbox').fill('South');
  const number = await page.locator('[data-pick]:visible').count();
  assert(number > 1 && number < 36);
  await page.getByRole('searchbox').press('Escape');
  assert(await page.locator('.at-results').isHidden());
  assert(await terrain.isVisible());
  await audit('Atlas');
  await go('/journeys');
  await page.getByRole('button', { name: 'Heritage', exact: true }).click();
  assert.equal(await page.locator('.travel-card:visible').count(), 2);
  await go('/experiences?interest=wellness');
  assert((await page.locator('.travel-card:visible').count()) > 0);
  for (const btn of await page.locator('[data-interest]').all()) {
    await btn.click();
    assert((await page.locator('.travel-card:visible').count()) > 0);
  }
  await go('/');
  await page.getByRole('button', { name: 'View landscape' }).click();
  assert.equal(await page.locator('.view-mode').getAttribute('aria-pressed'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.view-mode').getAttribute('aria-pressed'), 'false');
  await page.getByLabel('Next landscape').click();
  await page.waitForFunction(() => document.querySelector('#scene-num').textContent === '02');
  await page.getByLabel('Previous landscape').click();
  await page.waitForFunction(() => document.querySelector('#scene-num').textContent === '01');
  await page.locator('[data-season="2"]').click();
  assert(await page.locator('[data-season-result="2"]').isVisible());
  await page.locator('[data-jump="1"]').click();
  assert.equal(
    await page.locator('.passage.current .text-link').getAttribute('href'),
    '/journeys/meghalaya-on-foot',
  );
  await audit('Home');
  await go('/journal');
  await audit('Journal');
  await go('/journal/bridges-that-grow');
  await audit('Story');
  await go('/plan?destination=kerala&journey=kerala-by-water');
  assert.equal(await page.locator('[name=destination]').inputValue(), 'kerala');
  await page.locator('#preview-btn').click();
  assert.equal(await page.locator('[aria-invalid=true]').count(), 2);
  await page.locator('[name=name]').fill('Pitch guest');
  await page.locator('[name=contact]').fill('invalid');
  await page.locator('#preview-btn').click();
  assert(await page.locator('#err-contact').innerText());
  await page.locator('[name=contact]').fill('visitor@example.test');
  await page.locator('[name=timing]').selectOption('Preferred start date');
  await page.locator('#preview-btn').click();
  assert(await page.locator('#err-date').innerText());
  await page.locator('[name=timing]').selectOption('Season in mind');
  await page.locator('[name=season]').selectOption('Spring');
  await page.locator('[name=interest][value=Culture]').check();
  await audit('Planner');
  const sent = [];
  page.on('request', (r) => {
    if (r.method() === 'POST' || r.url().includes('visitor%40')) sent.push(r.url());
  });
  await page.locator('#preview-btn').click();
  const brief = await page.locator('#brief-output').inputValue();
  assert.match(brief, /Kerala by water/);
  assert.match(brief, /Spring/);
  await page.locator('#copy-brief').click();
  assert.equal(
    (await page.evaluate(() => navigator.clipboard.readText())).replaceAll('\r\n', '\n'),
    brief,
  );
  await page.locator('#edit-brief').click();
  assert.equal(await page.locator('[name=name]').inputValue(), 'Pitch guest');
  assert.equal(sent.length, 0);
  const widths = [320, 360, 370, 390, 511, 768, 801, 1024, 1440, 1920];
  for (const width of widths) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
    for (const route of [
      '/',
      '/explore',
      '/plan',
      '/experiences',
      '/journeys',
      '/about',
      '/destinations/dadra-and-nagar-haveli-and-daman-and-diu',
      '/journeys/the-himalayan-road',
      '/journal',
      '/journal/the-lanes-of-fontainhas',
    ]) {
      await go(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth + 1,
      );
      assert(!overflow, 'Width overflow ' + width + ' ' + route);
      if (route === '/') {
        const clipped = await page.evaluate(() =>
          [
            ...document.querySelectorAll(
              '.menu-toggle,.head-plan,.view-mode,.plate-caption,.scene-direction,.folio-plan',
            ),
          ]
            .filter((el) => {
              const rect = el.getBoundingClientRect();
              return (
                rect.width && (rect.left < 0 || rect.right > document.documentElement.clientWidth)
              );
            })
            .map((el) => el.className),
        );
        assert.deepEqual(clipped, [], 'Clipped homepage controls at ' + width);
      }
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await go('/');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  assert(await page.locator('#mobile-nav').isVisible());
  await page.keyboard.press('Escape');
  assert(await page.locator('#mobile-nav').isHidden());
  await go('/explore');
  await page.locator('[data-island=lakshadweep]').tap();
  assert.equal(await page.locator('[data-card-name]').innerText(), 'Lakshadweep');
  await page.screenshot({ path: path.join(screenshots, 'mobile-atlas.png') });
  await go('/');
  await page.screenshot({ path: path.join(screenshots, 'mobile.png') });
  await audit('Mobile home');
  await page.setViewportSize({ width: 1440, height: 900 });
  await go('/');
  await page.screenshot({ path: path.join(screenshots, 'desktop.png') });
  await go('/explore?state=rajasthan');
  await page.locator('bliss-atlas').screenshot({ path: path.join(screenshots, 'atlas.png') });
  await go('/destinations/rajasthan');
  await audit('Destination');
  await page.locator('.souvenir').click();
  await page.waitForFunction(() => !document.querySelector('[data-save]').disabled);
  await audit('Postcard');
  await page.locator('[data-turn]').click();
  await audit('Postcard reverse');
  await page.keyboard.press('Escape');
  const landscape = page.locator('#horizon');
  await landscape.scrollIntoViewIfNeeded();
  const waitForMotion = (expected) =>
    page.waitForFunction((running) => {
      const scene = document.querySelector('#horizon');
      return (
        scene.getAnimations({ subtree: true }).some((a) => a.playState === 'running') === running
      );
    }, expected);
  // Reduced motion starts still and allows explicit playback.
  await waitForMotion(false);
  await page.getByRole('button', { name: 'Play landscape animation' }).click();
  await waitForMotion(true);
  await page.getByRole('button', { name: 'Pause landscape animation' }).click();
  await waitForMotion(false);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await waitForMotion(true);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  await waitForMotion(false);
  await writeFile(path.join(screenshots, 'accessibility.json'), JSON.stringify(issues, null, 2));
  assert.deepEqual(errors, [], 'Browser errors');
  assert.deepEqual(badResources, [], 'Resource failures');
  console.log(
    routes.length +
      ' pages, ' +
      links.size +
      ' internal paths, 36 atlas selections, upright relief, keyboard/history/search/island controls, journey and interest filters, form validation, copy/edit, footer animation, menu and ' +
      widths.length +
      ' widths passed.',
  );
  assert.equal(issues.length, 0, 'Accessibility findings in .qa/accessibility.json');
  console.log('No automated WCAG A/AA violations on the audited views.');
} finally {
  await browser?.close();
  await server?.stop();
}
