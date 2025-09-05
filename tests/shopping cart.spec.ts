import { test, expect } from '@playwright/test';

test('buying new products', async ({ page }) => {

  await page.goto('http://127.0.0.1:5500/shopping%20cart/')

  for (let i=0; i<=5; i++){
  await page.locator("//h5[contains(.,'Producto 1')]/ancestor::div[contains(@class,'card-body')]//button").click()

  }
  await page.locator("//h5[contains(.,'Producto 2')]/ancestor::div[contains(@class,'card-body')]//button").click()
  await page.locator("//h5[contains(.,'Producto 3')]/ancestor::div[contains(@class,'card-body')]//button").click()

  await page.locator("button#view-cart-btn").click()
  
  const product1Quality = await page.locator("//tbody[@id='cart-items']//td[contains(.,'Producto 1')]/ancestor::tr/td[3]").textContent()
  const product2Quality = await page.locator("//tbody[@id='cart-items']//td[contains(.,'Producto 2')]/ancestor::tr/td[3]").textContent()
  const product3Quality = await page.locator("//tbody[@id='cart-items']//td[contains(.,'Producto 3')]/ancestor::tr/td[3]").textContent()

  expect(product1Quality).toEqual('6')
  expect(product2Quality).toEqual('1')
  expect(product3Quality).toEqual('1')
});