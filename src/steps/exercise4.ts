import { Given, Then, When } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

import { website as websiteConfiguration } from '../configurations/index.ts';
import { createPage } from '../pageModels/index.ts';
import { getPage, ITestController } from '../testRunnerController/index.ts';
import { login as loginTypes } from '../types/index.ts';
import '../parameterTypes/index.ts';

Given('the user is logged in as {string}', async function (this: ITestController, username: string): Promise<void> {
  const page = getPage(this);
  const loginPage = createPage.login(page);

  await page.goto(websiteConfiguration.MAIN_URL);
  await loginPage.helpers.fillLoginField('username', username);
  await loginPage.helpers.fillLoginField('password', 'secret_sauce');
  await loginPage.helpers.submitLoginForm();
  await page.waitForURL('**/inventory.html');
});

Given(
  'the website is loaded',
  async function (this: ITestController): Promise<void> {
    const page = getPage(this);
    await page.goto(websiteConfiguration.MAIN_URL);
  },
);

When(
  'the user fills the {loginField} field with {string}',
  async function (
    this: ITestController,
    loginField: loginTypes.LoginField,
    fieldValue: string,
  ): Promise<void> {
    const page = getPage(this);
    const loginPage = createPage.login(page);
    // TODO: Implement the field filling logic.
    await loginPage.helpers.fillLoginField(loginField, fieldValue);
  },
);

When(
  'the user clicks the login button',
  async function (this: ITestController): Promise<void> {
    const page = getPage(this);
    const loginPage = createPage.login(page);
    // TODO: Implement this step.
    await loginPage.helpers.submitLoginForm();
  },
);

Then('the login attempt should be {string}', async function (this: ITestController, result: string) {
  const page = getPage(this);
  const loginPage = createPage.login(page);

  if (result === 'successful') {
    await page.waitForURL('**/inventory.html');
    await expect(page).toHaveURL(/inventory\.html$/);
  } else {
    // Any other result is treated as an error message
    await expect(loginPage.locators.loginForm.errorMessage).toHaveText(result);
  }
});

When('the user adds an item to their cart', async function (this: ITestController): Promise<void> {
  const page = getPage(this);
  const inventoryPage = createPage.inventory(page);
  await inventoryPage.helpers.addFirstItemToCart();
});

Then('the remove button should be displayed', async function (this: ITestController): Promise<void> {
  const page = getPage(this);
  const inventoryPage = createPage.inventory(page);
  await expect(inventoryPage.locators.inventory.items.removeButtons).toBeVisible();
});


