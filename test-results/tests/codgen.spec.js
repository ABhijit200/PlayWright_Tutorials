import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin', {delay:200});
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123', {delay:200});
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('banner').getByText('First Name Last Name').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
});