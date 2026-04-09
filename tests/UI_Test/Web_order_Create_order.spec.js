import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).click();
  await page.getByRole('textbox', { name: 'Email:' }).fill('swathi@swa.com');
  await page.getByRole('textbox', { name: 'Password:' }).click();
  await page.getByRole('textbox', { name: 'Password:' }).fill('swathi123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Computers' }).nth(1).click();
  await page.getByRole('link', { name: 'Desktops' }).first().click();
  await page.getByRole('link', { name: 'Picture of Simple Computer' }).click();
  await page.getByRole('radio', { name: 'Slow' }).check();
  await page.locator('#add-to-cart-button-75').click();
  await page.getByRole('link', { name: 'Shopping cart (1)' }).click();
  await expect(page.locator('h1')).toContainText('Shopping cart');
  await expect(page.locator('body')).toContainText('Simple Computer');
  await page.getByRole('link', { name: 'Log out' }).click();
});