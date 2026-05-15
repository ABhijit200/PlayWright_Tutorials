const { test, expect } = require('@playwright/test')

test("Handle Auto Suggestion function", async function({ page }) {
    await page.goto("https://www.google.com/");
    await page.locator("//textarea[@class='gLFyf']").type("Playwright");
    await page.waitForSelector("//div[@role='presentation']")
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");

    });

test("This is the second program", async function({page}){
    await page.goto("https://www.google.com/");
     await page.locator("//textarea[@class='gLFyf']").type("Mukesh otwani");
    await page.waitForSelector("//div[@role='presentation']");
    const elements = await page.$$("//div[@role='presentation']")
    for(let i=0; i<elements.length; i++){
        const text = await elements[i].textContent()

        if(text.includes('Playwright')){
            await elements[i].click()
            break;
        }
    }
})    