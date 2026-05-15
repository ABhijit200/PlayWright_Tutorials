const {test, expect} = require('@playwright/test')

test("Upload file", async function({page}){
    await page.goto("https://the-internet.herokuapp.com/upload");
    await page.locator("//input[@name='file']").setInputFiles("D:\\Users\\V89062891\\Desktop\\hw.png");
    await page.locator("//input[@class='button']").click();
    expect(await page.locator("//h3[text()='File Uploaded!']")).toHaveText("File Uploaded!");

})