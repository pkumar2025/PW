// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect.soft(page).toHaveTitle(/Automation Practice/);
  
  console.log('Test completed successfully');
  await page.waitForTimeout(2000); // Wait for 2 seconds before closing the browser
  
});



