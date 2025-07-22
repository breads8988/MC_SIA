import { Page, expect } from "@playwright/test";
import BasePage from "./BasePage";
import { dropdownFieldMap } from "../common/mappings/dropdown";

class DashboardPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    // Define dynamic XPath locators
    //ddlKeyword = () => this.page.locator(`//select[@name="filter_attribute_name"]`);
    ddlKeyword = (fieldName: string) =>
        this.page.locator(`//select[@name="${fieldName}"]`);
    ddlOption = (fieldName: string, option: string) =>
        this.ddlKeyword(fieldName).locator(
            `xpath=.//option[contains(text(),'${option}')]`,
        );

    // Actions
    async ClickDropdown(fieldName: string): Promise<void> {
        let id = dropdownFieldMap[fieldName];
        if (!id) {
            throw new Error(
                `❌ Cannot find mapping for field name "${fieldName}"`,
            );
        }
        await this.ddlKeyword(id).waitFor({ state: "visible" });
        await this.ddlKeyword(id).click();
    }

    async VerifyDropdownOption(
        fieldName: string,
        option: string,
    ): Promise<void> {
        let id = dropdownFieldMap[fieldName];
        await expect.soft(this.ddlOption(id, option)).toHaveCount(1);
    }

    async SelectDropdownOption(
        fieldName: string,
        option: string,
    ): Promise<void> {
        let id = dropdownFieldMap[fieldName];
        await this.ddlKeyword(id).selectOption({ label: option });
        const isSelected = await this.ddlOption(id, option).evaluate(
            (el: HTMLOptionElement) => el.selected,
        );
        expect(isSelected).toBe(true);
    }
}

export default DashboardPage;
