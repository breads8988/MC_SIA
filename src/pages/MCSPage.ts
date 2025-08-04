import { Page, expect } from "@playwright/test";
import BasePage from "./BasePage";

class MCSPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    // Define dynamic XPath locators

    ddlMenu = () => this.page.locator(`//*[@id="bs-example-navbar-collapse-1"]/ul/li[2]`);
    ddlMenuOption = (option: string) => this.page.locator(`//ul[@id='navbar-dropdown']//a[contains(text(),'${option}')]`);
    txtSearchField = () => this.page.locator(`//input[@id='search']`);
    btnSearch = () => this.page.locator(`//button[@type='submit']`);
    btnInsurerSettings = () => this.page.locator(`//a[@title='Settings']`);
    sidebarMenu = (fieldName: string) => this.page.locator(`//div[@id="sidebar-wrapper"]//ul//a[contains(text(),'${fieldName}')]`);
    statusFeatureAccess = (fieldName: string) => this.page.locator(`//input[@id="${fieldName}"]`);

    // Actions

    async ClickMenu(): Promise<void> {
        await expect(this.ddlMenu()).toBeVisible();
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForFunction(() => document.readyState === 'complete');
        await this.page.waitForTimeout(2000);
        await this.ddlMenu().click();
    }

    async ClickMenuOption(option: string): Promise<void> {
        await this.ddlMenuOption(option).waitFor({ state: "visible" });
        await this.ddlMenuOption(option).click();
    }

    async ClickSearchButton(): Promise<void> {
        await this.btnSearch().waitFor({ state: "visible" });
        await this.btnSearch().click();
    }

    async ClickInsurerSettings(): Promise<void> {
        await this.btnInsurerSettings().waitFor({ state: "visible" });
        await this.btnInsurerSettings().click();
    }

    async ClicksidebarMenuOption(fieldName: string): Promise<void> {
        await this.sidebarMenu(fieldName).waitFor({ state: "visible" });
        await this.sidebarMenu(fieldName).click();
    }

    async FillInSearchInputField(value: string | null): Promise<void> {
        if (value !== null) {
            await this.txtSearchField().waitFor({ state: "visible" });
            await this.txtSearchField().fill("");
            await this.txtSearchField().fill(value);
            await this.page.waitForTimeout(1000);
            await this.page.keyboard.press("Escape");
            await this.page.keyboard.press("Tab");
        }
    }

    async VerifyFeatureAccessStatus(fieldName: string, expectedChecked: boolean): Promise<void> {
        const locator = this.statusFeatureAccess(fieldName);
        const isChecked = await locator.isChecked();
        console.log('locator status:', isChecked);
        if (isChecked !== expectedChecked) {
            console.error(`❌ Mismatch at ${fieldName}: expected=${expectedChecked}, actual=${isChecked}`);
        }
        console.log(`✅ ${fieldName} is ${isChecked ? 'checked' : 'unchecked'}`);
        expect(isChecked).toBe(expectedChecked);
    }
}
export default MCSPage;
