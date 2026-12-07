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

    await page.getByTitle('Sales', {exact:true}).click()

    await page.locator('a[title="Leads"]').click()

    await page.locator('button[name="New"]').click()

    await page.locator('button[name="salutation"]').click()

    await page.getByRole('option', {name: 'Mr.', exact: true}).click()

    await page.getByPlaceholder('Last Name').fill('Alagesan')

    await page.locator('input[name="Company"]').fill("abc_def")

    await page.locator('button[name="SaveEdit"]').click()

    await expect(page.locator('slot[name="primaryField"]').first()).toBeVisible


})