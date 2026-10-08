# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: events\events.crud.spec.js >> Events - CRUD Operations >> Admin can complete full event lifecycle @regression @crud @events
- Location: tests\events\events.crud.spec.js:57:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByRole('table').locator('tbody tr').filter({ hasText: 'Playwright Event 20261007-134105707 Updated' })
Expected substring: "05 Jan 2027"
Received string:    "Playwright Event 20261007-134105707 UpdatedConcertPasay City5 Jan 2027$1,50016550/18550EditDelete"
Timeout: 5000ms

Call log:
  - Expect "toContainText" getByRole('table').locator('tbody tr').filter({ hasText: 'Playwright Event 20261007-134105707 Updated' }) with timeout 5000ms
  - waiting for getByRole('table').locator('tbody tr').filter({ hasText: 'Playwright Event 20261007-134105707 Updated' })
    14 × locator resolved to <tr id="event-table-row" data-testid="event-table-row" class="hover:bg-gray-50/70 transition-colors">…</tr>
       - unexpected value "Playwright Event 20261007-134105707 UpdatedConcertPasay City5 Jan 2027$1,50016550/18550EditDelete"

```

```yaml
- row "Playwright Event 20261007-134105707 Updated Concert Pasay City 5 Jan 2027 $1,500 16550/18550 Edit Delete":
  - cell "Playwright Event 20261007-134105707 Updated"
  - cell "Concert"
  - cell "Pasay City"
  - cell "5 Jan 2027"
  - cell "$1,500"
  - cell "16550/18550"
  - cell "Edit Delete":
    - button "Edit"
    - button "Delete"
```

# Test source

```ts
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
> 167 |         await expect(row).toContainText(formattedDate);
      |                           ^ Error: expect(locator).toContainText(expected) failed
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