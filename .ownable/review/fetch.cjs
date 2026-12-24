const ids=require("./ids.json"),fs=require("node:fs")
const picks={ridge:9,lake:10,drive:12,studio:20,wash:19,house:25,exterior:29,road:5}
Promise.all(Object.entries(picks).map(async ([key,i])=>{
const url='https://images.unsplash.com/photo-'+ids[i]+'?fit=crop&w=1680&q=82&fm=webp';const response=await fetch(url);if(!response.ok)throw Error(key);const bytes=Buffer.from(await response.arrayBuffer()); console.log(key,bytes.length,response.headers.get('content-type'));fs.writeFileSync('public/assets/'+key+'.webp',bytes)
})).then(()=>fs.writeFileSync("public/assets/credits.txt","Sample photography from Unsplash (https://unsplash.com/license)\n\n"+Object.entries(picks).map(([key,i])=>key+".webp  https://images.unsplash.com/photo-"+ids[i]).join("\n")+"\n"))
