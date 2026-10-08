// This class represents the landing page or Home page of the EventHub application.
// It provides methods to interact with various elements on the Home Page.

class HomePage {
    constructor(page) {
        this.page = page;

        // ================== Locators =========================

        this.homeHeading = page.getByRole('heading', { name: /Featured Events/i });
        this.homeSubHeading = page.getByText('Hand-picked upcoming events just for you');

        // Page header
        this.pageHeader = page.getByRole('heading', { name: /Welcome to EventHub/i });
        this.pageDescription = page.getByRole('heading', { name: /Discover & BookAmazing Events/i });

        // Lower part section
        this.readyToExperienceHeading = page.getByRole('heading', { name: /Ready to experience something new\?/i });
        this.browseEventsText = page.getByText('Browse thousands of events across India. Book tickets in seconds.');
        this.exploreAllEventsButton = page.getByRole('button', { name: /Explore All Events/i });

    }

    // ==================== Actions =======================


    // ==================== Assertions ====================

    async expectHomeHeadingToBeVisible() {
        await expect(this.homeHeading).toBeVisible();
        await expect(this.homeHeading).toHaveText(/Featured Events/i);
        await expect(this.homeSubHeading).toBeVisible();
        await expect(this.homeSubHeading).toHaveText('Hand-picked upcoming events just for you');
    }

    async expectHomeSubHeadingToBeVisible() {
        await expect(this.homeSubHeading).toBeVisible();
    }

    async expectPageHeaderToBeVisible() {
        await expect(this.pageHeader).toBeVisible();
    }

    async expectPageDescriptionToBeVisible() {
        await expect(this.pageDescription).toBeVisible();
    }

    async expectReadyToExperienceHeadingToBeVisible() {
        await expect(this.readyToExperienceHeading).toBeVisible();
    }

    async expectBrowseEventsTextToBeVisible() {
        await expect(this.browseEventsText).toBeVisible();
    }

    async expectExploreAllEventsButtonToBeVisible() {
        await expect(this.exploreAllEventsButton).toBeVisible();
    }


}

module.exports = { HomePage };