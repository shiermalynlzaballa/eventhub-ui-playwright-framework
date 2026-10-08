// This test suite contains positive test cases for the login functionality of the application.
// It verifies that users can successfully log in with valid credentials and are redirected to the appropriate dashboard page.

const { test } = require('../../fixtures/authFixture');
const credentials = require('../../utils/credentials');

test.describe('Authentication - Positive Tests', () => {

    test('Successful login with Admin 1 @smoke', async ({ loginPage }) => {
        await loginPage.loginAsAdmin1();
        await loginPage.expectLoginSuccess(credentials.admin1.email);
    });

    test('Successful login with Admin 2', async ({ loginPage }) => {
        await loginPage.loginAsAdmin2();
        await loginPage.expectLoginSuccess(credentials.admin2.email);
    });

});
