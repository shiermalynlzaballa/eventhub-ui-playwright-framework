# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authentication\login.negative.spec.js >> Authentication - Negative Tests >> Sign in fails with invalid email and invalid password
- Location: tests\authentication\login.negative.spec.js:28:9

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByText('Invalid email or password', { exact: true })
Expected: "Invalid email or password"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toHaveText" getByText('Invalid email or password', { exact: true }) with timeout 5000ms
  - waiting for getByText('Invalid email or password', { exact: true })

```

```yaml
- text: RSA Rahul Shetty Academy eventhub.app
- img "EventHub app preview"
- list:
  - listitem: ⚡ Live REST APIs — test real endpoints, not mocks
  - listitem: 🔒 Isolated sandbox — your data, your tests, no conflicts
  - listitem: 🎫 Auth, CRUD, bookings — flows you'll face on the job
  - listitem: 🤖 Built for Selenium, Playwright, RestAssured & more
- paragraph: 50,000+
- paragraph: QA engineers trained worldwide
- 'heading "The #1 QA Practice Hub for Automation Engineers" [level=2]'
- paragraph: EventHub is a production-grade practice app designed so you can sharpen your testing skills on real-world scenarios — before your next interview or project.
- link "API Documentation (Swagger)":
  - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
  - img
  - text: API Documentation (Swagger)
- img
- heading "Sign in to EventHub" [level=1]
- paragraph: Enter your credentials to continue
- text: Email
- textbox "Email":
  - /placeholder: you@email.com
  - text: invaliduser@example.com
- text: Password
- textbox "Password":
  - /placeholder: ••••••
  - text: InvalidPassword@123
- button "Signing in…" [disabled]
- paragraph:
  - text: Don't have an account?
  - link "Register":
    - /url: /register
- paragraph:
  - text: A practice environment by
  - link "RahulShettyAcademy.com":
    - /url: https://rahulshettyacademy.com
  - text: — used by QA engineers worldwide to master automation testing.
- alert
```

# Test source

```ts
  1  | // This test suite verifies that the application correctly handles various negative login scenarios.
  2  | // It checks that users cannot log in with invalid credentials, and that appropriate error messages are displayed.
  3  | 
  4  | const { test, expect } = require('../../fixtures/authFixture');
  5  | const credentials = require('../../utils/credentials');
  6  | 
  7  | test.describe('Authentication - Negative Tests', () => {
  8  |     const negativeLoginScenarios = [
  9  |         {
  10 |             name: 'invalid email and invalid password',
  11 |             email: credentials.invalid.email,
  12 |             password: credentials.invalid.password
  13 |         },
  14 |         {
  15 |             name: 'valid email and invalid password',
  16 |             email: credentials.admin1.email,
  17 |             password: credentials.invalid.password
  18 |         },
  19 |         {
  20 |             name: 'invalid email and valid password',
  21 |             email: credentials.invalid.email,
  22 |             password: credentials.admin1.password
  23 |         }
  24 |     ];
  25 | 
  26 |     for (const scenario of negativeLoginScenarios) {
  27 | 
  28 |         test(`Sign in fails with ${scenario.name}`, async ({ page, loginPage }) => {
  29 | 
  30 |             await loginPage.login(
  31 |                 scenario.email,
  32 |                 scenario.password
  33 |             );
  34 | 
> 35 |             await expect(loginPage.assertLoginFailure()).toHaveText('Invalid email or password');
     |                                                          ^ Error: expect(locator).toHaveText(expected) failed
  36 | 
  37 |             await expect(page).toHaveURL(/\/login/);
  38 |         });
  39 |     }
  40 | 
  41 |     test('Sign in fails with empty email', async ({ page, loginPage }) => {
  42 |         await loginPage.passwordInput.fill(credentials.admin1.password);
  43 |         await loginPage.signInButton.click();
  44 | 
  45 |         await expect(loginPage.emailError).toBeVisible();
  46 |         await expect(loginPage.emailError).toHaveCSS('color', 'rgb(220, 38, 38)');
  47 | 
  48 |         await expect(page).toHaveURL(/\/login/);
  49 |     });
  50 | 
  51 |     test('Sign in fails with malformed email', async ({ page, loginPage }) => {
  52 |         await loginPage.emailInput.fill('invalidemail@');
  53 |         await loginPage.passwordInput.fill(credentials.admin1.password);
  54 |         await loginPage.signInButton.click();
  55 | 
  56 |         await expect(loginPage.emailError).toBeVisible();
  57 |         await expect(loginPage.emailError).toHaveCSS('color', 'rgb(220, 38, 38)');
  58 |         
  59 |         await expect(page).toHaveURL(/\/login/);
  60 |     });
  61 | 
  62 |     test('Sign in fails with empty password', async ({ page, loginPage }) => {
  63 |         await loginPage.emailInput.fill(credentials.admin1.email);
  64 |         await loginPage.signInButton.click();
  65 | 
  66 |         await expect(loginPage.passwordError).toBeVisible();
  67 |         await expect(loginPage.passwordError).toHaveCSS('color', 'rgb(220, 38, 38)');
  68 | 
  69 |         await expect(page).toHaveURL(/\/login/);
  70 |     });
  71 | 
  72 |     test('Sign in fails with empty email and password', async ({ page, loginPage }) => {
  73 | 
  74 |         await loginPage.signInButton.click();
  75 | 
  76 |         await expect(loginPage.emailError).toBeVisible();
  77 |         await expect(loginPage.emailError).toHaveCSS('color', 'rgb(220, 38, 38)');
  78 | 
  79 |         await expect(loginPage.passwordError).toBeVisible();
  80 |         await expect(loginPage.passwordError).toHaveCSS('color', 'rgb(220, 38, 38)');
  81 | 
  82 |         await expect(page).toHaveURL(/\/login/);
  83 |     });
  84 | });
```