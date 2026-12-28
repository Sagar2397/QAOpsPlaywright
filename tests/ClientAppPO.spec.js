const {test, expect} = require('@playwright/test');
const {customtest} = require('../utils/test-base');
const {POManager} = require('../pageobjects/POManager');
//Json>>string>>js object

const dataset = JSON.parse(JSON.stringify(require("../utils/placeorderTestData.json")));

for(const data of dataset)
{
test(`@Web Client App login for ${data.productName}`,async ({page})=>
{
    const poManager = new POManager(page);
    //const productName = 'ZARA COAT 3';
    const products = page.locator('.card-body');
    //const userName = "sagar.las@gmail.com";
    //const password = "Sagar@2301";
    const loginPage = poManager.getLoginPage();

    await loginPage.goToLoginPage();
    await loginPage.validateLogin(data.username, data.password);

   const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddToCart(data.productName);
    await dashboardPage.navigateToCart();


    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductInCart(data.productName);
    await cartPage.Checkout();

    const orderReviewPage = poManager.getOrderReviewPage();
    await orderReviewPage.searchCountryAndSelect("ind");
    const orderId = await orderReviewPage.submitAndGetOrderID();
    console.log(orderId);

    const orderAndOrderHistoryPage = poManager.getOrderAndOrderHistoryPage();
    await orderAndOrderHistoryPage.navigateToMyOrders();
    await orderAndOrderHistoryPage.searchOrderAndClick(orderId);
    expect(orderId.includes(await orderAndOrderHistoryPage.getOrderID())).toBeTruthy();


});
}

customtest(`@Web Client App login `,async ({page , testDataForOrder})=>
{
    const poManager = new POManager(page);
    //const productName = 'ZARA COAT 3';
    const products = page.locator('.card-body');
    //const userName = "sagar.las@gmail.com";
    //const password = "Sagar@2301";
    const loginPage = poManager.getLoginPage();

    await loginPage.goToLoginPage();
    await loginPage.validateLogin(testDataForOrder.username, testDataForOrder.password);

   const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddToCart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();


    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductInCart(testDataForOrder.productName);
    await cartPage.Checkout();
})
