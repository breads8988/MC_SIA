import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { Utils } from '../common/utils/utils';
import { Role, config } from '../support/config';

When('I go to claimnumber {string}', async function (this: CustomWorld, fieldName: string) {
    await this.dashboardPage.SelectDropdownOption('filter_attribute_name', "WorldTracer No.");
    await this.claimDetailPage.VerifyClaimdetail(fieldName);
});

Then('Clarify AI tab is {string} and status is {string}', async function (this: CustomWorld, tabField: string, statusTab: string) {
    await this.claimDetailPage.checkTab(tabField, statusTab);
});

When('I click {string}', async function (this: CustomWorld, addAssessment: string) {
    //check IR to enable Add assessment button 
    await this.claimDetailPage.verifystatusIR();
    // await this.claimDetailPage.uncheckIR();
    // await this.claimDetailPage.clickButton(addAssessment);
});

When('Add Damage', async function (this: CustomWorld, dataTable: DataTable) {
    for (const row of dataTable.hashes()) {
        const damageArea = row['Damage Area']; console.log(damageArea);
        const damageIssue = row['Damage Issue']; console.log(damageIssue);
        const confidence = row['Confidence']; console.log(confidence);
        const treatment = row['Treatment']; console.log(treatment);
        console.log(damageArea, damageIssue, confidence, treatment);
        await this.claimDetailPage.addAssessmentbtn(); console.log("hi1");
        await this.dashboardPage.SelectDropdownOption('Damage Area', damageArea);
        await this.dashboardPage.SelectDropdownOption('Damage Issue', damageIssue);
        await this.dashboardPage.SelectDropdownOption('Treatment', treatment);
        await this.claimDetailPage.inputConfidence(confidence);
        await this.page.waitForTimeout(5000);
    }
})