import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';

async function smoothScrollShowcase(page: Page) {
    await page.evaluate(async () => {
        const distance = 220;
        const delayMs = 260;
        const maxScroll = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight,
        );

        for (let y = 0; y < maxScroll; y += distance) {
            window.scrollTo({ top: Math.min(y + distance, maxScroll), behavior: 'smooth' });
            await new Promise((resolve) => setTimeout(resolve, delayMs));
        }

        await new Promise((resolve) => setTimeout(resolve, 600));
        window.scrollTo({ top: 0, behavior: 'smooth' });
        await new Promise((resolve) => setTimeout(resolve, 700));
    });
}

test('full store flow with Arabic default, DZD pricing, Favorite & Cart toggles, carousel, dashboard stats, and responsive viewports', async ({
    page,
}) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const serverErrors: string[] = [];

    page.on('console', (msg) => {
        if (msg.type() === 'error') {
            consoleErrors.push(msg.text());
        }
    });
    page.on('pageerror', (err) => {
        pageErrors.push(err.message);
    });
    page.on('response', (res) => {
        if (res.status() >= 500) {
            serverErrors.push(`${res.status()} ${res.url()}`);
        }
    });

    // 1. Default locale is Arabic (ar + RTL) with DZD pricing and 7 active e-bikes
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('h1').first()).toHaveText(
        'الدراجات الكهربائية والتنقل الذكي',
    );
    await expect(page.locator('body')).toContainText('دج');
    await expect(page.locator('body')).not.toContainText(
        'FenTec Carbon Race Prototype',
    );

    const productCards = page.locator('article');
    await expect(productCards).toHaveCount(7);

    const brokenImages = await page.evaluate(() =>
        Array.from(document.querySelectorAll('img'))
            .filter((img) => !img.complete || img.naturalWidth === 0)
            .map((img) => img.getAttribute('src')),
    );
    expect(brokenImages).toEqual([]);

    // Slowly scroll catalog to inspect floating images & frosted glass navbar
    await smoothScrollShowcase(page);

    // 2. Always-visible Favorite & Cart toggle icon buttons
    const firstCard = productCards.first();
    const favBtn = firstCard.locator('[data-favorite-toggle]');
    const cartToggleBtn = firstCard.locator('[data-cart-toggle]');

    await expect(favBtn).toBeVisible();
    await expect(cartToggleBtn).toBeVisible();
    await expect(favBtn).toHaveAttribute('aria-pressed', 'false');
    await favBtn.click();
    await expect(favBtn).toHaveAttribute('aria-pressed', 'true');

    await cartToggleBtn.click();
    await expect(cartToggleBtn).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('header a[href$="/cart"]')).toContainText('1');
    await cartToggleBtn.click();
    await expect(cartToggleBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('header a[href$="/cart"]')).toContainText('0');

    // 3. Per-product image carousel: hover arrows, prev/next, dots, and hover auto-advance
    const firstCarousel = firstCard.locator('[data-carousel-active]');
    await expect(firstCarousel).toHaveAttribute('data-carousel-active', '0');

    await firstCarousel.hover();
    await firstCarousel.locator('[data-carousel-next]').click();
    await expect(firstCarousel).toHaveAttribute('data-carousel-active', '1');

    await firstCarousel.locator('[data-carousel-prev]').click();
    await expect(firstCarousel).toHaveAttribute('data-carousel-active', '0');

    await firstCarousel.locator('[data-carousel-dot="2"]').click();
    await expect(firstCarousel).toHaveAttribute('data-carousel-active', '2');

    await expect(firstCarousel).toHaveAttribute('data-carousel-active', '3', {
        timeout: 3000,
    });

    // 4. Switch locales AR -> FR -> EN
    await page.getByRole('button', { name: 'FR', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.locator('h1').first()).toHaveText(
        'Vélos Électriques & Mobilité Urbaine',
    );
    await expect(page.locator('body')).toContainText('DZD');

    await page.getByRole('button', { name: 'EN', exact: true }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('h1').first()).toHaveText(
        'Electric Bikes & Urban Mobility',
    );

    // 5. Category filter -> Product detail carousel -> Add 2x to cart
    await page.getByRole('button', { name: /City Commuter/i }).click();
    await expect(productCards).toHaveCount(2);

    await page.getByRole('link', { name: 'FenTec Urban S1' }).first().click();
    await expect(page).toHaveURL(/\/products\/fentec-urban-s1$/);
    await smoothScrollShowcase(page);

    const detailCarousel = page.locator('[data-carousel-active]').first();
    await detailCarousel.hover();
    await detailCarousel.locator('[data-carousel-next]').click();
    await expect(detailCarousel).toHaveAttribute('data-carousel-active', '1');

    await page.getByRole('button', { name: '+' }).click();
    await page.getByRole('button', { name: /Add to Cart/i }).click();
    await expect(page.locator('header a[href$="/cart"]')).toContainText('2');

    // 6. Cart & Checkout Form (3s pause after filling form) -> Order Confirmation
    await page.locator('header a[href$="/cart"]').click();
    await expect(page).toHaveURL(/\/cart$/);
    await expect(page.locator('main')).toContainText('FenTec Urban S1');
    await expect(page.locator('main')).toContainText('298,000 DZD');

    await page.locator('form input[type="text"]').nth(0).fill('Playwright Rider');
    await page.locator('form input[type="email"]').fill('rider@fentec.test');
    await page.locator('form input[type="tel"]').fill('+213 555 11 22 33');
    await page
        .locator('form input[type="text"]')
        .nth(1)
        .fill('10 Rue Larbi Ben Mhidi');
    await page.locator('form input[type="text"]').nth(2).fill('Algiers');
    await page.locator('form textarea').fill('Automated E2E test order');
    await page.waitForTimeout(3000);

    await page.getByRole('button', { name: /Place Order/i }).click();
    await expect(page).toHaveURL(/\/orders\/FT-/);

    const orderNumber = page.url().split('/orders/')[1];
    expect(orderNumber).toMatch(/^FT-/);
    await expect(page.locator('main')).toContainText(orderNumber);
    await expect(page.locator('main')).toContainText('298,000 DZD');
    await smoothScrollShowcase(page);

    // 7. Public Order Tracking (3s pause after filling form)
    await page.goto('/track-order');
    await page
        .locator('input[placeholder="FT-YYYYMMDD-XXXXX"]')
        .fill(orderNumber);
    await page.waitForTimeout(3000);
    await page.getByRole('button', { name: /Track Order/i }).click();
    await expect(page).toHaveURL(new RegExp(`/orders/${orderNumber}$`));

    // 8. Admin Login (3s pause after filling form) & Dashboard Stats Verification
    await page.goto('/login');
    await page.locator('input[name="email"]').fill('admin@fentecmobility.com');
    await page.locator('input[name="password"]').fill('password');
    await page.waitForTimeout(3000);
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/dashboard$/);

    await expect(page.locator('main')).toContainText('805,000 DZD');
    await expect(page.locator('main')).toContainText(orderNumber);
    await smoothScrollShowcase(page);

    // 9. Admin Order Fulfillment -> Delivered -> Pending KPI drops to 0
    await page
        .locator('a[href*="/admin/orders/"]', { hasText: orderNumber })
        .first()
        .click();
    await expect(page).toHaveURL(/\/admin\/orders\/\d+$/);
    await page.getByRole('button', { name: 'Delivered' }).click();
    await expect(page.locator('main')).toContainText('Delivered');

    await page.goto('/dashboard');
    const pendingKpi = page
        .locator('section >> text=PENDING ORDERS')
        .locator('..')
        .locator('div')
        .nth(1);
    await expect(pendingKpi).toHaveText('0');

    // 10. Admin Product Active/Inactive Toggle
    await page.goto('/admin/products');
    await smoothScrollShowcase(page);
    await page
        .locator('tr', { hasText: 'FenTec Carbon Race Prototype' })
        .getByRole('button', { name: /Inactive/i })
        .click();
    await expect(
        page
            .locator('tr', { hasText: 'FenTec Carbon Race Prototype' })
            .getByRole('button', { name: /^Active$/i }),
    ).toBeVisible();

    await page.goto('/');
    await expect(productCards).toHaveCount(8);

    await page.goto('/admin/products');
    await page
        .locator('tr', { hasText: 'FenTec Carbon Race Prototype' })
        .getByRole('button', { name: /^Active$/i })
        .click();

    // 11. Responsive viewport checks (mobile, big mobile, tablet, laptop, giant screen)
    const viewports = [
        { width: 375, height: 812 },
        { width: 430, height: 932 },
        { width: 768, height: 1024 },
        { width: 1280, height: 800 },
        { width: 1920, height: 1080 },
    ];

    await page.goto('/');
    for (const vp of viewports) {
        await page.setViewportSize(vp);
        const hasHorizontalOverflow = await page.evaluate(
            () =>
                document.documentElement.scrollWidth >
                document.documentElement.clientWidth + 1,
        );
        expect(
            hasHorizontalOverflow,
            `Horizontal overflow detected at ${vp.width}x${vp.height}`,
        ).toBe(false);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(serverErrors).toEqual([]);
});
