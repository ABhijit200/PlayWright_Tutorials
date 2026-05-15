const{test, expect} = require('@playwright/test')
const { title } = require('node:process')

test('Verify the application title', async ({page}) =>{
    await page.goto("https://www.google.com/")
    const url = await page.url()
    console.log("Title is " + url)
    console.log("Title is " + title)
    await expect(page).toHaveTitle("Google")

})