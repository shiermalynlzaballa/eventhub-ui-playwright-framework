const playwright = require('@playwright/test');
const { Before, After, AfterStep, Status } = require('@cucumber/cucumber');
const { generateLocalTimestamp } = require('../utils/data-generator');

Before(async function () {
    // This hook will be executed before all scenarios
    this.browser = await playwright.chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.pageManager = new PageManager(this.page);
});

AfterStep(async function ({ result }) {
    // This hook will be executed after each step, and will take a screenshot if the step fails
    if (result.status === Status.FAILED && this.page) {
        const buffer = await this.page.screenshot({
            path: `screenshots/failed-steps/pwFailure-${generateLocalTimestamp()}.png`
        });
        this.attach(buffer, 'image/png');
        console.log("Screenshot logged");
    }
});

After(async function () {
    // This hook will be executed after all scenarios
    if (this.page) {
        await this.page.close();
    }

    if (this.context) {
        await this.context.close();
    }

    if (this.browser) {
        await this.browser.close();
    }
});
