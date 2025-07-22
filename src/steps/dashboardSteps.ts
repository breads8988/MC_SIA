import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

When(
    "I open the {string} dropdown",
    async function (this: CustomWorld, fieldName: string) {
        await this.dashboardPage.ClickDropdown(fieldName);
    },
);

When(
    "I select {string} option in the {string} dropdown",
    async function (this: CustomWorld, option: string, fieldName: string) {
        await this.dashboardPage.SelectDropdownOption(fieldName, option);
    },
);

Then(
    "I verify option list in the {string} dropdown",
    async function (
        this: CustomWorld,
        fieldName: string,
        dataTable: DataTable,
    ) {
        for (const row of dataTable.hashes()) {
            const option = row["Option"];
            await this.dashboardPage.VerifyDropdownOption(fieldName, option);
        }
    },
);
