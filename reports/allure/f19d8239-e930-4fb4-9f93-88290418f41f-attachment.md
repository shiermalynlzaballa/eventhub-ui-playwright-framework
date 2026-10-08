# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\playwright\auth.setup.js >> Authenticate as admin
- Location: playwright\auth.setup.js:9:1

# Error details

```
Error: page.goto: net::ERR_CONNECTION_TIMED_OUT at https://eventhub.rahulshettyacademy.com/
Call log:
  - navigating to "https://eventhub.rahulshettyacademy.com/", waiting until "domcontentloaded"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "This site can’t be reached" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - strong [ref=e9]: eventhub.rahulshettyacademy.com
      - text: took too long to respond.
    - generic [ref=e10]:
      - paragraph [ref=e11]: "Try:"
      - list [ref=e12]:
        - listitem [ref=e13]: Checking the connection
        - listitem [ref=e14]:
          - link "Checking the proxy and the firewall" [ref=e15] [cursor=pointer]:
            - /url: "#buttons"
        - listitem [ref=e16]:
          - link "Running Windows Network Diagnostics" [ref=e17] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e18]: ERR_CONNECTION_TIMED_OUT
  - generic [ref=e19]:
    - button "Reload" [ref=e21] [cursor=pointer]
    - button "Details" [ref=e22] [cursor=pointer]
```

# Test source

```ts
  1  | // This file contains the LoginPage class, which represents the login page of the EventHub application.
  2  | // It provides methods for interacting with the login page elements and performing login actions.
  3  | 
  4  | const { expect } = require('@playwright/test');
  5  | const { baseURL } = require('../config/environments').eventhub;
  6  | const credentials = require('../utils/credentials');
  7  | const { Header } = require('../components/Header');
  8  | 
  9  | 
  10 | class LoginPage {
  11 |     constructor(page) {
  12 |         this.page = page;
  13 |         this.header = new Header(page);
  14 | 
  15 |         // ================== Locators =========================
  16 | 
  17 |         // Page header
  18 |         this.pageHeader = page.getByRole('heading', { name: /Sign in to EventHub/i });
  19 |         this.pageDescription = page.getByText('Enter your credentials to continue', { exact: true });
  20 | 
  21 |         // Email
  22 |         this.emailLabel = page.getByLabel('Email');
  23 |         this.emailInput = page.getByRole('textbox', { name: /Email/i });
  24 | 
  25 |         // Password
  26 |         this.passwordLabel = page.getByLabel('Password');
  27 |         this.passwordInput = page.locator("//input[@id='password']");
  28 | 
  29 |         // Sign In button
  30 |         this.signInButton = page.getByRole('button', { name: /Sign In/i });
  31 | 
  32 |         // Register
  33 |         this.registerText = page.getByText("Don't have an account?");
  34 |         this.registerLink = page.getByRole('link', { name: /Register/i });
  35 | 
  36 |         // Toast message for login failure
  37 |         this.errorMessage = page.getByText('Invalid email or password', { exact: true });
  38 | 
  39 |         // Error messages for invalid inputs
  40 |         this.emailError = page.getByText('Enter a valid email');
  41 |         this.passwordError = page.getByText('Password must be at least 6 characters');
  42 |     }
  43 | 
  44 |     // ================== Actions ==========================
  45 | 
  46 |     async goToPage() {
> 47 |         await this.page.goto(baseURL, {
     |                         ^ Error: page.goto: net::ERR_CONNECTION_TIMED_OUT at https://eventhub.rahulshettyacademy.com/
  48 |             waitUntil: 'domcontentloaded'
  49 |         });
  50 |         await expect(this.page).toHaveURL(/\/login/);
  51 |     }
  52 | 
  53 |     async login(email, password) {
  54 |         await this.emailInput.fill(email);
  55 |         await this.passwordInput.fill(password);
  56 |         await this.signInButton.click();
  57 |     }
  58 | 
  59 |     async loginAsAdmin1() {
  60 |         return this.login(
  61 |             credentials.admin1.email,
  62 |             credentials.admin1.password
  63 |         );
  64 |     }
  65 | 
  66 |     async loginAsAdmin2() {
  67 |         return this.login(
  68 |             credentials.admin2.email,
  69 |             credentials.admin2.password
  70 |         );
  71 |     }
  72 | 
  73 |     async loginAsInvalidUser() {
  74 |         return this.login(
  75 |             credentials.invalid.email,
  76 |             credentials.invalid.password
  77 |         );
  78 |     }
  79 | 
  80 |     // ================== Assertions =======================
  81 | 
  82 |     async assertLoginSuccess(email) {
  83 |         await this.header.expectHeaderTitleToBeVisible();
  84 |         await this.header.expectNavHomeToBeVisible();
  85 |         await this.header.expectUserEmailToBe(email);
  86 |     }
  87 | 
  88 |     assertLoginFailure() {
  89 |         return this.errorMessage;
  90 |     }
  91 | 
  92 | }
  93 | module.exports = { LoginPage };
```