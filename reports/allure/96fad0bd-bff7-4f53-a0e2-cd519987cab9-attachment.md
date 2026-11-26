# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: admin\manage-bookings.crud.spec.js >> Admin Manage Bookings - CRUD Operations >> Admin can verify total bookings count matches actual booking rows in the table
- Location: tests\admin\manage-bookings.crud.spec.js:10:5

# Error details

```
TypeError: adminManageBookingsPage.open is not a function
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - status "Loading" [ref=e3]
  - alert [ref=e4]
```

# Test source

```ts
  1  | const { test, expect } = require('../../fixtures/eventFixture');
  2  | 
  3  | test.describe('Admin Manage Bookings - CRUD Operations', () => {
  4  | 
  5  |     test.beforeEach(async ({ adminManageBookingsPage }) => {
  6  |         // Navigate to the admin manage bookings page
> 7  |         await adminManageBookingsPage.open();
     |                                       ^ TypeError: adminManageBookingsPage.open is not a function
  8  |     });
  9  | 
  10 |     test('Admin can verify total bookings count matches actual booking rows in the table', async ({ page }) => {
  11 | 
  12 |         // Displayed totalBookings must equal the actual number of booking rows in the table
  13 |         const totalBookingsLocator = page.locator(
  14 |             'p.text-gray-500.text-sm.mt-1'
  15 |         );
  16 | 
  17 |         await expect(totalBookingsLocator).toBeVisible();
  18 | 
  19 |         const bookingText = await totalBookingsLocator.textContent();
  20 |         const totalBookings = Number(bookingText.match(/\d+/)?.[0] ?? 0);
  21 | 
  22 |         // Validate booking count text
  23 |         if (totalBookings === 0) {
  24 |             await expect(totalBookingsLocator).toHaveText('0 total bookings');
  25 |         } else {
  26 |             await expect(totalBookingsLocator).toHaveText(
  27 |                 `${totalBookings} total bookings`
  28 |             );
  29 |         }
  30 | 
  31 |         // Count actual booking rows in the table
  32 |         const bookingRows = page.locator('table tbody tr');
  33 |         const actualBookingCount = await bookingRows.count();
  34 | 
  35 |         // Validate displayed total against actual table rows
  36 |         expect(totalBookings).toBe(actualBookingCount);
  37 |     });
  38 | 
  39 | });
```