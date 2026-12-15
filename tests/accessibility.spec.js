// Accessibility audit. These tests do not pass or fail on what they find:
// they record findings to a11y-results/, and scripts/a11y-report.js turns
// those into a readable report. Run with `npm run test:a11y`.
//
//   1. Automated scan of every page with axe-core (WCAG 2.2 A and AA rules,
//      plus axe's best-practice rules, reported separately).
//   2. Keyboard walk of every page: press Tab through the whole page and note
//      where focus goes, whether it can be seen, and whether it gets stuck.
//   3. Keyboard operation of the interactive widgets.
const fs = require('fs');
const path = require('path');
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const { PAGES } = require('./pages');
const { settle } = require('./helpers');
const keyboard = require('./keyboard');

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

function save(testInfo, kind, slug, data) {
  const dir = path.join(__dirname, '..', 'a11y-results', testInfo.project.name);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${slug}.${kind}.json`), JSON.stringify(data, null, 2));
}

const trimViolation = (v) => ({
  id: v.id,
  impact: v.impact,
  help: v.help,
  helpUrl: v.helpUrl,
  wcag: v.tags.filter((t) => /^wcag\d{3,4}$/.test(t)).map((t) => t.replace('wcag', '').split('').join('.')),
  bestPractice: v.tags.includes('best-practice'),
  nodes: v.nodes.map((n) => ({
    target: n.target.join(' '),
    html: n.html.replace(/\s+/g, ' ').slice(0, 220),
    summary: (n.failureSummary || '').replace(/\s+/g, ' ').slice(0, 300),
  })),
});

for (const p of PAGES) {
  test(`${p.slug}: automated scan @a11y`, async ({ page }, testInfo) => {
    await page.goto(p.path, { waitUntil: 'load' });
    await settle(page);
    // Scan this page only. The contents of third-party video players are
    // their vendor's responsibility, but the <iframe> elements themselves
    // (for example, whether each has a title) are checked.
    const results = await new AxeBuilder({ page })
      .withTags([...WCAG_TAGS, 'best-practice'])
      .options({ iframes: false })
      .setLegacyMode(true)
      .analyze();
    save(testInfo, 'axe', p.slug, {
      page: p.path,
      violations: results.violations.map(trimViolation),
      needsReview: results.incomplete.map(trimViolation),
      passed: results.passes.length,
    });
    expect(results).toBeTruthy();
  });

  test(`${p.slug}: keyboard walk @a11y`, async ({ page }, testInfo) => {
    await page.goto(p.path, { waitUntil: 'load' });
    await settle(page);
    const findings = await keyboard.walk(page);
    save(testInfo, 'keyboard', p.slug, { page: p.path, ...findings });
    expect(findings.stops.length).toBeGreaterThan(0);
  });
}

test('widgets: keyboard operation @a11y', async ({ page, isMobile }, testInfo) => {
  const checks = [];
  const record = (name, where, ok, detail) => checks.push({ name, where, result: ok ? 'works' : 'does not work', detail });
  const skipped = (name, where, why) => checks.push({ name, where, result: 'not checked', detail: why });

  // Skip link: first Tab stop, visible when focused, and it moves to the content.
  await page.goto('/', { waitUntil: 'load' });
  await page.waitForTimeout(2500);
  await page.keyboard.press('Tab');
  await page.waitForTimeout(400);
  const skip = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return null;
    const r = el.getBoundingClientRect();
    return { text: el.textContent.trim(), href: el.getAttribute('href'), onScreen: r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.width > 0 };
  });
  const isSkip = !!skip && /skip/i.test(skip.text) && /^#/.test(skip.href || '');
  record('Skip link is the first Tab stop', '/', isSkip, JSON.stringify(skip));
  if (isSkip) {
    record('Skip link is visible when focused', '/', skip.onScreen, 'Press Tab once on a freshly loaded page.');
    await page.keyboard.press('Enter');
    // Webflow scrolls to the target smoothly; give it time to finish.
    await page.waitForTimeout(2500);
    const describe = () =>
      page.evaluate(() => {
        const el = document.activeElement;
        const main = document.querySelector('main');
        return {
          focused: el ? `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}.${String(el.className || '').split(' ')[0]}` : null,
          inMain: !!main && !!el && main.contains(el),
          inNav: !!el && !!el.closest('.w-nav'),
        };
      });
    const afterEnter = await describe();
    await page.keyboard.press('Tab');
    await page.waitForTimeout(300);
    const afterTab = await describe();
    // Focus should land on the main content, and the next Tab should carry on
    // from there rather than going back into the navigation. (On a page whose
    // content has no links, the next stop is the footer.)
    record('Skip link moves keyboard focus past the navigation', '/', afterEnter.inMain && !afterTab.inNav, JSON.stringify({ afterEnter, afterTab }));
  }

  // Pop-ups (for example the speaker bios on the Accelerator page): open
  // from the keyboard, close with Escape, and focus returns to the trigger.
  const dialogPages = ['/accelerator-program', '/intro-to-ai'];
  let dialogFound = false;
  for (const where of dialogPages) {
    await page.goto(where, { waitUntil: 'load' });
    await settle(page);
    const trigger = page.locator('[aria-haspopup="dialog"], [data-dialog-open], button[aria-controls]').first();
    if ((await trigger.count()) === 0 || !(await trigger.isVisible())) continue;
    dialogFound = true;
    await trigger.scrollIntoViewIfNeeded();
    await trigger.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(800);
    const openDialog = page.locator('dialog[open], [role="dialog"]:visible').first();
    const opened = (await openDialog.count()) > 0;
    record('Pop-up opens with Enter', where, opened, 'Focus the first pop-up trigger and press Enter.');
    if (opened) {
      const focusInside = await page.evaluate(() => !!document.activeElement && !!document.activeElement.closest('dialog, [role="dialog"]'));
      record('Focus moves into the open pop-up', where, focusInside, 'Checked right after opening.');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(800);
      const closed = (await page.locator('dialog[open], [role="dialog"]:visible').count()) === 0;
      record('Pop-up closes with Escape', where, closed, 'Press Escape while it is open.');
      const back = await trigger.evaluate((e) => e === document.activeElement);
      record('Focus returns to the trigger after closing', where, back, 'Checked after Escape.');
    }
  }
  if (!dialogFound) skipped('Pop-ups', dialogPages.join(', '), 'No pop-up trigger found.');

  // Tabs (for example the LLM tabs on Intro to AI): arrow keys move between them.
  await page.goto('/intro-to-ai', { waitUntil: 'load' });
  await settle(page);
  const tabs = page.locator('[role="tab"]');
  if ((await tabs.count()) >= 2) {
    await tabs.first().scrollIntoViewIfNeeded();
    await tabs.first().focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(500);
    const moved = await tabs.nth(1).evaluate((e) => e === document.activeElement || e.getAttribute('aria-selected') === 'true');
    record('Tabs move with the arrow keys', '/intro-to-ai', moved, 'Focus the first tab and press the right arrow.');
  } else {
    skipped('Tabs', '/intro-to-ai', 'No tabs found.');
  }

  // Mobile menu: open with Enter, close with Escape.
  if (isMobile) {
    await page.goto('/', { waitUntil: 'load' });
    await page.waitForTimeout(2000);
    const button = page.locator('.w-nav-button').first();
    if ((await button.count()) > 0 && (await button.isVisible())) {
      const open = () => button.evaluate((e) => e.classList.contains('w--open'));
      await button.focus();
      await page.keyboard.press('Enter');
      await page.waitForTimeout(1000);
      const opened = await open();
      record('Mobile menu opens with Enter', '/', opened, 'Focus the menu button and press Enter.');
      if (opened) {
        await page.keyboard.press('Tab');
        const focusInMenu = await page.evaluate(() => !!document.activeElement && !!document.activeElement.closest('.w-nav-menu, .w-nav-overlay, .w-nav'));
        record('Focus moves into the open mobile menu', '/', focusInMenu, 'Press Tab once after opening.');
        await page.keyboard.press('Escape');
        await page.waitForTimeout(800);
        record('Mobile menu closes with Escape', '/', !(await open()), 'Press Escape while the menu is open.');
      }
    } else {
      skipped('Mobile menu', '/', 'Menu button not visible.');
    }
  }

  save(testInfo, 'widgets', 'widgets', { checks });
  expect(checks.length).toBeGreaterThan(0);
});
