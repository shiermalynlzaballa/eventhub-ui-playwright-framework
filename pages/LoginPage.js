// This file contains the LoginPage class, which represents the login page of the EventHub application.
// It provides methods for interacting with the login page elements and performing login actions.

const { expect } = require('@playwright/test');
const environments = require('../config/environments');
const credentials = require('../utils/credentials');
const { Header } = require('../components/Header');
const { RegisterPage } = require('../pages/RegisterPage');

class LoginPage {
    constructor(page) {
        this.page = page;
        this.header = new Header(page);
        this.register = new RegisterPage(page);

        // ================== Locators =========================

        // Page header
        this.pageHeader = page.getByRole('heading', { name: /Sign in to EventHub/i });
        this.pageDescription = page.getByText('Enter your credentials to continue', { exact: true });

        // Email
        this.emailLabel = page.getByLabel('Email');
        this.emailInput = page.getByRole('textbox', { name: /Email/i });

        // Password
        this.passwordLabel = page.getByLabel('Password');
        this.passwordInput = page.locator("//input[@id='password']");

        // Sign In button
        this.signInButton = page.getByRole('button', { name: /Sign In/i });

        // Register
        this.registerText = page.getByText("Don't have an account?");
        this.registerLink = page.getByRole('link', { name: /Register/i });

        // Toast message for login failure
        this.errorMessage = page.getByText('Invalid email or password', { exact: true });

        // Error messages for invalid inputs
        this.emailError = page.getByText('Enter a valid email');
        this.passwordError = page.getByText('Password must be at least 6 characters');
    }

    // ================== Actions ==========================

    async goToPage() {
        await this.page.goto(environments.eventhub.loginURL, {
            waitUntil: 'domcontentloaded'
        });
        await this.expectNavigatedToLoginPage();
    }

    async goToRegisterUserPage() {
        await expect(this.registerLink).toBeVisible();
        await expect(this.registerText).toBeVisible();

        await this.registerLink.click();
    }

    async login(email, password) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
    }

    async loginAsAdmin1() {
        return this.login(
            credentials.admin1.email,
            credentials.admin1.password
        );
    }

    async loginAsAdmin2() {
        return this.login(
            credentials.admin2.email,
            credentials.admin2.password
        );
    }

    async loginAsInvalidUser() {
        return this.login(
            credentials.invalid.email,
            credentials.invalid.password
        );
    }




    // ================== Assertions =======================

    async expectNavigatedToLoginPage() {
        await expect(this.page).toHaveURL(environments.eventhub.loginURL);
        await expect(this.pageHeader).toBeVisible();
        await expect(this.pageDescription).toBeVisible();
    }

    async expectLoginSuccess(email) {
        await this.header.expectHeaderTitleToBeVisible();
        await this.header.expectNavHomeToBeVisible();
        await this.header.expectUserEmailToBe(email);
    }

    async expectLoginFailure() {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toHaveText('Invalid email or password');
    }

}
module.exports = { LoginPage };