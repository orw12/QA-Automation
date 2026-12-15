import { test as base, expect } from '@playwright/test';
import { CheckboxesPage } from './CheckboxesPage.pom';


type CheckboxesPageFixtures = {
    checkboxesPage: CheckboxesPage;
};

export const test = base.extend<CheckboxesPageFixtures>({
    checkboxesPage: async ({ page }, use) => {

        const checkboxesPage = new CheckboxesPage(page);

        await checkboxesPage.navigate();

        await use(checkboxesPage);

    },
});

export { expect };