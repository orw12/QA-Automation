import type { Page, Locator } from '@playwright/test';


export class CheckboxesPage {
    readonly page: Page;
    readonly checkboxes: Locator;
    readonly checkbox1: Locator;
    readonly checkbox2: Locator;


    constructor(page: Page) {
        this.page = page;
        this.checkboxes = page.locator('#checkboxes').getByRole('checkbox');
        this.checkbox1 = this.checkboxes.nth(0);
        this.checkbox2 = this.checkboxes.nth(1);
    }

    async navigate() {
        await this.page.goto('/checkboxes');
    }

    async checkFirstCheckbox() {
        await this.checkbox1.check();
    }

    async uncheckFirstCheckbox() {
        await this.checkbox1.uncheck();
    }

    async checkSecondCheckbox() {
        await this.checkbox2.check();
    }

    async uncheckSecondCheckbox() {
        await this.checkbox2.uncheck();
    }
}