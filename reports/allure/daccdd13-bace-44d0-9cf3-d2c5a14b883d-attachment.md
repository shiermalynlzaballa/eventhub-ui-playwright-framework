# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api_docs\api-docs.spec.js >> API Docs - Navigation menu >> API Docs link is visible on other pages after login
- Location: tests\api_docs\api-docs.spec.js:49:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('navigation').getByRole('link', { name: /API Docs/i })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('navigation').getByRole('link', { name: /API Docs/i }) with timeout 5000ms
  - waiting for getByRole('navigation').getByRole('link', { name: /API Docs/i })

```

```yaml
- status "Loading"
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
  12  |         this.navBarHeader = page.getByRole('navigation');
  13  | 
  14  |         this.headerTitle = this.navBarHeader.getByText('EventHub', { exact: true });
  15  |         this.headerLink = this.navBarHeader.getByRole('link', { name: 'EventHub' });
  16  | 
  17  |         this.navHome = this.navBarHeader.getByTestId('nav-home');
  18  | 
  19  |         this.navEvents = this.navBarHeader.getByTestId('nav-events');
  20  | 
  21  |         this.navMyBookings = this.navBarHeader.getByTestId('nav-bookings');
  22  | 
  23  |         this.apiDocsLink = this.navBarHeader.getByRole('link', { name: /API Docs/i });
  24  | 
  25  |         // Admin
  26  |         this.adminButton = this.navBarHeader.getByRole('button', { name: /Admin/i });
  27  |         this.adminManageEventsButton = this.navBarHeader.getByRole('link', { name: 'Manage Events' }).first();
  28  |         this.adminManageBookingsButton = this.navBarHeader.getByRole('link', { name: 'Manage Bookings' }).last();
  29  | 
  30  |         this.userEmailDisplay = this.navBarHeader.getByTestId('user-email-display');
  31  | 
  32  |         this.logoutButton = this.navBarHeader.getByTestId('logout-btn');
  33  |     }
  34  | 
  35  |     // ==================== Actions =======================
  36  | 
  37  |     async goToHome() {
  38  |         await this.navHome.click();
  39  |     }
  40  | 
  41  |     async goToEvents() {
  42  |         await this.navEvents.click();
  43  |     }
  44  | 
  45  |     async goToMyBookings() {
  46  |         await this.navMyBookings.click();
  47  |     }
  48  | 
  49  |     async goToApiDocs() {
  50  |         await this.apiDocsLink.click();
  51  |     }
  52  | 
  53  |     async goToAdmin() {
  54  |         await this.adminButton.click();
  55  |     }
  56  | 
  57  |     async goToAdminManageEvents() {
  58  |         await this.adminButton.click();
  59  |         await this.adminManageEventsButton.click();
  60  |     }
  61  | 
  62  |     async goToAdminManageBookings() {
  63  |         await this.adminButton.click();
  64  |         await this.adminManageBookingsButton.click();
  65  |     }
  66  | 
  67  |     async logout() {
  68  |         await this.logoutButton.click();
  69  |     }
  70  | 
  71  |     // ==================== Assertions ====================
  72  | 
  73  |     async expectHeaderTitleToBeVisible() {
  74  |         await expect(this.headerTitle).toBeVisible();
  75  |         await expect(this.headerTitle).toHaveText(/EventHub/i);
  76  |     }
  77  | 
  78  |     async expectUserEmailToBe(email) {
  79  |         await expect(this.userEmailDisplay).toHaveText(email);
  80  |     }
  81  | 
  82  |     async expectNavHomeToBeVisible() {
  83  |         await expect(this.navHome).toBeVisible();
  84  |     }
  85  | 
  86  |     async expectNavEventsToBeVisible() {
  87  |         await expect(this.navEvents).toBeVisible();
  88  |     }
  89  | 
  90  |     async expectNavMyBookingsToBeVisible() {
  91  |         await expect(this.navMyBookings).toBeVisible();
  92  |     }
  93  | 
  94  |     async expectApiDocsLinkToBeVisible() {
> 95  |         await expect(this.apiDocsLink).toBeVisible();
      |                                        ^ Error: expect(locator).toBeVisible() failed
  96  |     }
  97  | 
  98  |     async expectAdminButtonToBeVisible() {
  99  |         await expect(this.adminButton).toBeVisible();
  100 |     }
  101 | 
  102 |     async expectLogoutButtonToBeVisible() {
  103 |         await expect(this.logoutButton).toBeVisible();
  104 |     }
  105 | }
  106 | 
  107 | module.exports = { Header };
```