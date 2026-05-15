const { test, expect } = require('@playwright/test')

test("Keyboard function", async function({ page }) {
    await page.goto("https://www.google.com/");
    await page.locator("//textarea[@class='gLFyf']").type("Playwright");
    await page.keyboard.press("Control+A");
    await page.keyboard.press("Control+C")
    await page.keyboard.press("Backspace");
    await page.keyboard.press("Control+V")
});