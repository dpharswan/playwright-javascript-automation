const{test, expect} = require('@playwright/test')
const LoginPage = require('../pages/LoginPage')

test('Login Page POM', async({page}) => {

    // const context = await browser.newContext();
    // const page = await context.newPage();

    const logintest = new LoginPage(page);

    await logintest.goto();
    await logintest.logincreds('student', 'Password123');
    await logintest.successMsg();
});