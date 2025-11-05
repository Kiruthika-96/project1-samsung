//BUILT IN LOCATORS

import {test, expect} from '@playwright/test'

test("Builtin locators", async function({page}){

    //lanch browser

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    //ALT TEXT

    let orangeLogo = await page.getByAltText("company-branding")
    await expect(orangeLogo).toBeVisible()

    //PLACEHOLDER

    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')

    //Role

    await page.getByRole("button", {name: "Login"}).click()

    await page.waitForTimeout(3000)

    //TEXT

    let userName = await page.locator('[class="oxd-userdropdown-name"]').textContent()
    await expect(await page.getByText(userName)).toBeVisible()

    //LABEL

    await expect(page.getByLabel("Sidepanel")).toBeVisible()

    //TITLE

    await page.getByTitle('Help').click()

    //test id

    //refer the playwright.dev



})