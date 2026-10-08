# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: events\events.crud.spec.js >> Events - CRUD Operations >> Admin can complete full event lifecycle @regression @crud @events
- Location: tests\events\events.crud.spec.js:57:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /\+ New Event/i })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: /\+ New Event/i }) with timeout 5000ms
  - waiting for getByRole('heading', { name: /\+ New Event/i })

```

```yaml
- navigation:
  - link "EventHub":
    - /url: /
    - img
    - text: EventHub
  - link "Home":
    - /url: /
  - link "Events":
    - /url: /events
  - link "My Bookings":
    - /url: /bookings
  - link "API Docs":
    - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
  - button "Admin":
    - text: Admin
    - img
  - text: testqa26sz@nomail.com
  - button "Logout"
- main:
  - heading "Upcoming Events" [level=1]
  - paragraph: Find your next unforgettable experience
  - textbox "Search events, venues…"
  - combobox:
    - option "All Categories" [selected]
    - option "🎙 Conference"
    - option "🎵 Concert"
    - option "⚽ Sports"
    - option "🛠 Workshop"
    - option "🎉 Festival"
  - combobox:
    - option "All Cities" [selected]
    - option "Mumbai"
    - option "Bangalore"
    - option "Delhi"
    - option "Hyderabad"
    - option "Chennai"
    - option "Pune"
  - article:
    - img "Dilli Diwali Mela"
    - text: Festival Featured
    - link "Dilli Diwali Mela":
      - /url: /events/285
      - heading "Dilli Diwali Mela" [level=3]
    - img
    - text: Wed, 21 Oct
    - img
    - text: Pragati Maidan Exhibition Grounds, Delhi
    - paragraph: $300
    - text: 6032 seats available
    - link "Book Now":
      - /url: /events/285
  - article:
    - img "Hollywood Monsoon Night — Los Angeles"
    - text: Concert Featured
    - link "Hollywood Monsoon Night — Los Angeles":
      - /url: /events/284
      - heading "Hollywood Monsoon Night — Los Angeles" [level=3]
    - img
    - text: Sun, 12 Jul
    - img
    - text: Dome, NSCI SVP Stadium, Worli, Los Angeles
    - paragraph: $2,500
    - text: 2862 seats available
    - link "Book Now":
      - /url: /events/284
  - article:
    - img "World Tech Summit"
    - text: Conference Featured
    - link "World Tech Summit":
      - /url: /events/283
      - heading "World Tech Summit" [level=3]
    - img
    - text: Sat, 18 Apr
    - img
    - text: Hyderabad, Hitech city, Hyderabad
    - paragraph: $1,500
    - text: 9 seats left!
    - link "Book Now":
      - /url: /events/283
  - article:
    - img "Playwright Event 20261007-135425275"
    - text: Concert
    - link "Playwright Event 20261007-135425275":
      - /url: /events/13940
      - heading "Playwright Event 20261007-135425275" [level=3]
    - img
    - text: Fri, 6 Nov
    - img
    - text: SM MOA Concert Grounds, Pasay City
    - paragraph: $1,200
    - text: 16550 seats available
    - link "Book Now":
      - /url: /events/13940
  - article:
    - img "Playwright Event 20260917-090420383"
    - text: Concert
    - link "Playwright Event 20260917-090420383":
      - /url: /events/2291
      - heading "Playwright Event 20260917-090420383" [level=3]
    - img
    - text: Sat, 17 Oct
    - img
    - text: SM MOA Concert Grounds, Pasay City
    - paragraph: $1,200
    - text: 16550 seats available
    - link "Book Now":
      - /url: /events/2291
  - link "Add New Event":
    - /url: /admin/events
    - button "Add New Event":
      - img
      - text: Add New Event
- contentinfo:
  - heading "Rahul Shetty Academy" [level=3]
  - paragraph: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
  - heading "Popular Courses" [level=3]
  - list:
    - listitem:
      - link "Selenium WebDriver with Java":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "Playwright with JavaScript":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "RestAssured API Testing":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "Cypress End-to-End Testing":
        - /url: https://rahulshettyacademy.com
    - listitem:
      - link "Appium Mobile Testing":
        - /url: https://rahulshettyacademy.com
  - heading "QA Job Hiring Platform" [level=3]
  - paragraph: Get hired faster — take skill assessments trusted by top QA employers worldwide.
  - link "techsmarthire.com →":
    - /url: https://techsmarthire.com
  - heading "EventHub Practice App" [level=3]
  - list:
    - listitem:
      - link "Browse Events":
        - /url: /events
    - listitem:
      - link "My Bookings":
        - /url: /bookings
    - listitem:
      - link "Manage Events":
        - /url: /admin/events
    - listitem:
      - link "API Documentation":
        - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
  - paragraph: © 2026 Rahul Shetty Academy. All rights reserved.
  - link "rahulshettyacademy.com →":
    - /url: https://rahulshettyacademy.com
  - link "techsmarthire.com →":
    - /url: https://techsmarthire.com
- alert
```

# Test source

```ts
  47  |         // Read-only Text for events that cannot be edited or deleted (Featured Events)
  48  |         this.readOnlyText = this.eventTable.getByText('Read-only');
  49  | 
  50  |         // Confirmation Dialog for Deletion
  51  |         this.confirmationDialog = this.page.getByRole('dialog');
  52  |         this.closeButton = this.confirmationDialog.getByRole('button', { name: /Close/i });
  53  |         this.modalTitle = this.confirmationDialog.locator('#modal-title'); // Delete this event?
  54  |         this.modalDescription = this.confirmationDialog.getByText('This will permanently delete the event and all associated bookings. This cannot be undone.', { exact: true });
  55  |         this.confirmDeleteButton = this.confirmationDialog.getByRole('button', { name: /Delete event/i });
  56  |         this.cancelDeleteButton = this.confirmationDialog.getByRole('button', { name: /Cancel/i });
  57  | 
  58  |         // Alert messages
  59  |         this.eventCreatedMessage = this.page.getByText('Event created!', { exact: true });
  60  |         this.eventUpdatedMessage = this.page.getByText('Event updated!', { exact: true });
  61  |         this.eventDeletedMessage = this.page.getByText('Event deleted', { exact: true });
  62  |     }
  63  | 
  64  |     // Methods for interacting with the Admin Manage Events page
  65  | 
  66  |     // ==================== Actions =======================
  67  | 
  68  |     async goToAdminManageEventsPage() {
  69  |         //await this.header.goToAdmin();
  70  |         await this.header.goToAdminManageEvents();
  71  |     }
  72  | 
  73  |     async open() {
  74  |         await this.goToAdminManageEventsPage();
  75  |         await this.expectEventPageLoaded();
  76  |     }
  77  | 
  78  |     async createEventAndVerify(event) {
  79  |         await this.eventForm.createEvent(event);
  80  |         const createEventResponse = this.page.waitForResponse(
  81  |             (response) =>
  82  |                 response.url().endsWith('/api/events') &&
  83  |                 response.request().method() === 'POST'
  84  |         );
  85  |         await this.eventForm.addEventButtonClick();
  86  |         const response = await createEventResponse;
  87  |         const { data: createdEvent } = await response.json();
  88  | 
  89  |         if (createdEvent?.id === undefined || createdEvent?.id === null) {
  90  |             throw new Error('Event creation response did not include an event ID');
  91  |         }
  92  | 
  93  |         event.id = createdEvent.id;
  94  |         await expect(this.eventCreatedMessage).toBeVisible();
  95  |         await expect(this.eventTableRows.filter({ hasText: event.title })).toBeVisible();
  96  |         await expect(this.eventTotalCount).toContainText(/\d+ total/);
  97  |         await this.eventForm.expectEventImageDisplayed(event.title, event.imageUrl);
  98  |         await this.open();
  99  |     }
  100 | 
  101 |     async getEventCard(title) {
  102 |         return this.page
  103 |             .locator('[data-testid="event-card"]')
  104 |             .filter({ hasText: title });
  105 |     }
  106 | 
  107 |     async openEventDetails(event) {
  108 |         await this.page.goto('/events');
  109 |         await this.eventDetailsPage.openFromEventCard(event);
  110 |     }
  111 | 
  112 | 
  113 | 
  114 |     // Update methods for editing and verifying event details
  115 | 
  116 |     // Edit methods for updating events
  117 |     async editEvent(title) {
  118 |         const row = this.eventRow(title);
  119 |         await expect(row).toBeVisible();
  120 |         await row.getByTestId('edit-event-btn').click();
  121 |     }
  122 | 
  123 |     async updateEvent(event) {
  124 |         await this.eventForm.createEvent(event);
  125 |         await this.eventForm.updateEventButton.click();
  126 |         await expect(this.eventUpdatedMessage).toBeVisible();
  127 |     }
  128 | 
  129 |     // Delete methods for removing events
  130 | 
  131 |     // Click delete button in the event row
  132 |     async deleteEvent(title) {
  133 |         const row = this.eventRow(title);
  134 |         await expect(row).toBeVisible();
  135 |         await row.getByTestId('delete-event-btn').click();
  136 |     }
  137 | 
  138 |     // Click confirm delete button
  139 |     async confirmDelete() {
  140 |         await this.confirmDeleteButton.click();
  141 |         await expect(this.confirmationDialog).toBeHidden();
  142 |     }
  143 | 
  144 |     // ==================== Assertions ====================
  145 | 
  146 |     async expectEventPageLoaded() {
> 147 |         await expect(this.pageHeader).toBeVisible();
      |                                       ^ Error: expect(locator).toBeVisible() failed
  148 |         await expect(this.eventLimitText).toBeVisible();
  149 |     }
  150 | 
  151 |     async expectEventDetails(event) {
  152 |         await this.eventDetailsPage.expectEventDetails(event);
  153 |     }
  154 | 
  155 |     // assertions for event updates in the event table
  156 |     async expectEventUpdated(event) {
  157 |         const row = this.eventRow(event.title);
  158 |         const formattedDate = new Date(event.dateTime).toLocaleDateString('en-GB', {
  159 |             day: '2-digit',
  160 |             month: 'short',
  161 |             year: 'numeric',
  162 |         });
  163 |         const formattedPrice = Number(event.price).toLocaleString('en-US');
  164 | 
  165 |         await expect(row).toBeVisible();
  166 |         await expect(row).toContainText(event.title);
  167 |         await expect(row).toContainText(formattedDate);
  168 |         await expect(row).toContainText(formattedPrice);
  169 |         await expect(row).toContainText(event.totalSeats);
  170 |     }
  171 | 
  172 |     async expectEventUpdatedMessage(title) {
  173 |         const eventCard = await this.getEventCard(title);
  174 |         await expect(eventCard).toBeVisible();
  175 |         await expect(this.eventUpdatedMessage).toBeVisible();
  176 |     }
  177 | 
  178 |     async expectEventDeletedMessage() {
  179 |         await expect(this.eventDeletedMessage).toBeVisible();
  180 |         await expect(this.eventDeletedMessage).toHaveText('Event deleted');
  181 |     }
  182 | 
  183 |     // Assertion for event deletion, not displayed in the event table
  184 |     async expectEventDeleted(eventTitle) {
  185 |         const eventRow = this.eventRow(eventTitle);
  186 |         await expect(eventRow).not.toBeVisible();
  187 |         await expect(this.eventRow(eventTitle)).toHaveCount(0);
  188 |     }
  189 | 
  190 | 
  191 |     async verifyTableHeaders() {
  192 |         const expectedHeaders = [
  193 |             'TITLE',
  194 |             'CATEGORY',
  195 |             'CITY',
  196 |             'DATE',
  197 |             'PRICE',
  198 |             'SEATS',
  199 |             'ACTIONS',
  200 |         ];
  201 | 
  202 |         await expect(this.eventTableHeaders).toHaveText(expectedHeaders);
  203 |     }
  204 | 
  205 | }
  206 | module.exports = { AdminManageEventsPage };
  207 | 
```