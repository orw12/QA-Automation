
import { test as base, expect } from '@playwright/test';
import { DropdownPage } from './DropdownPage.pom';

type MyFixtures = {
  dropdownPage: DropdownPage;
};

export const test = base.extend<MyFixtures>({
  dropdownPage: async ({ page }, use) => {

    const dropdownPage = new DropdownPage(page);

    await dropdownPage.navigate();

    await use(dropdownPage);

  },
});

export { expect };
