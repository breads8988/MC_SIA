import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";
import { settingsStateData } from "../common/dataTest/settingsStateData";

When("I open the dropdown menu", async function (this: CustomWorld) {
    await this.mcsPage.ClickMenu();
    console.log("Dropdown menu opened");
});

When("I click the {string} menu option", async function (this: CustomWorld, option: string) {
    await this.mcsPage.ClickMenuOption(option);
});


When("I open the {string} insurer details", async function (this: CustomWorld, insurerName: string) {
    await this.mcsPage.FillInSearchInputField(insurerName);
    await this.mcsPage.ClickSearchButton();
    await this.mcsPage.ClickInsurerSettings();
});

When("I select {string}  option in left sidebar", async function (this: CustomWorld, option: string) {
    await this.mcsPage.ClicksidebarMenuOption(option);
});

Then("The settings for {string} should match expected state", async function (this: CustomWorld, insurer: string) {
    const expectedState = settingsStateData[insurer];
    console.log(`Expected state for ${insurer}:`, expectedState);
    if (!expectedState) {
        throw new Error(`No expected state for insurer: ${insurer}`);
    }

    for (const [fieldId, expectedChecked] of Object.entries(expectedState)) {
        await this.mcsPage.VerifyFeatureAccessStatus(fieldId, expectedChecked);
    }
});