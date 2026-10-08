// utils/data-generator.js
// This file contains utility functions for generating unique event names and event objects.
// Generate dynamic test data

// Generate local timestamp for unique identifiers. Example: 20260926141530123
function generateLocalTimestamp() {
  const now = new Date();
  const pad = (n, size = 2) => String(n).padStart(size, '0');

  return (now.getFullYear() + pad(now.getMonth() + 1) + pad(now.getDate()) + pad(now.getHours()) +
    pad(now.getMinutes()) + pad(now.getSeconds()) + pad(now.getMilliseconds(), 3)
  );
}

// Generate a unique user email address. Example: pwtest_user20260926141530123@example.com
function generateUserEmail() {
  return `pwtest_user${generateLocalTimestamp()}@example.com`;
}

// Generate a unique event name based on the current timestamp. Example: Playwright Event 20260926-141530123
function generateEventName() {
  const timestamp = generateLocalTimestamp();

  return `Playwright Event ${timestamp.slice(0, 8)}-${timestamp.slice(8)}`;
}

// Generate a future date for the event, 90 days ahead from the current date. Example: 2026-09-26T14:15
function generateFutureDate(daysAhead = 90) {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);

  const pad = (n) => String(n).padStart(2, '0');

  return (`${date.getFullYear()}-` + `${pad(date.getMonth() + 1)}-` + `${pad(date.getDate())}T` +
    `${pad(date.getHours())}:` + `${pad(date.getMinutes())}`
  );
}


module.exports = {
  generateLocalTimestamp,
  generateUserEmail,
  generateEventName,
  generateFutureDate,

}