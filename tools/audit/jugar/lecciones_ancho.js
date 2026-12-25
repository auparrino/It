/* Todas las pantallas de todas las lecciones, a 390 px: ¿algo se sale de la tarjeta?
 *   cd docs && python3 -m http.server 8811 &   NODE_PATH=$(npm root -g) node tools/audit/jugar/lecciones_ancho.js <idioma>   (un minuto) */
const {chromium}=require("playwright");const l=process.argv[2];
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:"block"});const p=await ctx.newPage();p.on("pageerror",e=>console.log("ERR",e.message));
const u=`http://localhost:${process.env.PUERTO||8811}/?lang=${l}&test`;const ok=()=>p.waitForFunction(()=>window.__test&&document.querySelector("#app h1,#app h2,#app .btn"));await p.goto(u);await ok();
await p.evaluate(()=>{const s=__test.state();s.unlocked=52;s.onboard={step:3,at:1};s.totals.attempts=300;localStorage.setItem(Engine.STORAGE_KEY,JSON.stringify(s))});await p.goto(u);await ok();await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{__test.fast=true;const out=[];let n=0;for(let w=1;w<=52;w++)for(let s=0;s<9;s++){const W=Juez.curso.weeks[w-1];if(!W.lesson||W.boss)continue;const np=(W.lesson.parts||[0]).length;__test.mission("lez",s,w);if(__test.screen()!=="lezione")continue;
 for(let k=0;k<30;k++){n++;const c=document.querySelector("#app .lescard");if(!c)break;const R=c.getBoundingClientRect();for(const e of c.querySelectorAll("td,p,dd,dt,li,h2,.rc-v,.opt,b,span")){const q=e.getBoundingClientRect();if(q.width&&!e.closest("details:not([open])")&&q.right>R.right+1){out.push(w+"."+s+" "+e.tagName+" «"+e.textContent.slice(0,40)+"» +"+Math.round(q.right-R.right));break}}
  const z=__test.solve();if(!z||z==="none"||__test.screen()!=="lezione")break;if(/A entrenar|lista!/.test(document.querySelector("#app").innerText.slice(0,300)))break}}return {n,out:[...new Set(out)]}});
console.log(l,r.n,"pantallas,",r.out.length,"se van:",r.out.slice(0,25).join(" | "));await b.close()})();
