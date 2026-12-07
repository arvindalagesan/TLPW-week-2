import{test} from "@playwright/test"

test("leaftapsLogin", async ({page}) =>  
{

    await page.goto("https://leaftaps.com/opentaps/control/main")

    await page.getByRole('textbox',{name:"Username"}).fill('democsr2')

    await page.getByLabel("Password").fill('crmsfa')

    await page.getByRole('button',{name:"Login"}).click()



})