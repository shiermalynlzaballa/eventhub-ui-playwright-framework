# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authentication\login-logout.spec.js >> Authentication - Session Management >> User can log in and log out
- Location: tests\authentication\login-logout.spec.js:10:5

# Error details

```
TypeError: loginPage.assertLoginSuccess is not a function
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
              - text: testqa26sz@nomail.com
          - generic [ref=e52]:
            - generic [ref=e53]: Password
            - textbox "Password" [ref=e54]:
              - /placeholder: ••••••
              - text: Secret@123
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
  1  | // Custom test fixtures
  2  | // This file defines test fixtures for Playwright tests, including pages and authenticated contexts.
  3  | // It provides fixtures for login, authenticated pages, and commonly used page objects.
  4  | 
  5  | const base = require('@playwright/test');
  6  | const { LoginPage } = require('../pages/LoginPage');
  7  | const { Header } = require('../components/Header');
  8  | const credentials = require('../utils/credentials');
  9  | const { expect } = require('@playwright/test');
  10 | 
  11 | exports.test = base.test.extend({
  12 | 
  13 |     // Used by unauthenticated or login functionality tests
  14 |     loginPage: async ({ page }, use) => {
  15 |         const loginPage = new LoginPage(page);
  16 | 
  17 |         await loginPage.goToPage();
  18 |         await use(loginPage);
  19 |     },
  20 | 
  21 |     // Used by authenticated tests
  22 |     authenticatedPage: async ({ browser }, use) => {
  23 |         const context = await browser.newContext({
  24 |             storageState: 'playwright/.auth/admin1.json'
  25 |         });
  26 | 
  27 |         const page = await context.newPage();
  28 | 
  29 |         await use(page);
  30 | 
  31 |         await context.close();
  32 |     },
  33 | 
  34 |     // Used to test the login and logout functionality
  35 |     loginAndLogout: async ({ page }, use) => {
  36 |         await use(async () => {
  37 |             const loginPage = new LoginPage(page);
  38 |             const header = new Header(page);
  39 | 
  40 |             await loginPage.goToPage();
  41 |             await loginPage.loginAsAdmin1();
> 42 |             await loginPage.assertLoginSuccess(credentials.admin1.email);
     |                             ^ TypeError: loginPage.assertLoginSuccess is not a function
  43 |             await header.logout();
  44 | 
  45 |             await expect(page).toHaveURL(/\/login/);
  46 |         });
  47 |     }
  48 | 
  49 | });
  50 | 
  51 | exports.expect = base.expect;
  52 | 
```