import{test,expect} from "@playwright/test"

test("editLead", async({page}) => {

    await page.goto("http://leaftaps.com/opentaps/control/main")

    await page.locator('input[id="username"]').fill("democsr2")

    await page.locator('input[id="password"]').fill("crmsfa")

    await page.locator('input[type="submit"]').click()

    await page.locator('//a[contains(text(),"CRM/SFA")]').click()

    await page.locator('//a[contains(text(),"Leads")]').click()

    await page.locator('//a[contains(text(),"Create Lead")]').click()

    await page.locator('input[id="createLeadForm_companyName"]').fill("arvind&company")

    await page.locator('input[id="createLeadForm_firstName"]').fill("Arvind")

    await page.locator('input[id="createLeadForm_lastName"]').fill("Alagesan")

    await page.locator('input[value="Create Lead"]').click()

    await page.locator('//a[contains(text(),"Edit")]').click()

    await page.locator('input[id="updateLeadForm_companyName"]').fill("bain&company")

    await page.locator('input[value="Update"]').click()




})