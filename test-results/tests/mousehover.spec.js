const {test, expect} = require('@playwright/test')

test ("Mouse hover", async function({page}){
    await page.goto("https://www.ebay.com/");
    await page.locator("//span[text()='Motors']").hover();
    await page.locator("//a[text()='Motorcycle and scooter parts']").click();
})