const{test, expect} = require('@playwright/test')

test('learn about git', async({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
//await page.waitForEvent('page');
console.log(await page.title());
await expect(page).toHaveTitle("Let's Shop");
   
})