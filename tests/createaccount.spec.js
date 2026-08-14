import { test, expect } from '@playwright/test';


test('test', async ({ page }) => {
  await page.goto('https://automationpractice.techwithjatin.com/');
  await page.getByRole('link', { name: 'Sign in' }).click();
  await page.locator('#email_create').click();
  await page.locator('#email_create').fill('test99@gmail.com');
  await page.getByRole('button', { name: ' Create an account' }).click();
  await page.getByRole('radio', { name: 'Mr.' }).check();
  await page.getByRole('textbox', { name: 'First name *' }).click();
  await page.getByRole('textbox', { name: 'First name *' }).fill('test');
  await page.getByRole('textbox', { name: 'Last name *' }).click();
  await page.getByRole('textbox', { name: 'Last name *' }).fill('kumar');
  await page.getByRole('textbox', { name: 'Password *' }).click();
  await page.getByRole('textbox', { name: 'Password *' }).fill('test@123');
  await page.locator('#days').selectOption('14');
  await page.locator('#months').selectOption('10');
  await page.locator('#years').selectOption('2001');
  await page.getByRole('checkbox', { name: 'Sign up for our newsletter!' }).check();
  await page.getByRole('button', { name: 'Register ' }).click();
  await expect(page.getByText('Your account has been created.')).toBeVisible();
});