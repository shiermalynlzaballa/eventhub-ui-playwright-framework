// utils/credentials.js
// This file contains the credentials for different user roles in the EventHub application.

const dotenv = require('dotenv');
dotenv.config();

module.exports = {
    admin1: {
        email: process.env.EVENTHUB_ADMIN1_EMAIL,
        password: process.env.EVENTHUB_ADMIN1_PASSWORD
    },
    admin2: {
        email: process.env.EVENTHUB_ADMIN2_EMAIL,
        password: process.env.EVENTHUB_ADMIN2_PASSWORD
    },
    invalid: {
        email: process.env.EVENTHUB_INVALID_EMAIL,
        password: process.env.EVENTHUB_INVALID_PASSWORD
    }
};
