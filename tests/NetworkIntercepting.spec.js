const {test, expect,request} = require('@playwright/test');
const {APiUtils} = require('../utils/APiUtils');
//const { ByteLengthQueuingStrategy } = require('stream/web');
const loginPayload = {userEmail: "sagar.las@gmail.com",
   userPassword: "Sagar@2301"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
const fakePayloadOrders = { data: [], message: "No Orders" };
let response;

test.beforeAll(async ()=>
{
    
    const apiContext = await request.newContext();
    const apiUtils = new APiUtils(apiContext,loginPayload);
    response = await apiUtils.CreateOrder(orderPayload);
   


});

test('@Web Client App login',async ({page})=>
{

    await page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    } ,response.token   );
    
   // const email = "sagar.las@gmail.com";
   // const productName = 'ZARA COAT 3';
    await page.goto("https://rahulshettyacademy.com/client");

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route=>
        {
                const response = await page.request.fetch(route.request());
                let body = JSON.stringify(fakePayloadOrders);
                route.fulfill({
                    response,
                    body

                });
        });
    
   await page.locator("button[routerlink*='myorders']").click();
   await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
   //await page.pause();
   console.log(await page.locator(".mt-4").textContent());
    
});
