import {test, expect} from '@playwright/test';
import {ENV} from '../env';



test.only('login test', async ({page})=>{
    await page.goto(ENV.BASE_URL);
    await page.getByPlaceholder('email@example.com').fill(ENV.USER_NAME);
    await page.getByPlaceholder('enter your passsword').fill(ENV.PASSWORD);
    await page.getByRole('button', {name: "login"}).click();
    await expect(page).toHaveURL("https://rahulshettyacademy.com/client/#/dashboard/dash");
})