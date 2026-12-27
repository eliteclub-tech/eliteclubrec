import { expect, test } from '@playwright/test';

test.describe('Public Elite website', () => {
  test('homepage renders core sections, brand logo, and interactive controls', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'WHO ARE WE?' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'GALLERY' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'EVENTS' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'TEAM', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'CONTACT US' })).toBeVisible();

    const logo = page.locator('header img[src="/logo/elite-logo.png"]');
    await expect(logo).toBeVisible();

    // Theme toggle switches dark class
    await page.locator('[data-theme-toggle]').first().click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await page.locator('[data-theme-toggle]').first().click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);
  });

  test('members directory lists 26 profiles and member URLs resolve', async ({ page }) => {
    await page.goto('/members');
    const cards = page.locator('[data-member-card]');
    await expect(cards).toHaveCount(26);

    // Spot-check #1, #5 (Gopinath U rich profile), and #26 direct shareable URLs
    const res1 = await page.goto('/members/lokshana-senthilkumar');
    expect(res1?.status()).toBe(200);
    await expect(page.getByText('ELITE MEMBER / 001')).toBeVisible();

    const res5 = await page.goto('/members/gopinath-u');
    expect(res5?.status()).toBe(200);
    await expect(page.getByText('ELITE MEMBER / 005')).toBeVisible();

    const res26 = await page.goto('/members/kayalvizhi-v');
    expect(res26?.status()).toBe(200);
    await expect(page.getByText('ELITE MEMBER / 026')).toBeVisible();
  });

  test('events listing and event detail pages render; invalid slugs return 404', async ({
    page,
  }) => {
    await page.goto('/events');
    await expect(page.getByRole('heading', { name: 'EVENTS' })).toBeVisible();

    const evRes = await page.goto('/events/sample-upcoming-summit');
    expect(evRes?.status()).toBe(200);

    const missingMember = await page.goto('/members/does-not-exist-xyz');
    expect(missingMember?.status()).toBe(404);

    const missingEvent = await page.goto('/events/does-not-exist-xyz');
    expect(missingEvent?.status()).toBe(404);
  });

  test('sitemap.xml returns valid XML containing members and events', async ({ request }) => {
    const res = await request.get('/sitemap.xml');
    expect(res.status()).toBe(200);
    const body = await res.text();
    expect(body).toContain('<urlset');
    expect(body).toContain('/members/lokshana-senthilkumar');
    expect(body).toContain('/members/gopinath-u');
    expect(body).toContain('/members/kayalvizhi-v');
    expect(body).toContain('/events/sample-upcoming-summit');
  });

  test('admin routes and protected APIs reject unauthenticated access', async ({
    page,
    request,
  }) => {
    await page.goto('/admin');
    await expect(page).toHaveURL(/\/admin\/login/);
    await expect(page.getByRole('heading', { name: 'Administrator Sign In' })).toBeVisible();

    const apiRes = await request.post('/api/admin/events', {
      data: { title: 'Unauthorized Test' },
    });
    expect([401, 403, 503]).toContain(apiRes.status());
  });

  test('no horizontal overflow on mobile (390px) and tablet (768px)', async ({ page }) => {
    for (const width of [390, 768, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflow, `Horizontal overflow at ${width}px`).toBe(false);
    }
  });
});
