const {test, expect} = require('@playwright/test');
let webContext;

test.beforeAll(async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const userName = page.locator('#userEmail');
    const passWord = page.locator('#userPassword');
    const loginBtn = page.locator('#login');

    await userName.fill('sagar.las@gmail.com');
    await passWord.fill('Sagar@2301');
    await loginBtn.click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});
});



test('@API Client App login',async ()=>
{
    const productName = 'ZARA COAT 3';
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator('.card-body');
    
    await page.locator('.card-body b').first().waitFor();
    const cardTitles = await page.locator('.card-body b').allTextContents();
    console.log(cardTitles);
    const count = await products.count();
    for(let i=0;i<count; ++i)
    {
        if(await products.nth(i).locator("b").textContent() === productName)
        {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
   // await page.pause();

    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor(); // waited to load the cart page and then checked the product is present in the cart or not
    const bool =await page.locator("h3:has-text('ZARA COAT 3')").isVisible() // is visible autowaits is not supported in playwright thsts why we write above line 
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:150});

    const dropdown = await page.locator(".ta-results");
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for(let i=0;i<optionsCount; ++i)
    {
        const text = await dropdown.locator("button").nth(i).textContent();
        if(text.trim() === "India")
        {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }
    //await page.pause();

    //await expect(page.locator("user__name label")).toHaveText(email);
    //await expect(page.locator("user__name [type='text']").first()).toHaveText(email)
    expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    const inputs = await page.locator(".title")
    //await page.getByLabel('CVV Code').fill('123');
    await page.locator('.row >> .field.small:has-text("CVV Code") >> input').fill('123');
    await page.locator("text=Place Order").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);
   await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const orders = page.locator("tbody tr");
   // await page.locator("tbody tr").first().waitFor();
    const rowsCount = await orders.count();
    for(let i=0;i<rowsCount; ++i)
    {
        const rowOrderID = await orders.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderID))
        {
            await orders.nth(i).locator("button").first().click();
            break;
    }
}
    //await expect (page.locator(".tagline")).toHaveText("Thank you for Shopping With Us");

    const orderIdDetails = await (page.locator(".col-text")).textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();

});

test('Test case 2',async ()=>
{
    const productName = 'ZARA COAT 3';
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator('.card-body');
    await page.locator('.card-body b').first().waitFor();
    const cardTitles = await page.locator('.card-body b').allTextContents();
    console.log(cardTitles);
});
