import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { CustomWorld } from "../support/world";

When("I open the user dropdown menu", async function (this: CustomWorld) {
    await this.headerPage.ClickUserMenu();
});

Then(
    "I verify user menu option",
    async function (this: CustomWorld, dataTable: DataTable) {
        for (const row of dataTable.hashes()) {
            const option = row["Option"];
            const status = row["Status"];
            await this.headerPage.VerifyUserMenuOption(option, status);
        }
    },
);
