import {test , Locator ,expect,Page } from '@playwright/test';

export class  LoginPage{

    page : Page;
    userName : Locator;
    passWord : Locator;
    loginBtn : Locator;


    constructor(page:any)
    {
    this.page = page;
    this.userName = page.locator('#userEmail');
    this.passWord = page.locator('#userPassword');
    this.loginBtn = page.locator('#login');
    }

    async goToLoginPage()
    {
        await this.page.goto("https://rahulshettyacademy.com/client");
    }

    async validateLogin(userName: string ,password: string)
    {
        await this.userName.fill(userName);
        await this.passWord.fill(password);
        await this.loginBtn.click();
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = {LoginPage};