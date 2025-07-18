import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { Utils } from '../common/utils/utils';
import { Role, config } from '../support/config';
import assert from 'assert';
import { claimService } from '../support/api/apiHandlers/claimHandler';   

let response: any;
let error: any;

When('I create a new claim without auth', async () => {
  try {
    response = await claimService.create({ skipAuth: true });
  } catch (err: any) {
    error = err;
    console.log('Status code:', err.response?.status); // 401
    console.log('Response body:', err.response?.data); // { error: "Unauthorized." }
  }
});

When('I create a new claim successfully', async () => {
  try {
    response = await claimService.create();
    error = null;
  } catch (err) {
    error = err;
  }
});

Then('The response status should be {int}', (status: number) => {
  assert.strictEqual(response.status, status);
});

Then('The response status error should be {int}', (status: number) => {
    assert.strictEqual(error?.response?.status, status);
  });

Then('I should get Unauthorized error', () => {
  assert.strictEqual(error?.response?.status, 401);
  console.log('Response Status Code:', error?.response?.status);
});
