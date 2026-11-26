// pages/Events/AdminManageEventsPage.js
// This class represents the Admin Manage Events page and provides methods to interact with it.

const { expect } = require('@playwright/test');
const { Header } = require('../../components/Header');
const { EventForm } = require('../../components/EventForm');
const { EventDetailsPage } = require('../events/EventDetailsPage');

class AdminManageEventsPage {
    constructor(page) {
        this.page = page;
        this.header = new Header(page);
        this.eventForm = new EventForm(page);
        this.eventDetailsPage = new EventDetailsPage(page);

        // ================== Locators =========================

        // Page header
        this.pageHeader = page.getByRole('heading', { name: /\+ New Event/i });
        this.eventLimitText = page.getByText('You can add up to 6 events. Once the limit is reached, your oldest event is automatically replaced when you add a new one.');


        // All Events Header
        this.allEventsHeader = page.getByRole('heading', { name: /All Events/i });

        // Event Total Count
        this.eventTotalCount = page.locator(".text-sm.text-gray-400");

        // Event Table
        this.eventTable = this.page.getByRole('table');
        this.eventTableHeaders = this.eventTable.locator('thead th');
        this.eventTableRows = this.eventTable.locator('tbody tr');

        this.eventTableRow = page.getByTestId('event-table-row');
        this.eventColumns = this.eventTableRow.locator('td');

        this.eventRow = (title) => {
            return this.eventTableRows.filter({ hasText: title });
        }

        // Edit Button
        this.editButton = this.eventTable.getByTestId('edit-event-btn');

        // Delete Button
        this.deleteButton = this.eventTable.getByTestId('delete-event-btn');

        // Read-only Text for events that cannot be edited or deleted (Featured Events)
        this.readOnlyText = this.eventTable.getByText('Read-only');

        // Confirmation Dialog for Deletion
        this.confirmationDialog = this.page.getByRole('dialog');
        this.closeButton = this.confirmationDialog.getByRole('button', { name: /Close/i });
        this.modalTitle = this.confirmationDialog.locator('#modal-title'); // Delete this event?
        this.modalDescription = this.confirmationDialog.getByText('This will permanently delete the event and all associated bookings. This cannot be undone.', { exact: true });
        this.confirmDeleteButton = this.confirmationDialog.getByRole('button', { name: /Delete event/i });
        this.cancelDeleteButton = this.confirmationDialog.getByRole('button', { name: /Cancel/i });

        // Alert messages
        this.eventCreatedMessage = this.page.getByText('Event created!', { exact: true });
        this.eventUpdatedMessage = this.page.getByText('Event updated!', { exact: true });
        this.eventDeletedMessage = this.page.getByText('Event deleted', { exact: true });
    }

    // Methods for interacting with the Admin Manage Events page

    // ==================== Actions =======================

    async goToAdminManageEventsPage() {
        //await this.header.goToAdmin();
        await this.header.goToAdminManageEvents();
    }

    async open() {
        await this.page.goto('/admin/events');
        await this.expectEventPageLoaded();
    }

    async createEventAndVerify(event) {
        await this.eventForm.createEvent(event);
        const createEventResponse = this.page.waitForResponse(
            (response) =>
                response.url().endsWith('/api/events') &&
                response.request().method() === 'POST'
        );
        
        await this.eventForm.addEventButtonClick();
        const response = await createEventResponse;
        const { data: createdEvent } = await response.json();

        if (createdEvent?.id === undefined || createdEvent?.id === null) {
            throw new Error('Event creation response did not include an event ID');
        }

        event.id = createdEvent.id;
        await expect(this.eventCreatedMessage).toBeVisible();
        await expect(this.eventTableRows.filter({ hasText: event.title })).toBeVisible();
        await expect(this.eventTotalCount).toContainText(/\d+ total/);
        await this.eventForm.expectEventImageDisplayed(event.title, event.imageUrl);
        await this.open();
    }

    async getEventCard(title) {
        return this.page
            .locator('[data-testid="event-card"]')
            .filter({ hasText: title });
    }

    async openEventDetails(event) {
        await this.page.goto('/events');
        await this.eventDetailsPage.openFromEventCard(event);
    }



    // Update methods for editing and verifying event details

    // Edit methods for updating events
    async editEvent(title) {
        const row = this.eventRow(title);
        await expect(row).toBeVisible();
        await row.getByTestId('edit-event-btn').click();
    }

    async updateEvent(event) {
        await this.eventForm.createEvent(event);
        await this.eventForm.updateEventButton.click();
        await expect(this.eventUpdatedMessage).toBeVisible();
    }

    // Delete methods for removing events

    // Click delete button in the event row
    async deleteEvent(title) {
        const row = this.eventRow(title);
        await expect(row).toBeVisible();
        await row.getByTestId('delete-event-btn').click();
    }

    // Click confirm delete button
    async confirmDelete() {
        await this.confirmDeleteButton.click();
        await expect(this.confirmationDialog).toBeHidden();
    }

    // ==================== Assertions ====================

    async expectEventPageLoaded() {
        await expect(this.pageHeader).toBeVisible();
        await expect(this.eventLimitText).toBeVisible();
    }

    async expectEventDetails(event) {
        await this.eventDetailsPage.expectEventDetails(event);
    }

    // assertions for event updates in the event table
    async expectEventUpdated(event) {
        const row = this.eventRow(event.title);
        const formattedDate = new Date(event.dateTime).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
        const formattedPrice = Number(event.price).toLocaleString('en-US');

        await expect(row).toBeVisible();
        await expect(row).toContainText(event.title);
        await expect(row).toContainText(formattedDate);
        await expect(row).toContainText(formattedPrice);
        await expect(row).toContainText(event.totalSeats);
    }

    async expectEventUpdatedMessage(title) {
        const eventCard = await this.getEventCard(title);
        await expect(eventCard).toBeVisible();
        await expect(this.eventUpdatedMessage).toBeVisible();
    }

    async expectEventDeletedMessage() {
        await expect(this.eventDeletedMessage).toBeVisible();
        await expect(this.eventDeletedMessage).toHaveText('Event deleted');
    }

    // Assertion for event deletion, not displayed in the event table
    async expectEventDeleted(eventTitle) {
        const eventRow = this.eventRow(eventTitle);
        await expect(eventRow).not.toBeVisible();
        await expect(this.eventRow(eventTitle)).toHaveCount(0);
    }


    async verifyTableHeaders() {
        const expectedHeaders = [
            'TITLE',
            'CATEGORY',
            'CITY',
            'DATE',
            'PRICE',
            'SEATS',
            'ACTIONS',
        ];

        await expect(this.eventTableHeaders).toHaveText(expectedHeaders);
    }

}
module.exports = { AdminManageEventsPage };
