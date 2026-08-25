const{test} = require('@playwright/test')
const RahulShettyLogin = require('../pages/RahulShettyLoginPage');
const DashboardPage = require('../pages/Dashboardpage');

test('Login Functionality', async({page})=> {

    // const context = await browser.newContext();
    // const page = await context.newPage();

    const RSLogin = new RahulShettyLogin(page);
    const productName = 'ZARA COAT 3';
    const dashboard = new DashboardPage(page);
    //await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await RSLogin.launchURL();

    //await page.getByPlaceholder('email@example.com').fill("dplay@gmail.com");
    //await page.getByPlaceholder('enter your passsword').fill("Pharswan@123");
    //await page.getByRole('button',{name: "login"}).click();
    await RSLogin.enterCreds('dplay@gmail,com', 'Pharswan@123');

    //await expect(page.locator('section#products')).toBeVisible();
    await RSLogin.sucessAssert();

    //Search products and add to cart
    
    await dashboard.selectProductAndAddtoCart(productName);
    await dashboard.clickOnCartButton();

    //Verify if correct product is ordered
     //await expect(page.locator('div.cartSection h3')).toHaveText('ZARA COAT 3');
     await dashboard.verifyProductInCart(productName);

});