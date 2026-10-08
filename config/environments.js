require('dotenv').config();

const environments = {
    eventhub: {
        baseURL:
            process.env.BASE_URL || 'https://eventhub.rahulshettyacademy.com',
        loginURL:
            (process.env.BASE_URL || 'https://eventhub.rahulshettyacademy.com') + '/login',
        registerURL:
            (process.env.BASE_URL || 'https://eventhub.rahulshettyacademy.com') + '/register',
        eventsURL:
            (process.env.BASE_URL || 'https://eventhub.rahulshettyacademy.com') + '/events',
        bookingsURL:
            (process.env.BASE_URL || 'https://eventhub.rahulshettyacademy.com') + '/bookings',
        apiDocsURL:
            process.env.API_DOCS_URL || 'https://api.eventhub.rahulshettyacademy.com/api/docs',
    },
};

module.exports = environments;