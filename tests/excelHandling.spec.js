const{expect, test} = require('@playwright/test')
const ExcelJs = require('exceljs');

test('excel handling', async({page})=> {

    // const context = await browser.newContext();
    // const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    console.log(await page.title());

    const donwloadEvent = page.waitForEvent('download');
    await page.locator('#downloadButton').click();

    const downloadEventoccur = await donwloadEvent;
    await downloadEventoccur.saveAs('exceluploadanddownalod.xlsx');

    let workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile('exceluploadanddownalod.xlsx');

    let excelTab = workbook.getWorksheet('Sheet1');

    let CellValue = excelTab.getCell(5,4);
    
    let selectedRow = excelTab.getRow(5);
    let n = selectedRow.cellCount;

    for(let i=1;i<n;i++)
    {
        console.log(selectedRow.getCell(i).value); 
    }

    CellValue.value = 'Purple';

    await workbook.xlsx.writeFile('exceluploadanddownalod.xlsx');

    await page.locator('#fileinput').setInputFiles('exceluploadanddownalod.xlsx');
   
})