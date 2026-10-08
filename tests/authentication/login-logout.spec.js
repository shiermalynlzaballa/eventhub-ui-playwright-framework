// This test suite verifies the login and logout functionality of the application.
// Ensuring that users can log in successfully, log out, and that unauthenticated users cannot access protected pages.
// It also checks that users cannot return to authenticated pages after logging out.

const { test, expect } = require('../../fixtures/authFixture');

test.describe('Authentication - Session Management', () => {
    test.describe.configure({ mode: 'serial' });

    test('User can log in and log out', async ({ loginAndLogout }) => {
        await loginAndLogout();
    });

    test('Unauthenticated user cannot access a protected page', async ({ page }) => {
        await page.goto('/bookings');

        await expect(page).toHaveURL(/\/login/);
    });

    test('User cannot return to an authenticated page after logout', async ({ page, loginAndLogout }) => {
        await loginAndLogout();

        await page.goBack();

        await expect(page).toHaveURL(/\/login/);
    });

    test('User cannot return to an authenticated page using forward navigation', async ({ page, loginAndLogout }) => {
        await loginAndLogout();

        await page.goBack();
        await expect(page).toHaveURL(/\/login/);

        await page.goForward();

        await expect(page).toHaveURL(/\/login/);
    });

    test('User cannot return to an authenticated page after browser refresh', async ({ page, loginAndLogout }) => {
        await loginAndLogout();

        await page.reload();

        await expect(page).toHaveURL(/\/login/);
    });
});
