// Utility function to delete an event using the API. Handles 404 responses gracefully.

const API_BASE_URL = process.env.API_BASE_URL || 'https://api.eventhub.rahulshettyacademy.com';

async function deleteEvent(request, eventID, accessToken) {
    if (!accessToken) {
        throw new Error('Cannot delete an event without an access token');
    }

    const eventUrl = new URL(
        `/api/events/${encodeURIComponent(eventID)}`,
        API_BASE_URL
    );
    const response = await request.delete(eventUrl.toString(), {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    });

    // Event was already deleted by the test.
    if (response.status() === 404) {
        return;
    }

    if (!response.ok()) {
        throw new Error(
            `Failed to delete event ${eventID}: ${response.status()}`
        );
    }
}

module.exports = { deleteEvent };
