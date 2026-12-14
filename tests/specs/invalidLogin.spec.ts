import { test, expect } from '../../pages/LoginPage.fixture';
import { invalidLoginCases } from '../../data/login.data';

for (const scenario of invalidLoginCases) {

  test(`${scenario.id} - ${scenario.description}`, async ({ loginPage }) => {

    await loginPage.login(scenario.credentials.username, scenario.credentials.password);

    await expect(loginPage.page).toHaveURL('/login');
    
    await expect(loginPage.flashMessage).toContainText(scenario.expectedMessage);

  });

}
