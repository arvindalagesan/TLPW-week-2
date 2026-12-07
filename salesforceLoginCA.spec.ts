import{test,expect} from "@playwright/test"

test("Salesforce Login", async({page}) => {

    await page.goto("https://orgfarm-8c3af0bdae-dev-ed.develop.my.salesforce.com/")

    await page.locator('input[name="username"]').fill("arvindalagesan@gmail.com")

    await page.locator('input[id="Login"]').click()

    await page.locator('input[type="password"]').fill("Arvind@041095")

    await page.locator('input[name="Login"]').click()

})