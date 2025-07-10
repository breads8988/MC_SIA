import { chromium } from '@playwright/test';
import fs from 'fs';
import { config, Role } from '../src/support/config';

// Hàm kiểm tra trạng thái phiên
const isSessionValid = (role: Role): boolean => {
  const filePath = `saveAuth/session/${role}.json`;
  if (fs.existsSync(filePath)) {
    const stats = fs.statSync(filePath);
    const modified = stats.mtime;
    const expired = Date.now() - modified.getTime() > 1000 * 60 * 60 * 2; // >2h
    if (!expired) {
      console.log(`✅ Session for ${role} is still valid.`);
      return true;
    }
    console.log(`🔁 Session for ${role} expired. Recreating...`);
  } else {
    console.log(`📁 Session for ${role} not found. Creating...`);
  }
  return false;
};

// Hàm chính để đăng nhập và lưu phiên
export const loginAndSaveSession = async (role: Role) => {
  if (isSessionValid(role)) return;

  const creds = config.credentials[role];
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(config.baseUrl + '/users/sign_in');
  await page.fill('#user_email', creds.username);
  await page.fill('#user_password', creds.password);
  await page.click('input[type="submit"]');
  await page.waitForLoadState('networkidle');

  await context.storageState({ path: `saveAuth/session/${role}.json` });
  await browser.close();

  console.log(`✅ Saved session for ${role}`);
};