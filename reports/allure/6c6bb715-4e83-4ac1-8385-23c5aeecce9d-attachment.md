# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: events\events.crud.spec.js >> Events - CRUD Operations >> Admin can verify created event details
- Location: tests\events\events.crud.spec.js:22:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForResponse: Target page, context or browser has been closed
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e4]:
      - link "EventHub" [ref=e5] [cursor=pointer]:
        - /url: /
      - generic [ref=e10]:
        - link "Home" [ref=e11] [cursor=pointer]:
          - /url: /
        - link "Events" [ref=e12] [cursor=pointer]:
          - /url: /events
        - link "My Bookings" [ref=e13] [cursor=pointer]:
          - /url: /bookings
        - link "API Docs" [ref=e14] [cursor=pointer]:
          - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
        - button "Admin" [ref=e16] [cursor=pointer]
        - generic [ref=e19]:
          - generic "testqa26sz@nomail.com" [ref=e20]
          - button "Logout" [ref=e21] [cursor=pointer]
  - main [ref=e22]:
    - generic [ref=e23]:
      - generic [ref=e25]:
        - heading "+ New Event" [level=2] [ref=e26]
        - generic [ref=e27]:
          - text: You can add up to
          - strong [ref=e30]: 6 events
          - text: . Once the limit is reached, your oldest event is automatically replaced when you add a new one.
        - generic [ref=e31]:
          - generic [ref=e32]:
            - generic [ref=e33]:
              - generic [ref=e34]: Title*
              - textbox "Title*" [ref=e35]:
                - /placeholder: Event title
                - text: Playwright Event 20261007-134121749
            - generic [ref=e36]:
              - generic [ref=e37]: Description
              - textbox "Describe the event…" [ref=e38]: Event created using Playwright UI automation
            - generic [ref=e39]:
              - generic [ref=e40]: Category*
              - combobox "Category*" [ref=e41] [cursor=pointer]:
                - option "Conference"
                - option "Concert" [selected]
                - option "Sports"
                - option "Workshop"
                - option "Festival"
            - generic [ref=e42]:
              - generic [ref=e43]: City*
              - textbox "City*" [ref=e44]:
                - /placeholder: e.g. Bangalore
                - text: Pasay City
            - generic [ref=e45]:
              - generic [ref=e46]: Venue*
              - textbox "Venue*" [ref=e47]:
                - /placeholder: Venue name & address
                - text: SM MOA Concert Grounds
            - generic [ref=e48]:
              - generic [ref=e49]: Event Date & Time*
              - textbox "Event Date & Time*" [ref=e50]: 2026-11-06T13:41
            - generic [ref=e51]:
              - generic [ref=e52]: Price ($)*
              - spinbutton "Price ($)*" [ref=e53]: "1200"
            - generic [ref=e54]:
              - generic [ref=e55]: Total Seats*
              - spinbutton "Total Seats*" [ref=e56]: "16550"
            - generic [ref=e57]:
              - generic [ref=e58]: Image URL (optional)
              - textbox "Image URL (optional)" [ref=e59]:
                - /placeholder: https://…
                - text: https://images.unsplash.com/photo-1506157786151-b8491531f063?w=800
          - button "+ Add Event" [disabled] [ref=e61]
      - generic [ref=e66]:
        - generic [ref=e67]:
          - heading "All Events" [level=2] [ref=e68]
          - generic [ref=e69]: 4 total
        - table [ref=e71]:
          - rowgroup [ref=e72]:
            - row [ref=e73]:
              - columnheader "Title" [ref=e74]
              - columnheader "Category" [ref=e75]
              - columnheader "City" [ref=e76]
              - columnheader "Date" [ref=e77]
              - columnheader "Price" [ref=e78]
              - columnheader "Seats" [ref=e79]
              - columnheader "Actions" [ref=e80]
          - rowgroup [ref=e81]:
            - row [ref=e82]:
              - cell "Dilli Diwali Mela Featured" [ref=e83]:
                - text: Dilli Diwali Mela
                - generic [ref=e84]: Featured
              - cell "Festival" [ref=e85]
              - cell "Delhi" [ref=e87]
              - cell "21 Oct 2026" [ref=e88]
              - cell "$300" [ref=e89]
              - cell "6032/10000" [ref=e90]
              - cell "Read-only" [ref=e92]
            - row [ref=e93]:
              - cell "Hollywood Monsoon Night — Los Angeles Featured" [ref=e94]:
                - text: Hollywood Monsoon Night — Los Angeles
                - generic [ref=e95]: Featured
              - cell "Concert" [ref=e96]
              - cell "Los Angeles" [ref=e98]
              - cell "12 Jul 2026" [ref=e99]
              - cell "$2,500" [ref=e100]
              - cell "2862/3000" [ref=e101]
              - cell "Read-only" [ref=e103]
            - row [ref=e104]:
              - cell "World Tech Summit Featured" [ref=e105]:
                - text: World Tech Summit
                - generic [ref=e106]: Featured
              - cell "Conference" [ref=e107]
              - cell "Hyderabad" [ref=e109]
              - cell "18 Apr 2026" [ref=e110]
              - cell "$1,500" [ref=e111]
              - cell "9/500" [ref=e112]
              - cell "Read-only" [ref=e114]
            - row [ref=e115]:
              - cell "Playwright Event 20260917-090420383" [ref=e116]
              - cell "Concert" [ref=e117]
              - cell "Pasay City" [ref=e119]
              - cell "17 Oct 2026" [ref=e120]
              - cell "$1,200" [ref=e121]
              - cell "16550/16550" [ref=e122]
              - cell [ref=e124]:
                - generic [ref=e125]:
                  - button "Edit" [ref=e126] [cursor=pointer]
                  - button "Delete" [ref=e127] [cursor=pointer]
  - contentinfo [ref=e128]:
    - generic [ref=e129]:
      - generic [ref=e130]:
        - generic [ref=e131]:
          - heading "Rahul Shetty Academy" [level=3] [ref=e132]
          - paragraph [ref=e133]: India's leading QA automation training academy — empowering engineers to build real-world testing skills.
        - generic [ref=e134]:
          - heading "Popular Courses" [level=3] [ref=e135]
          - list [ref=e136]:
            - listitem [ref=e137]:
              - link "Selenium WebDriver with Java" [ref=e138] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e139]:
              - link "Playwright with JavaScript" [ref=e140] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e141]:
              - link "RestAssured API Testing" [ref=e142] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e143]:
              - link "Cypress End-to-End Testing" [ref=e144] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
            - listitem [ref=e145]:
              - link "Appium Mobile Testing" [ref=e146] [cursor=pointer]:
                - /url: https://rahulshettyacademy.com
        - generic [ref=e147]:
          - heading "QA Job Hiring Platform" [level=3] [ref=e148]
          - paragraph [ref=e149]: Get hired faster — take skill assessments trusted by top QA employers worldwide.
          - link "techsmarthire.com →" [ref=e150] [cursor=pointer]:
            - /url: https://techsmarthire.com
        - generic [ref=e151]:
          - heading "EventHub Practice App" [level=3] [ref=e152]
          - list [ref=e153]:
            - listitem [ref=e154]:
              - link "Browse Events" [ref=e155] [cursor=pointer]:
                - /url: /events
            - listitem [ref=e156]:
              - link "My Bookings" [ref=e157] [cursor=pointer]:
                - /url: /bookings
            - listitem [ref=e158]:
              - link "Manage Events" [ref=e159] [cursor=pointer]:
                - /url: /admin/events
            - listitem [ref=e160]:
              - link "API Documentation" [ref=e161] [cursor=pointer]:
                - /url: https://api.eventhub.rahulshettyacademy.com/api/docs
      - generic [ref=e162]:
        - paragraph [ref=e163]: © 2026 Rahul Shetty Academy. All rights reserved.
        - generic [ref=e164]:
          - link "rahulshettyacademy.com →" [ref=e165] [cursor=pointer]:
            - /url: https://rahulshettyacademy.com
          - link "techsmarthire.com →" [ref=e166] [cursor=pointer]:
            - /url: https://techsmarthire.com
  - alert [ref=e167]
```

# Test source

```ts
  1   | // pages/Events/AdminManageEventsPage.js
  2   | // This class represents the Admin Manage Events page and provides methods to interact with it.
  3   | 
  4   | const { expect } = require('@playwright/test');
  5   | const { Header } = require('../../components/Header');
  6   | const { EventForm } = require('../../components/EventForm');
  7   | const { EventDetailsPage } = require('../events/EventDetailsPage');
  8   | 
  9   | class AdminManageEventsPage {
  10  |     constructor(page) {
  11  |         this.page = page;
  12  |         this.header = new Header(page);
  13  |         this.eventForm = new EventForm(page);
  14  |         this.eventDetailsPage = new EventDetailsPage(page);
  15  | 
  16  |         // ================== Locators =========================
  17  | 
  18  |         // Page header
  19  |         this.pageHeader = page.getByRole('heading', { name: /\+ New Event/i });
  20  |         this.eventLimitText = page.getByText('You can add up to 6 events. Once the limit is reached, your oldest event is automatically replaced when you add a new one.');
  21  | 
  22  | 
  23  |         // All Events Header
  24  |         this.allEventsHeader = page.getByRole('heading', { name: /All Events/i });
  25  | 
  26  |         // Event Total Count
  27  |         this.eventTotalCount = page.locator(".text-sm.text-gray-400");
  28  | 
  29  |         // Event Table
  30  |         this.eventTable = this.page.getByRole('table');
  31  |         this.eventTableHeaders = this.eventTable.locator('thead th');
  32  |         this.eventTableRows = this.eventTable.locator('tbody tr');
  33  | 
  34  |         this.eventTableRow = page.getByTestId('event-table-row');
  35  |         this.eventColumns = this.eventTableRow.locator('td');
  36  | 
  37  |         this.eventRow = (title) => {
  38  |             return this.eventTableRows.filter({ hasText: title });
  39  |         }
  40  | 
  41  |         // Edit Button
  42  |         this.editButton = this.eventTable.getByTestId('edit-event-btn');
  43  | 
  44  |         // Delete Button
  45  |         this.deleteButton = this.eventTable.getByTestId('delete-event-btn');
  46  | 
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
> 80  |         const createEventResponse = this.page.waitForResponse(
      |                                               ^ Error: page.waitForResponse: Target page, context or browser has been closed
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
  147 |         await expect(this.pageHeader).toBeVisible();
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
```