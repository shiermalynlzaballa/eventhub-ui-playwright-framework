// 

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { RegisterPage } = require('../../pages/RegisterPage');
const credentials = require('../../utils/credentials');

test.describe('User Account Registration', () => {
    let loginPage;
    let registerPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        registerPage = new RegisterPage(page);
        await loginPage.goToPage();
    });

    test('Navigate from Login page to Registration page', async () => {
        //await loginPage.goToRegisterUserPage();
        await loginPage.expectNavigatedToLoginPage();
        await loginPage.goToRegisterUserPage();
        await registerPage.expectNavigatedToRegisterPage();
    });

    test('Navigate to Registration page', async ({ }) => {
        await registerPage.goToRegisterPage();
        await registerPage.expectNavigatedToRegisterPage();
    });
    
    test('Navigate from Registration page to Login page', async () => {
        await registerPage.goToRegisterPage();
        await registerPage.expectNavigatedToRegisterPage();
        await registerPage.signInLink.click();
        await loginPage.expectNavigatedToLoginPage();
    });

    test('Register a new user account', async () => {
        await registerPage.goToRegisterPage();
        await registerPage.expectNavigatedToRegisterPage();
        await registerPage.fillRegistrationForm();
        await registerPage.createAccount();
        await registerPage.expectSuccessAccountCreation();
    });

    test('Reject registration with existing user account', async () => {
        await registerPage.goToRegisterPage();
        await registerPage.expectNavigatedToRegisterPage();
        await registerPage.createAccountWithExistingUser();
        await registerPage.expectExistingAccountError();
    });

    test('Display validation errors for empty registration form', async () => {
        await registerPage.goToRegisterPage();
        await registerPage.expectNavigatedToRegisterPage();
        await registerPage.createAccount();
        await registerPage.expectEmailAndPasswordErrors();
    });

    test('Reject invalid email address', async () => {
        await registerPage.goToRegisterPage();
        await registerPage.expectNavigatedToRegisterPage();
        await registerPage.emailInput.fill('invalid-email');
        await registerPage.createAccount();
        await registerPage.expectEmailAndPasswordErrors();
    });

    test('Reject missing email address', async () => {
        await registerPage.goToRegisterPage();
        await registerPage.expectNavigatedToRegisterPage();
        await registerPage.emailInput.fill('');
        await registerPage.passwordInput.fill(credentials.admin1.password);
        await registerPage.confirmPasswordInput.fill(credentials.admin1.password);
        await registerPage.createAccount();
        await expect(registerPage.emailErrorMessage).toBeVisible();
    });

    test('Reject short password', async () => {
        await registerPage.goToRegisterPage();
        await registerPage.expectNavigatedToRegisterPage();
        await registerPage.emailInput.fill('user@example.com');
        await registerPage.passwordInput.fill('Short1!');
        await registerPage.confirmPasswordInput.fill('Short1!');
        await registerPage.createAccount();
        await expect(registerPage.passwordRequirementMessage).toBeVisible();
    });

    test('Reject mismatched passwords', async () => {
        await registerPage.goToRegisterPage();
        await registerPage.expectNavigatedToRegisterPage();
        await registerPage.emailInput.fill('user@example.com');
        await registerPage.passwordInput.fill('Password123!');
        await registerPage.confirmPasswordInput.fill('DifferentPassword123!');
        await registerPage.createAccount();
        await registerPage.expectPasswordMismatchError();
    });

});