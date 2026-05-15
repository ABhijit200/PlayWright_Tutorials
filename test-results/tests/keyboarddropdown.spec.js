const { test, expect } = require('@playwright/test')

test("Keyboard function", async function({ page }) {
    await page.goto("https://www.google.com/");
    await page.locator("//textarea[@class='gLFyf']").focus();
    await page.keyboard.type("Playwright Tutorial")
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(3000);
    await page.keyboard.down("Shift");
    await page.waitForTimeout(3000);

    for(let i = 0; i<8; i++){
        await page.keyboard.press("ArrowLeft")
    }
    await page.keyboard.up("Shift");
    await page.waitForTimeout(3000);
    await page.keyboard.press("Backspace");
    await page.waitForTimeout(3000);

    });