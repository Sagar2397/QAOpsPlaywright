const {expect} = require('@playwright/test');

class OrderReviewPage
{
    constructor(page)
    {
        this.page = page;
        this.country = page.locator("[placeholder*='Country']");
        this.dropdown = page.locator(".ta-results");
        this.emailID = page.locator(".user__name [type='text']").first();
        this.submit = page.locator(".action__submit");
        this.confirmationMessage = page.locator(".hero-primary");
        this.orderID = page.locator(".em-spacer-1 .ng-star-inserted");


    }

    async searchCountryAndSelect (countryName)
    {
        await this.country.pressSequentially(countryName,{delay:150});
        await this.dropdown.waitFor();
        const optionsCount = await this.dropdown.locator("button").count();
        for(let i=0;i<optionsCount; ++i)
    {
        const text = await this.dropdown.locator("button").nth(i).textContent();
        if(text.trim() === "India")
        {
            await this.dropdown.locator("button").nth(i).click();
            break;
        }
    }
    }

    async validateEmail(email)
    {
        await expect(this.emailID).toHaveText(email);
    }

    async submitAndGetOrderID()
    {
        await this.submit.click();
        await this.confirmationMessage.waitFor();
        const orderID = await this.orderID.textContent();
        return orderID;
    }
}

module.exports = {OrderReviewPage};