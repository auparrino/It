// recorre un caso leyendo mal 2 papeles, acusa mal, relee, acusa bien. node caso.js <l> <id> <semana>
const {chromium}=require("playwright");const S=(process.env.FOTOS||require("os").tmpdir()+"/fotos")+"/";const [,,l,id,w]=process.argv;(async()=>{const b=await chromium.launch();const p=await (await b.newContext({viewport:{width:390,height:844},serviceWorkers:"block"})).newPage();p.on("pageerror",e=>console.log("ERR",e.message));
await p.goto(`http://localhost:${process.env.PUERTO||8742}/?lang=${l}&test`);await p.waitForFunction(()=>window.__test&&document.querySelector("#app .btn"),null,{timeout:30000});
await p.evaluate(([id,w])=>{const s=__test.state();s.unlocked=+w;s.onboard={step:3,at:1};s.totals.attempts=300;__test.mission("expediente",id,+w)},[id,w]);
let k=0;const shot=async n=>{await p.waitForTimeout(350);await p.screenshot({path:S+`ex-${l}-${k++}.png`,fullPage:true});console.log(k-1,n,await p.evaluate(()=>document.documentElement.scrollWidth))};
await shot("intro");await p.click("#exgo");const D=await p.evaluate(id=>Expediente.byId(id).docs.map(d=>[d.a,d.o.length]),id);
for(let i=0;i<D.length;i++){await p.waitForTimeout(150);if(i===0||i===3)await shot("papel "+(i+1));const v=(i===1||i===2)?(D[i][0]+1)%D[i][1]:D[i][0];await p.click(`[data-exo="${v}"]`);await p.waitForTimeout(500)}
await shot("libreta");const [a,n]=await p.evaluate(id=>{const c=Expediente.byId(id);return[c.a,c.o.length]},id);await p.click(`[data-exa="${(a+1)%n}"]`);await shot("acuso mal");
await p.click('[data-exd="1"]');await p.waitForTimeout(200);await shot("releo");await p.click(`[data-exo="${D[1][0]}"]`);await p.waitForTimeout(500);await p.click(`[data-exa="${a}"]`);await shot("fin");
await p.evaluate(()=>document.querySelector("#exhome").click());await p.waitForTimeout(300);console.log("vuelve a",await p.evaluate(()=>[__test.screen(),JSON.stringify(__test.state().casos)]));await b.close()})().catch(e=>{console.log("X",e.message.slice(0,300));process.exit(1)})
