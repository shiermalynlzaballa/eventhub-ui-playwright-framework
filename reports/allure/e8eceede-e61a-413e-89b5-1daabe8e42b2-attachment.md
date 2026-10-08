# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api_docs\api-docs.spec.js >> API Docs - Page content >> Displays the production and development servers
- Location: tests\api_docs\api-docs.spec.js:96:5

# Error details

```
Test timeout of 30000ms exceeded while setting up "apiDocsPage".
```

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.swagger-ui .info .title')
Expected substring: "EventHub API"
Received string:    ""

```

# Page snapshot

```yaml
- generic [ref=e1]:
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
        - link "API Docs" [active] [ref=e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=e16] [cursor=pointer]
        - generic [ref=e19]:
          - generic "testqa26sz@nomail.com" [ref=e20]
          - button "Logout" [ref=e21] [cursor=pointer]
  - main [ref=e22]:
    - generic [ref=e23]:
      - generic [ref=e24]:
        - heading "Upcoming Events" [level=1] [ref=e25]
        - paragraph [ref=e26]: Find your next unforgettable experience
      - generic [ref=e28]:
        - textbox "Search events, venues…" [ref=e30]
        - combobox [ref=e32] [cursor=pointer]:
          - option "All Categories" [selected]
          - option "🎙 Conference"
          - option "🎵 Concert"
          - option "⚽ Sports"
          - option "🛠 Workshop"
          - option "🎉 Festival"
        - combobox [ref=e34] [cursor=pointer]:
          - option "All Cities" [selected]
          - option "Mumbai"
          - option "Bangalore"
          - option "Delhi"
          - option "Hyderabad"
          - option "Chennai"
          - option "Pune"
      - generic [ref=e35]:
        - article [ref=e36]:
          - generic [ref=e37]:
            - img "Dilli Diwali Mela" [ref=e38]
            - generic [ref=e39]: Festival
            - generic [ref=e41]: Featured
          - generic [ref=e42]:
            - link [ref=e43] [cursor=pointer]:
              - /url: /events/285
              - heading "Dilli Diwali Mela" [level=3] [ref=e44]
            - generic [ref=e45]:
              - generic [ref=e46]: Wed, 21 Oct
              - generic [ref=e50]: Pragati Maidan Exhibition Grounds, Delhi
            - generic [ref=e54]:
              - generic [ref=e55]:
                - paragraph [ref=e56]: $300
                - generic [ref=e57]: 5910 seats available
              - link "Book Now" [ref=e58] [cursor=pointer]:
                - /url: /events/285
        - article [ref=e59]:
          - generic [ref=e60]:
            - img "Hollywood Monsoon Night — Los Angeles" [ref=e61]
            - generic [ref=e62]: Concert
            - generic [ref=e64]: Featured
          - generic [ref=e65]:
            - link [ref=e66] [cursor=pointer]:
              - /url: /events/284
              - heading "Hollywood Monsoon Night — Los Angeles" [level=3] [ref=e67]
            - generic [ref=e68]:
              - generic [ref=e69]: Sun, 12 Jul
              - generic [ref=e73]: Dome, NSCI SVP Stadium, Worli, Los Angeles
            - generic [ref=e77]:
              - generic [ref=e78]:
                - paragraph [ref=e79]: $2,500
                - generic [ref=e80]: 2796 seats available
              - link "Book Now" [ref=e81] [cursor=pointer]:
                - /url: /events/284
        - article [ref=e82]:
          - generic [ref=e83]:
            - img "World Tech Summit" [ref=e84]
            - generic [ref=e85]: Conference
            - generic [ref=e87]: Featured
          - generic [ref=e88]:
            - link [ref=e89] [cursor=pointer]:
              - /url: /events/283
              - heading "World Tech Summit" [level=3] [ref=e90]
            - generic [ref=e91]:
              - generic [ref=e92]: Sat, 18 Apr
              - generic [ref=e96]: Hyderabad, Hitech city, Hyderabad
            - generic [ref=e100]:
              - generic [ref=e101]:
                - paragraph [ref=e102]: $1,500
                - generic [ref=e103]: 9 seats left!
              - link "Book Now" [ref=e104] [cursor=pointer]:
                - /url: /events/283
        - article [ref=e105]:
          - generic [ref=e106]:
            - img "Playwright Event 20260917-090420383" [ref=e107]
            - generic [ref=e108]: Concert
          - generic [ref=e110]:
            - link [ref=e111] [cursor=pointer]:
              - /url: /events/2291
              - heading "Playwright Event 20260917-090420383" [level=3] [ref=e112]
            - generic [ref=e113]:
              - generic [ref=e114]: Sat, 17 Oct
              - generic [ref=e118]: SM MOA Concert Grounds, Pasay City
            - generic [ref=e122]:
              - generic [ref=e123]:
                - paragraph [ref=e124]: $1,200
                - generic [ref=e125]: 16550 seats available
              - link "Book Now" [ref=e126] [cursor=pointer]:
                - /url: /events/2291
      - link [ref=e128] [cursor=pointer]:
        - /url: /admin/events
        - button "Add New Event" [ref=e129]
  - contentinfo [ref=e132]:
    - generic [ref=e133]:
      - generic [ref=e134]:
        - generic [ref=e135]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e136]
          - paragraph [ref=e137]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e138]:
          - heading "Popular Courses" [level=3] [ref=e139]
          - list [ref=e140]:
            - listitem [ref=e141]:
              - link "Selenium WebDriver with Java" [ref=e142] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e143]:
              - link "Playwright with JavaScript" [ref=e144] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e145]:
              - link "RestAssured API Testing" [ref=e146] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e147]:
              - link "Cypress End-to-End Testing" [ref=e148] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e149]:
              - link "Appium Mobile Testing" [ref=e150] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=e151]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e152]
          - paragraph [ref=e153]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e154] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=e155]:
          - heading "EventHub Practice App" [level=3] [ref=e156]
          - list [ref=e157]:
            - listitem [ref=e158]:
              - link "Browse Events" [ref=e159] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e160]:
              - link "My Bookings" [ref=e161] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=e162]:
              - link "Manage Events" [ref=e163] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e164]:
              - link "API Documentation" [ref=e165] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e166]:
        - paragraph [ref=e167]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e168]:
          - link "rahulshettyacademy.com →" [ref=e169] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=e170] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=e171]
```

# Test source

```ts
  1  | // Page object model for the API Docs (Swagger UI) page.
  2  | 
  3  | const { expect } = require('@playwright/test');
  4  | const { apiDocsURL } = require('../../config/environments').eventhub;
  5  | 
  6  | class ApiDocsPage {
  7  |     constructor(page) {
  8  |         this.page = page;
  9  |         this.apiDocsURL = apiDocsURL;
  10 | 
  11 |         // ================== Locators =========================
  12 |         this.title = page.locator('.swagger-ui .info .title');
  13 |         this.description = page.locator('.swagger-ui .info .description');
  14 |         this.servers = page.locator('.swagger-ui .servers');
  15 |         this.authorizeButton = page.getByRole('button', { name: /Authorize/i });
  16 |         this.tagSections = page.locator('.swagger-ui .opblock-tag-section');
  17 |         this.operations = page.locator('.swagger-ui .opblock');
  18 |     }
  19 | 
  20 |     // ==================== Actions =======================
  21 | 
  22 |     async navigate() {
  23 |         await this.page.goto(this.apiDocsURL);
  24 |     }
  25 | 
  26 |     async getTitle() {
  27 |         return this.page.title();
  28 |     }
  29 | 
  30 |     tagSection(name) {
  31 |         return this.page.locator('.swagger-ui .opblock-tag-section').filter({
  32 |             has: this.page.locator(`h3[data-tag="${name}"]`),
  33 |         });
  34 |     }
  35 | 
  36 |     operation(method, path) {
  37 |         return this.operations
  38 |             .filter({ has: this.page.locator('.opblock-summary-method', { hasText: method }) })
  39 |             .filter({ has: this.page.locator('.opblock-summary-path', { hasText: path }) });
  40 |     }
  41 | 
  42 |     async expandOperation(method, path) {
  43 |         const op = this.operation(method, path);
  44 |         await op.locator('.opblock-summary-control').click();
  45 |         return op;
  46 |     }
  47 | 
  48 |     // The docs host intermittently stalls on first load; reload until Swagger UI renders.
  49 |     async waitUntilRendered(attempts = 3) {
  50 |         for (let i = 1; i <= attempts; i++) {
  51 |             const rendered = await this.title.waitFor({ timeout: 10000 }).then(() => true, () => false);
  52 |             if (rendered) return;
  53 |             if (i < attempts) await this.page.reload({ waitUntil: 'domcontentloaded', timeout: 15000 }).catch(() => {});
  54 |         }
  55 |     }
  56 | 
  57 |     // ==================== Assertions ====================
  58 | 
  59 |     async expectLoaded() {
  60 |         await expect(this.page).toHaveURL(/\/api\/docs/);
  61 |         await expect(this.page).toHaveTitle(/EventHub API Docs/i);
  62 |         await this.waitUntilRendered();
> 63 |         await expect(this.title).toContainText('EventHub API');
     |                                  ^ Error: expect(locator).toContainText(expected) failed
  64 |     }
  65 | 
  66 |     async expectOperationVisible(method, path) {
  67 |         await expect(this.operation(method, path).first()).toBeVisible();
  68 |     }
  69 | }
  70 | 
  71 | module.exports = { ApiDocsPage };
  72 | 
```