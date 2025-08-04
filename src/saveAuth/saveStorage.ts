import fs from "fs";
import { config, Role } from "../support/config";
import { getBrowserInstance } from "../support/browserFactory";

// Hàm kiểm tra trạng thái phiên
export const isSessionValid = async (role: Role): Promise<boolean> => {
    const filePath = `src/saveAuth/session/${role}.json`;

    if (!fs.existsSync(filePath)) {
        console.log(`📁 Session for ${role} not found. Creating...`);
        return false;
    }

    // Dùng context từ session đã lưu để kiểm tra
    const browser = await getBrowserInstance();
    const context = await browser.newContext({
        storageState: filePath,
        viewport: null,
    });
    const page = await context.newPage();

    await page.goto(config.baseUrl + "/claims", { waitUntil: "networkidle" });

    const currentUrl = page.url();
    await browser.close();

    if (currentUrl.includes("/users/sign_in")) {
        console.log(
            `🔁 Session for ${role} is expired (redirected to signin).`,
        );
        return false;
    }

    console.log(`✅ Session for ${role} is still valid.`);
    return true;
};

// Hàm chính để đăng nhập và lưu phiên
export const loginAndSaveSession = async (role: Role) => {
    if (await isSessionValid(role)) return;

    const creds = config.credentials[role];
    const browser = await getBrowserInstance();
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();

    await page.goto(config.baseUrl + "/users/sign_in?locale=en");
    await page.fill("#user_email", creds.username);
    await page.fill("#user_password", creds.password);
    await page.click('input[type="submit"]');
    await page.waitForLoadState("networkidle");

    await context.storageState({ path: `src/saveAuth/session/${role}.json` });
    await browser.close();

    console.log(`✅ Saved session for ${role}`);
};
