const { test, expect } = require('../../fixtures/eventFixture');
const bookingData = require('../../test-data/bookingData');
const statusesToVerify = [bookingData.statuses.CONFIRMED, bookingData.statuses.CANCELLED];

test.describe('Admin - Manage Bookings', () => {
    test.beforeEach(async ({ adminManageBookingsPage }) => {
        await adminManageBookingsPage.open();
    });

    test.describe('Manage Bookings - UI Validation', () => {

        test('Verify Admin can access Manage Bookings page', async ({ adminManageBookingsPage }) => {
            await expect(adminManageBookingsPage.pageHeading).toBeVisible();
            await expect(adminManageBookingsPage.bookingTable).toBeVisible();
        });

        test('Verify page title', async ({ adminManageBookingsPage }) => {
            await expect(adminManageBookingsPage.page).toHaveTitle(/EventHub/i);
        });

        test(' Verify booking summary is displayed', async ({ adminManageBookingsPage }) => {
            await expect(adminManageBookingsPage.totalBookingsCount).toBeVisible();
            await expect(adminManageBookingsPage.totalBookingsCount).toContainText(/\d+ total bookings/i);
        });

        test('Verify total bookings count matches actual booking rows count', async ({ adminManageBookingsPage }) => {
            const totalBookingsCount = await adminManageBookingsPage.getTotalBookingsCount();
            const actualBookingRowsCount = await adminManageBookingsPage.getActualBookingRowsCount();

            expect(totalBookingsCount).toBe(actualBookingRowsCount);
        });

        test('Verify status filter is displayed', async ({ adminManageBookingsPage }) => {
            await expect(adminManageBookingsPage.filterDropdown).toBeVisible();
            await expect(adminManageBookingsPage.filterDropdown.locator('option:checked'))
                .toHaveText(bookingData.statuses.ALL);
        });

        test('Verify booking table headers', async ({ adminManageBookingsPage }) => {
            const expectedHeaders = bookingData.expectedHeaders;
            const actualHeaders = (await adminManageBookingsPage.getBookingTableHeaders())
                .map(header => header.trim().toUpperCase());

            expect(actualHeaders).toEqual(expectedHeaders);
        });

    });

    test.describe('Manage Bookings - Status Filter', () => {
        test('Verify All, Confirmed and Cancelled options are available', async ({ adminManageBookingsPage }) => {
            const statuses = await adminManageBookingsPage.getAvailableStatuses();
            const normalizedStatuses = statuses.map(status => status.trim().toLowerCase());

            expect(normalizedStatuses).toEqual(
                expect.arrayContaining(['all statuses', 'confirmed', 'cancelled'])
            );
        });

        for (const status of statusesToVerify) {
            test(`Verify filtering by ${status} status displays only ${status} bookings or the empty state`, async ({ adminManageBookingsPage }) => {
                await adminManageBookingsPage.selectStatusFilter(status);
                await adminManageBookingsPage.waitForResults();

                if (await adminManageBookingsPage.bookingRows.count() === 0) {
                    await expect(adminManageBookingsPage.emptyStateMessage).toBeVisible();
                    await expect(adminManageBookingsPage.emptyStateDescription).toBeVisible();
                    return;
                }

                const expected = status.toLowerCase();
                const statuses = await adminManageBookingsPage.getDisplayedStatuses();

                // On failure, this lists the offending statuses instead of a bare "false"
                expect(statuses.filter((s) => s !== expected)).toEqual([]);
                await expect(adminManageBookingsPage.emptyStateMessage).toBeHidden();
            });
        }


    });


});