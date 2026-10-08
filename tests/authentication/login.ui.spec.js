// This test suite focuses on verifying the UI elements of the login page to ensure they are present and correctly displayed.
// It checks for the visibility of headers, input fields, buttons, and links, as well as the masking of the password field.

const { test, expect } = require('../../fixtures/authFixture');

test.describe('Authentication - Login UI', () => {
    test('Verify login page displays required UI elements', async ({ loginPage }) => {
        await expect(loginPage.pageHeader).toBeVisible();
        await expect(loginPage.pageDescription).toBeVisible();

        await expect(loginPage.emailLabel).toBeVisible();
        await expect(loginPage.emailInput).toBeVisible();

        await expect(loginPage.passwordLabel).toBeVisible();
        await expect(loginPage.passwordInput).toBeVisible();

        await expect(loginPage.signInButton).toBeVisible();
        
        await expect(loginPage.registerText).toBeVisible();
        await expect(loginPage.registerLink).toBeVisible();
    });

    test('Verify password field is masked', async ({ loginPage }) => {
        await expect(loginPage.passwordInput)
            .toHaveAttribute('type', 'password');
    });

});