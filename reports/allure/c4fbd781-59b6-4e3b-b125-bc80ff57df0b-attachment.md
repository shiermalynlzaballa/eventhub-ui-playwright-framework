# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authentication\login.edgecase.spec.js >> Authentication - Edge Cases >> should handle email with leading and trailing whitespace
- Location: tests\authentication\login.edgecase.spec.js:33:9

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://eventhub.rahulshettyacademy.com/login"
Received: "https://eventhub.rahulshettyacademy.com/"
Timeout:  5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en" class="scroll-smooth">…</html>
       - unexpected value "https://eventhub.rahulshettyacademy.com/"

```

```yaml
- alert
```

# Test source

```ts
  1   | // This file contains the LoginPage class, which represents the login page of the EventHub application.
  2   | // It provides methods for interacting with the login page elements and performing login actions.
  3   | 
  4   | const { expect } = require('@playwright/test');
  5   | const environments = require('../config/environments');
  6   | const credentials = require('../utils/credentials');
  7   | const { Header } = require('../components/Header');
  8   | const { RegisterPage } = require('../pages/RegisterPage');
  9   | 
  10  | class LoginPage {
  11  |     constructor(page) {
  12  |         this.page = page;
  13  |         this.header = new Header(page);
  14  |         this.register = new RegisterPage(page);
  15  | 
  16  |         // ================== Locators =========================
  17  | 
  18  |         // Page header
  19  |         this.pageHeader = page.getByRole('heading', { name: /Sign in to EventHub/i });
  20  |         this.pageDescription = page.getByText('Enter your credentials to continue', { exact: true });
  21  | 
  22  |         // Email
  23  |         this.emailLabel = page.getByLabel('Email');
  24  |         this.emailInput = page.getByRole('textbox', { name: /Email/i });
  25  | 
  26  |         // Password
  27  |         this.passwordLabel = page.getByLabel('Password');
  28  |         this.passwordInput = page.locator("//input[@id='password']");
  29  | 
  30  |         // Sign In button
  31  |         this.signInButton = page.getByRole('button', { name: /Sign In/i });
  32  | 
  33  |         // Register
  34  |         this.registerText = page.getByText("Don't have an account?");
  35  |         this.registerLink = page.getByRole('link', { name: /Register/i });
  36  | 
  37  |         // Toast message for login failure
  38  |         this.errorMessage = page.getByText('Invalid email or password', { exact: true });
  39  | 
  40  |         // Error messages for invalid inputs
  41  |         this.emailError = page.getByText('Enter a valid email');
  42  |         this.passwordError = page.getByText('Password must be at least 6 characters');
  43  |     }
  44  | 
  45  |     // ================== Actions ==========================
  46  | 
  47  |     async goToPage() {
  48  |         await this.page.goto(environments.eventhub.baseURL, {
  49  |             waitUntil: 'domcontentloaded'
  50  |         });
  51  |         await this.expectNavigatedToLoginPage();
  52  |     }
  53  | 
  54  |     async goToRegisterUserPage() {
  55  |         await expect(this.registerLink).toBeVisible();
  56  |         await expect(this.registerText).toBeVisible();
  57  | 
  58  |         await this.registerLink.click();
  59  |     }
  60  | 
  61  |     async login(email, password) {
  62  |         await this.emailInput.fill(email);
  63  |         await this.passwordInput.fill(password);
  64  |         await this.signInButton.click();
  65  |     }
  66  | 
  67  |     async loginAsAdmin1() {
  68  |         return this.login(
  69  |             credentials.admin1.email,
  70  |             credentials.admin1.password
  71  |         );
  72  |     }
  73  | 
  74  |     async loginAsAdmin2() {
  75  |         return this.login(
  76  |             credentials.admin2.email,
  77  |             credentials.admin2.password
  78  |         );
  79  |     }
  80  | 
  81  |     async loginAsInvalidUser() {
  82  |         return this.login(
  83  |             credentials.invalid.email,
  84  |             credentials.invalid.password
  85  |         );
  86  |     }
  87  | 
  88  | 
  89  | 
  90  | 
  91  |     // ================== Assertions =======================
  92  | 
  93  |     async expectNavigatedToLoginPage() {
> 94  |         await expect(this.page).toHaveURL(environments.eventhub.loginURL);
      |                                 ^ Error: expect(page).toHaveURL(expected) failed
  95  |     }
  96  | 
  97  |     async expectLoginSuccess(email) {
  98  |         await this.header.expectHeaderTitleToBeVisible();
  99  |         await this.header.expectNavHomeToBeVisible();
  100 |         await this.header.expectUserEmailToBe(email);
  101 |     }
  102 | 
  103 |     async expectLoginFailure() {
  104 |         await expect(this.errorMessage).toBeVisible();
  105 |         await expect(this.errorMessage).toHaveText('Invalid email or password');
  106 |     }
  107 | 
  108 | }
  109 | module.exports = { LoginPage };
```