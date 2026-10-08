# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\playwright\auth.setup.js >> Authenticate as admin
- Location: playwright\auth.setup.js:8:1

# Error details

```
ReferenceError: email is not defined
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "EventHub" [ref=e5] [cursor=pointer]:
        - /url: /
      - generic [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=e16] [cursor=pointer]
        - generic [ref=e19]:
          - generic "testqa26sz@nomail.com" [ref=e20]
          - button "Logout" [ref=e21] [cursor=pointer]
  - main [ref=e22]:
    - generic [ref=e23]:
      - generic [ref=e26]:
        - heading "Discover & Book Amazing Events" [level=1] [ref=e27]: Discover & BookAmazing Events
        - paragraph [ref=e28]: From tech conferences to live concerts, sports events to cultural festivals — find experiences that inspire you.
        - generic [ref=e29]:
          - link "Browse Events →" [ref=e30] [cursor=pointer]:
            - /url: /events
          - link [ref=e32] [cursor=pointer]:
            - /url: /bookings
            - button "My Bookings" [ref=e33]
      - generic [ref=e34]:
        - generic [ref=e35]:
          - generic [ref=e36]:
            - heading "Featured Events" [level=2] [ref=e37]
            - paragraph [ref=e38]: Hand-picked upcoming events just for you
          - link "View all →" [ref=e39] [cursor=pointer]:
            - /url: /events
        - generic [ref=e40]:
          - article [ref=e41]:
            - generic [ref=e42]:
              - img "Dilli Diwali Mela" [ref=e43]
              - generic [ref=e44]: Festival
              - generic [ref=e46]: Featured
            - generic [ref=e47]:
              - link [ref=e48] [cursor=pointer]:
                - /url: /events/285
                - heading "Dilli Diwali Mela" [level=3] [ref=e49]
              - generic [ref=e50]:
                - generic [ref=e51]: Wed, 21 Oct
                - generic [ref=e55]: Pragati Maidan Exhibition Grounds, Delhi
              - generic [ref=e59]:
                - generic [ref=e60]:
                  - paragraph [ref=e61]: $300
                  - generic [ref=e62]: 9230 seats available
                - link "Book Now" [ref=e63] [cursor=pointer]:
                  - /url: /events/285
          - article [ref=e64]:
            - generic [ref=e65]:
              - img "Hollywood Monsoon Night — Los Angeles" [ref=e66]
              - generic [ref=e67]: Concert
              - generic [ref=e69]: Featured
            - generic [ref=e70]:
              - link [ref=e71] [cursor=pointer]:
                - /url: /events/284
                - heading "Hollywood Monsoon Night — Los Angeles" [level=3] [ref=e72]
              - generic [ref=e73]:
                - generic [ref=e74]: Sun, 12 Jul
                - generic [ref=e78]: Dome, NSCI SVP Stadium, Worli, Los Angeles
              - generic [ref=e82]:
                - generic [ref=e83]:
                  - paragraph [ref=e84]: $2,500
                  - generic [ref=e85]: 2982 seats available
                - link "Book Now" [ref=e86] [cursor=pointer]:
                  - /url: /events/284
          - article [ref=e87]:
            - generic [ref=e88]:
              - img "World Tech Summit" [ref=e89]
              - generic [ref=e90]: Conference
              - generic [ref=e92]: Featured
            - generic [ref=e93]:
              - link [ref=e94] [cursor=pointer]:
                - /url: /events/283
                - heading "World Tech Summit" [level=3] [ref=e95]
              - generic [ref=e96]:
                - generic [ref=e97]: Sat, 18 Apr
                - generic [ref=e101]: Hyderabad, Hitech city, Hyderabad
              - generic [ref=e105]:
                - generic [ref=e106]:
                  - paragraph [ref=e107]: $1,500
                  - generic [ref=e108]: 416 seats available
                - link "Book Now" [ref=e109] [cursor=pointer]:
                  - /url: /events/283
          - article [ref=e110]:
            - generic [ref=e111]:
              - img "Playwright Event 20260917-090420383" [ref=e112]
              - generic [ref=e113]: Concert
            - generic [ref=e115]:
              - link [ref=e116] [cursor=pointer]:
                - /url: /events/2291
                - heading "Playwright Event 20260917-090420383" [level=3] [ref=e117]
              - generic [ref=e118]:
                - generic [ref=e119]: Sat, 17 Oct
                - generic [ref=e123]: SM MOA Concert Grounds, Pasay City
              - generic [ref=e127]:
                - generic [ref=e128]:
                  - paragraph [ref=e129]: $1,200
                  - generic [ref=e130]: 16550 seats available
                - link "Book Now" [ref=e131] [cursor=pointer]:
                  - /url: /events/2291
      - generic [ref=e133]:
        - heading "Ready to experience something new?" [level=2] [ref=e134]
        - paragraph [ref=e135]: Browse thousands of events across India. Book tickets in seconds.
        - link [ref=e136] [cursor=pointer]:
          - /url: /events
          - button "Explore All Events" [ref=e137]
  - contentinfo [ref=e138]:
    - generic [ref=e139]:
      - generic [ref=e140]:
        - generic [ref=e141]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e142]
          - paragraph [ref=e143]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e144]:
          - heading "Popular Courses" [level=3] [ref=e145]
          - list [ref=e146]:
            - listitem [ref=e147]:
              - link "Selenium WebDriver with Java" [ref=e148] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e149]:
              - link "Playwright with JavaScript" [ref=e150] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e151]:
              - link "RestAssured API Testing" [ref=e152] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e153]:
              - link "Cypress End-to-End Testing" [ref=e154] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e155]:
              - link "Appium Mobile Testing" [ref=e156] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=e157]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e158]
          - paragraph [ref=e159]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e160] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=e161]:
          - heading "EventHub Practice App" [level=3] [ref=e162]
          - list [ref=e163]:
            - listitem [ref=e164]:
              - link "Browse Events" [ref=e165] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e166]:
              - link "My Bookings" [ref=e167] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=e168]:
              - link "Manage Events" [ref=e169] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e170]:
              - link "API Documentation" [ref=e171] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e172]:
        - paragraph [ref=e173]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e174]:
          - link "rahulshettyacademy.com →" [ref=e175] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=e176] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=e177]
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
  47 |         await this.page.goto(baseURL, {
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
  82 |     async assertLoginSuccess() {
  83 |         await this.header.expectHeaderTitleToBeVisible();
  84 |         await this.header.expectNavHomeToBeVisible();
> 85 |         await this.header.expectUserEmailToBe(email);
     |                                               ^ ReferenceError: email is not defined
  86 |     }
  87 | 
  88 |     assertLoginFailure() {
  89 |         return this.errorMessage;
  90 |     }
  91 | 
  92 | }
  93 | module.exports = { LoginPage };
```