import LoginSteps from "@uiSteps/LoginSteps";
import { test, expect } from '@playwright/test';
let loginHome: LoginSteps;
test.beforeEach(async ({ page }) => {
    loginHome = new LoginSteps(page);
});
test('Login Success', async ({ page }) => {
  //await page.goto('https://practicetestautomation.com/practice-test-login/');
  await loginHome.launchApplication();
  await loginHome.login('student','Password123');
  // await page.getByRole('textbox', { name: 'Username' }).click();
  // await page.getByRole('textbox', { name: 'Username' }).fill('student');
  // await page.getByRole('textbox', { name: 'Password' }).click();
  // await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
  // await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.locator('[class="post-title"]')).toHaveText('Logged In Successfully');
  await page.getByRole('heading', { name: 'Logged In Successfully' }).click();
});