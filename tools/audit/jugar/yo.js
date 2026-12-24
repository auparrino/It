/* El bot que juega como el alumno.  node yo.js <idioma> <semana> <sesiones> [semilla]
   3 días por semana, 10-12 minutos por vez, se equivoca como hispanohablante, corta cuando se aburre. */
const {chromium}=require("playwright"),fs=require("fs");
const [l,wk0,nses,seed]=[process.argv[2],+process.argv[3]||1,+process.argv[4]||3,+process.argv[5]||7];
const B=(process.env.SALIDA||require("os").tmpdir()+"/yo")+"/"+l+"-"+wk0;fs.mkdirSync(B,{recursive:true});for(const f of fs.readdirSync(B))fs.unlinkSync(B+"/"+f);
let z=seed*7919+1;const R=()=>(z=(z*16807)%2147483647)/2147483647,P=a=>a[Math.floor(R()*a.length)];
const DAY=864e5,OFF=[0,2,4,7,9,11,14,16,18,21];let T0=Date.parse("2027-01-04T20:10:00-03:00");
const log=[],say=(...a)=>log.push(a.join(" ")),plaga=[];const flat=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function lev(a,b){const d=[...Array(a.length+1)].map((_,i)=>[i]);for(let j=0;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]));return d[a.length][b.length]}
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:"block"});const p=await ctx.newPage();
p.on("pageerror",e=>plaga.push("ERROR DE CÓDIGO "+e.message));p.on("dialog",d=>d.accept());
let sim=T0;await p.clock.install({time:sim});await p.clock.resume();
const url=`http://localhost:${process.env.PUERTO||8742}/?lang=${l}&test`;
const abrir=async()=>{await p.goto(url,{waitUntil:"load"});await p.waitForFunction(()=>window.__test&&document.querySelector("#app h1,#app h2,#app .btn"),null,{timeout:30000});await p.evaluate(()=>{__test.fast=true})};
await abrir();
if(wk0>1){await p.evaluate(w=>{const s=__test.state();s.unlocked=w;s.onboard={step:3,at:1};s.totals.attempts=300;for(let i=1;i<w;i++){(s.read=s.read||{})[i]=1;s.weekStats[i]={attempts:60,right:50,dominated:true,domPct:90,rondas:{elegir:{pct:90,n:1},escribir:{pct:90,n:1},mezclar:{pct:90,n:1}}}}localStorage.setItem(Engine.STORAGE_KEY,JSON.stringify(s))},wk0);await abrir()}
const visto={},foto=async n=>{if(visto[n])return;visto[n]=1;await p.screenshot({path:`${B}/${String(Object.keys(visto).length).padStart(2,"0")}-${n.replace(/[^\w-]/g,"_")}.png`})};
const lineas={};for(let s=0;s<nses;s++){
 sim=T0+OFF[s%10]*DAY+Math.floor(s/10)*23*DAY;await p.clock.setSystemTime(sim);await abrir();
 let secs=0,presu=(9+R()*5)*60,seguidos=0,ult="",racha={},igual=0,antes="",vio={},pant=0,fin="",ejer=0,mal=0,leyo=0;
 const tick=async x=>{secs+=x;sim+=x*1000;await p.clock.setSystemTime(sim)};
 say(`\n=== ${l} · sesión ${s+1} · día ${OFF[s%10]} · semana ${await p.evaluate(()=>__test.state().unlocked)} · tengo ${Math.round(presu/60)} min`);
 let cortar=false,vagar=R()<.35;
 for(let g=0;g<400;g++){
  const q=await p.evaluate(()=>{const vis=e=>e&&e.offsetParent&&!e.disabled;document.querySelectorAll("[data-yo]").forEach(e=>delete e.dataset.yo);const a=document.querySelector("#app"),it=__test.item(),r=__test.round();
   const fb=document.querySelector("#fb,.feedback");const t=a.innerText;
   return{str:[...document.querySelectorAll("button")].some(x=>x.offsetParent&&/^Empezar ›/.test(x.innerText)),sc:__test.screen(),t,ov:document.documentElement.scrollWidth>innerWidth+2,bad:(t.match(/undefined|NaN|\[object|null\b/)||[""])[0],
    it:it&&{id:it.id,type:it.type,src:it.src,prompt:it.prompt,stem:it.stem,o:it.options,a:it.answer,note:it.note},i:r&&r.i,n:r&&r.items&&r.items.length,k:r&&r.kind,arg:r&&r.arg,ans:r&&r.answered,
    nx:!!vis(document.querySelector("#next")),fb:fb&&vis(fb)?fb.innerText:"",
    bt:[...a.querySelectorAll("button,a.btn,summary")].filter(vis).map((x,i)=>{x.dataset.yo=i;return{i,id:x.id,c:x.className,t:x.innerText.replace(/\s+/g," ").trim().slice(0,90),d:Object.keys(x.dataset).filter(k=>k!=="yo").join(",")}}),
    inp:!!vis([...a.querySelectorAll("input[type=text],textarea,input:not([type])")][0]),les:!!document.querySelector("[data-lq],[data-ln]")}});
  const clave=q.sc+"|"+(q.it?q.it.id+q.ans:"")+"|"+q.t.length+"|"+q.t.slice(0,300);igual=clave===antes?igual+1:0;antes=clave;
  if(q.bad)plaga.push(`«${q.bad}» en pantalla ${q.sc} (${q.it?q.it.id:""})`);if(q.ov)plaga.push(`se va de ancho: ${q.sc} ${q.it?q.it.id:""}`);
  if(igual>=4){plaga.push(`TRABADO en ${q.sc} ${q.it?q.it.id+" "+q.it.type:""}: ${q.bt.map(x=>x.t).slice(0,8).join(" / ")}`);await p.screenshot({path:`${B}/trabado-${s}-${g}.png`});if(q.it)await p.evaluate(()=>__test.solve());else{await p.evaluate(()=>document.querySelector("#nav button")&&document.querySelector("#nav button").click())}await p.waitForTimeout(120);if(igual>=7){fin="me trabé";break}continue}
  if(q.str){await p.evaluate(()=>{const b=[...document.querySelectorAll("button")].filter(x=>x.offsetParent&&/^Empezar ›/.test(x.innerText))[0];b&&b.click()});say("  (cartel de estrategia: lo cierro)");await tick(4);igual=0;continue}
  const tap=async x=>{await p.evaluate(i=>{const e=document.querySelector(`[data-yo="${i}"]`);if(e){e.scrollIntoView({block:"center"});e.click()}},x.i)};
  const has=f=>q.bt.filter(f);
  if(q.sc!==ult){pant++;await foto(q.sc+(q.it?"-"+q.it.type:""));ult=q.sc}
  if(secs>presu)cortar=true;
  // ---- un ejercicio
  if(q.sc==="gioco"&&q.it){
   if(q.nx){if(q.fb){await foto("fb-"+(q.it.src||q.it.type));await tick(1.5+Math.min(9,q.fb.length/28))}await p.evaluate(()=>document.querySelector("#next").click());await p.waitForTimeout(60);continue}
   const f=q.it.type+"|"+(q.it.prompt||"").slice(0,34);racha[f]=(racha[f]||0)+1;
   const kk="v:"+q.it.id;if(vio[kk]&&!/^v:v:/.test(kk))vio[kk]++;else vio[kk]=1;ejer++;await foto("it-"+q.k+"-"+q.it.type);
   const op=has(x=>/\bopt\b/.test(x.c)),diff={card:0,word:0,intro:0}[q.it.type]===0;
   if(op.length>1){
    const sabe=R()<(q.k==="review"?.84:.74);let el=op.find(x=>x.t===String(q.it.a).replace(/\s+/g," ").trim());
    if(!el){el=op.find(x=>flat(x.t).includes(flat(q.it.a)))||op[0]}
    if(!sabe){const m=op.filter(x=>x!==el).sort((a,c)=>lev(flat(a.t),flat(q.it.a))-lev(flat(c.t),flat(q.it.a)));el=R()<.7?m[0]:P(m)||el;mal++}
    say(`  [${q.k}${q.arg?":"+q.arg:""} ${q.i+1}/${q.n}] ${q.it.prompt||""} | ${String(q.it.stem||"").slice(0,110)} | ${op.map(x=>(x===el?"→":"")+x.t).join(" · ")}${sabe?"":"  ✗ era "+q.it.a}`);
    await tick(4+(q.it.stem||"").length/14+op.length);await tap(el)
   }else if(q.inp){
    const sabe=R()<.6;let w=String(Array.isArray(q.it.a)?q.it.a[0]:q.it.a||"").split("|")[0].trim();
    if(!sabe){mal++;const c=P(["tilde","letra","fin"]);w=c==="tilde"&&flat(w)!==w.toLowerCase()?flat(w):c==="letra"&&w.length>3?w.slice(0,2)+w.slice(3):w.slice(0,-1)+P(["a","o","e","s"])}
    say(`  [${q.k}${q.arg?":"+q.arg:""} ${q.i+1}/${q.n}] ${q.it.prompt||""} | ${String(q.it.stem||"").slice(0,110)} | escribo «${w}»${sabe?"":"  ✗ era "+q.it.a}`);
    await tick(8+w.length*.7);
    await p.evaluate(v=>{const i=[...document.querySelectorAll("#app input[type=text],#app textarea,#app input:not([type])")].filter(x=>x.offsetParent&&!x.disabled)[0];i.focus();i.value=v;i.dispatchEvent(new Event("input",{bubbles:true}));i.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true}))},w);
    await p.waitForTimeout(60);const st=await p.evaluate(()=>{const b=[...document.querySelectorAll("#app button")].filter(x=>x.offsetParent&&!x.disabled&&/Comprobar|Corregir|Ver|Listo|Controlar/i.test(x.innerText))[0];if(!(__test.round()||{}).answered&&b){b.click();return b.innerText}return ""})
   }else{say(`  [${q.k} ${q.i+1}/${q.n}] ${q.it.type}: ${q.it.prompt||""} ${String(q.it.stem||q.it.a||"").slice(0,70)}`);await tick(q.it.type==="card"||q.it.type==="word"||q.it.type==="intro"?5:14);await p.evaluate(()=>__test.solve())}
   await p.waitForTimeout(70);
   if(q.i===0)racha={[f]:1};
   if(cortar&&secs>presu+240){say("  ✂ corto a la mitad de la ronda ("+(q.i+1)+"/"+q.n+")");fin="corté a la mitad";break}
   continue}
  // ---- leer
  if(/lettura|puntata|reale|eligiendo|expediente|libro|bib|cadena|teoria|lezione|debate/.test(q.sc)&&!vio["leido"+clave]){vio["leido"+clave]=1;const nuevas=q.t.split("\n").filter(x=>x.trim()&&!lineas[x]);nuevas.forEach(x=>lineas[x]=1);const n=nuevas.join(" ").length/17;leyo+=Math.min(n,150);await tick(Math.min(n,150));if(!/lezione/.test(q.sc)||1)say(`  (${q.sc}) ${(/lezione/.test(q.sc)?nuevas.join(" ~ "):q.t).replace(/\s+/g," ").slice(0,260)}`)}
  const quiz=has(x=>/lq|ln|an$|puq|pug|exo|exa/.test(x.d)&&/opt/.test(x.c)),mc=has(x=>/data-?el|mal|elo|eop/.test(x.d)||/\bel-?op|ch\b/.test(x.c));
  if(quiz.length>1){const el=P(quiz);say(`  (${q.sc}) elijo «${el.t}» entre ${quiz.map(x=>x.t).join(" · ")}`);await tick(5);await tap(el);await p.waitForTimeout(q.sc==="puntata"?750:480);continue}
  if(q.sc==="eligiendo"||q.sc==="cadena"||q.bt.some(x=>x.id==="elplain")){const o=await p.evaluate(()=>{const bs=[...document.querySelectorAll("#app .el-op,#app [data-elo],#app [data-el]")].filter(x=>x.offsetParent&&!x.disabled);if(!bs.length)return null;const e=bs[Math.floor(Math.random()*bs.length)];e.click();return e.innerText});if(o){await tick(3);continue}}
  // ---- a dónde ir
  const main=has(x=>/^(siguepaso|lesnext|lesnext2|lquiz|pudone|exgo|elfin|lesplay|obnext|obgo|obstart|elgo|exhome|puhome|backweek|lesgo|lesdone)$/.test(x.id));
  if(q.sc==="risultato"){await foto("res-"+q.k);say(`  ▸ resultado ${q.k}: ${q.t.replace(/\s+/g," ").slice(0,330)}`);await tick(12);
   if(cortar||seguidos>=3&&R()<.6){const c=has(x=>/Listo por hoy/.test(x.t))[0];if(c)await tap(c);fin=cortar?"se me fue el rato":"me cansé de ejercitar";say("  ✂ "+fin);break}
   seguidos++;const hi=has(x=>x.d.includes("hi"))[0];if(hi&&R()<.4){say("  → sigo el hilo: "+hi.t);await tap(hi);await p.waitForTimeout(600);continue}
   const air=has(x=>x.id==="aire")[0];if(air&&R()<.5){say("  → cambio de aire: "+air.t);await tap(air);await p.waitForTimeout(300);continue}const c=has(x=>x.id==="siguepaso"||x.id==="backweek")[0]||main[0]||q.bt.find(x=>/btn/.test(x.c));if(!c){plaga.push("sin salida en risultato "+q.k);break}await tap(c);await p.waitForTimeout(150);continue}
  if(q.sc==="oggi"||q.sc==="briefing"){
   if(cortar){fin="se me fue el rato";break}
   const op=has(x=>/mk|kind|ma\b/.test(x.d)||/paso|step/.test(x.c)),go=has(x=>/^(go|seguir|hero|toca|next)/i.test(x.id)||/\btoca\b|cta|hero/.test(x.c))[0];
   say(`  (${q.sc}) ${q.t.replace(/\s+/g," ").slice(0,300)}`);await tick(6);
   const lind=has(x=>x.d.includes("ex")||x.d.includes("pu"))[0];
   let c=(vagar&&lind&&!vio.lind)?(vio.lind=1,lind):go||has(x=>/\bbtn\b/.test(x.c)&&!/ghost/.test(x.c))[0]||op[0]||q.bt[0];
   if(!c){plaga.push("nada para tocar en "+q.sc);break}say("  → "+c.t);await tap(c);await p.waitForTimeout(200);continue}
  const c=main[0]||has(x=>/\bbtn\b/.test(x.c)&&!/ghost/.test(x.c))[0]||has(x=>/opt|card|tab/.test(x.c))[0]||q.bt[0];
  if(!c){plaga.push("nada para tocar en "+q.sc);break}if(q.sc!=="lezione")say(`  (${q.sc}) → ${c.t}`);await tick(2);await tap(c);await p.waitForTimeout(q.sc==="expediente"?480:120);
 }
 const rep=Object.entries(vio).filter(([k,v])=>v>2&&k.startsWith("v:")).map(([k,v])=>k.slice(2)+"×"+v),mono=Object.entries(racha).filter(([,v])=>v>7).map(([k,v])=>k+" ×"+v);
 say(`=== fin: ${fin||"?"} · ${Math.round(secs/60)} min · ${ejer} ejercicios, ${mal} mal · leí ${Math.round(leyo/60)} min · repetidos: ${rep.join(", ")||"no"} · monótono: ${mono.join(", ")||"no"}`);
}
say("\nPROBLEMAS:\n"+([...new Set(plaga)].join("\n")||"ninguno"));fs.writeFileSync(B+"/log.txt",log.join("\n"));console.log(l,wk0,"·",log.filter(x=>/^===? ?fin|=== fin/.test(x)).join("\n"),log[log.length-1]);await b.close()})().catch(e=>{console.log("SE CAYÓ",e.message);fs.writeFileSync(B+"/log.txt",log.join("\n"));process.exit(1)});
