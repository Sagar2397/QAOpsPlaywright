class LoginPage{

    constructor(page)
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

    async validateLogin(userName,password)
    {
        await this.userName.fill(userName);
        await this.passWord.fill(password);
        await this.loginBtn.click();
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = {LoginPage};