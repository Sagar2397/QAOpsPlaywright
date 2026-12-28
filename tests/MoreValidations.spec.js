const {test, expect} = require('@playwright/test');
//test.describe.configure({mode: 'parallel'});

test("@Web Popup Validations",async ({page})=>{

 await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
// await page.goto("https://www.google.com/");
// await page.goBack();
// await page.goForward();
 await expect(page.locator("#displayed-text")).toBeVisible();
 await page.locator("#hide-textbox").click();
 await expect(page.locator("#displayed-text")).toBeHidden();
 
 // java popup/dialog handling 
 //await page.pause();   

 page.on('dialog', dialog => dialog.accept());
 await page.locator("#confirmbtn").click();
 await page.locator("#mousehover").hover();

 // Handling of frames in playwright
 const framePage = page.frameLocator("#courses-iframe");
 await framePage.locator("li a[href*='lifetime-access']:visible").click(); // visible is used to click on the element which is visible on the page
 const textCheck = await framePage.locator(".text h2").textContent();
 console.log(textCheck.split(" ")[1]);



})

test("Screenshot",async ({page})=>
{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

 await expect(page.locator("#displayed-text")).toBeVisible();
 await page.locator("#displayed-text").screenshot({path: "partial screenshot.png"});
 await page.locator("#hide-textbox").click();
 await page.screenshot({path: "screenshot.png"});
 await expect(page.locator("#displayed-text")).toBeHidden();


})

test("Visuals comparison",async ({page})=>
{
    await page.goto("https://google.com/");
    expect(await page.screenshot()).toMatchSnapshot("google.png");
})

