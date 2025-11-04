import LoginSteps from "@uiSteps/LoginSteps";
import { test, expect } from '@playwright/test';
let loginHome: LoginSteps;
test.beforeEach(async ({ page }) => {
    loginHome = new LoginSteps(page);
});
test('Login Success', async ({ page }) => {
  await loginHome.launchApplication();
  await loginHome.login('student','Password123');
  await expect(page.locator('[class="post-title"]')).toHaveText('Logged In Successfully');
  await page.getByRole('heading', { name: 'Logged In Successfully' }).click();
});