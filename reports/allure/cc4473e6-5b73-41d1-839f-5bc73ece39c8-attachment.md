# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: authentication\login-logout.spec.js >> Authentication - Session Management >> User cannot return to an authenticated page using forward navigation
- Location: tests\authentication\login-logout.spec.js:27:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('nav-home')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByTestId('nav-home') with timeout 5000ms
  - waiting for getByTestId('nav-home')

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
  - text: testqa26sz@nomail.com
- text: Password
- textbox "Password":
  - /placeholder: ••••••
  - text: Secret@123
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
  1   | // This component represents the Header navigation section of the EventHub application.
  2   | // It provides methods to interact with various elements within the Header.
  3   | 
  4   | const { expect } = require('@playwright/test');
  5   | 
  6   | class Header {
  7   |     constructor(page) {
  8   |         this.page = page;
  9   | 
  10  |         // ================== Locators =========================
  11  | 
  12  |         this.headerTitle = page.getByRole('heading', { name: /EventHub/i });
  13  |         this.headerLink = page.getByRole('link', { name: 'EventHub' });
  14  | 
  15  |         this.navHome = page.getByTestId('nav-home');
  16  |         this.navEvents = page.getByTestId('nav-events');
  17  |         this.navMyBookings = page.getByTestId('nav-bookings');
  18  |         this.apiDocsLink = page.getByRole('link', { name: /API Docs/i });
  19  | 
  20  |         this.adminButton = page.getByRole('button', { name: /Admin/i });
  21  |         this.adminManageEventsButton = page.getByRole('link', { name: 'Manage Events' }).first();
  22  |         this.adminManageBookingsButton = page.getByRole('link', { name: 'Manage Bookings' }).last();
  23  | 
  24  |         this.userEmailDisplay = page.getByTestId('user-email-display');
  25  | 
  26  |         this.logoutButton = page.getByTestId('logout-btn');
  27  |     }
  28  | 
  29  |     // ==================== Actions =======================
  30  | 
  31  |     async goToHome() {
  32  |         await this.homeLink.click();
  33  |     }
  34  | 
  35  |     async goToEvents() {
  36  |         await this.eventsLink.click();
  37  |     }
  38  | 
  39  |     async goToMyBookings() {
  40  |         await this.navMyBookings.click();
  41  |     }
  42  | 
  43  |     async goToApiDocs() {
  44  |         await this.apiDocsLink.click();
  45  |     }
  46  | 
  47  |     async goToAdmin() {
  48  |         await this.adminButton.click();
  49  |     }
  50  | 
  51  |     async goToAdminManageEvents() {
  52  |         await this.adminButton.click();
  53  |         await this.adminManageEventsButton.click();
  54  |     }
  55  | 
  56  |     async goToAdminManageBookings() {
  57  |         await this.adminButton.click();
  58  |         await this.adminManageBookingsButton.click();
  59  |     }
  60  | 
  61  |     async logout() {
  62  |         await this.logoutButton.click();
  63  |     }
  64  | 
  65  |     // ==================== Assertions ====================
  66  | 
  67  |     async expectHeaderTitleToBeVisible() {
  68  |         await expect(this.headerTitle).toBeVisible();
  69  |         await expect(this.headerTitle).toHaveText(/EventHub/i);
  70  |     }
  71  | 
  72  |     async expectUserEmailToBe(email) {
  73  |         await expect(this.userEmailDisplay).toHaveText(email);
  74  |     }
  75  | 
  76  |     async expectNavHomeToBeVisible() {
> 77  |         await expect(this.navHome).toBeVisible();
      |                                    ^ Error: expect(locator).toBeVisible() failed
  78  |     }
  79  | 
  80  |     async expectNavEventsToBeVisible() {
  81  |         await expect(this.navEvents).toBeVisible();
  82  |     }
  83  | 
  84  |     async expectNavMyBookingsToBeVisible() {
  85  |         await expect(this.navMyBookings).toBeVisible();
  86  |     }
  87  | 
  88  |     async expectApiDocsLinkToBeVisible() {
  89  |         await expect(this.apiDocsLink).toBeVisible();
  90  |     }
  91  | 
  92  |     async expectAdminButtonToBeVisible() {
  93  |         await expect(this.adminButton).toBeVisible();
  94  |     }
  95  | 
  96  |     async expectLogoutButtonToBeVisible() {
  97  |         await expect(this.logoutButton).toBeVisible();
  98  |     }
  99  | }
  100 | 
  101 | module.exports = { Header };
```