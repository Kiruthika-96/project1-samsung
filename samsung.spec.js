import { test, expect } from '@playwright/test';

test('Print Samsung mobiles on Amazon', async ({ page }) => {
  // Step 1: Open Amazon
  await page.goto('https://www.amazon.in');

  // Step 2: Search for Samsung
  await page.locator('//input[@id="twotabsearchtextbox"]').fill('Samsung');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(2000);
  await page.locator('//div[@data-cy="title-recipe"]//descendant::h2//child::span')

  // Step 3: Wait for results
  const samsungMobiles = await page.$$( '//div[@data-cy="title-recipe"]//descendant::h2//child::span')

  let count = 1
  
  for (const products of samsungMobiles) {
    const productName = await products.textContent()
    console.log(`${count}. ${productName.trim()}`)
    count++
  }

  const totalCount = samsungMobiles.length;
  console.log(`\nTotal Samsung Mobiles Found: ${totalCount}`);

})

