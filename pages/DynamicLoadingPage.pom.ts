import type { Page, Locator } from '@playwright/test';


export class DynamicLoadingPage {
    readonly page: Page;
    readonly startButton: Locator;
    readonly loadingIndicator: Locator;
    readonly finishMessage: Locator;
    readonly finishContainer: Locator;


    constructor(page: Page) {
        this.page = page;
        this.startButton = page.locator('#start').getByRole('button', { name: 'Start', exact: true});
        this.loadingIndicator = page.locator('#loading');
        this.finishMessage = page.locator('#finish h4');
        this.finishContainer = page.locator('div#finish');
    }

    async navigate(scenarioNumber: 1 | 2) {
        await this.page.goto(`/dynamic_loading/${scenarioNumber}`);
    }

    async clickStartButton() {
        await this.startButton.click();
    }

}