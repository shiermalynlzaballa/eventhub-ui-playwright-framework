// pages/events/EventsPage.js
// This class represents the Events page and provides methods to interact with it.
// It includes methods for searching, filtering, and interacting with event cards.

const { expect } = require('@playwright/test');

class EventsPage {
    constructor(page) {
        this.page = page;

        // Navigation
        this.eventsLink = page.getByTestId('nav-events');

        // Page header
        this.pageHeader = page.getByRole('heading', { name: /Upcoming Events/i });
        this.pageDescription = page.getByText('Find your next unforgettable experience', { exact: true });

        // Search and filters
        this.searchInput = page.getByRole('textbox', { name: /Search events/i });
        this.categoryFilter = page.getByRole('combobox').first(); // All Categories
        this.cityFilter = page.getByRole('combobox').nth(1); // All Cities

        // Clear search and filters button
        this.clearSearchAndFiltersButton = page.getByRole('button', { name: /Clear filters/i });

        // No Search Results Message
        this.noSearchResultsMessage = page.getByRole('heading', { name: /No events found/i });
        this.noSearchResultsDescription = page.getByText('Try adjusting your filters or search terms to find what you\'re looking for.', { exact: true });

        // Event Listing
        this.eventCards = page.locator('[data-testid="event-card"]');

        // Event category in cards
        this.eventCategoryInCards = (category) => page.locator('span').filter({ hasText: category });

        // Add New Event Button
        this.addNewEventButton = page.getByRole('button', { name: /Add New Event/i });

        // Pagination
        this.pagination = page.locator('[data-testid="pagination"]');
        this.nextPageButton = page.getByRole('button', { name: /Next/i });
        this.previousPageButton = page.getByRole('button', { name: /Previous/i });

        // Event Details
    }

    // Methods for interacting with the Events page

    async goToEventsPage() {
        await this.eventsLink.click();
    }

    async assertEventPageLoaded() {
        await expect(this.pageHeader).toBeVisible();
        await expect(this.pageDescription).toBeVisible();
    }

    async searchEvent(eventName) {
        await this.searchInput.fill(eventName);
    }

    async filterByCategory(category) {
        await this.categoryFilter.selectOption({ value: category });
    }

    async filterByCity(city) {
        await this.cityFilter.selectOption({ value: city });
    }

    async clearSearchAndFilters() {
        await this.clearSearchAndFiltersButton.click();
    }

    async clickAddNewEvent() {
        await this.addNewEventButton.click();
    }

    async eventByName(eventName) {
        return this.page
            .getByText(eventName, { exact: true })
            .first();
    }

    async openEvent(eventName) {
        await this.eventByName(eventName).click();
    }

    async expectEventInCards(category) {
        return this.eventCategoryInCards(category).isVisible();
    }

    async expectNoSearchResults() {
        await expect(this.noSearchResultsMessage).toBeVisible();
        await expect(this.noSearchResultsDescription).toBeVisible();
    }

}
module.exports = { EventsPage };