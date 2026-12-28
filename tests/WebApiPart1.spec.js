const {test, expect,request} = require('@playwright/test');
const {APiUtils} = require('../utils/APiUtils');
//const { ByteLengthQueuingStrategy } = require('stream/web');
const loginPayload = {userEmail: "sagar.las@gmail.com",
   userPassword: "Sagar@2301"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let response;

test.beforeAll(async ()=>
{
    
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext,loginPayload);
    response = await apiUtils.CreateOrder(orderPayload);
   


});

test('@API Client App login',async ({page})=>
{

    await page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    } ,response.token   );
    
   // const email = "sagar.las@gmail.com";
   // const productName = 'ZARA COAT 3';
    await page.goto("https://rahulshettyacademy.com/client");
    
   await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const orders = page.locator("tbody tr");
   // await page.locator("tbody tr").first().waitFor();
    const rowsCount = await orders.count();
    for(let i=0;i<rowsCount; ++i)
    {
        const rowOrderID = await orders.nth(i).locator("th").textContent();
        if(response.orderId.includes(rowOrderID))
        {
            await orders.nth(i).locator("button").first().click();
            break;
    }
}
    //await expect (page.locator(".tagline")).toHaveText("Thank you for Shopping With Us");

    const orderIdDetails = await (page.locator(".col-text")).textContent();
    await page.pause();
    expect(response.orderId.includes(orderIdDetails)).toBeTruthy();

});

