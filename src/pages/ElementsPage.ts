import { Page, expect } from '@playwright/test';
import BasePage from './BasePage';

class ElementsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Define dynamic XPath locators
  txtOptionName = (optionName: string) =>
    this.page.locator(`//div[@class='element-group']//ul//span[contains(text(),'${optionName}')]`);

  msgConfirmation = (message: string) =>
    this.page.locator(`//p[@class='mt-3' and contains(.,'${message}')]`);

  // Actions
  async SelectOption(optionName: string): Promise<void> {
    await this.txtOptionName(optionName).click();
  }

  async VerifyConfirmationMessage(expectedMessage: string): Promise<void> {
    await expect(this.msgConfirmation(expectedMessage)).toBeVisible();
  }
}

export default ElementsPage;