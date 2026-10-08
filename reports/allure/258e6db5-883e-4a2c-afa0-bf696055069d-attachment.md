# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api_docs\api-docs.spec.js >> API Docs - Page content >> Expands an endpoint to show its details
- Location: tests\api_docs\api-docs.spec.js:141:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.swagger-ui .info .title')
Expected substring: "EventHub API"
Timeout: 20000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" locator('.swagger-ui .info .title') with timeout 20000ms
  - waiting for locator('.swagger-ui .info .title')

```

```yaml
- img
```

# Test source

```ts
  1  | // Page object model for the API Docs (Swagger UI) page.
  2  | 
  3  | const { expect } = require('@playwright/test');
  4  | const { apiDocsURL } = require('../../config/environments').eventhub;
  5  | 
  6  | class ApiDocsPage {
  7  |     constructor(page) {
  8  |         this.page = page;
  9  |         this.apiDocsURL = apiDocsURL;
  10 | 
  11 |         // ================== Locators =========================
  12 |         this.title = page.locator('.swagger-ui .info .title');
  13 |         this.description = page.locator('.swagger-ui .info .description');
  14 |         this.servers = page.locator('.swagger-ui .servers');
  15 |         this.authorizeButton = page.getByRole('button', { name: /Authorize/i });
  16 |         this.tagSections = page.locator('.swagger-ui .opblock-tag-section');
  17 |         this.operations = page.locator('.swagger-ui .opblock');
  18 |     }
  19 | 
  20 |     // ==================== Actions =======================
  21 | 
  22 |     async navigate() {
  23 |         await this.page.goto(this.apiDocsURL);
  24 |     }
  25 | 
  26 |     async getTitle() {
  27 |         return this.page.title();
  28 |     }
  29 | 
  30 |     tagSection(name) {
  31 |         return this.page.locator('.swagger-ui .opblock-tag-section').filter({
  32 |             has: this.page.locator(`h3[data-tag="${name}"]`),
  33 |         });
  34 |     }
  35 | 
  36 |     operation(method, path) {
  37 |         return this.operations
  38 |             .filter({ has: this.page.locator('.opblock-summary-method', { hasText: method }) })
  39 |             .filter({ has: this.page.locator('.opblock-summary-path', { hasText: path }) });
  40 |     }
  41 | 
  42 |     async expandOperation(method, path) {
  43 |         const op = this.operation(method, path);
  44 |         await op.locator('.opblock-summary-control').click();
  45 |         return op;
  46 |     }
  47 | 
  48 |     // ==================== Assertions ====================
  49 | 
  50 |     async expectLoaded() {
  51 |         await expect(this.page).toHaveURL(/\/api\/docs/);
  52 |         await expect(this.page).toHaveTitle(/EventHub API Docs/i);
  53 |         // Swagger UI assets load slowly from the external host
> 54 |         await expect(this.title).toContainText('EventHub API', { timeout: 20000 });
     |                                  ^ Error: expect(locator).toContainText(expected) failed
  55 |     }
  56 | 
  57 |     async expectOperationVisible(method, path) {
  58 |         await expect(this.operation(method, path).first()).toBeVisible();
  59 |     }
  60 | }
  61 | 
  62 | module.exports = { ApiDocsPage };
  63 | 
```