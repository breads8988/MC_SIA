import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';


When('I select the {string} option', async function (this: CustomWorld, optionName: string) {
    await this.elementsPage.SelectOption(optionName);
  });

Then('I should see {string} as the confirmation message', async function (this: CustomWorld, expectedMessage: string) {
    await this.elementsPage.VerifyConfirmationMessage(expectedMessage);
  });