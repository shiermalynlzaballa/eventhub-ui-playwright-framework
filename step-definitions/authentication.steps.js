const { Given, When, Then } = require('@cucumber/cucumber');
const credentials = require('../utils/credentials');

Given('the user is on the EventHub login page', async function () {
    await this.loginPage.navigate();
});

When('the user logs in with valid administrator credentials', async function () {
    await this.loginPage.login(
        credentials.users.admin.email,
        credentials.users.admin.password
    );

});

Then('the user should be redirected to the home page', async function () {
    await this.loginPage.expectLoginSuccess(credentials.users.admin.email);

});
