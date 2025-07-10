import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

Then('I verify the status card', async function (this: CustomWorld, dataTable: DataTable) {
    for (const row of dataTable.hashes()) {
      const cardName = row['Card Name'];
      const status = row['Status'];
      await this.dashboardPage.VerifyGeneralDashboardCardStatus(cardName, status);
    }
  });

When('I select the {string} card', async function (this: CustomWorld, cardName: string) {
    await this.dashboardPage.SelectCard(cardName);
  });