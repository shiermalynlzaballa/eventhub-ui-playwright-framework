# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin\manage-bookings.crud.spec.js >> Admin Manage Bookings - CRUD Operations >> Admin can verify total bookings count matches actual booking rows in the table
- Location: tests\admin\manage-bookings.crud.spec.js:5:5

# Error details

```
Error: expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0

Call Log:
- Timeout 5000ms exceeded while waiting on the predicate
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
      - generic [ref=e24]:
        - generic [ref=e25]:
          - heading "Manage Bookings" [level=1] [ref=e26]
          - paragraph [ref=e27]: 3 total bookings
        - combobox [ref=e29] [cursor=pointer]:
          - option "All Statuses" [selected]
          - option "Confirmed"
          - option "Cancelled"
      - table [ref=e32]:
        - rowgroup [ref=e33]:
          - row [ref=e34]:
            - columnheader "Ref" [ref=e35]
            - columnheader "Customer" [ref=e36]
            - columnheader "Event" [ref=e37]
            - columnheader "Qty" [ref=e38]
            - columnheader "Total" [ref=e39]
            - columnheader "Status" [ref=e40]
            - columnheader "Date" [ref=e41]
            - columnheader "Actions" [ref=e42]
        - rowgroup [ref=e43]:
          - row [ref=e44]:
            - cell "P-NGIW1O" [ref=e45]
            - cell [ref=e46]:
              - paragraph [ref=e47]: Test User3
              - paragraph [ref=e48]: test3@nomail.com
            - cell "Playwright Event 20260917-090420383" [ref=e49]
            - cell "5" [ref=e50]
            - cell "$6,000" [ref=e51]
            - cell "confirmed" [ref=e52]
            - cell "23 Nov 2026" [ref=e54]
            - cell [ref=e55]:
              - generic [ref=e56]:
                - button "View" [ref=e57] [cursor=pointer]
                - button "Cancel" [ref=e58] [cursor=pointer]
          - row [ref=e59]:
            - cell "P-WNS7O1" [ref=e60]
            - cell [ref=e61]:
              - paragraph [ref=e62]: Test User2
              - paragraph [ref=e63]: test2@nomail.com
            - cell "Playwright Event 20260917-090420383" [ref=e64]
            - cell "2" [ref=e65]
            - cell "$2,400" [ref=e66]
            - cell "confirmed" [ref=e67]
            - cell "23 Nov 2026" [ref=e69]
            - cell [ref=e70]:
              - generic [ref=e71]:
                - button "View" [ref=e72] [cursor=pointer]
                - button "Cancel" [ref=e73] [cursor=pointer]
          - row [ref=e74]:
            - cell "P-0GVS9O" [ref=e75]
            - cell [ref=e76]:
              - paragraph [ref=e77]: Test User1
              - paragraph [ref=e78]: test1@nomail.com
            - cell "Playwright Event 20260917-090420383" [ref=e79]
            - cell "1" [ref=e80]
            - cell "$1,200" [ref=e81]
            - cell "confirmed" [ref=e82]
            - cell "23 Nov 2026" [ref=e84]
            - cell [ref=e85]:
              - generic [ref=e86]:
                - button "View" [ref=e87] [cursor=pointer]
                - button "Cancel" [ref=e88] [cursor=pointer]
  - contentinfo [ref=e89]:
    - generic [ref=e90]:
      - generic [ref=e91]:
        - generic [ref=e92]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e93]
          - paragraph [ref=e94]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e95]:
          - heading "Popular Courses" [level=3] [ref=e96]
          - list [ref=e97]:
            - listitem [ref=e98]:
              - link "Selenium WebDriver with Java" [ref=e99] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e100]:
              - link "Playwright with JavaScript" [ref=e101] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e102]:
              - link "RestAssured API Testing" [ref=e103] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e104]:
              - link "Cypress End-to-End Testing" [ref=e105] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e106]:
              - link "Appium Mobile Testing" [ref=e107] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=e108]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e109]
          - paragraph [ref=e110]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e111] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=e112]:
          - heading "EventHub Practice App" [level=3] [ref=e113]
          - list [ref=e114]:
            - listitem [ref=e115]:
              - link "Browse Events" [ref=e116] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e117]:
              - link "My Bookings" [ref=e118] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=e119]:
              - link "Manage Events" [ref=e120] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e121]:
              - link "API Documentation" [ref=e122] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e123]:
        - paragraph [ref=e124]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e125]:
          - link "rahulshettyacademy.com →" [ref=e126] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=e127] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=e128]
```

# Test source

```ts
  1  | const { test, expect } = require('../../fixtures/eventFixture');
  2  | 
  3  | test.describe('Admin Manage Bookings - CRUD Operations', () => {
  4  | 
  5  |     test('Admin can verify total bookings count matches actual booking rows in the table', async ({ adminManageBookingsPage, page }) => {
  6  | 
  7  |         // Displayed totalBookings must equal the actual number of booking rows in the table
  8  |         const totalBookingsLocator = adminManageBookingsPage.totalBookingsCount;
  9  | 
  10 |         await expect(totalBookingsLocator).toBeVisible();
  11 | 
  12 |         // Count actual booking rows in the table
  13 |         const bookingRows = page.locator('table tbody tr');
> 14 |         await expect.poll(() => bookingRows.count()).toBeGreaterThan(0);
     |                                                      ^ Error: expect(received).toBeGreaterThan(expected)
  15 |         const actualBookingCount = await bookingRows.count();
  16 | 
  17 |         // Validate displayed total against actual table rows
  18 |         await expect.poll(async () => {
  19 |             const bookingText = await totalBookingsLocator.textContent();
  20 |             return Number(bookingText?.match(/\d+/)?.[0] ?? 0);
  21 |         }).toBe(actualBookingCount);
  22 |     });
  23 | 
  24 | });
```