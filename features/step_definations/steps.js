const { When, Then, Given } = require('@cucumber/cucumber')
const { POManager } = require('../../pageobjects/POManager');

const { expect } = require('@playwright/test');
const playwright = require('@playwright/test');


Given('a login to Ecommerce application with {string} and {string}', { timeout: 100 * 1000 }, async function (username, password) {
    // Write code here that turns the phrase above into concrete actions

    const products = this.page.locator('.card-body');
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goToLoginPage();
    await loginPage.validateLogin(username, password);
});

When('Add {string} to Cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions

    this.dashboardPage = this.poManager.getDashboardPage();
    await this.dashboardPage.searchProductAddToCart(productName);
    await this.dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the Cart', async function (productName) {
    // Write code here that turns the phrase above into concrete actions

    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductInCart(productName);
    await cartPage.Checkout();
});

When('Enter valid details and Place the order', async function () {

    const orderReviewPage = this.poManager.getOrderReviewPage();
    await orderReviewPage.searchCountryAndSelect("ind");
    this.orderId = await orderReviewPage.submitAndGetOrderID();
    console.log(this.orderId);
});

Then('Verify order is present in OrderHistory', async function () {

    const orderAndOrderHistoryPage = this.poManager.getOrderAndOrderHistoryPage();
    await orderAndOrderHistoryPage.navigateToMyOrders();
    await orderAndOrderHistoryPage.searchOrderAndClick(this.orderId);
    expect(this.orderId.includes(await orderAndOrderHistoryPage.getOrderID())).toBeTruthy();
});


Given('a login to Ecommerce2 application with {string} and {string}', async function (username, password) {
    // Write code here that turns the phrase above into concrete actions
    const userName = this.page.locator('#username');
    const passwordField = this.page.locator("[type='password']");

    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    // await expect(page).toHaveTitle("Google");
    await userName.fill(username);
    await passwordField.fill(password);
    await this.page.locator("#signInBtn").click();



});

Then('Verify Error message is displayed', async function () {

    console.log(await this.page.locator("[style*='block']").textContent());

    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");

});