import { Browser, chromium, firefox, webkit } from "playwright";
import { config, Role } from "../support/config";

export async function getBrowserInstance(): Promise<Browser> {
    const browserType = process.env.BROWSER || "chromium";
    switch (browserType) {
        case "chromium":
            return chromium.launch({
                headless: config.headless,
                args: ["--start-maximized"],
            });
        case "firefox":
            return firefox.launch({
                headless: config.headless,
                args: ["--start-maximized"],
            });
        case "webkit":
            return webkit.launch({
                headless: config.headless,
                args: ["--start-maximized"],
            });
        default:
            throw new Error(`Unsupported browser type: ${browserType}`);
    }
}
