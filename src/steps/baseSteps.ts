import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { Utils } from '../common/utils';
import { Role, config } from '../support/config';

Given('I test Utils', async function (this: CustomWorld) {
  Utils.currentDate();
  Utils.currentDateTime();
  Utils.futureDate(1);
  Utils.pastDate(1);
  Utils.getDate('today');
  Utils.getDate('yesterday');
  Utils.getDate('tomorrow');
  Utils.getCurrentMonth();
  Utils.getNextMonth();
  Utils.getLastMonth();
});

Given('I login as {string}', async function (this: CustomWorld, role: string) {
  if (!(role in config.credentials)) {
    throw new Error(`❌ Role "${role}" is not defined in credentials`);
  }
  await this.launchBrowserWithStorage(role as Role);
});

Given('I am on the dashboard page', async function (this: CustomWorld) {
  // Truy cập từ world object
  if (!this.config.baseUrl) {
    throw new Error('Base URL is not defined');
  }
  await this.basePage.NavigateTo(this.config.baseUrl);
});

Then('The {string} text field should be {string}', async function (this: CustomWorld, fieldName: string, status: string) {
  await this.basePage.VerifyGeneralInputFieldStatus(fieldName, status);
});

Then('The {string} button should be {string}', async function (this: CustomWorld, buttonName: string, status: string) {
  await this.basePage.VerifyButtonStatus(buttonName, status);
});

Then('I verify radio button', async function (this: CustomWorld, dataTable: DataTable) {
  for (const row of dataTable.hashes()) {
    const fieldName = row['Field Name'];
    console.log('Reached this point');
    const value = row['Value'];
    const status = row['Status'];
    await this.basePage.VerifyGeneralRadioButtonStatus(fieldName, value, status);
  }
});

Then('The {string} radio button is {string} status', async function (this: CustomWorld, fieldName: string, value: string) {
  await this.basePage.VerifyGeneralRadioButtonStatus(fieldName, value, 'checked');
});

When('I choose the {string} option under the {string} radio button', async function (this: CustomWorld, value: string, fieldName: string) {
  await this.basePage.SelectGeneralRadioButton(fieldName, value);
});
