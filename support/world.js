const { setWorldConstructor } = require('@cucumber/cucumber');

class CustomWorld {
    constructor() {
        this.browser = null;
        this.context = null;
        this.page = null;

        this.loginPage = null;
        this.homePage = null;
        this.eventPage = null;
        this.eventFormPage = null;
    }
}

setWorldConstructor(CustomWorld);