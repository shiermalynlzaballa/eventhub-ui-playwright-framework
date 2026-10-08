// pages/events/AdminManageEventsPage.js
// This class represents the Admin Manage Events page and provides methods to interact with it.
// Event Form for fill, submit and validation

const { expect } = require('@playwright/test');
const { imageUrls } = require('../test-data/image-urls');

class EventForm {
    constructor(page) {
        this.page = page;

        // Admin Event Form
        this.adminEventForm = page.getByTestId('admin-event-form');

        // Title Label and Input
        this.titleLabel = this.adminEventForm.getByLabel('Title*');
        this.titleInput = this.adminEventForm.getByTestId('event-title-input');

        // Description Label and Input
        this.descriptionLabel = this.adminEventForm.getByLabel('Description*');
        this.descriptionInput = this.adminEventForm.getByRole('textbox', { name: /Describe the event…/i });

        // Category Label and Dropdown
        this.categoryLabel = this.adminEventForm.getByLabel('Category*');
        this.categoryDropdown = this.adminEventForm.getByRole('combobox', { name: /Category\*/i });

        // City Label and Input
        this.cityLabel = this.adminEventForm.getByLabel('City*');
        this.cityInput = this.adminEventForm.locator('#city');

        // Venue Label and Input
        this.venueLabel = this.adminEventForm.getByLabel('Venue*');
        this.venueInput = this.adminEventForm.locator("//input[@id='venue']");

        // Event Date & Time Label and Input
        this.eventDateTimeLabel = this.adminEventForm.getByLabel('Event Date & Time*');
        this.eventDateTimeInput = this.adminEventForm.locator("input[id='event-date-&-time']");

        // Price Label and Input
        this.priceLabel = this.adminEventForm.getByLabel('Price*');
        this.priceInput = this.adminEventForm.getByRole('spinbutton', { name: /Price \(\$\)\*/i });

        // Total Seats Label and Input
        this.totalSeatsLabel = this.adminEventForm.getByLabel('Total Seats*');
        this.totalSeatsInput = this.adminEventForm.getByRole('spinbutton', { name: /Total Seats\*/i });

        // Image URL Label and Input
        this.imageUrlLabel = this.adminEventForm.getByLabel('Image URL (optional)');
        this.imageUrlInput = this.adminEventForm.locator("input[id='image-url-(optional)']");

        // Add Event Button
        this.addEventButton = this.adminEventForm.getByTestId('add-event-btn');

        // Update Event Button (same TestId as addEventButton this.getByTestId('add-event-btn'))
        this.updateEventButton = this.adminEventForm.getByRole('button', { name: /💾 Update Event/i });

        // Cancel Edit Button
        this.cancelEditButton = this.adminEventForm.getByRole('button', { name: /Cancel/i });

        // Alert messages
        this.eventCreatedMessage = this.page.getByText('Event created!', { exact: true });
        this.eventUpdatedMessage = this.page.getByText('Event updated!', { exact: true });
        this.eventDeletedMessage = this.page.getByText('Event deleted!', { exact: true });
    }

    // Methods for interacting with the Admin Manage Events page

    async createEvent(eventData) {
        await this.titleInput.fill(eventData.title);
        await this.descriptionInput.fill(eventData.description);
        await this.categoryDropdown.selectOption({ label: eventData.category });
        await this.cityInput.fill(eventData.city);
        await this.venueInput.fill(eventData.venue);
        await this.eventDateTimeInput.fill(eventData.dateTime);
        await this.priceInput.fill(eventData.price);
        await this.totalSeatsInput.fill(eventData.totalSeats);
        await this.imageUrlInput.fill(eventData.imageUrl);

    }

    async addEventButtonClick() {
        await this.addEventButton.click();
    }
    async expectEventCreated(eventTitle) {
        await expect(this.eventCreatedMessage).toBeVisible();
        await expect(this.eventTableRows.filter({ hasText: eventTitle })).toBeVisible();
        await expect(this.eventTotalCount).toContainText(/\d+ total/);
    }

    async expectEventImageDisplayed(eventTitle) {
        await this.page.goto('/events');
        const imageElement = this.page.getByRole('img', { name: eventTitle });
        await expect(imageElement).toBeVisible();
        await expect(imageElement).toHaveAttribute('src', expect.stringContaining(imageUrls.concert1.id));
        await expect(imageElement).toHaveAttribute('alt', eventTitle);
    }

    async createEventAndVerify(event) {
        await this.createEvent(event);
        await this.addEventButtonClick();
        await this.expectEventCreated(event.title);
        await this.expectEventImageDisplayed(event.title, event.imageUrl);
    }

    async getEventCard(title) {
        return this.page
            .locator('[data-testid="event-card"]')
            .filter({ hasText: title });
    }
    
    // Update methods for editing and verifying event details


    async expectEventUpdated(event) {
        const eventRow = this.eventRow(event.title);

        await expect(eventRow).toBeVisible();
        await expect(eventRow).toContainText(event.title);
        await expect(eventRow).toContainText(event.description);
        await expect(eventRow).toContainText(event.price);
        await expect(eventRow).toContainText(event.totalSeats);
    }


}
module.exports = { EventForm };
