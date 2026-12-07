import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests/e2e',
    timeout: 180_000,
    fullyParallel: false,
    workers: 1,
    retries: 0,
    reporter: 'list',
    use: {
        baseURL: 'http://127.0.0.1:8787',
        channel: 'chrome',
        viewport: { width: 1366, height: 900 },
        trace: 'on-first-retry',
    },
    webServer: {
        command:
            'php artisan migrate:fresh --seed --no-interaction && php -S 127.0.0.1:8787 -t public',
        port: 8787,
        reuseExistingServer: false,
        timeout: 30_000,
    },
});
