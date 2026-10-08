# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authentication\login-register.spec.js >> Login and Register >> should navigate to register page
- Location: tests\authentication\login-register.spec.js:14:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Don\'t have an account?')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Don\'t have an account?') with timeout 5000ms
  - waiting for getByText('Don\'t have an account?')

```

```yaml
- text: RSA Rahul Shetty Academy
- heading "Start Practising Like a Pro QA Engineer Today" [level=2]
- paragraph: Create your free sandbox account and get instant access to a full-stack practice app with real APIs, auth flows, and booking scenarios.
- list:
  - listitem: ⚡ Live REST APIs — test real endpoints, not mocks
  - listitem: 🔒 Isolated sandbox — your data, your tests, no conflicts
  - listitem: 🎫 Auth, CRUD, bookings — flows you'll face on the job
  - listitem: 🤖 Built for Selenium, Playwright, RestAssured & more
- link "Explore all courses at RahulShettyAcademy.com":
  - /url: https://rahulshettyacademy.com
  - text: Explore all courses at RahulShettyAcademy.com
  - img
- link "Explore Skill Assessments — QA Job Hiring Platform":
  - /url: https://techsmarthire.com
  - text: Explore Skill Assessments — QA Job Hiring Platform
  - img
- link "API Documentation (Swagger)":
  - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
  - img
  - text: API Documentation (Swagger)
- paragraph: 50,000+
- paragraph: QA engineers trained worldwide
- link "API Documentation (Swagger)":
  - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
  - img
  - text: API Documentation (Swagger)
- img
- heading "Create your account" [level=1]
- paragraph: Get your own EventHub sandbox
- text: Email
- textbox "you@email.com"
- text: Password
- textbox "Min 8 chars, uppercase, number & symbol"
- list:
  - listitem:
    - img
    - text: At least 8 characters
  - listitem:
    - img
    - text: One uppercase letter (A–Z)
  - listitem:
    - img
    - text: One number (0–9)
  - listitem:
    - img
    - text: One special character (!@#$%^&*…)
- text: Confirm Password
- textbox "Repeat your password"
- button "Create Account"
- paragraph:
  - text: Already have an account?
  - link "Sign in":
    - /url: /login
- paragraph:
  - text: A practice environment by
  - link "RahulShettyAcademy.com":
    - /url: https://rahulshettyacademy.com
  - text: — used by QA engineers worldwide to master automation testing.
- alert
```

# Test source

```ts
  4   | const { expect } = require('@playwright/test');
  5   | const { baseURL } = require('../config/environments').eventhub;
  6   | const credentials = require('../utils/credentials');
  7   | const { Header } = require('../components/Header');
  8   | 
  9   | class LoginPage {
  10  |     constructor(page) {
  11  |         this.page = page;
  12  |         this.header = new Header(page);
  13  | 
  14  |         // ================== Locators =========================
  15  | 
  16  |         // Page header
  17  |         this.pageHeader = page.getByRole('heading', { name: /Sign in to EventHub/i });
  18  |         this.pageDescription = page.getByText('Enter your credentials to continue', { exact: true });
  19  | 
  20  |         // Email
  21  |         this.emailLabel = page.getByLabel('Email');
  22  |         this.emailInput = page.getByRole('textbox', { name: /Email/i });
  23  | 
  24  |         // Password
  25  |         this.passwordLabel = page.getByLabel('Password');
  26  |         this.passwordInput = page.locator("//input[@id='password']");
  27  | 
  28  |         // Sign In button
  29  |         this.signInButton = page.getByRole('button', { name: /Sign In/i });
  30  | 
  31  |         // Register
  32  |         this.registerText = page.getByText("Don't have an account?");
  33  |         this.registerLink = page.getByRole('link', { name: /Register/i });
  34  | 
  35  |         // Toast message for login failure
  36  |         this.errorMessage = page.getByText('Invalid email or password', { exact: true });
  37  | 
  38  |         // Error messages for invalid inputs
  39  |         this.emailError = page.getByText('Enter a valid email');
  40  |         this.passwordError = page.getByText('Password must be at least 6 characters');
  41  |     }
  42  | 
  43  |     // ================== Actions ==========================
  44  | 
  45  |     async goToPage() {
  46  |         await this.page.goto(baseURL, {
  47  |             waitUntil: 'domcontentloaded'
  48  |         });
  49  |         await expect(this.page).toHaveURL(/\/login/);
  50  |     }
  51  | 
  52  |     async goToRegisterUserPage() {
  53  |         await expect(this.registerLink).toBeVisible();
  54  |         await expect(this.registerText).toBeVisible();
  55  | 
  56  |         await this.registerLink.click();
  57  |     }
  58  | 
  59  |     async login(email, password) {
  60  |         await this.emailInput.fill(email);
  61  |         await this.passwordInput.fill(password);
  62  |         await this.signInButton.click();
  63  |     }
  64  | 
  65  |     async loginAsAdmin1() {
  66  |         return this.login(
  67  |             credentials.admin1.email,
  68  |             credentials.admin1.password
  69  |         );
  70  |     }
  71  | 
  72  |     async loginAsAdmin2() {
  73  |         return this.login(
  74  |             credentials.admin2.email,
  75  |             credentials.admin2.password
  76  |         );
  77  |     }
  78  | 
  79  |     async loginAsInvalidUser() {
  80  |         return this.login(
  81  |             credentials.invalid.email,
  82  |             credentials.invalid.password
  83  |         );
  84  |     }
  85  | 
  86  | 
  87  | 
  88  | 
  89  |     // ================== Assertions =======================
  90  | 
  91  |     async expectLoginSuccess(email) {
  92  |         await this.header.expectHeaderTitleToBeVisible();
  93  |         await this.header.expectNavHomeToBeVisible();
  94  |         await this.header.expectUserEmailToBe(email);
  95  |     }
  96  | 
  97  |     async expectLoginFailure() {
  98  |         await expect(this.errorMessage).toBeVisible();
  99  |         await expect(this.errorMessage).toHaveText('Invalid email or password');
  100 |     }
  101 | 
  102 |     async expectNavigationToRegisterationPage() {
  103 |         await expect(this.page).toHaveURL(/\/register/);
> 104 |         await expect(this.registerText).toBeVisible();
      |                                         ^ Error: expect(locator).toBeVisible() failed
  105 |     }
  106 | 
  107 | }
  108 | module.exports = { LoginPage };
```