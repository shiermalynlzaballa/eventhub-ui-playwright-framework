// This test suite verifies that the application correctly handles various negative login scenarios.
// It checks that users cannot log in with invalid credentials, and that appropriate error messages are displayed.

const { test, expect } = require('../../fixtures/authFixture');
const credentials = require('../../utils/credentials');

test.describe('Authentication - Negative Tests', () => {
    const negativeLoginScenarios = [
        {
            name: 'invalid email and invalid password',
            email: credentials.invalid.email,
            password: credentials.invalid.password
        },
        {
            name: 'valid email and invalid password',
            email: credentials.admin1.email,
            password: credentials.invalid.password
        },
        {
            name: 'invalid email and valid password',
            email: credentials.invalid.email,
            password: credentials.admin1.password
        }
    ];

    for (const scenario of negativeLoginScenarios) {

        test(`Sign in fails with ${scenario.name}`, async ({ page, loginPage }) => {

            await loginPage.login(
                scenario.email,
                scenario.password
            );

            await loginPage.expectLoginFailure();

            await expect(page).toHaveURL(/\/login/);
        });
    }

    test('Sign in fails with empty email', async ({ page, loginPage }) => {
        await loginPage.passwordInput.fill(credentials.admin1.password);
        await loginPage.signInButton.click();

        await expect(loginPage.emailError).toBeVisible();
        await expect(loginPage.emailError).toHaveCSS('color', 'rgb(220, 38, 38)');

        await expect(page).toHaveURL(/\/login/);
    });

    test('Sign in fails with malformed email', async ({ page, loginPage }) => {
        await loginPage.emailInput.fill('invalidemail@');
        await loginPage.passwordInput.fill(credentials.admin1.password);
        await loginPage.signInButton.click();

        await expect(loginPage.emailError).toBeVisible();
        await expect(loginPage.emailError).toHaveCSS('color', 'rgb(220, 38, 38)');
        
        await expect(page).toHaveURL(/\/login/);
    });

    test('Sign in fails with empty password', async ({ page, loginPage }) => {
        await loginPage.emailInput.fill(credentials.admin1.email);
        await loginPage.signInButton.click();

        await expect(loginPage.passwordError).toBeVisible();
        await expect(loginPage.passwordError).toHaveCSS('color', 'rgb(220, 38, 38)');

        await expect(page).toHaveURL(/\/login/);
    });

    test('Sign in fails with empty email and password', async ({ page, loginPage }) => {

        await loginPage.signInButton.click();

        await expect(loginPage.emailError).toBeVisible();
        await expect(loginPage.emailError).toHaveCSS('color', 'rgb(220, 38, 38)');

        await expect(loginPage.passwordError).toBeVisible();
        await expect(loginPage.passwordError).toHaveCSS('color', 'rgb(220, 38, 38)');

        await expect(page).toHaveURL(/\/login/);
    });
});