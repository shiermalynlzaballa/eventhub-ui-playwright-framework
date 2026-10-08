// API Docs menu in the navigation bar: visibility, navigation after login, and the
// content of the documentation page (Swagger UI) it opens.

const base = require('../../fixtures/authFixture');
const { expect } = base;
const { Header } = require('../../components/Header');
const { ApiDocsPage } = require('../../pages/api_docs/apiDocsPage');
const { apiDocsURL, baseURL } = require('../../config/environments').eventhub;

const test = base.test.extend({
    // Docs tab opened through the navigation menu by a logged-in user
    apiDocsPage: async ({ authenticatedPage }, use) => {
        await authenticatedPage.goto('/events');
        const docsTab = await openApiDocsFromMenu(authenticatedPage);
        const apiDocsPage = new ApiDocsPage(docsTab);
        await apiDocsPage.expectLoaded();
        await use(apiDocsPage);
    },
});

// The menu link opens the docs in a new tab
async function openApiDocsFromMenu(page) {
    const header = new Header(page);
    const [docsTab] = await Promise.all([
        page.waitForEvent('popup'),
        header.goToApiDocs(),
    ]);
    return docsTab;
}

test.describe('API Docs - Navigation menu', () => {

    test('API Docs link is visible in the navigation bar after login @smoke', async ({ authenticatedPage }) => {
        await authenticatedPage.goto('/events');
        const header = new Header(authenticatedPage);

        await header.expectApiDocsLinkToBeVisible();
        await expect(header.apiDocsLink).toHaveText(/API Docs/i);
    });

    test('API Docs link points to the API documentation in a new tab', async ({ authenticatedPage }) => {
        await authenticatedPage.goto('/events');
        const header = new Header(authenticatedPage);

        await expect(header.apiDocsLink).toHaveAttribute('href', apiDocsURL);
        await expect(header.apiDocsLink).toHaveAttribute('target', '_blank');
    });

    test('API Docs link is visible on other pages after login', async ({ authenticatedPage }) => {
        const header = new Header(authenticatedPage);

        for (const path of ['/', '/events', '/bookings']) {
            await authenticatedPage.goto(path);
            await header.expectApiDocsLinkToBeVisible();
        }
    });

    test('Selecting API Docs opens the documentation in a new tab @smoke', async ({ authenticatedPage }) => {
        await authenticatedPage.goto('/events');

        const docsTab = await openApiDocsFromMenu(authenticatedPage);
        const apiDocsPage = new ApiDocsPage(docsTab);

        await apiDocsPage.expectLoaded();
        await expect(docsTab).toHaveURL(/api\.eventhub\.rahulshettyacademy\.com\/api\/docs/);

        // Verify the title of the API Docs tab
        await expect(docsTab).toHaveTitle(/EventHub API Docs/i);
    });

    test('Original tab stays on the current page when API Docs is selected', async ({ authenticatedPage }) => {
        await authenticatedPage.goto('/events');

        await openApiDocsFromMenu(authenticatedPage);

        await expect(authenticatedPage).toHaveURL(/\/events/);
        await new Header(authenticatedPage).expectApiDocsLinkToBeVisible();
    });

    test('API Docs link is not visible when the user is not logged in', async ({ page }) => {
        await page.goto(baseURL + '/login');
        const header = new Header(page);

        await expect(header.apiDocsLink).toHaveCount(0);
    });

});

test.describe('API Docs - Page content', () => {

    test('Displays API title, version and description', async ({ apiDocsPage }) => {
        const docsTab = apiDocsPage.page;

        await expect(apiDocsPage.title).toContainText('1.0.0');
        await expect(docsTab.getByText('OAS 3.0')).toBeVisible();
        await expect(apiDocsPage.description).toContainText(/REST API for the EventHub ticket booking platform/i);
    });

    test('Displays the production and development servers', async ({ apiDocsPage }) => {

        await expect(apiDocsPage.servers).toContainText('https://api.eventhub.rahulshettyacademy.com/api');
        await expect(apiDocsPage.servers).toContainText(/Production server/i);
        await expect(apiDocsPage.servers).toContainText(/Development server/i);
    });

    test('Displays the Authorize button', async ({ apiDocsPage }) => {
        await expect(apiDocsPage.authorizeButton).toBeVisible();
    });

    test('Displays all API tag sections', async ({ apiDocsPage }) => {

        for (const tag of ['Auth', 'Events', 'Bookings', 'Health']) {
            await expect(apiDocsPage.tagSection(tag)).toBeVisible();
        }
    });

    test('Lists the documented endpoints', async ({ apiDocsPage }) => {
        const endpoints = [
            ['POST', '/auth/register'],
            ['POST', '/auth/login'],
            ['GET', '/auth/me'],
            ['GET', '/events'],
            ['POST', '/events'],
            ['GET', '/events/{id}'],
            ['PUT', '/events/{id}'],
            ['DELETE', '/events/{id}'],
            ['GET', '/bookings'],
            ['POST', '/bookings'],
            ['GET', '/bookings/ref/{ref}'],
            ['GET', '/bookings/{id}'],
            ['DELETE', '/bookings/{id}'],
            ['GET', '/health'],
            ['GET', '/config'],
        ];

        for (const [method, path] of endpoints) {
            await apiDocsPage.expectOperationVisible(method, path);
        }
    });

    test('Expands an endpoint to show its details', async ({ apiDocsPage }) => {

        const op = await apiDocsPage.expandOperation('GET', '/health');

        await expect(op.getByRole('button', { name: /Try it out/i })).toBeVisible();
        await expect(op.getByText('Responses', { exact: true }).first()).toBeVisible();
    });

    test('Opens the Authorize dialog', async ({ apiDocsPage }) => {
        const docsTab = apiDocsPage.page;

        await apiDocsPage.authorizeButton.click();

        await expect(docsTab.locator('.modal-ux')).toBeVisible();
        await expect(docsTab.locator('.modal-ux')).toContainText(/Available authorizations/i);
    });

});
