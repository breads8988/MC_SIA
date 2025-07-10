import { setWorldConstructor, setDefaultTimeout, IWorldOptions, World } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium, firefox, webkit } from 'playwright';
import { config, Role } from '../support/config';
import { loginAndSaveSession } from '../../saveAuth/saveStorage';
import DashboardPage from '../pages/DashboardPage';
import BasePage from '../pages/BasePage';
import ElementsPage from '../pages/ElementsPage';
// Set default timeout for all steps
setDefaultTimeout(30000);

function getBrowserInstance(): Promise<Browser> {
  const browserType = process.env.BROWSER || 'chromium';
  switch (browserType) {
    case 'chromium':
      return chromium.launch({ headless: false, args: ['--start-maximized'] });
    case 'firefox':
      return firefox.launch({ headless: false });
    case 'webkit':
      return webkit.launch({ headless: false });
    default:
      throw new Error(`Unsupported browser type: ${browserType}`);
  }
}

export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  role!: Role;

  dashboardPage!: DashboardPage;
  basePage!: BasePage;
  elementsPage!: ElementsPage;

  config = config;
  
  async launchBrowserWithStorage(role: Role) {
    const storageFile : string = `saveAuth/session/${role}.json`;
    this.role = role;
    await loginAndSaveSession(role);
    this.browser = await getBrowserInstance();
    this.context = await this.browser.newContext({
      storageState: storageFile,
      viewport: null,
    });
    this.page = await this.context.newPage();
    await this.page.goto(config.baseUrl);
    this.dashboardPage = new DashboardPage(this.page);
    this.elementsPage = new ElementsPage(this.page);
    this.basePage = new BasePage(this.page);
    console.log(`✅ Run with storage session for ${role}`);
  }


  async closeBrowser() {
    if (this.page) await this.page.close();
    if (this.context) await this.context.close();
    if (this.browser) await this.browser.close();
  }
}

setWorldConstructor(CustomWorld);