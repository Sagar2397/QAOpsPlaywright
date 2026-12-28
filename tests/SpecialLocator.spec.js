import {test ,expect} from '@playwright/test';

test('Special Locator',async ({page})=> {

    //const slowExpect = expect.configure({timeout: 10_000}); //this will fail the test case if the element is not visible in 10 seconds

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female" );
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button",{name:"Submit"}).click();
    await page.getByText("Success! The Form has been submitted successfully!").isVisible(); //is visible will not fail the test case it will return true or false if the element is visible or not

    //5 seconds default timeout is there in playwright for expect assertions --(timeout :10000) step level
    await expect (page.getByText("Success! The Form has been submitted successfully!")).toBeVisible({timeout: 10_000}); //this will fail the test case if the element is not visible in 10 seconds

 
    await page.getByRole("link",{name:"Shop"}).click();
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();

});

test('Playwright Test timeout',async ({page})=> {

    test.setTimeout(60*1000); //this will set the timeout for this test case to 60 seconds
    //waitForTimeout(5000); //this will wait for 5 seconds before executing the next line of code
    const slowExpect = expect.configure({timeout: 10_000}); //this will fail the test case if the element is not visible in 10 seconds

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female" );
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button",{name:"Submit"}).click();
    await page.getByText("Success! The Form has been submitted successfully!").isVisible(); //is visible will not fail the test case it will return true or false if the element is visible or not

    //5 seconds default timeout is there in playwright for expect assertions --(timeout :10000) step level
    await slowExpect (page.getByText("Success! The Form has been submitted successfully!")).toBeVisible({timeout: 10_000}); //this will fail the test case if the element is not visible in 10 seconds

 //Global >> to Test level >>  high priority to step level
    await page.getByRole("link",{name:"Shop"}).click({timeout: 15000});
    await slowExpect(page.locator(".my-4").first().toHaveText("Shop")); //this will fail the test case if the element is not visible in 10 seconds
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button").click();

});