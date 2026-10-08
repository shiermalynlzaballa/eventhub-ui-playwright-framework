// Custom test fixtures
// This file defines test fixtures for Playwright tests, including pages and authenticated contexts.
// It provides fixtures for login, authenticated pages, and commonly used page objects.

const base = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { Header } = require('../components/Header');
const credentials = require('../utils/credentials');
const { expect } = require('@playwright/test');

exports.test = base.test.extend({

    // Used by unauthenticated or login functionality tests
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);

        await loginPage.goToPage();
        await use(loginPage);
    },

    // Used by authenticated tests
    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext({
            storageState: 'playwright/.auth/admin1.json'
        });

        const page = await context.newPage();

        await use(page);

        await context.close();
    },

    // Used to test the login and logout functionality
    loginAndLogout: async ({ page }, use) => {
        await use(async () => {
            const loginPage = new LoginPage(page);
            const header = new Header(page);

            await loginPage.goToPage();
            await loginPage.loginAsAdmin1();
            await loginPage.expectLoginSuccess(credentials.admin1.email);
            await header.logout();

            await expect(page).toHaveURL(/\/login/);
        });
    }

});

exports.expect = base.expect;
