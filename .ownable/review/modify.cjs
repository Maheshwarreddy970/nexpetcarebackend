const fs=require("node:fs");const read=f=>fs.readFileSync(f,"utf8").replaceAll("\r\n","\n");const write=(f,s)=>fs.writeFileSync(f,s);const edit=(f,fun)=>write(f,fun(read(f)));
edit("src/lib/store.ts",s=>s.replace("function db() {",`// Separate the public cache when the same build is run against different stores.
export function storeScope(){
 return local()? \`local:\${localPath()}\` : \`firestore:\${process.env.FIREBASE_PROJECT_ID??"default"}:\${process.env.FIRESTORE_EMULATOR_HOST??""}\`;
}
function db() {`))
edit("src/lib/published.ts",s=>s.replace('import { readDomain, readSite }','import { readDomain, readSite,storeScope }').replace('["ownable-site-v2", id]', '["ownable-site-v2", storeScope(),id]').replace('["ownable-domain-v1", host]', '["ownable-domain-v1",storeScope(), host]'))
edit("tests/smoke.mjs",s=>s.replace('await update("switch", { template: "classic" });',`await update("switch",{template:"blank"});
await update("page",{template:"blank",slug:"home",page:{...article,title:"Blank layout"}});
assert.match((await expect(request("/"+id),200)).text,/Draft body/);
await update("switch", { template: "classic" });`))

