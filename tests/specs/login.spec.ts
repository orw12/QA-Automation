import { test, expect } from '../../pages/LoginPage.fixture';
import { validCredentials, loginSuccessMessage } from '../../data/login.data';

test('LOGIN-001 - Valid credentials grant access to the secure area', async ({ loginPage }) => {
  await loginPage.login(validCredentials.username, validCredentials.password);

  await expect(loginPage.page).toHaveURL('/secure');

  await expect(loginPage.flashMessage).toContainText(loginSuccessMessage);

});