const base = require('@playwright/test');
const {APiUtils} = require('./APiUtils');

const {request} = require('@playwright/test');
const loginPayload = {userEmail: "sagar.las@gmail.com",
   userPassword: "Sagar@2301"};
   const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};

exports.customtest= base.test.extend(
{
    authenticatedPage : async({browser},use)=>
    {
    const context = await browser.newContext();
    const page = await context.newPage();
    await  page.goto("https://rahulshettyacademy.com/client");
    await  page.locator("#userEmail").fill("sagar.las@gmail.com");
    await  page.locator("#userPassword").fill("Sagar@2301");
    await  page.locator("[value='Login']").click();
    await use(page);
    //tearDown
    await context.close();
    
    },

    createOrder : async({},use)=>
    {
         const apiContext = await request.newContext();
         const apiUtils = new APiUtils(apiContext,loginPayload);
         const response = await apiUtils.CreateOrder(orderPayload);
         await use(response);
         apiContext.dispose();

    },

    testDataForOrder : {

        productName : 'ADIDAS ORIGINAL'

    }



});



