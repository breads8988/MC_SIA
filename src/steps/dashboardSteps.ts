import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('I open the dropdown menu', async function (this: CustomWorld) {
  await this.dashboardPage.ClickDropdown();
});

When('I select dropdown {string} option', async function (this: CustomWorld, option: string) {
  await this.dashboardPage.SelectDropdownOption(option);
});

Then('I verify dropdown option', async function (this: CustomWorld, dataTable: DataTable) {
    for (const row of dataTable.hashes()) {
      const option = row['Option'];
      await this.dashboardPage.VerifyDropdownOption(option);
    }
  });
