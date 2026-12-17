import { test as base, expect } from '@playwright/test';
import { DynamicLoadingPage } from './DynamicLoadingPage.pom';


type DynamicLoadingPageFixtures = {
    dynamicLoadingPage: DynamicLoadingPage;
};

export const test = base.extend<DynamicLoadingPageFixtures>({

    dynamicLoadingPage: async ({ page }, use) => {

        const dynamicLoadingPage = new DynamicLoadingPage(page);

        await use(dynamicLoadingPage);

    },
});

export { expect };