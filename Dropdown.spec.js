//DROP DOWNS

import {test,expect} from '@playwright/test'

test.only("DROP DOWN", async function({page}){

    //LANCH BROWSER

    await page.goto("https://testautomationpractice.blogspot.com/")

    //country dropdown

    let countryDD = await page.locator('//select[@id="country"]')

    //Approach - 1(visible Text)

    await countryDD.selectOption('India')
    await page.waitForTimeout(3000)


    //approach - 2(label)

    await countryDD.selectOption({label : "Japan"})
    await page.waitForTimeout(3000)


    //approach 3(value)

    await countryDD.selectOption({value : "france"})
    await page.waitForTimeout(3000)

    //approach 4(index)

    await countryDD.selectOption({index : 2})
    await page.waitForTimeout(3000)

    //ASSERTION

    await expect(await page.locator('//select[@id="country"]//option')).toHaveCount(10)
    await expect((await page.$$('//select[@id="country"]//option')).length).toBe(10)

})

test ("multiple Dropdown", async ({page}) => {
    //lanch browser

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator('[id="colors"]').selectOption(['Red', 'Green', 'Red'])
    await page.waitForTimeout(3000)

    await page.locator('[id="colors"]').selectOption([{label : "Red"}, {value : "green"}, {index : 4}])
    await page.waitForTimeout(3000)
})