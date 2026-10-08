// This test suite is to validate the login functionality of the application against various edge cases.
// The tests cover scenarios such as leading/trailing whitespace in email, uppercase email, and extremely long email or password inputs.

const { test, expect } = require('../../fixtures/authFixture');
const credentials = require('../../utils/credentials');

test.describe('Authentication - Edge Cases', () => {
    const edgeCaseScenarios = [
        {
            name: 'email with leading and trailing whitespace',
            email: `  ${credentials.admin1.email}  `,
            password: credentials.admin1.password
        },
        {
            name: 'uppercase email',
            email: credentials.admin1.email.toUpperCase(),
            password: credentials.admin1.password
        },
        {
            name: 'extremely long email',
            email: `${'a'.repeat(300)}@example.com`,
            password: credentials.admin1.password
        },
        {
            name: 'extremely long password',
            email: credentials.admin1.email,
            password: `A1!${'a'.repeat(500)}`
        }
    ];

    for (const scenario of edgeCaseScenarios) {

        test(`should handle ${scenario.name}`, async ({ page, loginPage }) => {

            await loginPage.login(
                scenario.email,
                scenario.password
            );

            // Edge-case inputs should not result in successful authentication
            await expect(page).toHaveURL(/\/login/);
        });
    }
});
