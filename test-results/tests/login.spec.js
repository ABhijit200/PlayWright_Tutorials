const {test, expect} = require('@playwright/test')

test.use({viewport:{width:1000, height:800}})
test('Loginin to Orange HRMS', async function ({page}) {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder("Username").fill("Admin",{delay:200})
    // await page.waitForTimeout(3000)
    await page.locator("//input[@placeholder='Password']").fill("admin123", {delay:200})
    // await page.waitForTimeout(3000)
    await page.locator("//button[@type='submit']").click()
    // await page.waitForTimeout(3000)

    await expect(page).toHaveURL(/dashboard/);

    await page.locator("//span[@class='oxd-userdropdown-tab']").click();
    await page.locator("//a[text() ='Logout']").click();
    // await page.waitForTimeout(3000)

    await expect(page).toHaveURL(/login/)

});