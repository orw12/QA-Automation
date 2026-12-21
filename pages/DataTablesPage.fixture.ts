import { test as base, expect } from '@playwright/test';
import { DataTablesPage } from './DataTablesPage.pom';


type DataTablesPageFixtures = {
    dataTablesPage: DataTablesPage;
};

export const test = base.extend<DataTablesPageFixtures>({

    dataTablesPage: async ({ page }, use) => {

        const dataTablesPage = new DataTablesPage(page);

        await dataTablesPage.navigate();

        await use(dataTablesPage);

    },
});

export { expect };