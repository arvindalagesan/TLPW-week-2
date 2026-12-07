import{test} from "@playwright/test"

test("playwrightLocators", async({page}) =>
{

    await page.goto("https://parabank.parasoft.com/parabank/index.htm")

    await page.getByRole('link',{name:"Forgot login info?"}).click()

    await page.getByTitle('ParaBank',{exact:true}).click()  

    await page.getByText('Locations',{exact:true}).first().click()

    await page.getByRole('button').and(page.locator('[data-toggle')).click()
    
    await page.locator('input[name="search"]').fill("chennai")

   //await page.getByPlaceholder('Search').click()

   //await page.getByPlaceholder('Search').fill("chennai")



} )