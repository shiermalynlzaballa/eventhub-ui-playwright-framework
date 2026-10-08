const { test, expect } = require('../../fixtures/eventFixture');
const { EventsPage } = require('../../pages/events/EventsPage');

test.describe('Events - List', () => {
    test('Navigates to the Events page @smoke ', async ({ authenticatedPage }) => {
        await authenticatedPage.goto('/events');
        await expect(authenticatedPage).toHaveURL(/\/events/);

        const eventsPage = new EventsPage(authenticatedPage);
        await eventsPage.assertEventPageLoaded();
    });

    test('Displays the list of available events', async ({ eventsPage }) => {
        await expect(eventsPage.eventCards.first()).toBeVisible();
    });

    test('Searches events by name', async ({ eventsPage }) => {
        await eventsPage.searchEvent('World Tech Summit');

        await expect(eventsPage.eventCards.first()).toContainText(/World Tech Summit/i);
    });

    test('Displays no results for an unmatched event search', async ({ eventsPage }) => {
        await eventsPage.searchEvent('Event Does Not Exist 123456');

        await expect(eventsPage.eventCards).toHaveCount(0);

        await expect(eventsPage.noSearchResultsMessage).toBeVisible();
        await expect(eventsPage.noSearchResultsMessage).toHaveText(/No events found/i);

        await expect(eventsPage.noSearchResultsDescription).toBeVisible();
        await expect(eventsPage.noSearchResultsDescription).toHaveText(/Try adjusting your filters or search terms to find what you're looking for./i);
    });

    test('Filters events by category', async ({ eventsPage }) => { 
        await eventsPage.filterByCategory('Conference');
        await expect(eventsPage.eventCards.first()).toBeVisible();
        await expect(eventsPage.eventCards.first()).toHaveText(/Conference/i);
        //await page.pause();
    });

    test('Filters events by city', async ({ eventsPage }) => {
        await eventsPage.filterByCity('Hyderabad');
        await expect(eventsPage.cityFilter).toHaveValue('Hyderabad');
    });

    test('Filters events by search and filters', async ({ eventsPage }) => {
        await eventsPage.searchEvent('World Tech');
        await eventsPage.filterByCategory('Conference');
        await eventsPage.filterByCity('Hyderabad');

        await expect(eventsPage.categoryFilter).toHaveValue('Conference');
        await expect(eventsPage.cityFilter).toHaveValue('Hyderabad');
        await expect(eventsPage.eventCards).toHaveCount(1);
        await expect(eventsPage.eventCards.first()).toHaveText(/World Tech Summit/i);
        //await expect(eventsPage.noSearchResultsMessage).toBeVisible();
    });

    test('Clears search and filters to show all events', async ({ eventsPage }) => {
        await eventsPage.searchEvent('Dilli Diwali Mela');
        await eventsPage.filterByCategory('Festival');
        await eventsPage.filterByCity('Delhi');

        await eventsPage.clearSearchAndFilters();

        await expect(eventsPage.eventCards.first()).toBeVisible();
        expect(await eventsPage.eventCards.count()).toBeGreaterThanOrEqual(3);
    });

    /*test('Opens details for the selected event', async ({ eventsPage, eventDetailsPage }) => {
        const eventName = await eventsPage.eventCards
            .first()
            .innerText();

        await eventsPage.openEvent(eventName);

        await expect(eventDetailsPage.eventTitle)
            .toContainText(eventName);
    });*/

});