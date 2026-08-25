const{test, expect} = require('@playwright/test')

class RahulShettyLogin {
    constructor(page)
    {
        this.page = page;
        this.email = page.getByPlaceholder('email@example.com');
        this.password = page.getByPlaceholder('enter your passsword');
        this.loginbtn = page.getByRole('button',{name: "login"})
        this.assertionsuccess = page.locator('section#products');
    }
    async launchURL () {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }
    
    async enterCreds (email, passsword) {
       await this.email.fill("dplay@gmail.com");
       await this.password.fill("Pharswan@123");
       await this.loginbtn.click();
    }

    async sucessAssert()
    {
        await expect(this.assertionsuccess).toBeVisible();
    }
}

module.exports = RahulShettyLogin;