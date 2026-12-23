const {test} = require ('@playwright/test');


test.only (`Browser sign up and sign in`,async ({browser}) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

    const password = page.locator('#confirmPassword');
    const userName = page.locator('#userPassword');
    const email = 'rajesh12223@gmail.com';
    const userPassword = "Rajesh@77";

    await page.locator('.btn1').click();
    await page.locator('#firstName').fill("Rajesh");
    await page.locator('#lastName').fill("Yadav");
    await page.locator('#userEmail').fill(email);
    await page.locator('#userMobile').fill('1231231234');
    await userName.fill(userPassword);
    await password.fill(userPassword);
    await page.locator('input[type="checkbox"]').click();
    // await page.locator('#login').click();
    // await page.locator('.btn.btn-primary').click();
    // .btn.btn-primary
// Click Register
    await page.locator('#login').click();

    // Wait for success screen and click Login button
    await page.getByRole('button', { name: 'Login' }).click();

    // Sign in with the new account
    await page.locator('#userEmail').fill(email);
    await page.locator('#userPassword').fill(userPassword);
    await page.locator('#login').click();

    // await page.locator('#userEmail').fill(email);
    // await page.locator('#userPassword').fill(userPassword);
    // await page.locator('#login').click();


}
);
