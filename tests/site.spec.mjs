import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('navigation and category filters work', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) {
    const menu = page.getByRole('button', { name: 'Toggle menu' });
    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
  }
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Writing' }).click();
  await expect(page.getByRole('heading', { name: 'The Archive' })).toBeVisible();
  const engineering = page.getByRole('button', { name: /Engineering/ });
  await engineering.click();
  await expect(engineering).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.post-grid-item[data-category="engineering"]').first()).toBeVisible();
  await expect(page.locator('.post-grid-item:not([data-category="engineering"])').first()).toBeHidden();
  await page.getByRole('button', { name: /^All/ }).click();
  await expect(page.locator('.post-grid-item[hidden]')).toHaveCount(0);
});

test('search finds article body text and handles no results', async ({ page }) => {
  await page.goto('/search');
  const input = page.locator('pagefind-input input');
  await input.fill('Coolblue');
  await expect(page.locator('pagefind-results').getByRole('link', { name: /AutoFixture/ })).toBeVisible();
  const resultLinks = await page.locator('pagefind-results .pf-result-link').all();
  expect(resultLinks.length).toBeGreaterThan(0);
  for (const link of resultLinks) {
    expect(await link.getAttribute('href')).toMatch(/^\/writing\/[^/]+\/?$/);
  }
  const resultsAccessibility = await new AxeBuilder({ page }).include('.search-page').analyze();
  expect(resultsAccessibility.violations).toEqual([]);
  await input.fill('zzzznonexistentsearchterm');
  await expect(page.locator('pagefind-summary')).toContainText(/no results/i);
});

test('navigation fits at intermediate screen widths', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Desktop breakpoint is tested in the desktop project');
  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto('/');
  const links = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link');
  for (const link of await links.all()) {
    const box = await link.boundingBox();
    expect(box).not.toBeNull();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(800);
  }
});

test('search offers an archive fallback without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/search');
  await expect(page.getByRole('link', { name: 'writing archive' })).toBeVisible();
  await context.close();
});

test('skip link and social preview are available', async ({ page, request }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.locator('#main-content')).toBeFocused();
  const image = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(image).toBe('https://hermens.com.au/og-default.png');
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', image);
  const response = await request.get('/og-default.png');
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('image/png');
});

test('search and filter controls have no detectable accessibility violations', async ({ page }) => {
  await page.goto('/search');
  await expect(page.locator('pagefind-input input')).toBeVisible();
  const search = await new AxeBuilder({ page }).include('.search-page').analyze();
  expect(search.violations).toEqual([]);

  await page.goto('/writing');
  const filters = await new AxeBuilder({ page }).include('.filter-bar').analyze();
  expect(filters.violations).toEqual([]);
});
