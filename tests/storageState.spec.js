const{test,expec,page} = require('@playwright/test')

test.beforeAll('Storage state', async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());

    await page.locator('#username').fill("rahulshettyacademy");
    await page.locator('#password').fill("Learning@830$3mK2");

    await page.locator('#signInBtn').click();

    await page.waitForLoadState('networkidle');

    //save storage state to a file

    await context.storageState({path: 'storagestate1.json'});
    await context.close();//close the context after saving the storage state.
})

test('Authenticated State', async({browser})=>{

    const context = await browser.newContext({storageState : 'storagestate1.json'});
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
    await context.close();//close the context after autheticated test finishes.
})