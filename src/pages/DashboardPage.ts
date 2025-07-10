import { Page, expect } from '@playwright/test';
import BasePage from './BasePage';

class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Define dynamic XPath locators
  txtGeneralCardName = (cardName: string) =>
    this.page.locator(`//h5[contains(text(),'${cardName}')]//ancestor::div[@class='card mt-4 top-card']`);

  // Actions
  async VerifyGeneralDashboardCardStatus(cardName: string, status: string): Promise<void> {
    await this.getStatusCheckFunction(status, this.txtGeneralCardName(cardName))();
  }

  async SelectCard(cardName: string): Promise<void> {
    await this.txtGeneralCardName(cardName).click();
  }
}

export default DashboardPage;
