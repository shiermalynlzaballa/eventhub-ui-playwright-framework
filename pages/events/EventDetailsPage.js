// EventDetailsPage class provides methods to interact with and verify the contents of the event details page.
// It includes methods to open the event details page, interact with event elements, and verify event information.

const { expect } = require('@playwright/test');

class EventDetailsPage {
    constructor(page) {
        this.page = page;
        
    }

    eventCard(title) {
        return this.page.getByTestId('event-card').filter({
            has: this.page.getByRole('link', { name: title, exact: true }),
        });
    }

    eventTitle(title) {
        return this.page.getByRole('heading', { name: title, exact: true });
    }

    eventImage(title) {
        return this.page.getByRole('img', { name: title, exact: true });
    }

    eventText(value) {
        return this.page.getByText(String(value), { exact: true });
    }

    eventPrice(price) {
        const formattedPrice = Number(String(price).replace(/[^\d.-]/g, '') || 0)
            .toLocaleString('en-US');

        return this.eventText(`$${formattedPrice}`).first();
    }

    availableSeats(totalSeats) {
        return this.page.getByText(String(totalSeats), { exact: false });
    }

    get bookTicketsButton() {
        return this.page.getByText('Book Tickets', { exact: true });
    }

    async open(eventId) {
        if (eventId === undefined || eventId === null) {
            throw new Error('An event ID is required to open an event details page');
        }

        await this.page.goto(`/events/${eventId}`);
        await expect(this.page).toHaveURL(this.eventUrlPattern(eventId));
    }

    async openFromEventCard(event) {
        if (!event?.title) {
            throw new Error('An event title is required to open event details from a card');
        }

        const eventLink = this.eventCard(event.title)
            .getByRole('link', { name: event.title, exact: true });

        await expect(eventLink).toBeVisible();
        await Promise.all([
            this.page.waitForURL(this.eventUrlPattern(event.id)),
            eventLink.click(),
        ]);

        await this.expectEventPageLoaded(event);
    }

    eventUrlPattern(eventID) {
        if (eventID === undefined || eventID === null) {
            return /\/events\/\d+$/;
        }

        return new RegExp(`/events/${String(eventID).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`);
    }

    async expectEventPageLoaded(event) {
        await expect(this.page).toHaveURL(this.eventUrlPattern(event?.id));

        if (event?.title) {
            await expect(this.eventTitle(event.title)).toBeVisible();
        }
    }

    async expectEventDetails(event) {
        if (!event?.title) {
            throw new Error('Event details require event data with a title');
        }

        await this.expectEventPageLoaded(event);
        await expect(this.eventImage(event.title)).toBeVisible();
        await expect(this.eventText(event.description)).toBeVisible();
        await expect(this.eventText(event.category)).toBeVisible();
        await expect(this.eventText(event.city)).toBeVisible();
        await expect(this.eventText(event.venue)).toBeVisible();
        await expect(this.eventPrice(event.price)).toBeVisible();
        await expect(this.availableSeats(event.totalSeats)).toBeVisible();
        await expect(this.bookTicketsButton).toBeVisible();
    }
}

module.exports = { EventDetailsPage };