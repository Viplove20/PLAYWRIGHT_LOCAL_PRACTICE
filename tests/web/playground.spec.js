import {test} from '@playwright/test';
import { expect } from '@playwright/test';

test.only('test1' , async ({page, context})=>{
 await page.goto("https://sauce-demo.myshopify.com/");
 page.getByText("Grey jacket").click()
 await expect(page).toHaveURL("https://sauce-demo.myshopify.com/collections/frontpage/products/grey-jacket");
 await expect(page.locator('h1:has-text("Grey jacket")')).toHaveText("Grey jacket");
 await page.getByRole('button', {name: "Add to Cart"}).click();
 await page.locator('a:has-text("My Cart ")').first().click();
 await page.locator('a:has-text("Log In")').click();
})