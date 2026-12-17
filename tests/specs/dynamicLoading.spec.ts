import { test, expect } from '../../pages/DynamicLoadingPage.fixture';
import { dynamicLoadingScenarios } from '../../data/dynamicLoading.data';


test.describe('Dynamic Loading', () => {

    test.describe('Initial Page State', () => {

        for (const scenario of dynamicLoadingScenarios) {

            test(`${scenario.initialStateTestId} - ${scenario.scenarioNumber} - ${scenario.description}`, async ({ dynamicLoadingPage }) => {

                await dynamicLoadingPage.navigate(scenario.scenarioNumber);

                await expect(dynamicLoadingPage.startButton).toBeVisible();
                await expect(dynamicLoadingPage.startButton).toBeEnabled();
                await expect(dynamicLoadingPage.loadingIndicator).not.toBeVisible();
                await expect(dynamicLoadingPage.finishMessage).not.toBeVisible();

            });

        }

    });

    test.describe('Loading Completion State', () => {

        for (const scenario of dynamicLoadingScenarios) {

            test(`${scenario.completionStateTestId} - ${scenario.scenarioNumber} - ${scenario.description}`, async ({ dynamicLoadingPage }) => {

                await dynamicLoadingPage.navigate(scenario.scenarioNumber);
                await dynamicLoadingPage.clickStartButton();

                await expect(dynamicLoadingPage.finishMessage).toBeVisible({ timeout: 10000 });
                await expect(dynamicLoadingPage.finishMessage).toHaveText('Hello World!');
                await expect(dynamicLoadingPage.loadingIndicator).not.toBeVisible();
                await expect(dynamicLoadingPage.startButton).not.toBeVisible();

            });

        }

    });



    test.describe('Example 1 - Hidden Element', () => {

        test('DL-002 - Verify Result Element Exists but Is Hidden Before Loading', async ({ dynamicLoadingPage }) => {

            await dynamicLoadingPage.navigate(1);

            await expect(dynamicLoadingPage.finishContainer).toBeAttached();
            await expect(dynamicLoadingPage.finishContainer).not.toBeVisible();

        });

        test('DL-003 - Verify Page State During Dynamic Loading', async ({ dynamicLoadingPage }) => {

            await dynamicLoadingPage.navigate(1);
            await dynamicLoadingPage.clickStartButton();

            await expect(dynamicLoadingPage.loadingIndicator).toBeVisible();
            await expect(dynamicLoadingPage.startButton).not.toBeVisible();
            await expect(dynamicLoadingPage.finishContainer).toBeAttached();
            await expect(dynamicLoadingPage.finishContainer).not.toBeVisible();

        });

    });

    test.describe('Example 2 - Dynamically Rendered Element', () => {

        test('DL-006 - Verify Result Element Does Not Exist Before Loading', async ({ dynamicLoadingPage }) => {

            await dynamicLoadingPage.navigate(2);
            await expect(dynamicLoadingPage.page).toHaveURL('/dynamic_loading/2');
            await expect(dynamicLoadingPage.startButton).toBeVisible();
            await expect(dynamicLoadingPage.finishContainer).not.toBeAttached();

        });

        test('DL-007 - Verify Page State During Dynamic Element Rendering', async ({ dynamicLoadingPage }) => {

            await dynamicLoadingPage.navigate(2);
            await dynamicLoadingPage.clickStartButton();

            await expect(dynamicLoadingPage.loadingIndicator).toBeVisible();
            await expect(dynamicLoadingPage.startButton).not.toBeVisible();
            await expect(dynamicLoadingPage.finishContainer).not.toBeAttached();

        });

    });

});