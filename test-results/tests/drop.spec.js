const {test,expect} = require('@playwright/test')

test("Select value from Dropdown", async function({page}){
    await page.goto("https://freelance-learn-automation.vercel.app/signup");
    // Always give the high preference to label then value , index
    await page.locator("//select[@name='state']").selectOption({label:"Goa"})
    await page.waitForTimeout(3000)
    await page.locator("//select[@name='state']").selectOption({label:"Jammu and Kashmir"})
    await page.waitForTimeout(5000)
    await page.locator("//select[@name='state']").selectOption({index:4})
    await page.waitForTimeout(4000)
    const value = await page.locator("//select[@name='state']").textContent()
    console.log("All dropdown value is " +  " " + value);

    await expect(value.includes("Kerala")).toBeTruthy()

    let state = await page.$("#state")
    let allElements = await state.$$("option")
    let ddstatus = false

    for(let i = 0; i<allElements.length; i++){
        let element = await allElements[i]
        let value = await element.textContent()
        if(value.includes("Uttar Pradesh"))
            {
            ddstatus = true
            break
        }

        console.log("Value of dropdown using the for loop " + value)
        
    }

    await expect(ddstatus).toBeTruthy()

    await page.locator("#hobbies").selectOption(['Playing', 'Singing'])
    await page.waitForTimeout(3000)

})