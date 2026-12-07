import{test,expect} from "@playwright/test"

test("createLead", async({page}) => {

   await page.goto("https://login.salesforce.com/")

    await page.getByPlaceholder('Enter your email address...').fill("arvindalagesan@gmail.com")

    await page.getByText('Continue').click()

    await page.locator('input[type="password"]').fill("Arvind@041095")

    await page.getByText('Log In', {exact: true}).click()

    await page.waitForTimeout(20000)

    await page.context().storageState({path:'Data/sflogin.json'})
    
    await page.getByText('App Launcher').click()

    await page.locator('//button[contains(text(),"View All")]').click()

    await page.locator('a[data-label="Individuals"]').click()

    await page.locator('input[name="Individual-search-input"]').click()

    await page.locator('(//tbody//tr//a)[1]').click()

    await page.getByText('Edit', {exact: true}).click()

    await page.locator('(//a[@role="combobox"])[1]').click()

   await page.locator('//a[@role="option" and @title="Mr."]').click()

    await page.getByPlaceholder('First Name').fill('Arvind')

    await page.locator('button[title="Save"]:enabled').click()

    await expect(page.getByText('Mr. Arvind')).toBeVisible()

})