const {chromium}=require(process.env.TEMP+"/ownable-checks/node_modules/playwright-core");
const fs=require("node:fs");
const assert=require("node:assert/strict");
const origin="http://localhost:3000";
const dash="/dashboard/auto-detailing/tst";
require("@next/env").loadEnvConfig(process.cwd(),true);
(async()=>{
 const browser=await chromium.launch({executablePath:"C:/Program Files/Google/Chrome/Application/chrome.exe",headless:true});
 try{
 const page=await browser.newPage({viewport:{width:1440,height:930}});
 page.on("pageerror",err=>console.log("ERROR",err.message.slice(0,200)));
 page.on("console",msg=>{if(msg.type()==="error")console.log("CONSOLE",msg.text().slice(0,200))})
 page.setDefaultTimeout(25000);
 async function navigate(url){
 const res=await page.goto(origin+url,{timeout:90000,waitUntil:"domcontentloaded"});
 console.log(url,res.status());assert.equal(res.status(),200);
 await page.waitForTimeout(800);
 }
 async function snap(key){
 await page.evaluate(()=>document.fonts.ready);
 await page.waitForTimeout(750);
 console.log(key,await page.evaluate(()=>({width:document.documentElement.scrollWidth,frames:document.querySelectorAll("iframe").length})));
 await page.screenshot({path:".ownable/review/"+key+".jpg",type:"jpeg",quality:85,timeout:15000})
 }
 await navigate("/");
 await page.locator("iframe").first().waitFor();
 await snap("landing");
 await navigate(dash);
 const login=await page.request.post(origin+"/api/manage",{headers:{Origin:origin},data:{op:"root-login",password:process.env.ROOT_ADMIN_PASSWORD}});
 console.log("login",login.status());assert.equal(login.status(),200);
 const local=JSON.parse(fs.readFileSync(".ownable/data.json")).sites.tst;
 if(process.argv.includes("--enable")&&!local.templates.classic.pages.contact.enabled){
   assert.equal(local.industry,"auto-detailing");assert.equal(local.template,"classic");
   fs.copyFileSync(".ownable/data.json",".ownable/review/before-contact.json",fs.constants.COPYFILE_EXCL);
   const changed=await page.request.post(origin+"/api/manage",{headers:{Origin:origin},data:{op:"toggle",id:"tst",industry:local.industry,template:local.template,slug:"contact",enabled:true,revision:local.revision}});
   console.log("enable local contact",changed.status());assert.equal(changed.status(),200);
   const after=JSON.parse(fs.readFileSync(".ownable/data.json")).sites.tst;
   assert.equal(after.templates.classic.pages.contact.enabled,true);
 }
 await navigate(dash);
 await page.locator("iframe").first().waitFor();
 await snap("dash");
 await navigate(dash+"/edit/home");
 await page.locator("iframe").waitFor();
 await snap("edit");
 await page.getByRole("button",{name:"Phone",exact:true}).click();
 await snap("phone");
 for(const tail of ["","/about","/services","/contact"]){await navigate("/tst"+tail)}
 await snap("contact");
 await page.setViewportSize({width:390,height:844});
 for(const [path,name] of [["/","mhome"],[dash,"mdash"],[dash+"/edit/home","medit"],["/tst","mtenant"]]){
    await navigate(path);
    await snap(name);
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,400));process.exitCode=1})
