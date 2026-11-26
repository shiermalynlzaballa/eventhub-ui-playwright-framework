const { expect } = require('@playwright/test');
const { Header } = require('../../components/Header');

class AdminManageBookingsPage {
    constructor(page) {
        this.page = page;
        this.header = new Header(page);

        // ================== Locators =========================

        this.pageHeading = page.getByRole('heading', { name: /Manage Bookings/i });

        // Empty state / no bookings
        this.emptyStateMessage = page.getByRole('heading', { name: /No bookings found/i });
        this.emptyStateDescription = page.getByText('There are no bookings matching your filters.', { exact: true });

        // Filter dropdown
        this.filterDropdown = page.getByRole('combobox');
        this.allStatusesOption = this.filterDropdown.getByRole('option', { name: /All Statuses/i });
        this.confirmedOption = this.filterDropdown.getByRole('option', { name: /Confirmed/i });
        this.cancelledOption = this.filterDropdown.getByRole('option', { name: /Cancelled/i });

        // Total bookings count displayed above the table
        this.totalBookingsCount = page.locator('p.text-gray-500.text-sm.mt-1');

        // Bookings table
        this.bookingTable = page.getByRole('table');
        this.bookingTableHeaders = this.bookingTable.locator('thead th');
        this.bookingTableRows = this.bookingTable.locator('tbody tr');
        this.bookingRows = this.bookingTableRows;
        this.statusCells = this.bookingTableRows.locator('td').nth(5);
        this.bookingTableRow = page.getByTestId('booking-table-row');
        this.bookingColumns = this.bookingTableRow.locator('td');

        // Booking details per row
        this.bookingReference = this.bookingTableRows.locator('td').nth(0);
        this.bookingCustomer = this.bookingTableRows.locator('td').nth(1);
        this.bookingEvent = this.bookingTableRows.locator('td').nth(2);
        this.bookingQuantity = this.bookingTableRows.locator('td').nth(3);
        this.bookingTotal = this.bookingTableRows.locator('td').nth(4);
        this.bookingStatus = this.bookingTableRows.locator('td').nth(5);
        this.bookingDate = this.bookingTableRows.locator('td').nth(6); 

        // View button for each booking row
        this.viewBookingButton = this.bookingTableRows.locator('button').filter({ hasText: 'View' });

        // Cancel button for each booking row
        this.cancelBookingButton = this.bookingTableRows.locator('button').filter({ hasText: 'Cancel' });

        // View Booking Dialog
        this.viewBookingDialog = page.getByRole('dialog');
        this.viewBookingHeading = this.viewBookingDialog.locator("//h2[@id='modal-title']");
        this.closeViewDialogButton = this.viewBookingDialog.locator("//button[@aria-label='Close']");

        this.referenceField = this.viewBookingDialog.locator('span').filter({ hasText: 'Reference' });
        this.referenceFieldValue = this.referenceField.locator('..').locator('span').nth(1);
        this.statusField = this.viewBookingDialog.locator('span').filter({ hasText: 'Status' });
        this.statusFieldValue = this.statusField.locator('..').locator('span').nth(1);
        this.titleField = this.viewBookingDialog.locator('span').filter({ hasText: 'Title' });

        // Cancel Booking Dialog
        this.cancelBookingDialog = page.getByRole('dialog');
        this.cancelBookingHeading = this.cancelBookingDialog.getByRole('heading', { name: /Cancel this booking\?/i });
        this.cancelBookingDialogDescription = this.cancelBookingDialog.getByText('This will cancel the booking and restore the seats to the event. This cannot be undone.', { exact: true });
        this.confirmCancelBookingButton = this.cancelBookingDialog.locator('#confirm-dialog-yes');
        this.cancelCancelBookingButton = this.cancelBookingDialog.locator('button').filter({ hasText: 'Cancel' }).first();


    }

    // ==================== Actions =======================

    // Navigate to Admin Manage Bookings page
    async goToAdminManageBookingsPage() {
        await this.header.goToAdminManageBookings();
    }

    // Verify that the page has loaded by checking for the presence of key elements
    async verifyPageLoaded() {
        await this.pageHeading.waitFor({
            state: 'visible'
        });

        await this.bookingTable.waitFor({
            state: 'visible'
        });
    }

    // Open the Admin Manage Bookings page
    async open() {
        await this.page.goto('/admin/bookings');
        await this.verifyPageLoaded();
    }

    // Get displayed total bookings count
    async getTotalBookingsCount() {
        const bookingText = await this.totalBookingsCount.textContent();

        const match = bookingText?.trim().match(/^(\d+)\s+total bookings$/i);

        return match ? Number(match[1]) : NaN;
    }

    // Get actual booking rows count
    async getActualBookingRowsCount() {
        return await this.bookingTableRows.count();
    }

    async getAllBookingReferences() {
        return await this.bookingTableRows.locator('td:first-child')
            .allTextContents();
    }

    getBookingRow(reference) {
        return this.bookingTableRows.filter({
            hasText: reference
        });
    }

    async getBookingDetails(reference) {
        const row = this.getBookingRow(reference);

        return {
            reference: await row.locator('td').nth(0).innerText(),
            customer: await row.locator('td').nth(1).innerText(),
            event: await row.locator('td').nth(2).innerText(),
            quantity: await row.locator('td').nth(3).innerText(),
            total: await row.locator('td').nth(4).innerText(),
            status: await row.locator('td').nth(5).innerText(),
            date: await row.locator('td').nth(6).innerText()
        };
    }

    async getBookingStatus(reference) {
        const row = this.getBookingRow(reference);

        return await row.locator('td').nth(5).innerText();
    }

    async isBookingDisplayed(reference) {
        return await this.getBookingRow(reference).count() > 0;
    }

    async verifyTableHeaders() {
        return await this.tableHeaders.allTextContents();
    }

    async waitForResults() {
        await expect(this.bookingTableRows.first().or(this.emptyStateMessage)).toBeVisible();
    }

    // --- Status filter actions ---

    // Select a status from the filter dropdown
    async selectStatusFilter(status) {
        await this.filterDropdown.selectOption({ label: status });
    }

    // Get all options available in the status filter
    async getAvailableStatuses() {
        return await this.filterDropdown.locator('option').allTextContents();
    }

    // Get the currently selected status from the filter dropdown
    async getSelectedStatusFilter() {
        return await this.filterDropdown.inputValue();
    }

    // Get the count of bookings displayed in the table
    async getDisplayedBookingsCount() {
        return await this.bookingTableRows.count();
    }

    // Get the count of bookings displayed in the table for a specific status
    async getDisplayedBookingsCountForStatus(status) {
        const rows = this.bookingTableRows;
        let count = 0;

        for (let i = 0; i < await rows.count(); i++) {
            const row = rows.nth(i);
            const statusCell = await row.locator('td').nth(5).innerText();

            if (statusCell.trim().toLowerCase() === status.toLowerCase()) {
                count++;
            }
        }

        return count;
    }

    // Get the count of bookings displayed in the table for a specific status using a filter
    async getDisplayedBookingsCountForStatusUsingFilter(status) {
        await this.selectStatusFilter(status);
        return await this.getDisplayedBookingsCount();
    }

    // Reset the status filter to "All Statuses"
    async resetStatusFilter() {
        await this.selectStatusFilter('All Statuses');
    }

    // --- View booking ---

    // View booking details by clicking the "View" button for a specific booking reference
    async viewBooking(reference) {
        const row = this.getBookingRow(reference);
        await row.getByRole('button', { name: /view/i }).click();
    }

    // Close the booking details dialog
    async closeViewBookingDetailsDialog() {
        await this.closeViewDialogButton.click();
    }

    // --- Cancel booking ---

    // Cancel booking by clicking the "Cancel" button for a specific booking reference
    async cancelBooking(reference) {
        const row = this.getBookingRow(reference);
        await row.getByRole('button', { name: /cancel/i }).click();
    }

    // Cancel the cancellation of a booking in the cancel booking dialog
    async cancelCancelBooking() {
        await this.cancelCancelBookingButton.click();
    }

    // ==================== Getters ====================

    async getDisplayedStatuses() {
        const statuses = await this.statusCells.allTextContents();
        return statuses.map((s) => s.trim().toLowerCase());
    }

    getBookingTableHeaders() {
        return this.bookingTableHeaders.allTextContents();
    }

    getBookingRowByReference(reference) {
        return this.bookingTableRows.filter({
            hasText: reference
        });
    }

    // Get the status of a booking by its reference
    async getBookingStatusByReference(reference) {
        const row = this.getBookingRowByReference(reference);
        return await row.locator('td').nth(5).innerText();
    }


    // ==================== Assertions ====================

    async getVisibleBookingStatuses() {
        return await this.bookingTableRows.locator('td').nth(5)
            .allTextContents();
    }

    async getVisibleBookingData() {
        return await this.bookingTableRows.evaluateAll(rows =>
            rows.map(row =>
                Array.from(row.querySelectorAll('td'))
                    .map(cell => cell.innerText.trim())
            )
        );
    }






}
module.exports = { AdminManageBookingsPage };
