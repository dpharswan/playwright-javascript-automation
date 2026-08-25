const{test, expect} = require('@playwright/test')

class DashboardPage {
    constructor (page){
        this.page = page;
        this.products = page.locator('div.card-body');
        this.productTitles = page.locator('.card-body b');
        this.cartButton = page.locator("[routerlink*='cart']");
        this.cartProduct = page.locator('div.cartSection h3');
    
    }

    async selectProductAndAddtoCart(productName)
    {
        // const titles = await this.productText.allTextContents();
        // console.log(titles);

        const count = await this.products.count();
        //console.log(count);
        for(let i=0; i<count ; i++)
        {
            const product = this.products.nth(i);
            const title = await product.locator('b').textContent();
            console.log(title);
            

           if (await title.trim() === productName)
           {

            console.log("Product found");
            
           const productToSelect =  this.products.filter({hasText:productName});
           await productToSelect.getByRole('button',{name : ' Add To Cart'}).click();
           await this.page.waitForLoadState('networkidle');
           
            break;
           } 
        }
    }

    async clickOnCartButton()
    {
        await this.cartButton.click();
    }

    async verifyProductInCart(productName)
    {
        await expect(this.cartProduct).toContainText(productName);
    }

}

module.exports = DashboardPage;