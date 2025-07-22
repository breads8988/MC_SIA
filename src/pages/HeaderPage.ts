import { Page, expect } from "@playwright/test";
import BasePage from "./BasePage";

class HeaderPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    // Define dynamic XPath locators

    ddlUserMenu = () => this.page.locator(`//*[@id="userMenu"]`);
    ddlUserMenuOption = (option: string) =>
        this.page.locator(
            `//div[@class='dropdown']//li/a[contains(text(),'${option}')]`,
        );

    // Actions
    async ClickUserMenu(): Promise<void> {
        await this.ddlUserMenu().waitFor({ state: "visible" });
        await this.ddlUserMenu().click();
    }

    async VerifyUserMenuOption(option: string, status: string): Promise<void> {
        let locator = this.ddlUserMenuOption(option);
        switch (status) {
            case "visible":
                await expect.soft(locator).toHaveCount(1);
                break;
            case "invisible":
                await expect.soft(locator).toHaveCount(0);
                break;
            default:
                throw new Error(`❌ Unsupported status: "${status}"`);
        }
    }
}
export default HeaderPage;
