const {test, expect} = require(`@playwright/test`);

test('First Playwright test', async function() {
   //test 1
   //test2 - await 
   
   //await and async comes jointly
});

test.only(`Browser context playwright test`,async({browser}) =>
{
    //chrome Plugin/cookie
    


    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractice/");

    const userName = page.locator("#username");
    const signInButton = page.locator('#signInBtn');
    const cardTitle = page.locator('.card-body a');

    console.log(await page.title());
    await userName.fill("Rajesh");
    await page.locator('[name="password"]').fill("Learning@830$3mK2");
    await signInButton.click();
    //console wait until the message have been shown up
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrect');
    await userName.fill("");
    await userName.fill("rahulshettyacademy");
    await signInButton.click();
    // console.log(await cardTitle.first().textContent());
    // console.log(await cardTitle.nth(1).textContent());
    // console.log(await cardTitle.last().textContent());
    console.log(await cardTitle.allTextContents());

});

// test('Page PalyWright Test', async ({page}) => 
//     { 
//     await page.goto("https://google.com");
//     console.log(await page.title());
//     await expect(page).toHaveTitle("Google");

// }
// );

// test(`Third`,async ({browser}) =>
//     {
//         const context = await browser.newContext();
//         const page = await context.newPage();
//         await page.goto("https://abc.com");
//         console.log(await page.title());
//         await expect(page).toHaveTitle("ABC Network - ABC.com");
//         //css and xpath
//     }

// )