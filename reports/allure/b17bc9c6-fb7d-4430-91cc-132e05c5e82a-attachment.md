# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authentication\login-register.spec.js >> User Account Registration >> Reject registration with existing user account
- Location: tests\authentication\login-register.spec.js:41:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Email already registered', { exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Email already registered', { exact: true }) with timeout 5000ms
  - waiting for getByText('Email already registered', { exact: true })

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
- textbox "you@email.com": testqa26sz@nomail.com
- text: Password
- textbox "Min 8 chars, uppercase, number & symbol": Secret@123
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
- textbox "Repeat your password": Secret@123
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
  1   | // 
  2   | 
  3   | const { expect } = require('@playwright/test');
  4   | const credentials = require('../utils/credentials');
  5   | const environments = require('../config/environments');
  6   | const { Header } = require('../components/Header');
  7   | const { generateUserEmail } = require('../utils/data-generator');
  8   | 
  9   | class RegisterPage {
  10  |     constructor(page) {
  11  |         this.page = page;
  12  |         this.header = new Header(page);
  13  | 
  14  |         // ================== Locators =========================
  15  | 
  16  |         this.registerURL = environments.eventhub.registerURL;
  17  | 
  18  |         this.heading = this.page.getByRole('heading', { name: /Create your account/i });
  19  |         this.subHeading = this.page.getByText('Get your own EventHub sandbox');
  20  | 
  21  | 
  22  |         // Email
  23  |         this.emailLabel = this.page.locator('label').filter({ hasText: 'Email' });
  24  |         this.emailPlaceholder = this.page.getByPlaceholder('you@email.com');
  25  |         this.emailInput = this.page.getByTestId('register-email');
  26  | 
  27  |         // Password
  28  |         this.passwordLabel = this.page.locator('label').filter({ hasText: 'Password' });
  29  |         this.passwordPlaceholder = this.page.getByPlaceholder('Min 8 chars, uppercase, number & symbol');
  30  |         this.passwordInput = this.page.getByTestId('register-password');
  31  | 
  32  |         // Password guidelines
  33  |         this.passwordGuidelines = this.page.locator('#password-guidelines');
  34  | 
  35  |         // Confirm Password
  36  |         this.confirmPasswordLabel = this.page.locator('label').filter({ hasText: 'Confirm Password' });
  37  |         this.confirmPasswordPlaceholder = this.page.getByPlaceholder('Repeat your password');
  38  |         this.confirmPasswordInput = this.page.locator("//input[@placeholder='Repeat your password']");
  39  | 
  40  |         // Create Account Button
  41  |         this.createAccountButton = this.page.getByTestId('register-btn');
  42  | 
  43  |         // Sign in
  44  |         this.signInText = this.page.getByText('Already have an account? Sign in');
  45  |         this.signInLink = this.page.getByRole('link', { name: /Sign in/i });
  46  | 
  47  |         // Email error messages
  48  |         this.emailErrorMessage = this.page.getByText('Enter a valid email');
  49  | 
  50  |         // Password error messages
  51  |         this.passwordRequirementMessage = this.page.getByText('Password does not meet the requirements below');
  52  |         this.passwordMismatchMessage = this.page.getByText('Passwords do not match');
  53  |         
  54  |         // Toast message for login failure
  55  |         this.emailAlreadyRegisteredError = page.getByText('Email already registered', { exact: true });
  56  |     }
  57  | 
  58  |     // ================== Actions ==========================
  59  | 
  60  |     async goToRegisterPage() {
  61  |         await this.page.goto(this.registerURL);
  62  |     }
  63  | 
  64  |     async fillRegistrationForm() {
  65  |         this.newUserEmail = generateUserEmail();
  66  |         await this.emailInput.fill(this.newUserEmail);
  67  |         await this.passwordInput.fill(credentials.admin1.password);
  68  |         await this.confirmPasswordInput.fill(credentials.admin1.password);
  69  |     }
  70  | 
  71  |     async createAccount() {
  72  |         await this.createAccountButton.click();
  73  |     }
  74  | 
  75  |     async createAccountWithExistingUser() {
  76  |         await this.emailInput.fill(credentials.admin1.email);
  77  |         await this.passwordInput.fill(credentials.admin1.password);
  78  |         await this.confirmPasswordInput.fill(credentials.admin1.password);
  79  |     }
  80  | 
  81  |     async expectEmailAndPasswordErrors() {
  82  |         await expect(this.emailErrorMessage).toBeVisible();
  83  |         await expect(this.passwordRequirementMessage).toBeVisible();
  84  |     }
  85  | 
  86  |     async expectExistingAccountError() {
> 87  |         await expect(this.emailAlreadyRegisteredError).toBeVisible();
      |                                                        ^ Error: expect(locator).toBeVisible() failed
  88  |         await expect(this.emailAlreadyRegisteredError).toHaveText('Email already registered');
  89  |     }
  90  | 
  91  |     async expectPasswordMismatchError() {
  92  |         await expect(this.passwordMismatchMessage).toBeVisible();
  93  |     }
  94  | 
  95  | 
  96  | 
  97  |     // ================== Assertions =======================
  98  | 
  99  |     async expectNavigatedToRegisterPage() {
  100 |         await expect(this.page).toHaveURL(/\/register/);
  101 |         await expect(this.heading).toBeVisible();
  102 |         await expect(this.subHeading).toBeVisible();
  103 |     }
  104 | 
  105 |     async expectSuccessAccountCreation() {
  106 |         await this.header.expectHeaderTitleToBeVisible();
  107 |         await this.header.expectNavHomeToBeVisible();
  108 |         await this.header.expectUserEmailToBe(this.newUserEmail);
  109 |     }
  110 | }
  111 | 
  112 | module.exports = { RegisterPage };
```