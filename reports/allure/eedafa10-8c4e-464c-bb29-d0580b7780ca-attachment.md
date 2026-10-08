# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ..\playwright\auth.setup.js >> Authenticate as admin
- Location: playwright\auth.setup.js:9:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('navigation').getByRole('heading', { name: /EventHub/i })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('navigation').getByRole('heading', { name: /EventHub/i }) with timeout 5000ms
  - waiting for getByRole('navigation').getByRole('heading', { name: /EventHub/i })

```

```yaml
- navigation:
  - link "EventHub":
    - /url: /
    - img
    - text: EventHub
  - link "Home":
    - /url: /
  - link "Events":
    - /url: /events
  - link "My Bookings":
    - /url: /bookings
  - link "API Docs":
    - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
  - button "Admin":
    - text: Admin
    - img
  - text: testqa26sz@nomail.com
  - button "Logout"
- main:
  - heading "Discover & Book Amazing Events" [level=1]
  - paragraph: From tech conferences to live concerts, sports events to cultural festivals — find experiences that inspire you.
  - link "Browse Events →":
    - /url: /events
  - link "My Bookings":
    - /url: /bookings
    - button "My Bookings"
  - heading "Featured Events" [level=2]
  - paragraph: Hand-picked upcoming events just for you
  - link "View all →":
    - /url: /events
  - article:
    - img "Dilli Diwali Mela"
    - text: Festival Featured
    - link "Dilli Diwali Mela":
      - /url: /events/285
      - heading "Dilli Diwali Mela" [level=3]
    - img
    - text: Wed, 21 Oct
    - img
    - text: Pragati Maidan Exhibition Grounds, Delhi
    - paragraph: $300
    - text: 7592 seats available
    - link "Book Now":
      - /url: /events/285
  - article:
    - img "Hollywood Monsoon Night — Los Angeles"
    - text: Concert Featured
    - link "Hollywood Monsoon Night — Los Angeles":
      - /url: /events/284
      - heading "Hollywood Monsoon Night — Los Angeles" [level=3]
    - img
    - text: Sun, 12 Jul
    - img
    - text: Dome, NSCI SVP Stadium, Worli, Los Angeles
    - paragraph: $2,500
    - text: 2913 seats available
    - link "Book Now":
      - /url: /events/284
  - article:
    - img "World Tech Summit"
    - text: Conference Featured
    - link "World Tech Summit":
      - /url: /events/283
      - heading "World Tech Summit" [level=3]
    - img
    - text: Sat, 18 Apr
    - img
    - text: Hyderabad, Hitech city, Hyderabad
    - paragraph: $1,500
    - text: 24 seats available
    - link "Book Now":
      - /url: /events/283
  - article:
    - img "Playwright Event 20260917-090420383"
    - text: Concert
    - link "Playwright Event 20260917-090420383":
      - /url: /events/2291
      - heading "Playwright Event 20260917-090420383" [level=3]
    - img
    - text: Sat, 17 Oct
    - img
    - text: SM MOA Concert Grounds, Pasay City
    - paragraph: $1,200
    - text: 16550 seats available
    - link "Book Now":
      - /url: /events/2291
  - heading "Ready to experience something new?" [level=2]
  - paragraph: Browse thousands of events across India. Book tickets in seconds.
  - link "Explore All Events":
    - /url: /events
    - button "Explore All Events"
- contentinfo:
  - heading "Rahul Shetty Academy" [level=3]
  - paragraph: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
  - heading "Popular Courses" [level=3]
  - list:
    - listitem:
      - link "Selenium WebDriver with Java":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "Playwright with JavaScript":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "RestAssured API Testing":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "Cypress End-to-End Testing":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "Appium Mobile Testing":
        - /url: https://rahulshettyacademy.com
  - heading "QA Job Hiring Platform" [level=3]
  - paragraph: Get hired faster — take skill assessments trusted by top QA employers worldwide.
  - link "techsmarthire.com →":
    - /url: https://techsmarthire.com
  - heading "EventHub Practice App" [level=3]
  - list:
    - listitem:
      - link "Browse Events":
        - /url: /events
    - listitem:
      - link "My Bookings":
        - /url: /bookings
    - listitem:
      - link "Manage Events":
        - /url: /admin/events
    - listitem:
      - link "API Documentation":
        - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
  - paragraph: © 2026 Rahul Shetty Academy. All rights reserved.
  - link "rahulshettyacademy.com →":
    - /url: https://rahulshettyacademy.com
  - link "techsmarthire.com →":
    - /url: https://techsmarthire.com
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
  14  |         this.headerTitle = this.navBarHeader.getByRole('heading', { name: /EventHub/i });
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
> 74  |         await expect(this.headerTitle).toBeVisible();
      |                                        ^ Error: expect(locator).toBeVisible() failed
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
  95  |         await expect(this.apiDocsLink).toBeVisible();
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