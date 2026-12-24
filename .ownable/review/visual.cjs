const {chromium}=require("playwright-core");
const assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({channel:"chrome",headless:true});
 try{
 const page=await browser.newPage({viewport:{width:1440,height:906}});
 page.on("pageerror",err=>console.log("ERROR",err.message.slice(0,160)));
 page.on("console",msg=>{if(msg.type()==="error")console.log("CONSOLE",msg.text().slice(0,160))})
 page.setDefaultTimeout(18000);
 async function snap(key,width=1440,height=906){
 await page.setViewportSize({width,height});
 await page.evaluate(()=>document.fonts.ready);
 await page.waitForTimeout(700);
 console.log(key,await page.evaluate(()=>({width:document.documentElement.scrollWidth,bar:document.querySelector(".editor-top").scrollWidth,frames:document.querySelectorAll("iframe").length, measured:document.querySelector(".section-size")?.textContent})));
 await page.screenshot({path:".ownable/review/"+key+".jpg",type:"jpeg",quality:88,timeout:15000})
 }
 const origin="http://localhost:3000";
 const go=async path=>{await page.goto(origin+path,{waitUntil:"domcontentloaded",timeout:45000});await page.frameLocator("iframe").first().locator("#content").waitFor()};
 const click=name=>page.getByRole("button",{name,exact:true}).click();
 await go("/");
 await page.locator(".showcase").scrollIntoViewIfNeeded();
 await snap("live");
 await click("Assets");
 await snap("assets");
 await go("/preview?template=classic");
 await snap("classic",1280,850);
 await click("Phone");
 await snap("mobileFrame",1280,850);
 await click("Desktop");
 await snap("narrow",1024,750);
 await snap("tiny",320,685);
 await click("Layers");
 await snap("tinyLayers",390,844);
 await click("Inspector");
 await snap("tinyInspector",390,844);
 await go("/");
 await page.locator(".showcase").scrollIntoViewIfNeeded();
 await snap("embedded",390,844);
 } finally {await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,600));process.exitCode=1})
