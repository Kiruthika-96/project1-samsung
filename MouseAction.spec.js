import {test, expect} from '@playwright/test'

test.skip("Mouse Hover", async function({page}){

    //launch browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //point hover
    await page.locator('[class="dropbtn"]').hover()
    await page.waitForTimeout(2000)
    //laptops
    await page.locator('//a[text()="Laptops"]').click()
    await page.waitForTimeout(3000)

})

test.skip("Mouse Double Click", async function({page}){

    //launch browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //double click
    await page.locator('//button[text()="Copy Text"]').dblclick()
    await page.waitForTimeout(2000)

})

test.skip("drag and Drop", async function({page}){

    //launch browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //approach - 1

    //await page.dragAndDrop('[id="draggable"]' , '[id="droppable"]')
    //await page.waitForTimeout(2000)

    //Approach - 2
    let source = await page.locator('[id="draggable"]')
    let target = await page.locator('[id="droppable"]')

    //await source.dragTo(target)
    //await page.waitForTimeout(2000)

    //Approach - 3
    await source.hover()
    await page.mouse.down()

    await target.hover()
    await page.mouse.up()
    await page.waitForTimeout(2000)

})

test("Mouse Right Click", async function ({page}){
    
    //launch browser
    await page.goto('https://swisnl.github.io/jQuery-contextMenu/demo.html')

    //Right click
    await page.locator('//span[text()="right click me"]').click({button : 'right'})
    await page.waitForTimeout(4000)

})