const { test: setup } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const credentials = require('../utils/credentials');
const fs = require('fs');
const path = require('path');

const authFile = path.resolve(__dirname, '.auth/admin1.json');

setup('Authenticate as admin', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await fs.promises.mkdir(path.dirname(authFile), { recursive: true });
    await loginPage.goToPage();

    await loginPage.loginAsAdmin1();

    await loginPage.expectLoginSuccess(credentials.admin1.email);

    await page.context().storageState({
        path: authFile
    });
});
