// This component represents the Footer section of the EventHub application.
// It provides methods to interact with various elements in the Footer section.

class Footer {
    constructor(page) {
        this.page = page;

        // ================== Locators =========================

        this.footerContainer = page.locator("//footer[@class='bg-gray-900 text-gray-400 mt-auto']");

        // Grid First Column
        this.gridFirstColumn = this.footerContainer.locator('> div').first();
        this.gridFirstColumnHeading = this.gridFirstColumn.getByRole('heading', { name: /Rahul Shetty Academy/i });
        this.gridFirstColumnParagraph = this.gridFirstColumn.locator("//p[@class='text-xs leading-relaxed']");

        // Grid Second Column
        this.gridSecondColumn = this.footerContainer.locator('> div').nth(1);
        this.gridSecondColumnHeading = this.gridSecondColumn.getByRole('heading', { name: /Popular Courses/i });
        this.seleniumWebDriverWithJavaLink = this.gridSecondColumn.getByRole('link', { name: /Selenium WebDriver with Java/i });
        this.playwrightWithJavaScriptLink = this.gridSecondColumn.getByRole('link', { name: /Playwright with JavaScript/i });
        this.restAssuredApiTestingLink = this.gridSecondColumn.getByRole('link', { name: /RestAssured API Testing/i });
        this.cypressEndToEndTestingLink = this.gridSecondColumn.getByRole('link', { name: /Cypress End-to-End Testing/i });
        this.appiumMobileTestingLink = this.gridSecondColumn.getByRole('link', { name: /Appium Mobile Testing/i });

        // Grid Third Column
        this.gridThirdColumn = this.footerContainer.locator('> div').nth(2);
        this.gridThirdColumnHeading = this.gridThirdColumn.getByRole('heading', { name: /QA Job Hiring Platform/i });
        this.gridThirdColumnParagraph = this.gridThirdColumn.getByText('Get hired faster — take skill assessments trusted by top QA employers worldwide.');
        this.techSmartHireLinkInThirdColumn = this.gridThirdColumn.getByRole('link', { name: /techsmarthire\.com →/i });

        // Grid Fourth Column
        this.gridFourthColumn = this.footerContainer.locator('> div').nth(3);
        this.gridFourthColumnHeading = this.gridFourthColumn.getByRole('heading', { name: /EventHub Practice App/i });
        this.browseEventsLinkInFourthColumn = this.gridFourthColumn.getByRole('link', { name: /Browse Events/i });
        this.myBookingsLinkInFourthColumn = this.gridFourthColumn.locator('a').filter({ hasText: 'My Bookings' }).last();
        this.manageEventsLinkInFourthColumn = this.gridFourthColumn.getByRole('link', { name: /Manage Events/i });
        this.apiDocumentationLinkInFourthColumn = this.gridFourthColumn.getByRole('link', { name: /API Documentation/i });

        // Footer Bottom Section
        this.allRightsReservedText = this.footerContainer.getByText('© 2026 Rahul Shetty Academy. All rights reserved.', { exact: true });
        this.rahulShettyAcademyLink = this.footerContainer.getByRole('link', { name: /rahulshettyacademy\.com →/i });
        this.techSmartHireLink = this.footerContainer.getByRole('link', { name: /techsmarthire\.com →/i });

        // ================== Actions ==========================




        // ==================== Assertions ====================



    }

}
module.exports = { Footer };