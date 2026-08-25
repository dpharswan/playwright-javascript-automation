const{test, expect} = require('@playwright/test')

test('Handle Calendars', async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    
    const month = '06';
    const date = '24';
    const year = '2026';

    const expectedDate = ["6", "24", "2026"];

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await expect (page.locator('div.greenLogo').nth(0)).toBeVisible();

    await expect(page.locator('div.date-field-container')).toBeVisible();

    //click on date picker
    await page.locator('div.react-date-picker ').click();
    //await page.pause();

    await page.locator('.react-calendar__navigation__label').click();
    await page.locator('.react-calendar__navigation__label').click();

    //select year
    await page.getByText(year).click();

    //select month
    await page.locator('.react-calendar__year-view__months__month').nth(Number(month)-1).click(); //index 6-1 = 5 corresponds to June

    //select date
    await page.locator('.react-calendar__month-view__days button').getByText(date,{exact : true}).click();
    //await page.pause();

    //now fetch the date from the input field
    const inputs = page.locator('.react-date-picker__inputGroup__input');
    console.log("Number of inputs:", await inputs.count());

    for(let i =0; i<expectedDate.length; i++)  
    {
        const value = await inputs.nth(i).inputValue();
        expect(value).toEqual(expectedDate[i]);
    }
})  

//expectedDate.length returns 3 as there are 3 elements const expectedDate = ["06", "24", "2026"];
//expectedDate[0]= "06",  expectedDate[1] = "24", expectedDate[2] = "2026"
//for(let i = 0; i < expectedDate.length; i++)
//Start with i = 0 and continue while i<3
//Increase i by 1 after every iteration
//What does inputs.nth(i) do ?? In | 06 | 24 | 2026 |  , inputs represents all the 3 input fields 
//1st iteration : i=0 => inputs.nth(0) => month input => .inputValue() returns "06"
//2nd iteration : i=1 => inputs.nth(1) => date input => .inputValue() returns "24"
//3rd iteration : i=2 => inputs.nth(2) => year input => .inputValue() returns 2026

////----------------------------------VISUAL FLOW ------------------------------------------------//////////////////

//expectedDate

//Index 0 → "06"
//Index 1 → "24"
//Index 2 → "2026"
//-------------------------


//-----Loop starts

//i = 0
//inputs.nth(0) → "06"
//expectedDate[0] → "06"

//i = 1
//inputs.nth(1) → "24"
//expectedDate[1] → "24"

//i = 2
//inputs.nth(2) → "2026"
//expectedDate[2] → "2026"


//Why expectedDate.length is used instead of 3 in loop
//Suppose next time array becomes ---   const expectedDate = ["06", "24", "2026", "10:30 AM"];
//Now it has 4 elements , so for(let i = 0; i < 3; i++) , this will not check the 4th element
//expectedDate.length : automatically adjusts the loop to the size of the array.