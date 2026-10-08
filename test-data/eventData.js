// This file provides test data for events, including a function to create event data with defined values.

const { generateEventName, generateFutureDate } = require('../utils/data-generator');
const { imageUrls } = require('../test-data/image-urls');

const createEventData = (overrides = {}) => ({
    title: generateEventName(),
    description: 'Event created using Playwright UI automation',
    category: 'Concert',
    city: 'Pasay City',
    venue: 'SM MOA Concert Grounds',
    dateTime: generateFutureDate(30),
    price: '1200',
    totalSeats: '16550',
    imageUrl: imageUrls.concert1.url,
    ...overrides,
});

export const createUpdatedEventData = (event, overrides = {}) => ({
    ...event,
    title: `${event.title} Updated`,
    description: `${event.description} Updated`,
    dateTime: generateFutureDate(90),
    price: '1500',
    totalSeats: '18550',
    imageUrl: imageUrls.concert2.url,
    ...overrides,
});

module.exports = {
    createEventData,
    createUpdatedEventData,
};
    