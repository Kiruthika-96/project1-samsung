//check box

let {test,expect} = require ('@playwright/test')

test ("checkbox", async function({page}){

    //LANCH BROWSER

    await page.goto("https://testautomationpractice.blogspot.com/")

    //single check Box

    await page.locator('[id="sunday"]').check()
    await expect(page.locator('#sunday').isChecked()).toBeTruthy()
    
    await page.waitForTimeout (3000)

    //Multiple check boxes

    let multipleChecks = [
        await page.locator('[id="tuesday"]'),
        await page.locator('//input[@id="friday"]'),
        await page.locator('[id="saturday"]')
        
    ]

    for (const element of multipleChecks){

        await element.check()
        await expect(element).toBeChecked()

    }
    await page.waitForTimeout(2000)

    for (const element of multipleChecks){
        if(await expect((element).isChecked()).toBeTruthy()){
            await element.uncheck()
        }
        await page.waitForTimeout(2000)

    }

})
