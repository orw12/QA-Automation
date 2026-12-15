import { test as base, expect } from '@playwright/test';
import { LoginPage } from './LoginPage.pom';

type LoginPageFixtures = {
    loginPage: LoginPage;
};

export const test = base.extend<LoginPageFixtures>({

    loginPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await use(loginPage);

    },
});

export { expect };

