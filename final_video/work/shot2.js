const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});await p.goto('file://'+process.cwd()+'/cards2.html');await p.waitForTimeout(600);
for(const id of ['t1','t2','t3','end']){await p.evaluate(i=>{document.querySelectorAll('.c').forEach(e=>e.style.display='none');document.getElementById(i).style.display='flex'},id);await p.screenshot({path:id+'.png',omitBackground:false});}
await b.close()})()
