// Custom test fixtures
// This file defines test fixtures for Playwright tests, including pages and authenticated contexts.
// It provides fixtures for login, authenticated pages, and commonly used page objects.

const { test: authenticatedTest, expect } = require('./authFixture');
const { EventsPage } = require('../pages/events/EventsPage');
const { AdminManageEventsPage } = require('../pages/admin/AdminManageEventsPage');
const { AdminManageBookingsPage } = require('../pages/admin/AdminManageBookingsPage');
const { deleteEvent } = require('../utils/helpers/event-api');

exports.test = authenticatedTest.extend({

    // 
    eventsPage: async ({ authenticatedPage }, use) => {
        const eventsPage = new EventsPage(authenticatedPage);

        await authenticatedPage.goto('/events');
        await use(eventsPage);
    },

    adminManageEventsPage: async ({ authenticatedPage }, use) => {
        const adminManageEventsPage = new AdminManageEventsPage(authenticatedPage);
        await authenticatedPage.goto('/admin/events');
        await use(adminManageEventsPage);
    },

    adminManageBookingsPage: async ({ authenticatedPage }, use) => {
        const adminManageBookingsPage = new AdminManageBookingsPage(authenticatedPage);
        await authenticatedPage.goto('/admin/bookings');
        await use(adminManageBookingsPage);
    },

    eventForm: async ({ adminManageEventsPage }, use) => {
        const eventForm = adminManageEventsPage.eventForm;

        await use(eventForm);
    },

    createdEvent: async ({ adminManageEventsPage }, use) => {
        const event = createEventData();

        await adminManageEventsPage.open();
        await adminManageEventsPage.createEventAndVerify(event);

        await use(event);
    },

    // Fixture to track and clean up created events during tests.
    // It provides a function to register created events and ensures they are deleted after the test.
    trackCreatedEvent: async ({ request, authenticatedPage }, use) => {
        const trackedEvents = new Set();

        await use((event) => trackedEvents.add(event));

        const eventIDs = [...trackedEvents]
            .map((event) => event.id)
            .filter((eventID) => eventID !== undefined && eventID !== null);

        if (eventIDs.length === 0) {
            return;
        }

        const accessToken = await authenticatedPage.evaluate(() =>
            window.localStorage.getItem('eventhub_token')
        );

        await Promise.all(
            eventIDs.map((eventID) =>
                deleteEvent(request, eventID, accessToken)
            )
        );
    },

});

exports.expect = expect;
