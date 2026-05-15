const {test , expect} = require('@playwright/test')

test.use({viewport:{width:1500, height:1000}})

test('Verify the error message', async function ({page}){
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder("Username").type("Admin", {delay: 300})
    await page.getByPlaceholder("Password").type("amin12345", {delay: 300})
    await page.locator("//button[@type='submit']").click();
    const errormessage = await page.locator("//p[text()='Invalid credentials']").textContent()
    console.log("Error message is " + errormessage );
    expect(errormessage.includes("Invalid")).toBeTruthy();
    expect(errormessage==="Invalid credentials").toBeTruthy();
})