//https://rahulshettyacademy.com/client/#/auth/login

const{test, expect} = require('@playwright/test');
const { ReadingOrder } = require('exceljs');

test('E2E Test', async({browser})=> {

const context = await browser.newContext();
const page = await browser.newPage();

await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
//await page.waitForEvent('page');
console.log(await page.title());
await expect(page).toHaveTitle("Let's Shop");

await page.getByPlaceholder('email@example.com').fill('dplay@gmail.com');
await page.getByPlaceholder('enter your passsword').fill('Pharswan@123');
await page.getByRole('button').click();

await page.waitForLoadState('networkidle');

//OR -- wait for first element of webpage to appear

await page.locator('div.col-lg-4').first().waitFor({timeout: 60000});

//console.log(await page.title());

//check blinking text
const blinkLink = await page.locator("[href*='techsmarthire']");

await expect(blinkLink).toHaveAttribute("class","blinkingText");
console.log(await blinkLink.textContent());

//grab text content of products on webpage
console.log(await page.locator('.card-body b').nth(0).textContent());
console.log(await page.locator('.card-body b').nth(1).textContent());
console.log(await page.locator('.card-body b').nth(2).textContent());

//console.log(await page.locator('section div.py-2').nth(2).allTextContents());
//this will grab content of Categories section -- [ 'Categoriesfashionelectronicshousehold' ]

//Click on Add to Cart for ZARA product
let product1 = await page.locator('div.card-body').filter({hasText:'ZARA COAT 3'});
await product1.getByRole('button',{name : ' Add To Cart'}).click();


//Click on Add to Cart link
let cartLink = await page.locator("button[routerlink='/dashboard/cart']");
await cartLink.click();

//Verify if correct product is ordered
await expect(page.locator('div.cartSection h3')).toHaveText('ZARA COAT 3');

// //another way
//await expect(page.getByText('ZARA COAT 3')).toBeVisible();

// //Verify using array search - good for multiple products
// const verifyProductInCart = await page.locator('div.cartSection h3').allTextContents();
// expect(verifyProductInCart).toContain('ZARA COAT 3');

await page.getByRole('button', {name: 'Checkout'}).click();

await page.waitForLoadState('networkidle');
//await page.pause()

// //Verify Section Headings by Text
// await expect(page.getByText(' Payment Method ')).toBeVisible();
// await expect(page.getByText('Personal Information ')).toBeVisible();
// await expect(page.getByText(' Shipping Information ')).toBeVisible();

// //OR--Store in Array and Verify All Sections
const sections = [' Payment Method ', 'Personal Information ', ' Shipping Information '];
for (const section of sections) {
    await expect(page.getByText(section,{exact: true})).toBeVisible();
}

//Verify enabled and disabled payment methods
await expect(page.locator('div.payment__type--cc')).toBeVisible();
//await expect(page.locator('i.icon-paypal')).toBeDisabled();

await page.locator('input.text-validated').nth(0).fill('765437890234516');
const carddropdown = await page.locator('select.input');
await carddropdown.nth(0).selectOption('06');
await carddropdown.nth(1).selectOption('28');

const cvvDetails = await page.locator('input.txt');
await cvvDetails.nth(0).fill('366');
await cvvDetails.nth(1).fill('Deepa Pharswan');

//await expect(page.locator('.details__user input')).toHaveValue(/dplay/);
//shipping information
const shippingSection = await page.locator('div.payment__shipping').isVisible();

//select from dropdown by entering few keywords using .pressSequentially
await page.getByPlaceholder('Select Country').pressSequentially('ind',{delay:150});
const countryList = await page.locator('.ta-results');
await countryList.waitFor();

//// one method to select India
await page.getByText('India',{exact:true}).click();
await page.locator('a.action__submit').click();

await expect(page.locator('h1.hero-primary')).toHaveText(' Thankyou for the order. ');

const orderNo = await page.locator('td label.ng-star-inserted').textContent();
console.log(orderNo);  //Order no is captured
//await page.pause();

//Click on Orders tab and search for Order and display the order details by clicking on View
await page.locator('[routerlink*=myorders]').first().click();

await page.locator('div.container.table-responsive').waitFor();

//await page.pause();
const rows =  page.locator('tbody tr');

for(let i=0;  i< await rows.count(); i++)
{
    const OrderIDRow= await rows.nth(i).locator('th').textContent();
    console.log(OrderIDRow);
    
    if(orderNo.includes(OrderIDRow))
    {
        await rows.nth(i).locator('button.btn-primary').click();
         break;
    }
}
})