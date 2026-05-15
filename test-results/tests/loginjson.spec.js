const {test,expect} = require('@playwright/test')
const testdata =  JSON.parse(JSON.stringify (require("../package.json")))

test('test the login functionality', async function({page}){
    await page.goto("https://freelance-learn-automation.vercel.app/login");
    await page.locator("//input[@id='email1']").fill(testdata.username);
    await page.locator("//input[@id='password1']").fill(testdata.password);
    
})

