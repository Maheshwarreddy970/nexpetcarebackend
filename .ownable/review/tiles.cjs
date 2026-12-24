const { chromium } = require("playwright-core");
(async()=>{
 const browser = await chromium.launch({channel:"chrome",headless:true});
 try {
 const p=await browser.newPage({viewport:{width:1440,height:910}});
 p.on("pageerror",e=>console.log(e.message.slice(0,150)));
 await p.goto("http://localhost:3000/",{waitUntil:"domcontentloaded",timeout:50000});
 await p.frameLocator("iframe").first().locator("#hero").waitFor();
 await p.waitForTimeout(1200);
 await p.screenshot({path:".ownable/review/first.jpg",quality:88});
 const el=p.locator("#templates");
 await el.scrollIntoViewIfNeeded();
 await p.locator(".template-link").last().frameLocator("iframe").locator("#content").waitFor();
 await p.waitForTimeout(1300);
 await el.screenshot({path:".ownable/review/tile.jpg",quality:88});
 await p.locator(".template-link").first().getByRole("link").click();
 console.log("Selected", p.url());
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,300));process.exitCode=1})
