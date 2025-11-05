//pagination web table

const {test, expect} = require('@playwright/test')

test("Pagination Web Table", async ({page})=>{

    //lanch Browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //pagination web table
    let paginationTable = await page.locator('//table[@id="productTable"]')

    //COLUMNS
    let tableColumns = await paginationTable.locator('//thead//tr//th')
    console.log("Table Columns :" , await tableColumns.count())

    //ROWS
    let tableRows = await paginationTable.locator('//tbody//tr')
    console.log("Table Rows:", await tableRows.count())

    //1. select a product -> table//tbody//tr//td//input
    let selectedProduct = await tableRows.filter({

        has : await page.locator('td'),
        hasText : "Tablet"
    })
    await selectedProduct.locator('input').click()
    await page.waitForTimeout(3000)


    //2. select multiple check boxes
    await multiProducts(page, tableRows, "Smartphone")
    await multiProducts(page, tableRows, "wireless Earbuds")
    await page.waitForTimeout(5000)

    //3. Read the Data's
    //for(let i=0; i < await tableRows.count(); i++){

        //let tds = await tableRows.nth(i).locator('td')
       // console.log(await tds.allTextContents())

    //for(let j=0; j< await tds.count(); j++){

        //let datas =await tds.nth(j).allTextContents()
       // console.log(await datas.trim())
   // }
   // }

    //Approach 2

    let products = await page.$$('//table[@id="productTable"]//tbody//tr//td')

    //for(const element of products){
       // let texts = await element.textContent()
       // console.log(await texts.trim())
    //}

    //Read all the pages datas

    let pages = await page.locator('//ul[@id = "pagination"]//li//a')
    console.log("WebTable Pages Count:", await pages.count())

    for (let k=0; k< await pages.count(); k++){

        if(k>0){
            await pages.nth(k).click()
        }
    for(let i=0; i < await tableRows.count(); i++){

        let tds = await tableRows.nth(i).locator('td')
        //console.log(await tds.allTextContents())

    for(let j=0; j< await tds.count(); j++){

        let datas =await tds.nth(j).textContent()
        console.log(await datas.trim())
    }
    }

    }

    await page.waitForTimeout(4000)
})

//re-Usable Function

async function multiProducts(page, tableRows, name)
{
    let selectedProduct = await tableRows.filter({

        has : await page.locator('td'),
        hasText : name
    })
    await selectedProduct.locator('input').click()

}