const {test, expect} = require('@playwright/test');

test('@Web Client App login',async ({page})=>
{
    const email = "sagar.las@gmail.com";
    const productName = 'ZARA COAT 3';
    const products = page.locator('.card-body');
    
   // const context = await browser.newContext();
    //const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill('Sagar@2301');
    await page.getByRole("button",{name:"Login"}).click();
  
    await page.waitForLoadState('networkidle');
    await page.locator('.card-body b').first().waitFor();

    await page.locator('.card-body').filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:"Add To Cart"}).click();

    await page.getByRole("listitem").getByRole("button" ,{name:"Cart"}).click();  //There is a catch multiple buttons with same name so we have to use locator to get the exact button

    await page.locator("div li").first().waitFor(); // waited to load the cart page and then checked the product is present in the cart or not
    await expect(page.getByText("ZARA COAT 3")).toBeVisible(); // is visible autowaits is not supported in playwright thsts why we write above line
    await page.getByRole("button",{name:"Checkout"}).click();

    await page.getByPlaceholder("Select Country").pressSequentially("ind",{delay:150});

    await page.getByRole("button",{name:"India"}).nth(1).click();
    await page.getByText("PLACE ORDER").click();
    await expect(page.getByText("Thankyou for the order.")).toBeVisible();
    
   

});

