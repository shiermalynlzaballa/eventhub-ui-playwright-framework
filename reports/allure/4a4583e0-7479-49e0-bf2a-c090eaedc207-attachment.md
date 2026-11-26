# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin\manage-bookings.spec.js >> Admin - Manage Bookings >> Manage Bookings - Status Filter >> Verify filtering by Cancelled status displays only Cancelled bookings or the empty state
- Location: tests\admin\manage-bookings.spec.js:75:13

# Error details

```
TypeError: Cannot read properties of undefined (reading 'count')
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - navigation [ref=f1e2]:
    - generic [ref=f1e4]:
      - link "EventHub" [ref=f1e5] [cursor=pointer]:
        - /url: /
      - generic [ref=f1e10]:
        - link "Home" [ref=f1e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=f1e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=f1e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=f1e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=f1e16] [cursor=pointer]
        - generic [ref=f1e19]:
          - generic "testqa26sz@nomail.com" [ref=f1e20]
          - button "Logout" [ref=f1e21] [cursor=pointer]
  - main [ref=f1e22]:
    - generic [ref=f1e23]:
      - generic [ref=f1e24]:
        - generic [ref=f1e25]:
          - heading "Manage Bookings" [level=1] [ref=f1e26]
          - paragraph [ref=f1e27]: 0 total bookings
        - combobox [ref=f1e29] [cursor=pointer]:
          - option "All Statuses"
          - option "Confirmed"
          - option "Cancelled" [selected]
      - generic [ref=f1e31]:
        - heading "No bookings found" [level=3] [ref=f1e35]
        - paragraph [ref=f1e36]: There are no bookings matching your filters.
  - contentinfo [ref=f1e37]:
    - generic [ref=f1e38]:
      - generic [ref=f1e39]:
        - generic [ref=f1e40]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e41]
          - paragraph [ref=f1e42]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e43]:
          - heading "Popular Courses" [level=3] [ref=f1e44]
          - list [ref=f1e45]:
            - listitem [ref=f1e46]:
              - link "Selenium WebDriver with Java" [ref=f1e47] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e48]:
              - link "Playwright with JavaScript" [ref=f1e49] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e50]:
              - link "RestAssured API Testing" [ref=f1e51] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e52]:
              - link "Cypress End-to-End Testing" [ref=f1e53] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e54]:
              - link "Appium Mobile Testing" [ref=f1e55] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=f1e56]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e57]
          - paragraph [ref=f1e58]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e59] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=f1e60]:
          - heading "EventHub Practice App" [level=3] [ref=f1e61]
          - list [ref=f1e62]:
            - listitem [ref=f1e63]:
              - link "Browse Events" [ref=f1e64] [cursor=pointer]:
                - /url: /events
            - listitem [ref=f1e65]:
              - link "My Bookings" [ref=f1e66] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=f1e67]:
              - link "Manage Events" [ref=f1e68] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e69]:
              - link "API Documentation" [ref=f1e70] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e71]:
        - paragraph [ref=f1e72]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e73]:
          - link "rahulshettyacademy.com →" [ref=f1e74] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=f1e75] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=f1e76]
```

# Test source

```ts
  1  | const { test, expect } = require('../../fixtures/eventFixture');
  2  | const bookingData = require('../../test-data/bookingData');
  3  | const statusesToVerify = [bookingData.statuses.CONFIRMED, bookingData.statuses.CANCELLED];
  4  | 
  5  | //test.describe.configure({ mode: 'parallel' });
  6  | 
  7  | test.describe('Admin - Manage Bookings', () => {
  8  |     test.beforeEach(async ({ adminManageBookingsPage }) => {
  9  |         await adminManageBookingsPage.open();
  10 |     });
  11 | 
  12 |     test.describe('Manage Bookings - UI Validation', () => {
  13 | 
  14 |         test('Verify Admin can access Manage Bookings page', async ({ adminManageBookingsPage }) => {
  15 |             await expect(adminManageBookingsPage.pageHeading).toBeVisible();
  16 |             await expect(adminManageBookingsPage.bookingTable).toBeVisible();
  17 |         });
  18 | 
  19 |         test('Verify page title', async ({ adminManageBookingsPage }) => {
  20 |             await expect(adminManageBookingsPage.page).toHaveTitle(/EventHub/i);
  21 |         });
  22 | 
  23 |         test(' Verify booking summary is displayed', async ({ adminManageBookingsPage }) => {
  24 |             await expect(adminManageBookingsPage.totalBookingsCount).toBeVisible();
  25 |             await expect(adminManageBookingsPage.totalBookingsCount).toContainText(/\d+ total bookings/i);
  26 |         });
  27 | 
  28 |         test('Verify total bookings count matches actual booking rows count', async ({ adminManageBookingsPage }) => {
  29 |             const totalBookingsCount = await adminManageBookingsPage.getTotalBookingsCount();
  30 |             const actualBookingRowsCount = await adminManageBookingsPage.getActualBookingRowsCount();
  31 | 
  32 |             expect(totalBookingsCount).toBe(actualBookingRowsCount);
  33 |         });
  34 | 
  35 |         test('Verify status filter is displayed', async ({ adminManageBookingsPage }) => {
  36 |             await expect(adminManageBookingsPage.filterDropdown).toBeVisible();
  37 |             await expect(adminManageBookingsPage.filterDropdown.locator('option:checked'))
  38 |                 .toHaveText(bookingData.statuses.ALL);
  39 |         });
  40 | 
  41 |         test('Verify booking table is displayed', async ({ adminManageBookingsPage }) => {
  42 |             await expect(adminManageBookingsPage.bookingTable).toBeVisible();
  43 |         });
  44 | 
  45 |         test('Verify booking table headers', async ({ adminManageBookingsPage }) => {
  46 |             const expectedHeaders = bookingData.expectedHeaders;
  47 |             const actualHeaders = (await adminManageBookingsPage.getBookingTableHeaders())
  48 |                 .map(header => header.trim().toUpperCase());
  49 | 
  50 |             expect(actualHeaders).toEqual(expectedHeaders);
  51 |         });
  52 | 
  53 |     });
  54 | 
  55 |     test.describe('Manage Bookings - Status Filter', () => {
  56 |         test('Verify All Statuses option is available', async ({ adminManageBookingsPage }) => {
  57 |             const statuses = await adminManageBookingsPage.getAvailableStatuses();
  58 | 
  59 |             expect(statuses.some(status => status.trim().toLowerCase() === 'all statuses')).toBeTruthy();
  60 |         });
  61 | 
  62 |         test('Verify Confirmed option is available', async ({ adminManageBookingsPage }) => {
  63 |             const statuses = await adminManageBookingsPage.getAvailableStatuses();
  64 | 
  65 |             expect(statuses.some(status => status.trim().toLowerCase() === 'confirmed')).toBeTruthy();
  66 |         });
  67 | 
  68 |         test('Verify Cancelled option is available', async ({ adminManageBookingsPage }) => {
  69 |             const statuses = await adminManageBookingsPage.getAvailableStatuses();
  70 | 
  71 |             expect(statuses.some(status => status.trim().toLowerCase() === 'cancelled')).toBeTruthy();
  72 |         });
  73 | 
  74 |         for (const status of statusesToVerify) {
  75 |             test(`Verify filtering by ${status} status displays only ${status} bookings or the empty state`, async ({ adminManageBookingsPage }) => {
  76 |                 await adminManageBookingsPage.selectStatusFilter(status);
  77 |                 await adminManageBookingsPage.waitForResults();
  78 | 
> 79 |                 if (await adminManageBookingsPage.bookingRows.count() === 0) {
     |                                                               ^ TypeError: Cannot read properties of undefined (reading 'count')
  80 |                     await expect(adminManageBookingsPage.emptyStateMessage).toBeVisible();
  81 |                     await expect(adminManageBookingsPage.emptyStateDescription).toBeVisible();
  82 |                     return;
  83 |                 }
  84 | 
  85 |                 const expected = status.toLowerCase();
  86 |                 const statuses = await adminManageBookingsPage.getDisplayedStatuses();
  87 | 
  88 |                 // On failure, this lists the offending statuses instead of a bare "false"
  89 |                 expect(statuses.filter((s) => s !== expected)).toEqual([]);
  90 |                 await expect(adminManageBookingsPage.emptyStateMessage).toBeHidden();
  91 |             });
  92 |         }
  93 | 
  94 | 
  95 |     });
  96 | 
  97 | 
  98 | 
  99 | });
```