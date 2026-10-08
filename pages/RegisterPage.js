// 

const { expect } = require('@playwright/test');
const credentials = require('../utils/credentials');
const environments = require('../config/environments');
const { Header } = require('../components/Header');
const { generateUserEmail } = require('../utils/data-generator');

class RegisterPage {
    constructor(page) {
        this.page = page;
        this.header = new Header(page);

        // ================== Locators =========================

        this.registerURL = environments.eventhub.registerURL;

        this.heading = this.page.getByRole('heading', { name: /Create your account/i });
        this.subHeading = this.page.getByText('Get your own EventHub sandbox');


        // Email
        this.emailLabel = this.page.locator('label').filter({ hasText: 'Email' });
        this.emailPlaceholder = this.page.getByPlaceholder('you@email.com');
        this.emailInput = this.page.getByTestId('register-email');

        // Password
        this.passwordLabel = this.page.locator('label').filter({ hasText: 'Password' });
        this.passwordPlaceholder = this.page.getByPlaceholder('Min 8 chars, uppercase, number & symbol');
        this.passwordInput = this.page.getByTestId('register-password');

        // Password guidelines
        this.passwordGuidelines = this.page.locator('#password-guidelines');

        // Confirm Password
        this.confirmPasswordLabel = this.page.locator('label').filter({ hasText: 'Confirm Password' });
        this.confirmPasswordPlaceholder = this.page.getByPlaceholder('Repeat your password');
        this.confirmPasswordInput = this.page.locator("//input[@placeholder='Repeat your password']");

        // Create Account Button
        this.createAccountButton = this.page.getByTestId('register-btn');

        // Sign in
        this.signInText = this.page.getByText('Already have an account? Sign in');
        this.signInLink = this.page.getByRole('link', { name: /Sign in/i });

        // Email error messages
        this.emailErrorMessage = this.page.getByText('Enter a valid email');

        // Password error messages
        this.passwordRequirementMessage = this.page.getByText('Password does not meet the requirements below');
        this.passwordMismatchMessage = this.page.getByText('Passwords do not match');
        
        // Toast message for login failure
        this.emailAlreadyRegisteredError = this.page.getByText('Email already registered', { exact: true });
    }

    // ================== Actions ==========================

    async goToRegisterPage() {
        await this.page.goto(this.registerURL);
    }

    async fillRegistrationForm() {
        this.newUserEmail = generateUserEmail();
        await this.emailInput.fill(this.newUserEmail);
        await this.passwordInput.fill(credentials.admin1.password);
        await this.confirmPasswordInput.fill(credentials.admin1.password);
    }

    async createAccount() {
        await this.createAccountButton.click();
    }

    async createAccountWithExistingUser() {
        await this.emailInput.fill(credentials.admin1.email);
        await this.passwordInput.fill(credentials.admin1.password);
        await this.confirmPasswordInput.fill(credentials.admin1.password);

        await this.createAccount();
    }

    // ================== Assertions =======================

    async expectEmailAndPasswordErrors() {
        await expect(this.emailErrorMessage).toBeVisible();
        await expect(this.passwordRequirementMessage).toBeVisible();
    }

    async expectExistingAccountError() {
        await expect(this.emailAlreadyRegisteredError).toBeVisible();
    }

    async expectPasswordMismatchError() {
        await expect(this.passwordMismatchMessage).toBeVisible();
    }

    async expectNavigatedToRegisterPage() {
        await expect(this.page).toHaveURL(/\/register/);
        await expect(this.heading).toBeVisible();
        await expect(this.subHeading).toBeVisible();
    }

    async expectSuccessAccountCreation() {
        await this.header.expectHeaderTitleToBeVisible();
        await this.header.expectNavHomeToBeVisible();
        await this.header.expectUserEmailToBe(this.newUserEmail);
    }
}

module.exports = { RegisterPage };