# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin\manage-bookings.crud.spec.js >> Admin Manage Bookings - CRUD Operations >> Admin can verify total bookings count matches actual booking rows in the table
- Location: tests\admin\manage-bookings.crud.spec.js:10:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 3

Call Log:
- Timeout 5000ms exceeded while waiting on the predicate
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
          - paragraph [ref=f1e27]: 3 total bookings
        - combobox [ref=f1e29] [cursor=pointer]:
          - option "All Statuses" [selected]
          - option "Confirmed"
          - option "Cancelled"
      - table [ref=f1e32]:
        - rowgroup [ref=f1e33]:
          - row [ref=f1e34]:
            - columnheader "Ref" [ref=f1e35]
            - columnheader "Customer" [ref=f1e36]
            - columnheader "Event" [ref=f1e37]
            - columnheader "Qty" [ref=f1e38]
            - columnheader "Total" [ref=f1e39]
            - columnheader "Status" [ref=f1e40]
            - columnheader "Date" [ref=f1e41]
            - columnheader "Actions" [ref=f1e42]
        - rowgroup [ref=f1e43]:
          - row [ref=f1e44]:
            - cell "P-NGIW1O" [ref=f1e45]
            - cell [ref=f1e46]:
              - paragraph [ref=f1e47]: Test User3
              - paragraph [ref=f1e48]: test3@nomail.com
            - cell "Playwright Event 20260917-090420383" [ref=f1e49]
            - cell "5" [ref=f1e50]
            - cell "$6,000" [ref=f1e51]
            - cell "confirmed" [ref=f1e52]
            - cell "23 Nov 2026" [ref=f1e54]
            - cell [ref=f1e55]:
              - generic [ref=f1e56]:
                - button "View" [ref=f1e57] [cursor=pointer]
                - button "Cancel" [ref=f1e58] [cursor=pointer]
          - row [ref=f1e59]:
            - cell "P-WNS7O1" [ref=f1e60]
            - cell [ref=f1e61]:
              - paragraph [ref=f1e62]: Test User2
              - paragraph [ref=f1e63]: test2@nomail.com
            - cell "Playwright Event 20260917-090420383" [ref=f1e64]
            - cell "2" [ref=f1e65]
            - cell "$2,400" [ref=f1e66]
            - cell "confirmed" [ref=f1e67]
            - cell "23 Nov 2026" [ref=f1e69]
            - cell [ref=f1e70]:
              - generic [ref=f1e71]:
                - button "View" [ref=f1e72] [cursor=pointer]
                - button "Cancel" [ref=f1e73] [cursor=pointer]
          - row [ref=f1e74]:
            - cell "P-0GVS9O" [ref=f1e75]
            - cell [ref=f1e76]:
              - paragraph [ref=f1e77]: Test User1
              - paragraph [ref=f1e78]: test1@nomail.com
            - cell "Playwright Event 20260917-090420383" [ref=f1e79]
            - cell "1" [ref=f1e80]
            - cell "$1,200" [ref=f1e81]
            - cell "confirmed" [ref=f1e82]
            - cell "23 Nov 2026" [ref=f1e84]
            - cell [ref=f1e85]:
              - generic [ref=f1e86]:
                - button "View" [ref=f1e87] [cursor=pointer]
                - button "Cancel" [ref=f1e88] [cursor=pointer]
  - contentinfo [ref=f1e89]:
    - generic [ref=f1e90]:
      - generic [ref=f1e91]:
        - generic [ref=f1e92]:
          - heading "Rahul Shetty Academy" [level=3] [ref=f1e93]
          - paragraph [ref=f1e94]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=f1e95]:
          - heading "Popular Courses" [level=3] [ref=f1e96]
          - list [ref=f1e97]:
            - listitem [ref=f1e98]:
              - link "Selenium WebDriver with Java" [ref=f1e99] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e100]:
              - link "Playwright with JavaScript" [ref=f1e101] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e102]:
              - link "RestAssured API Testing" [ref=f1e103] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e104]:
              - link "Cypress End-to-End Testing" [ref=f1e105] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=f1e106]:
              - link "Appium Mobile Testing" [ref=f1e107] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=f1e108]:
          - heading "QA Job Hiring Platform" [level=3] [ref=f1e109]
          - paragraph [ref=f1e110]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=f1e111] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=f1e112]:
          - heading "EventHub Practice App" [level=3] [ref=f1e113]
          - list [ref=f1e114]:
            - listitem [ref=f1e115]:
              - link "Browse Events" [ref=f1e116] [cursor=pointer]:
                - /url: /events
            - listitem [ref=f1e117]:
              - link "My Bookings" [ref=f1e118] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=f1e119]:
              - link "Manage Events" [ref=f1e120] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=f1e121]:
              - link "API Documentation" [ref=f1e122] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=f1e123]:
        - paragraph [ref=f1e124]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=f1e125]:
          - link "rahulshettyacademy.com →" [ref=f1e126] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=f1e127] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=f1e128]
```

# Test source

```ts
  1  | const { test, expect } = require('../../fixtures/eventFixture');
  2  | 
  3  | test.describe('Admin Manage Bookings - CRUD Operations', () => {
  4  | 
  5  |     test.beforeEach(async ({ adminManageBookingsPage }) => {
  6  |         // Navigate to the admin manage bookings page
  7  |         await adminManageBookingsPage.open();
  8  |     });
  9  | 
  10 |     test('Admin can verify total bookings count matches actual booking rows in the table', async ({ adminManageBookingsPage, page }) => {
  11 | 
  12 |         // Displayed totalBookings must equal the actual number of booking rows in the table
  13 |         const totalBookingsLocator = adminManageBookingsPage.totalBookingsCount;
  14 | 
  15 |         await expect(totalBookingsLocator).toBeVisible();
  16 | 
  17 |         // Count actual booking rows in the table
  18 |         const bookingRows = page.getByRole('table').locator('tbody tr');
  19 |         const actualBookingCount = await bookingRows.count();
  20 | 
  21 |         // Validate displayed total against actual table rows
  22 |         await expect.poll(async () => {
  23 |             const bookingText = await totalBookingsLocator.textContent();
  24 |             return Number(bookingText?.match(/\d+/)?.[0] ?? 0);
> 25 |         }).toBe(actualBookingCount);
     |            ^ Error: expect(received).toBe(expected) // Object.is equality
  26 |     });
  27 | 
  28 | });
```