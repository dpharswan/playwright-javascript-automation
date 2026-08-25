const{test,expect} = require('@playwright/test');

test('Launch URL', async({browser})=> {

const context = await browser.newContext();
const page = await context.newPage();
let menuPage = page.locator('div .top-menu');

await page.goto("https://demowebshop.tricentis.com/");
//Assertions
await expect(page).toHaveTitle("Demo Web Shop");

await page.getByRole('link',{name: 'Log in'}).click();
await page.getByLabel('Email').fill("nats@gmail.com");
await page.getByLabel('Password').fill("Nats@gmail.com");
await page.getByRole('button',{name: 'Log in'});

console.log(await page.title());
console.log(await menuPage.textContent());
//await page.pause();



})
