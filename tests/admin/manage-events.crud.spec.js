// This test suite covers the Create, Read, Update, and Delete operations for events in the application.

const { test } = require('../../fixtures/eventFixture');
const { createEventData, createUpdatedEventData } = require('../../test-data/eventData');

test.describe('Admin Manage Events - CRUD Operations', () => {
    // Runs before every test to ensure we start from loading the Events page.
    test.beforeEach(async ({ adminManageEventsPage }) => {
        // Navigate to the admin events page
        await adminManageEventsPage.open();
    });

    test('Admin can create a new event @smoke @crud @events', async ({ adminManageEventsPage, trackCreatedEvent }) => {
        // Generate test data
        const event = createEventData();
        trackCreatedEvent(event);

        // Create and verify event
        await adminManageEventsPage.createEventAndVerify(event);
    });

    test('Admin can verify created event details', async ({ adminManageEventsPage, trackCreatedEvent }) => {
        const event = createEventData();
        trackCreatedEvent(event);

        await adminManageEventsPage.createEventAndVerify(event);
        await adminManageEventsPage.openEventDetails(event);
        await adminManageEventsPage.expectEventDetails(event);
    });

    test('Admin can update an existing event', async ({ adminManageEventsPage, trackCreatedEvent }) => {
        const event = createEventData();
        const updatedEvent = createUpdatedEventData(event);
        trackCreatedEvent(event);

        await adminManageEventsPage.createEventAndVerify(event);
        await adminManageEventsPage.editEvent(event.title);
        await adminManageEventsPage.updateEvent(updatedEvent);

        await adminManageEventsPage.expectEventUpdated(updatedEvent);
    });

    test('Admin can delete an existing event', async ({ adminManageEventsPage, trackCreatedEvent }) => {
        const event = createEventData();
        trackCreatedEvent(event);

        await adminManageEventsPage.createEventAndVerify(event);

        await adminManageEventsPage.deleteEvent(event.title);
        await adminManageEventsPage.confirmDelete();

        // Verify that the event is no longer displayed in the event table
        await adminManageEventsPage.expectEventDeletedMessage();
        await adminManageEventsPage.expectEventDeleted(event.title);
    });

    test('Admin can complete full event lifecycle @regression @crud @events', async ({ adminManageEventsPage, trackCreatedEvent }) => {
        const event = createEventData();
        const updatedEvent = createUpdatedEventData(event);
        trackCreatedEvent(event);

        // Create
        await adminManageEventsPage.createEventAndVerify(event);

        // Read
        await adminManageEventsPage.openEventDetails(event);
        await adminManageEventsPage.expectEventDetails(event);

        // Update
        await adminManageEventsPage.open();
        await adminManageEventsPage.editEvent(event.title);
        await adminManageEventsPage.updateEvent(updatedEvent);
        await adminManageEventsPage.expectEventUpdated(updatedEvent);

        // Delete
        await adminManageEventsPage.deleteEvent(updatedEvent.title);
        await adminManageEventsPage.confirmDelete();
        await adminManageEventsPage.expectEventDeletedMessage();
        await adminManageEventsPage.expectEventDeleted(updatedEvent.title);
    });
});

