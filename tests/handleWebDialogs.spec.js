const{test, expect} = require('@playwright/test');

test('Handle WebDialogs', async({browser})=> {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    console.log(await page.title());

    await page.locator('body h1').waitFor();
    
    //Element displayed example --- hide/show button - check if the editbox is visible 
    await expect(page.getByPlaceholder('Hide/Show Example')).toBeVisible();
    await page.getByRole('button',{name : 'Hide'}).click();

    //Switch to alert example
    await page.locator('fieldset.pull-right legend').isVisible();
    expect(page.getByPlaceholder('Enter Your Name')).toBeVisible();
    await page.getByPlaceholder('Enter Your Name').fill("Hello");
    //await page.pause();

    //setup an event listener before triggering the event
    page.on('dialog',dialog => dialog.accept());
    await page.locator('#confirmbtn').click();

    //Radio button example
    await expect(page.locator('#radio-btn-example')).toBeVisible();
    const radiobtn = page.locator('input[value="radio1"]')
    await radiobtn.click();
    //assert the checked state
    await expect(radiobtn).toBeChecked();


    //Suggestion class example - use of pressSequentially
    await page.getByPlaceholder('Type to Select Countries').pressSequentially("In",{delay : 150});
    await page.locator('li.ui-menu-item').filter({hasText : /^India$/}).click();  // means:  //^ → start of the text, //India → exact word, // $ → end of the text
    

    //Dropdown example
    await expect(page.locator('div.cen-right-align')).toBeVisible();
    await page.locator('#dropdown-class-example').selectOption('option2');

    //checkbox example
    await expect(page.locator('#checkbox-example')).toBeVisible();
    await page.locator('#checkBoxOption1').check();
    await expect(page.locator('#checkBoxOption1')).toBeChecked();
    //await page.pause();

    //Mouse hover example
   const mousehoverex =  await page.locator('#mousehover');
   await mousehoverex.hover();
   await page.locator('a[href*="top"]').click();
   
   //Switch window example
   await page.getByLabel('Switch Window Example').isVisible();

   const newWindow = page.getByRole('button',{name: 'Open Window'});
   const[newPage] = await Promise.all([
    context.waitForEvent('page'),
    newWindow.click(),
   ]);
   await newPage.waitForURL(/qaclickacademy/);
   console.log(await newPage.title());
   await expect(newPage).toHaveURL(/qaclickacademy/);


   //Web table example

   //locate table
   const table =  page.locator('table.table-display');

   //count rows and columns
   const rows = page.locator('table.table-display tr');
   const columns = page.locator('tbody th');

   console.log('Number of rows :', await rows.count());
   console.log('Number of columns :', await columns.count());
   
   //Assertion
   await expect(rows).toHaveCount(11);
   await expect(columns).toHaveCount(3);

   //Read rows content/value

 for(let i =0; i< await rows.count(); i++)
 {
    const rowsContent = await rows.nth(i).locator('td').allInnerTexts();
    console.log(rowsContent);
    
 }

 //read rows/column value at index(1,1) 
 const row1column1value = await page.locator('table tbody tr').nth(1).locator('td').nth(1).textContent();
 console.log(row1column1value); //Selenium Webdriver with Java Basics + Advanced + Interview Guide
 
 const row2column2value = await page.locator('table tbody tr').nth(2).locator('td').nth(2).textContent();
 console.log(row2column2value); //25

 const row9column1value = await page.locator('table tbody tr').nth(9).locator('td').nth(0).textContent();
 console.log(row9column1value);
 
 //Web Table Fixed header
 //This table has a fixed (sticky) header. Only a few rows are visible at a time. When you scroll, rows move but header stays visible



 await page.locator('.tableFixHead').hover();

 // Scroll down inside the table
 await page.mouse.wheel(0,200);

 //Read visible rows
 const visibleRows = await page.locator('.tableFixHead tbody tr');

 for(let i = 0; i < await visibleRows.count(); i++)
 {
    console.log(await visibleRows.nth(i).textContent());
 }
})

 //Sum the "Amount" column, and compare it with the displayed total (Total Amount Collected: 296)
  
 test('Web Table Fixed header example', async({browser})=> {
 
   const context = await browser.newContext();
   const page = await context.newPage();
  
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
   console.log(await page.title());

   await page.locator('body h1').waitFor();
    
 const fixedHeaderRows =  page.locator('div.tableFixHead tbody tr');
 const rowcount = await fixedHeaderRows.count();
 console.log("Rows count is :", rowcount);
 

 let sum = 0;
 for(let i=0; i< await rowcount; i++)
 {
   const amountInEachRow = await fixedHeaderRows.nth(i).locator('td').nth(3).textContent();
   console.log(amountInEachRow);
   sum = sum + Number(amountInEachRow); //textContent() always returns a string. Number() converts a string into a number.
 }
  console.log("Calculated sum is :",sum);

  //Read displayed total
  const text = await page.locator('div.totalAmount').textContent();
  console.log("Hardcoded text is: ", text);
  
  //extract number from harcoded text which is sum of all values - 296
  const displayedTotal = Number(text.split(':')[1].trim());
  console.log("Displayed total sum is :",displayedTotal);
  
  await expect(sum).toBe(displayedTotal);
  
})

