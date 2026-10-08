// This component represents the Header navigation section of the EventHub application.
// It provides methods to interact with various elements within the Header.

const { expect } = require('@playwright/test');

class Header {
    constructor(page) {
        this.page = page;

        // ================== Locators =========================

        this.navBarHeader = page.getByRole('navigation');

        this.headerTitle = this.navBarHeader.getByText('EventHub', { exact: true });
        this.headerLink = this.navBarHeader.getByRole('link', { name: 'EventHub' });

        this.navHome = this.navBarHeader.getByTestId('nav-home');

        this.navEvents = this.navBarHeader.getByTestId('nav-events');

        this.navMyBookings = this.navBarHeader.getByTestId('nav-bookings');

        this.apiDocsLink = this.navBarHeader.getByRole('link', { name: /API Docs/i });

        // Admin
        this.adminButton = this.navBarHeader.getByRole('button', { name: /Admin/i });
        this.adminManageEventsButton = this.navBarHeader.getByRole('link', { name: 'Manage Events' }).first();
        this.adminManageBookingsButton = this.navBarHeader.getByRole('link', { name: 'Manage Bookings' }).last();

        this.userEmailDisplay = this.navBarHeader.getByTestId('user-email-display');

        this.logoutButton = this.navBarHeader.getByTestId('logout-btn');
    }

    // ==================== Actions =======================

    async goToHome() {
        await this.navHome.click();
    }

    async goToEvents() {
        await this.navEvents.click();
    }

    async goToMyBookings() {
        await this.navMyBookings.click();
    }

    async goToApiDocs() {
        await this.apiDocsLink.click();
    }

    async goToAdmin() {
        await this.adminButton.click();
    }

    async goToAdminManageEvents() {
        await this.adminButton.click();
        await this.adminManageEventsButton.click();
    }

    async goToAdminManageBookings() {
        await this.adminButton.click();
        await this.adminManageBookingsButton.click();
    }

    async logout() {
        await this.logoutButton.click();
    }

    // ==================== Assertions ====================

    async expectHeaderTitleToBeVisible() {
        await expect(this.headerTitle).toBeVisible();
        await expect(this.headerTitle).toHaveText(/EventHub/i);
    }

    async expectUserEmailToBe(email) {
        await expect(this.userEmailDisplay).toHaveText(email);
    }

    async expectNavHomeToBeVisible() {
        await expect(this.navHome).toBeVisible();
    }

    async expectNavEventsToBeVisible() {
        await expect(this.navEvents).toBeVisible();
    }

    async expectNavMyBookingsToBeVisible() {
        await expect(this.navMyBookings).toBeVisible();
    }

    async expectApiDocsLinkToBeVisible() {
        await expect(this.apiDocsLink).toBeVisible();
    }

    async expectAdminButtonToBeVisible() {
        await expect(this.adminButton).toBeVisible();
    }

    async expectLogoutButtonToBeVisible() {
        await expect(this.logoutButton).toBeVisible();
    }
}

module.exports = { Header };