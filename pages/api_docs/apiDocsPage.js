// Page object model for the API Docs (Swagger UI) page.

const { expect } = require('@playwright/test');
const { apiDocsURL } = require('../../config/environments').eventhub;

class ApiDocsPage {
    constructor(page) {
        this.page = page;
        this.apiDocsURL = apiDocsURL;

        // ================== Locators =========================
        this.title = page.locator('.swagger-ui .info .title');
        this.description = page.locator('.swagger-ui .info .description');
        this.servers = page.locator('.swagger-ui .servers');
        this.authorizeButton = page.getByRole('button', { name: /Authorize/i });
        this.tagSections = page.locator('.swagger-ui .opblock-tag-section');
        this.operations = page.locator('.swagger-ui .opblock');
    }

    // ==================== Actions =======================

    async navigate() {
        await this.page.goto(this.apiDocsURL);
    }

    async getTitle() {
        return this.page.title();
    }

    tagSection(name) {
        return this.page.locator('.swagger-ui .opblock-tag-section').filter({
            has: this.page.locator(`h3[data-tag="${name}"]`),
        });
    }

    operation(method, path) {
        return this.operations
            .filter({ has: this.page.locator('.opblock-summary-method', { hasText: method }) })
            .filter({ has: this.page.locator('.opblock-summary-path', { hasText: path }) });
    }

    async expandOperation(method, path) {
        const op = this.operation(method, path);
        await op.locator('.opblock-summary-control').click();
        return op;
    }

    // The docs host intermittently stalls on first load; reload until Swagger UI renders.
    async waitUntilRendered(attempts = 3) {
        for (let i = 1; i <= attempts; i++) {
            try {
                await expect(this.title).toContainText('EventHub API', { timeout: 5000 });
                return;
            } catch (error) {
                if (i === attempts) throw error;
                await this.page.reload({ waitUntil: 'commit', timeout: 15000 });
            }
        }
    }

    // ==================== Assertions ====================

    async expectLoaded() {
        await expect(this.page).toHaveURL(/\/api\/docs/);
        await expect(this.page).toHaveTitle(/EventHub API Docs/i);
        await this.waitUntilRendered();
    }

    async expectOperationVisible(method, path) {
        await expect(this.operation(method, path).first()).toBeVisible();
    }
}

module.exports = { ApiDocsPage };
