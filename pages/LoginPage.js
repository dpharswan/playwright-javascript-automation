const{test, expect} = require('@playwright/test')

class Login {
    constructor(page) //It stores the page instance and initializes the locators so you don't have to redefine them in every method.
    {
        this.page = page;
        this.usernamefield = page.getByLabel('Username');
        this.passwordfield = page.getByLabel('Password');
        this.submitbutton = page.locator('button#submit');
        this.successMessage = page.locator('.post-title');
    }

    async goto() 
    {
        await this.page.goto("https://practicetestautomation.com/practice-test-login/");
    }

    async logincreds(usernamefield,passwordfield) {
        await this.usernamefield.fill("student");
        await this.passwordfield.fill("Password123");
        await this.submitbutton.click();
    }

    async successMsg()
    {
      await expect(this.successMessage).toHaveText('Logged In Successfully');
    }
}

module.exports = Login;
