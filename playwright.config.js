// @ts-check

const { defineConfig } = require('@playwright/test');
const environments = require('./config/environments');

module.exports = defineConfig({
    testDir: './tests',
    testMatch: ['**/*.spec.js'],

    timeout: 30 * 1000,

    expect: {
        timeout: 5 * 1000,
    },

    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 2 : undefined,

    projects: [
        {
            name: 'setup',
            testDir: './playwright',
            testMatch: /.*\.setup\.js/,
        },
        {
            name: 'auth-chromium',
            testDir: './tests/authentication',
            workers: 1,
            use: {
                browserName: 'chromium',
                channel: 'chrome',
                baseURL: environments.eventhub.baseURL,
            },
        },
        {
            name: 'chromium',
            testIgnore: '**/authentication/**',
            use: {
                browserName: 'chromium',
                channel: 'chrome',
                baseURL: environments.eventhub.baseURL,
            },
            dependencies: ['setup'],
        },
    ],

    reporter: [
        ['list'],
        ['html', {
            outputFolder: 'reports/playwright',
            open: 'never',
        },
        ],
        [
            'allure-playwright', {
                resultsDir: 'reports/allure',
            },
        ],
    ],

    use: {
        baseURL: process.env.BASE_URL || 'https://eventhub.rahulshettyacademy.com',
        actionTimeout: 10 * 1000,
        navigationTimeout: 30 * 1000,
        //headless: false,
        headless: !process.env.DEBUG,

        screenshot: 'on', // only-on-failure
        video: 'retain-on-failure',
        trace: 'on-first-retry',
    },

    /*projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            }
        },

        {
            name: 'firefox',
            use: {
                ...devices['Desktop Firefox']
            }
        },

        {
            name: 'webkit',
            use: {
                ...devices['Desktop Safari']
            }
        }
    ] */

});
