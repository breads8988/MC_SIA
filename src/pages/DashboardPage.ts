import { Page, expect } from '@playwright/test';
import BasePage from './BasePage';

class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Define dynamic XPath locators
  ddlKeyword = () => this.page.locator(`//select[@name="filter_attribute_name"]`);
  ddlOption = (option: string) => this.ddlKeyword().locator(`xpath=.//option[contains(text(),'${option}')]`);

  // Actions
  async ClickDropdown(): Promise<void> {
    await this.ddlKeyword().waitFor({ state: 'visible' });
    await this.ddlKeyword().click();
  }

  async VerifyDropdownOption(option: string): Promise<void> {
    await expect.soft(this.ddlOption(option)).toHaveCount(1);
  }

  async SelectDropdownOption(option: string): Promise<void> {
    await this.ddlKeyword().selectOption({ label: option });
    const isSelected = await this.ddlOption(option).evaluate((el: HTMLOptionElement) => el.selected);
    expect(isSelected).toBe(true);
  }
}

export default DashboardPage;
