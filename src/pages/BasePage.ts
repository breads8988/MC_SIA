import { Page, Locator, expect } from "@playwright/test";
import { dropdownFieldMap } from "../common/mappings/dropdown";

class BasePage {
    protected page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    //#region Dynamic XPath locators

    // General fields
    placeholderGeneralFieldName = (placeholder: string) =>
        this.page.locator(`//input[@placeholder="${placeholder}"]`);
    txtGeneralFieldName = (fieldName: string) =>
        this.page.locator(`//label[normalize-space(text())="${fieldName}"]`);
    txtGeneralInputField = (fieldName: string) =>
        this.txtGeneralFieldName(fieldName).locator(
            "xpath=//following-sibling::input",
        );
    generalFieldTitle = (fieldName: string) =>
        this.page.locator(`//b[contains(text(),'${fieldName}')]`);
    generalField = (fieldName: string) =>
        this.page.locator(
            `//label[contains(text(),'${fieldName}')]//following::input[1]`,
        );
    generalFieldError = (section: string, error: string) =>
        this.generalFieldSection(section).locator(
            `xpath=/p[contains(text(),'${error}')]`,
        );
    generalFieldSection = (section: string) =>
        this.page.locator(`//h2[contains(text(),'${section}')]`);
    btnGeneral = (buttonName: string) =>
        this.page.locator(`//input[@type="submit" and @value="${buttonName}"]`);
    radGeneralRadioField = (fieldName: string, value: string) =>
        this.page.locator(
            `//label[normalize-space(text())="${fieldName}"]/..//input[@type="radio" and @value="${value}"]`,
        );
    cbxGeneralCheckboxfield = (fieldName: string) =>
        this.page.locator(`//label[contains(text(),'${fieldName}')]`);
    btnGeneralButtonSection = (section: string, fieldName: string, index = 1) =>
        this.generalFieldSection(section).locator(
            `xpath=//following::form[${index}]/button[contains(text(),'${fieldName}')]`,
        );
    generalUrlTab = (url: string, tabName: string): string =>
        `${url}/${tabName}`;
    generalTab = (fieldName: string) =>
        this.page.locator(`//a[contains(text(),'${fieldName}')]`);

    //Dropdownlist General
    ddlGeneralField = (fieldName: string) =>
        this.page.locator(
            `//h4[contains(text(),'${fieldName}')]/following::div[1]//form/*/div[1]`,
        );
    ddlGeneralOption = (fieldName: string, option: string) =>
        this.ddlGeneralField(fieldName).locator(
            `xpath=//button[contains(text(),'${option}')]`,
        );
    ddlGeneralOptionList = (fieldName: string) =>
        this.ddlGeneralField(fieldName).locator(
            `xpath=//button[@role='option']`,
        );
    ddlGeneralOptionSelected = (fieldName: string) =>
        this.ddlGeneralField(fieldName).locator(`xpath=.//button[1]`);

    //Alert
    alertMessage = (message: string) =>
        this.page.locator(
            `//div[contains(@class,'alert-content')]//span[contains(text(),'${message}')]`,
        );
    //#endregion

    //#region Common methods
    async NavigateTo(url: string): Promise<void> {
        await this.page.goto(url);
        await this.page.waitForLoadState("domcontentloaded");
    }

    async ReloadPage(): Promise<void> {
        await this.page.reload();
        await this.page.waitForLoadState("domcontentloaded");
    }

    getStatusCheckFunction(
        status: string,
        locator: Locator,
    ): () => Promise<void> {
        const normalized = status.toLowerCase();
        const checks: Record<string, () => Promise<void>> = {
            visible: () => expect.soft(locator).toBeVisible(),
            hidden: () => expect.soft(locator).toBeHidden(),
            enabled: () => expect.soft(locator).toBeEnabled(),
            disabled: () => expect.soft(locator).toBeDisabled(),
            editable: () => expect.soft(locator).toBeEditable(),
            focused: () => expect.soft(locator).toBeFocused(),
            checked: () => expect.soft(locator).toBeChecked(),
            unchecked: () => expect.soft(locator).not.toBeChecked(),
        };
        const check = checks[normalized];
        if (!check) {
            throw new Error(`Invalid Status: ${status}`);
        }
        return check;
    }
    //#endregion

    //#region Click Button
    async ClickButton(buttonName: string): Promise<void> {
        await this.btnGeneral(buttonName).waitFor({ state: "visible" });
        await this.btnGeneral(buttonName).click();
    }

    async VerifyButtonStatus(
        buttonName: string,
        status: string,
    ): Promise<void> {
        await this.getStatusCheckFunction(
            status,
            this.btnGeneral(buttonName),
        )();
    }
    //#endregion

    //#region Text Field
    async VerifyGeneralInputFieldHasPlaceHolder(
        fieldName: string,
        placeholder: string,
    ): Promise<void> {
        await this.txtGeneralInputField(fieldName).waitFor({
            state: "visible",
        });
        await expect
            .soft(this.txtGeneralInputField(fieldName))
            .toHaveAttribute("placeholder", placeholder);
    }

    async VerifyGeneralInputFieldValue(
        fieldName: string,
        value: string,
    ): Promise<void> {
        await this.txtGeneralInputField(fieldName).waitFor({
            state: "visible",
        });
        await expect
            .soft(this.txtGeneralInputField(fieldName))
            .toHaveValue(value, { timeout: 10000 });
    }

    async GetGeneralInputFieldValue(fieldName: string): Promise<string> {
        await this.txtGeneralInputField(fieldName).waitFor({
            state: "visible",
        });
        return (await this.txtGeneralInputField(fieldName).inputValue()) || "";
    }

    async ClickGeneralInputField(fieldName: string): Promise<void> {
        await this.txtGeneralInputField(fieldName).waitFor({
            state: "visible",
        });
        await this.txtGeneralInputField(fieldName).click();
    }

    async FillInGeneralInputField(
        fieldName: string,
        value: string | null,
    ): Promise<void> {
        if (value !== null) {
            await this.txtGeneralInputField(fieldName).waitFor({
                state: "visible",
            });
            await this.txtGeneralInputField(fieldName).fill("");
            await this.txtGeneralInputField(fieldName).fill(value);
            await this.page.waitForTimeout(1000);
            await this.page.keyboard.press("Escape");
            await this.page.keyboard.press("Tab");
        }
    }

    async FillInGeneralInputFieldHasPlaceHolder(
        placeholder: string,
        value: string | null,
    ): Promise<void> {
        if (value !== null) {
            await this.placeholderGeneralFieldName(placeholder).fill("");
            await this.placeholderGeneralFieldName(placeholder).fill(value);
            await this.page.waitForTimeout(1000);
            await this.page.keyboard.press("Escape");
            await this.page.keyboard.press("Tab");
        }
    }

    async VerifyGeneralInputFieldStatus(
        fieldName: string,
        status: string,
    ): Promise<void> {
        await this.getStatusCheckFunction(
            status,
            this.txtGeneralInputField(fieldName),
        )();
    }
    //#endregion

    //#region Checkbox
    async VerifyGeneralCheckboxStatus(
        fieldName: string,
        status: string,
        index = 1,
    ): Promise<void> {
        await this.getStatusCheckFunction(
            status,
            this.cbxGeneralCheckboxfield(fieldName),
        )();
    }

    async CheckGeneralCheckbox(fieldName: string): Promise<void> {
        const locator = this.cbxGeneralCheckboxfield(fieldName);
        await locator.waitFor({ state: "visible" });
        const isChecked = await locator.isChecked();
        if (isChecked !== true) {
            await locator.click();
        }
        await expect(locator).toBeChecked();
    }

    async UncheckGeneralCheckbox(fieldName: string): Promise<void> {
        const locator = this.cbxGeneralCheckboxfield(fieldName);
        await locator.waitFor({ state: "visible" });
        const isChecked = await locator.isChecked();
        if (isChecked !== false) {
            await locator.click();
        }
        await expect(locator).not.toBeChecked();
    }
    //#endregion

    //#region Radio
    async SelectGeneralRadioButton(
        fieldName: string,
        value: string,
    ): Promise<void> {
        await this.radGeneralRadioField(fieldName, value).click();
    }

    async VerifyGeneralRadioButtonStatus(
        fieldName: string,
        value: string,
        status: string,
    ): Promise<void> {
        await this.getStatusCheckFunction(
            status,
            this.radGeneralRadioField(fieldName, value),
        )();
    }

    async VerifyGeneralRadioButtonIsSelected(
        fieldName: string,
        value: string,
    ): Promise<void> {
        await expect(this.radGeneralRadioField(fieldName, value)).toBeChecked();
    }
    //#endregion

    //#region Dropdownlist
    async selectDropdownOption(
        fieldName: string,
        option: string,
    ): Promise<void> {
        let dropdown = this.ddlGeneralField(fieldName);
        await dropdown.selectOption({ label: option });
        console.log(
            `✅ Selected option "${option}" from dropdown "${fieldName}"`,
        );
    }
    //#endregion

    //#region Header component
    async VerifyGeneralHeaderTab(title: string): Promise<void> {
        await expect(this.page).toHaveTitle(title);
    }

    async ClickGeneralTab(fieldName: string): Promise<void> {
        await this.generalTab(fieldName).click();
    }
    //#endregion

    //#region Alert
    async VerifyAlertMessageIsDisplayed(message: string): Promise<void> {
        await expect.soft(this.alertMessage(message)).toBeVisible();
    }

    async VerifyAlertMessageIsHidden(message: string): Promise<void> {
        await expect.soft(this.alertMessage(message)).toBeHidden();
    }
    //#endregion
}

export default BasePage;
