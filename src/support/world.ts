import { setWorldConstructor, setDefaultTimeout, IWorldOptions, World } from "@cucumber/cucumber";
import { Browser, BrowserContext, Page } from "playwright";
import { config, Role } from "../support/config";
import { loginAndSaveSession } from "../saveAuth/saveStorage";
import DashboardPage from "../pages/DashboardPage";
import BasePage from "../pages/BasePage";
import HeaderPage from "../pages/HeaderPage";
import MCSPage from "../pages/MCSPage";
import { getBrowserInstance } from "../support/browserFactory";
import path from "path";
import { AxiosResponse } from "axios";

// Set default timeout for all steps
setDefaultTimeout(30000);

export class CustomWorld extends World {
    browser!: Browser;
    context!: BrowserContext;
    page!: Page;
    role!: Role;

    requestPayload?: Record<string, any>;
    response!: AxiosResponse;
    error?: any;

    dashboardPage!: DashboardPage;
    basePage!: BasePage;
    headerPage!: HeaderPage;
    mcsPage!: MCSPage;

    config = config;

    async launchBrowserWithoutStorage() {
        this.browser = await getBrowserInstance();
        this.context = await this.browser.newContext({ viewport: null });
        this.page = await this.context.newPage();
        await this.page.goto(this.config.baseUrl);
        this.initPages();
        console.log(`🚀 Run without storage session`);
    }

    async launchBrowserWithStorage(role: Role) {
        const storageFile = path.resolve(
            __dirname,
            "../saveAuth/session",
            `${role}.json`,
        );
        this.role = role;
        await loginAndSaveSession(role);
        this.browser = await getBrowserInstance();
        this.context = await this.browser.newContext({
            storageState: storageFile,
            viewport: null,
        });
        this.page = await this.context.newPage();
        await this.page.goto(config.baseUrl);
        this.initPages();
        console.log(`✅ Run with storage session for ${role}`);
    }

    async closeBrowser() {
        if (this.page) await this.page.close();
        if (this.context) await this.context.close();
        if (this.browser) await this.browser.close();
    }

    private initPages() {
        this.basePage = new BasePage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.headerPage = new HeaderPage(this.page);
        this.mcsPage = new MCSPage(this.page);
    }
}

setWorldConstructor(CustomWorld);
