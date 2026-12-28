const {test, expect,request} = require('@playwright/test');

test('Browser Context Playwright test',async ({browser})=>
{

    const context = await browser.newContext();
    const page = await context.newPage();
   // page.route('**/*.css',  route=> route.abort());
   page.route('**/*.{jpg,png,jpeg}',  route=> route.abort());
    const userName = page.locator('#username');
    const password = page.locator("[type='password']");
    const signIn = page.locator("#signInBtn");
    const cardTitles = page.locator(".card-body a")
    page.on('request' , request=> console.log(request.url()));
    page.on('response',response=> console.log(response.url(),response.status()));
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await page.title());
   // await expect(page).toHaveTitle("Google");
    await userName.fill('Sagar');
    await password.fill('Sagar@123');
    await page.locator("#signInBtn").click();

    console.log(await page.locator("[style*='block']").textContent());

    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signIn.click();

    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);

});