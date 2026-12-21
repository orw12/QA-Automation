import { test, expect } from '../../pages/DataTablesPage.fixture';
import type { Locator } from '@playwright/test';
import { DataTablesPage } from '../../pages/DataTablesPage.pom';
import {
    expectedTableCount,
    expectedRowCount,
    expectedColumnCount,
    expectedHeaders,
    expectedTableRows,
    tableScenarios,
    expectedLastNamesAscending,
    expectedLastNamesDescending,
    expectedDueAmountsAscending,
    expectedDueAmountsDescending,
    type TableRow
} from '../../data/dataTables.data';


function formatDueAmounts(amounts: readonly number[]): string[] {
    return amounts.map(amount => formatDueAmount(amount));
}

function formatDueAmount(amount: number): string {
    return `$${amount.toFixed(2)}`;
}

async function verifyTableRow(actualCells: Locator, expectedRow: TableRow): Promise<void> {

    await expect(actualCells).toHaveCount(expectedColumnCount);
    await expect(actualCells.nth(0)).toHaveText(expectedRow.lastName);
    await expect(actualCells.nth(1)).toHaveText(expectedRow.firstName);
    await expect(actualCells.nth(2)).toHaveText(expectedRow.email);
    await expect(actualCells.nth(3)).toHaveText(formatDueAmount(expectedRow.due));
    await expect(actualCells.nth(4)).toHaveText(expectedRow.website);

}

async function verifyTableRows(dataTablesPage: DataTablesPage, tableNumber: 1 | 2, expectedRows: readonly TableRow[]): Promise<void> {

    for (const [i, expectedRow] of expectedRows.entries()) {

        const actualCells = dataTablesPage.getTableRowCells(tableNumber, i);

        await verifyTableRow(actualCells, expectedRow);

    }

}

async function verifyTableRowsByEmail(dataTablesPage: DataTablesPage, expectedRows: readonly TableRow[]): Promise<void> {

    await expect(dataTablesPage.firstTableRows).toHaveCount(expectedRows.length);

    for (const expectedRow of expectedRows) {

        const actualRow = dataTablesPage.getFirstTableRowByEmail(expectedRow.email);

        await expect(actualRow).toHaveCount(1);

        const actualCells = actualRow.locator('td');

        await verifyTableRow(actualCells, expectedRow);
    }

}


test.describe('Data Tables', () => {

    test('TABLE-001 - Verify Both Tables Are Visible', async ({ dataTablesPage }) => {

        await expect(dataTablesPage.firstTable).toBeVisible();
        await expect(dataTablesPage.secondTable).toBeVisible();
    });

    test('TABLE-002 - Verify Total Number of Tables', async ({ dataTablesPage }) => {

        await expect(dataTablesPage.tables).toHaveCount(expectedTableCount);
    });

    test('TABLE-003 - Verify Row Count in Both Tables', async ({ dataTablesPage }) => {

        await expect(dataTablesPage.firstTableRows).toHaveCount(expectedRowCount);
        await expect(dataTablesPage.secondTableRows).toHaveCount(expectedRowCount);
    });

    test('TABLE-004 - Verify Column Count in Both Tables', async ({ dataTablesPage }) => {

        await expect(dataTablesPage.firstTableHeaders).toHaveCount(expectedColumnCount);
        await expect(dataTablesPage.secondTableHeaders).toHaveCount(expectedColumnCount);
    });

    test('TABLE-005 - Verify Column Names and Order in Both Tables', async ({ dataTablesPage }) => {

        await expect(dataTablesPage.firstTableHeaders).toHaveText(expectedHeaders);
        await expect(dataTablesPage.secondTableHeaders).toHaveText(expectedHeaders);
    });

    for (const scenario of tableScenarios) {

        test(`${scenario.testId} - ${scenario.description}`, async ({ dataTablesPage }) => {

            await verifyTableRows(dataTablesPage, scenario.tableNumber, expectedTableRows);

        });

    }

    test('TABLE-008 - Verify Last Name Sorting in Ascending Order', async ({ dataTablesPage }) => {

        await dataTablesPage.clickFirstTableLastNameHeader();

        await expect(dataTablesPage.firstTableLastNameCells).toHaveText(expectedLastNamesAscending);

    });

    test('TABLE-009 - Verify Last Name Sorting in Descending Order', async ({ dataTablesPage }) => {

        await dataTablesPage.clickFirstTableLastNameHeader();

        await expect(dataTablesPage.firstTableLastNameCells).toHaveText(expectedLastNamesAscending);

        await dataTablesPage.clickFirstTableLastNameHeader();

        await expect(dataTablesPage.firstTableLastNameCells).toHaveText(expectedLastNamesDescending);

        const copiedRows = [...expectedTableRows];

        copiedRows.sort((firstRow, secondRow) => {
            return secondRow.lastName.localeCompare(firstRow.lastName);
        });

        await verifyTableRows(dataTablesPage, 1, copiedRows);

    });

    test('TABLE-010 - Verify Due Amount Sorting in Ascending Order', async ({ dataTablesPage }) => {

        await dataTablesPage.clickFirstTableDueHeader();

        await expect(dataTablesPage.firstTableDueCells).toHaveText(formatDueAmounts(expectedDueAmountsAscending));

        await verifyTableRowsByEmail(dataTablesPage, expectedTableRows);

    });

    test('TABLE-011 - Verify Due Amount Sorting in Descending Order', async ({ dataTablesPage }) => {

        await dataTablesPage.clickFirstTableDueHeader();

        await expect(dataTablesPage.firstTableDueCells).toHaveText(formatDueAmounts(expectedDueAmountsAscending));

        await dataTablesPage.clickFirstTableDueHeader();

        await expect(dataTablesPage.firstTableDueCells).toHaveText(formatDueAmounts(expectedDueAmountsDescending));

        await verifyTableRowsByEmail(dataTablesPage, expectedTableRows);

    });

    test('TABLE-012 - Verify Row Data Integrity After Sorting', async ({ dataTablesPage }) => {

        await dataTablesPage.clickFirstTableLastNameHeader();

        await expect(dataTablesPage.firstTableLastNameCells).toHaveText(expectedLastNamesAscending);

        const copiedRows = [...expectedTableRows];

        copiedRows.sort((firstRow, secondRow) => {
            return firstRow.lastName.localeCompare(secondRow.lastName);

        });

        await verifyTableRows(dataTablesPage, 1, copiedRows);

    });

});

