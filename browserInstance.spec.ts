import {chromium,webkit,test} from "@playwright/test" 

test("browse navigation", async () =>{

let webkitBrowser =await webkit.launch({headless:false})

let EdgeBrowser = await chromium.launch({channel:"msedge",headless:false})

let edgeContext = await EdgeBrowser.newContext()

let webkitContext = await webkitBrowser.newContext()

let edgePage = await edgeContext.newPage()

let webkitPage = await webkitContext.newPage()

await edgePage.goto("https://www.redbus.in")

await webkitPage.goto("https://www.flipkart.com")

console.log(await edgePage.title())

console.log(await webkitPage.title())

console.log(await edgePage.url())

console.log(await webkitPage.url())

await EdgeBrowser.close()

await webkitBrowser.close()

})