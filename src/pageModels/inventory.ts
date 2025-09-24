import { Page } from '@playwright/test';

export const createPage = (page: Page) => {
  const locators = {
    inventory: {
      items: {
        addToCartButtons: page.locator('[data-test^="add-to-cart"]').first(),
        removeButtons: page.locator('[data-test^="remove"]').first(),
      },
    },
  };

  const helpers = {
    addFirstItemToCart: async () => {
      await locators.inventory.items.addToCartButtons.click();
    },
  };

  return {
    locators,
    helpers,
  };
};