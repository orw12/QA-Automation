import type { Page, Locator } from '@playwright/test';


export class DataTablesPage {
    readonly page: Page;
    readonly firstTable: Locator;
    readonly secondTable: Locator;
    readonly firstTableRows: Locator;
    readonly secondTableRows: Locator;
    readonly firstTableHeaders: Locator;
    readonly secondTableHeaders: Locator;
    readonly tables: Locator;
    readonly firstTableLastNameHeader: Locator;
    readonly firstTableLastNameCells: Locator;
    readonly firstTableDueHeader: Locator;
    readonly firstTableDueCells: Locator;


    constructor(page: Page) {
        this.page = page;
        this.firstTable = page.locator('#table1');
        this.secondTable = page.locator('#table2');
        this.firstTableRows = this.firstTable.locator('tbody tr');
        this.secondTableRows = this.secondTable.locator('tbody tr');
        this.firstTableHeaders = this.firstTable.locator('thead th');
        this.secondTableHeaders = this.secondTable.locator('thead th');
        this.tables = page.locator('table');
        this.firstTableLastNameHeader = this.firstTable.getByRole('columnheader', { name: 'Last Name', exact: true });
        this.firstTableLastNameCells = this.firstTableRows.locator('td:first-child');
        this.firstTableDueHeader = this.firstTable.getByRole('columnheader', { name: 'Due', exact: true });
        this.firstTableDueCells = this.firstTableRows.locator('td:nth-child(4)');

    }

    async navigate() {
        await this.page.goto('/tables');
    }

    getTableRowCells(tableNumber: 1 | 2, rowIndex: number): Locator {

        const tableRows = tableNumber === 1 ? this.firstTableRows : this.secondTableRows;

        const actualRow = tableRows.nth(rowIndex);

        const actualCells = actualRow.locator('td');

        return actualCells;
    }

    async clickFirstTableLastNameHeader() {
        await this.firstTableLastNameHeader.click();
    }

    async clickFirstTableDueHeader() {
        await this.firstTableDueHeader.click();
    }

    getFirstTableRowByEmail(email: string): Locator {

        const emailCell = this.page.getByRole('cell', { name: email, exact: true });

        const matchingRow = this.firstTableRows.filter({ has: emailCell });

        return matchingRow;
    }

}