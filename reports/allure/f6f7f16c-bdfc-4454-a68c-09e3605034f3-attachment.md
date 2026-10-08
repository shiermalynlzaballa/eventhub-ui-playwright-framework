# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authentication\login.negative.spec.js >> Authentication - Negative Tests >> Sign in fails with invalid email and invalid password
- Location: tests\authentication\login.negative.spec.js:28:9

# Error details

```
TypeError: loginPage.assertLoginFailure is not a function
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - generic [ref=e3]:
      - generic [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]: RSA
          - generic [ref=e7]: Rahul Shetty Academy
        - generic [ref=e8]:
          - generic [ref=e9]: eventhub.app
          - img "EventHub app preview" [ref=e14]
        - list [ref=e16]:
          - listitem [ref=e17]:
            - generic [ref=e18]: ⚡
            - generic [ref=e19]: Live REST APIs — test real endpoints, not mocks
          - listitem [ref=e20]:
            - generic [ref=e21]: 🔒
            - generic [ref=e22]: Isolated sandbox — your data, your tests, no conflicts
          - listitem [ref=e23]:
            - generic [ref=e24]: 🎫
            - generic [ref=e25]: Auth, CRUD, bookings — flows you'll face on the job
          - listitem [ref=e26]:
            - generic [ref=e27]: 🤖
            - generic [ref=e28]: Built for Selenium, Playwright, RestAssured & more
      - generic [ref=e30]:
        - paragraph [ref=e31]: 50,000+
        - paragraph [ref=e32]: QA engineers trained worldwide
    - generic [ref=e34]:
      - generic [ref=e35]:
        - 'heading "The #1 QA Practice Hub for Automation Engineers" [level=2] [ref=e36]': "The #1 QA Practice Hubfor Automation Engineers"
        - paragraph [ref=e37]: EventHub is a production-grade practice app designed so you can sharpen your testing skills on real-world scenarios — before your next interview or project.
      - link "API Documentation (Swagger)" [ref=e38] [cursor=pointer]:
        - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e41]:
        - generic [ref=e42]:
          - heading "Sign in to EventHub" [level=1] [ref=e46]
          - paragraph [ref=e47]: Enter your credentials to continue
        - generic [ref=e48]:
          - generic [ref=e49]:
            - generic [ref=e50]: Email
            - textbox "Email" [ref=e51]:
              - /placeholder: you@email.com
              - text: invaliduser@example.com
          - generic [ref=e52]:
            - generic [ref=e53]: Password
            - textbox "Password" [ref=e54]:
              - /placeholder: ••••••
              - text: InvalidPassword@123
          - button "Signing in…" [disabled] [ref=e55]
        - paragraph [ref=e56]:
          - text: Don't have an account?
          - link "Register" [ref=e57] [cursor=pointer]:
            - /url: /register
      - paragraph [ref=e58]:
        - text: A practice environment by
        - link "RahulShettyAcademy.com" [ref=e59] [cursor=pointer]:
          - /url: https://rahulshettyacademy.com
        - text: — used by QA engineers worldwide to master automation testing.
  - alert [ref=e60]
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
     |                                    ^ TypeError: loginPage.assertLoginFailure is not a function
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