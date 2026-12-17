// Interaction tests: click the things the site's scripts power.
// Each test skips itself if the feature is not on the site being tested, so
// the same suite runs against staging and production.
const { test, expect } = require('@playwright/test');
const { PAGES } = require('./pages');

async function open(page, path) {
  await page.goto(path, { waitUntil: 'load' });
  await page.waitForTimeout(1500);
}

test.describe('navigation', () => {
  test('mobile menu opens and its links work', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'the menu button only shows on small screens');
    await open(page, '/');
    const button = page.locator('.w-nav-button, [aria-controls][aria-expanded]').first();
    test.skip((await button.count()) === 0 || !(await button.isVisible()), 'no menu button on this site');
    await button.click();
    const link = page.locator('.w-nav-menu a[href], nav a[href]').filter({ visible: true }).first();
    await expect(link).toBeVisible({ timeout: 5_000 });
  });

  test('every page has no sideways scrolling', async ({ page }) => {
    for (const p of PAGES.filter((x) => !x.status)) {
      await open(page, p.path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect.soft(overflow, `${p.path} scrolls sideways by ${overflow}px`).toBeLessThanOrEqual(1);
    }
  });

  test('internal links in the header lead to real pages', async ({ page, request }) => {
    await open(page, '/');
    const hrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('nav a[href], .w-nav a[href]'))
        .map((a) => a.getAttribute('href'))
        .filter((h) => h && h.startsWith('/') && !h.startsWith('//'))
    );
    test.skip(hrefs.length === 0, 'no internal header links found');
    for (const href of [...new Set(hrefs)]) {
      const res = await request.get(href.split('#')[0] || '/');
      expect.soft(res.status(), `${href}`).toBeLessThan(400);
    }
  });
});

test.describe('accelerator program', () => {
  test('a speaker pop-up opens and closes', async ({ page }) => {
    await open(page, '/accelerator-program');
    // Speaker cards first (Finsweet pop-up triggers), then generic dialog triggers.
    const trigger = page.locator('[fs-modal-element^="open"], [aria-haspopup="dialog"], [data-dialog-open]').first();
    test.skip((await trigger.count()) === 0, 'no pop-up trigger on this page');
    // The speaker cards sit in a strip that scrolls on its own, so they are never "stable"
    // for a normal click. Send the click event straight to the card instead.
    await trigger.dispatchEvent('click');
    const dialog = page.locator('dialog[open], [role="dialog"]:visible').first();
    await expect(dialog).toBeVisible({ timeout: 5_000 });
    // The pop-up ignores clicks while its opening animation runs, so give it a moment.
    await page.waitForTimeout(1_000);
    // Close with the pop-up's own close button when it has one, otherwise with Escape.
    const close = dialog.locator('[aria-label*="close" i]').or(dialog.locator('[fs-modal-element^="close"]')).first();
    if (await close.count()) await close.dispatchEvent('click');
    else await page.keyboard.press('Escape');
    await expect(page.locator('dialog[open], [role="dialog"]:visible')).toHaveCount(0, { timeout: 5_000 });
  });
});
