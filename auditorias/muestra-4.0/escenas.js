function Escena(L,N){
var o='',c=function(d,n){return N?n:d},rnd=(function(z){return function(){z=(z*16807)%2147483647;return z/2147483647}})(L.charCodeAt(0)*31+5);
var R=function(x,y,w,h,f,e){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'" '+(e||'')+'/>'},p=function(d,f,e){return '<path d="'+d+'" fill="'+f+'" '+(e||'')+'/>'},C=function(x,y,r,f,e){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" '+(e||'')+'/>'};
var sky=function(a){return '<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1">'+a.map(function(v){return '<stop offset="'+v[0]+'" stop-color="'+v[1]+'"/>'}).join('')+'</linearGradient></defs>'+R(0,0,430,342,"url(#sk)")};
var stars=function(){if(!N)return '';for(var q='',i=0;i<46;i++)q+=C((rnd()*430).toFixed(0),(14+rnd()*170).toFixed(0),(.6+rnd()*1.1).toFixed(1),"#fff",'opacity="'+(.35+rnd()*.6).toFixed(2)+'"');return q};
var luz="#ffd37a",vent=function(day){return N?(rnd()>.35?luz:"#22344d"):day};
if(L==="it"){
 o+=sky(N?[[0,"#0b1a35"],[.6,"#1d3560"],[1,"#3d4a78"]]:[[0,"#9fcdec"],[.38,"#e4e3df"],[.68,"#fbd3b4"],[1,"#f8b98f"]])+stars();
 o+=N?C(92,196,15,"#fdf1cf"):C(92,226,20,"#fff3d0")+C(92,226,34,"#fff3d0",'opacity=".35"');
 o+=p("M0 243l22-13 26 5 18-14 30 9 26-7 34 14 30 6v20H0z",c("#8fb0cf","#25406d"),'opacity=".8"');
 o+=R(0,246,430,96,c("#2f7fc4","#12305c"))+R(0,246,430,30,c("#4d97d3","#193c6e"),'opacity=".6"');
 for(var i=0;i<13;i++)o+=R(20+rnd()*190,252+i*6,14+rnd()*34,1.8,c("#fff",i<6?luz:"#7fa0d0"),'opacity="'+c(.5,.4)+'" rx="1"');
 o+='<g transform="translate(66 268)">'+p("M-15 2H17L12 10H-10z",c("#c4461f","#a44a2c"))+p("M1-30V0H-14z",c("#fffdf9","#c9d3e6"))+p("M4-24V0H15z",c("#f7c600","#c8a63a"))+R(1,-31,2,33,c("#6b4a2c","#3a3040"))+'</g>';
 o+=p("M430 118C392 128 372 142 348 164 318 178 300 200 276 222 250 238 236 262 206 290L190 342H430z",c("#7d9a5a","#22402f"))+p("M430 160C400 168 380 178 352 200 320 214 306 232 282 252 262 268 246 284 226 312L216 342H430z",c("#5f8646","#1a3427"));
 var cs=c(["#fbe3c0","#f3b48a","#fffaf0","#f6cf7a","#ee9a80","#fbeedd","#e9b9b0"],["#5b5a6e","#6d5560","#6c7288","#6a5f55","#74535a","#5d6580","#5e5268"]);
 var casa=function(x,y,w,h,k){var f=cs[k%7],q=R(x,y,w,h,f)+R(x,y,w*.22,h,c("#000","#000"),'opacity=".08"');q+=k%3===0?p("M"+(x-2)+" "+y+"l"+(w/2+2)+"-9 "+(w/2+2)+" 9z",c("#c4461f","#7c3a2a")):k%3===1?R(x-1.5,y-3,w+3,4,c("#d9825c","#6e4038")):p("M"+x+" "+y+"q"+w/2+"-13 "+w+" 0z",f);
  for(var a=0;a<Math.floor(w/11);a++)for(var b=0;b<Math.floor(h/14);b++){var wx=x+5+a*11,wy=y+5+b*14;q+=p("M"+wx+" "+(wy+8)+"v-5a2.500 2.500 0 0 1 5 0v5z",vent(["#1d4f9c","#1f7f45","#6b4a2c"][k%3]))}return q};
 var filas=[[352,176,[24,20,26]],[318,198,[26,22,28,30]],[300,220,[24,30,24,34]],[268,242,[30,26,32,24,40]],[246,266,[28,34,26,36,30,34]],[226,292,[34,28,38,30,36,40]]],k=2;
 filas.forEach(function(f,r){var x=f[0];f[2].forEach(function(w){var h=21+Math.floor(rnd()*3)*5+r*2;o+=casa(x,f[1]-h+22+(rnd()*6|0),w,h+12,k++);x+=w+1+rnd()*3})});
 /* la cúpula de mayólica */
 o+=R(322,232,44,42,c("#fff6e2","#7b8099"))+R(318,229,52,5,c("#e9c98e","#5d6078"))+p("M324 229c0-26 12-36 20-36s20 10 20 36z",c("#1f7f45","#2c6d52"));
 for(i=0;i<4;i++)o+=p("M"+(327.500+i*3)+" "+(222-i*7)+"Q344 "+(226-i*7)+" "+(360.500-i*3)+" "+(222-i*7),"none",'stroke="'+c("#f7c600","#d1ab46")+'" stroke-width="2.600" stroke-dasharray="4 3"');
 o+=R(341,183,6,11,c("#fff6e2","#7b8099"))+p("M340 184q4-9 8 0z",c("#1f7f45","#2c6d52"))+R(343.300,168,1.500,10,c("#8a6700","#d1ab46"))+R(341,171,6,1.500,c("#8a6700","#d1ab46"))+p("M337 274v-16a7 7 0 0 1 14 0v16z",c("#6b4a2c",luz));
 /* la rama de limones */
 var hoja=function(x,y,r,s){return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+(s||1)+')">'+p("M0 0C8-11 24-13 36 0 24 11 8 10 0 0z",c("#1f7f45","#1d5a3b"))+p("M2 0H32","none",'stroke="'+c("#62b482","#2f7a55")+'" stroke-width="1.300"')+'</g>'},lim=function(x,y,r){return '<g transform="translate('+x+' '+y+') rotate('+r+')">'+p("M0-21c4 0 5 3 9 5 9 5 11 21 2 29-4 4-6 3-8 8-1 3-5 3-6 0-2-5-4-4-8-8-9-8-7-24 2-29 4-2 5-5 9-5z",c("#f7c600","#d9b23a"))+p("M-7-9c-4 5-4 12-1 17","none",'stroke="#fff" stroke-opacity="'+c(.75,.3)+'" stroke-width="2.600" stroke-linecap="round"')+'</g>'};
 o+='<g transform="translate(0 42)">'+p("M438 28C404 30 384 44 360 40","none",'stroke="'+c("#6b4a2c","#3f3338")+'" stroke-width="4"')+hoja(412,32,-155)+hoja(396,38,150,.9)+hoja(384,42,60,.9)+hoja(366,40,170,.9)+hoja(418,30,70)+lim(404,64,8)+lim(374,66,-12)+hoja(428,30,120,.8)+'</g>';
}
if(L==="pt"){
 o+=sky(N?[[0,"#06182a"],[.55,"#0d3550"],[1,"#26567a"]]:[[0,"#8fdbe9"],[.45,"#cdeff0"],[.72,"#fdf1dc"],[1,"#ffd9a8"]])+stars();
 o+=N?C(330,120,15,"#f7f3df"):C(306,212,24,"#ffc53a")+C(306,212,38,"#ffc53a",'opacity=".28"');
 o+=p("M0 262V232c22-8 34-26 56-26 20 0 28 20 48 22 26 2 34-14 58-12 20 2 30 18 54 22l220 4v20z",c("#7fb7b4","#123a50"),'opacity=".75"');
 o+=p("M196 268c6-10 14-20 28-20 14 0 20-6 28-6s10 4 18 8c4-40 22-70 44-70 24 0 36 34 44 60 14 4 30 8 40 28z",c("#1f7f6b","#0d3a3c"))+p("M270 250c4-40 22-70 44-70 8 0 14 4 20 10-22 8-30 40-32 78h-36z",c("#2f9a7c","#134a49"),'opacity=".75"');
 o+=p("M236 241Q276 214 312 180","none",'stroke="'+c("#0b4a52","#9ec3c8")+'" stroke-width="1.200"')+R(268,214,10,7,c("#ee5a33",luz),'rx="2"');
 o+=R(0,264,430,34,c("#0a8088","#0a3f52"))+p("M0 264h430v9q-20 5-40 0t-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0-40 0-30 0z",c("#1fb5b0","#0f5568"),'opacity=".7"');
 for(var i=0;i<9;i++)o+=R(rnd()*400,268+rnd()*24,18+rnd()*30,1.800,"#fff",'opacity="'+c(.55,.2)+'" rx="1"');
 o+='<g transform="translate(150 272)">'+p("M-13 0h26l-5 6H-9z",c("#fffaf0","#9fb4bb"))+p("M0-26V-2H-11z",c("#ffc53a","#b99845"))+p("M2-22V-2H10z",c("#fffaf0","#9fb4bb"))+'</g>';
 o+=p("M0 294q60-8 120 0t120 0 120 0 70 0v30H0z",c("#fffaf0","#3f6673"),'opacity=".9"')+p("M0 298q60-8 120 0t120 0 120 0 70 0v44H0z",c("#f6dfb2","#4a5a5e"));
 var som=function(x,y,a,s){return '<g transform="translate('+x+' '+y+') scale('+(s||1)+')">'+R(-1,0,2,24,c("#8b6b45","#2c3f46"))+p("M-22 3C-18-14 18-14 22 3z",a)+p("M-8 3C-7-8-3-11 0-11S7-8 8 3z","#fffaf0",'opacity="'+c(1,.6)+'"')+C(0,-11,1.800,a)+'</g>'};
 o+=som(206,292,c("#ee5a33","#a3452f"))+som(262,298,c("#0a8088","#1c6d78"),1.100)+som(326,293,c("#ffc53a","#b08a3a"))+som(386,299,c("#1a8a4f","#22643f"),1.100);
 var palma=function(x,y,h,k){var q=p("M"+x+" "+y+"q"+(k*8)+" "+(-h/2)+" "+(k*20)+" "+(-h),"none",'stroke="'+c("#8a6a45","#22343a")+'" stroke-width="6" stroke-linecap="round"'),tx=x+k*20,ty=y-h;[-168,-140,-108,-72,-40,-12,20,160].forEach(function(a){var r=a*Math.PI/180,l=46,ex=Math.cos(r)*l,ey=Math.sin(r)*l*.72+16;q+=p("M"+tx+" "+ty+"Q"+(tx+Math.cos(r)*l*.6)+" "+(ty+Math.sin(r)*l*.9-6)+" "+(tx+ex)+" "+(ty+ey)+"Q"+(tx+Math.cos(r)*l*.5)+" "+(ty+Math.sin(r)*l*.5+4)+" "+tx+" "+ty,c("#1a8a4f","#0f4a35"))});return q+C(tx-3,ty+5,4,c("#6b4a2c","#1c2a2c"))+C(tx+5,ty+5,4,c("#7d5936","#1c2a2c"))};
 o+=palma(24,326,120,1)+palma(70,330,84,.7);
 /* el calçadão */
 o+=R(0,318,430,24,c("#fbf7ee","#cfd8d4"));for(var r=0;r<2;r++){var a="M0 "+(324+r*10);for(i=0;i<=43;i++)a+="L"+i*10+" "+(324+r*10+Math.sin(i*10/60*6.283)*3.500).toFixed(1);for(i=43;i>=0;i--)a+="L"+i*10+" "+(329.500+r*10+Math.sin(i*10/60*6.283)*3.500).toFixed(1);o+=p(a+"z",c("#1b1f22","#13232b"))}
}
if(L==="de"){
 o+=sky(N?[[0,"#0b1830"],[.6,"#1a3156"],[1,"#3a527e"]]:[[0,"#7fbdec"],[.5,"#c4e0f5"],[.8,"#eef6fc"],[1,"#fff"]])+stars();
 if(N)o+=C(330,112,15,"#f7f3df");else [[300,100,1],[70,196,.7],[392,164,.62]].forEach(function(n){o+='<g transform="translate('+n[0]+' '+n[1]+') scale('+n[2]+')" fill="#fff" opacity=".95"><ellipse cx="0" cy="10" rx="44" ry="11"/><circle cx="-14" cy="2" r="14"/><circle cx="8" cy="-5" r="18"/><circle cx="26" cy="5" r="11"/></g>'});
 o+=p("M0 276V232l24-18 20 12 34-40 26 26 18-12 34-30 30 32 22-14 30 24 30-38 38 34 26-20 34 26 34-22 30 24v60z",c("#7ea9cf","#2b4a77"));
 [[78,186,17],[156,170,20],[268,186,17],[332,200,12],[396,202,12]].forEach(function(v){var x=v[0],y=v[1],s=v[2];o+=p("M"+x+" "+y+"l"+s+" "+(s*.95)+"-6-1-5 6-6-7-5 6-6-5-5 3-"+(s-12>0?s-9:4)+"-1z",c("#fff","#c4d6ec"))});
 o+=p("M0 282v-24q50-22 104-10t110-4 108 2 108-6v42z",c("#5f9a5a","#1e4434"))+p("M0 298v-18q70-18 150-6t150-4 130 2v26z",c("#7db56b","#28563f"));
 for(var i=0;i<20;i++){var x=4+i*23+rnd()*8;if(x>120&&x<322)continue;var y=268+rnd()*10,h=16+rnd()*10;o+=p("M"+x+" "+(y-h)+"l7 "+h+"h-14z",c("#2c6b38","#173a2c"))}
 /* la Frauenkirche */
 var lad=c("#b5583f","#5c3b42"),ld2=c("#97442f","#48303a"),cu=c("#5fa58f","#3f7a72");
 o+=p("M172 246l14-20h76l14 20z",c("#a8452f","#4d3038"))+R(176,246,96,50,lad)+R(176,246,96,4,ld2);for(i=0;i<6;i++)o+=p("M"+(184+i*15)+" 286v-22a3.500 3.500 0 0 1 7 0v22z",N?luz:"#5b2b22");
 [150,266].forEach(function(x){o+=R(x,196,30,100,lad)+R(x,196,8,100,ld2)+R(x-2,212,34,3,ld2)+R(x-2,240,34,3,ld2)+R(x-2,268,34,3,ld2);[218,246,274].forEach(function(y){o+=p("M"+(x+9)+" "+(y+16)+"v-9a3 3 0 0 1 6 0v9zM"+(x+18)+" "+(y+16)+"v-9a3 3 0 0 1 6 0v9z",N?luz:"#5b2b22")});o+=C(x+15,204,5,c("#fffaf0",luz))+p("M"+(x+15)+" 204v-3.500M"+(x+15)+" 204h2.500","none",'stroke="#48280f" stroke-width="1.200"')+p("M"+(x+2)+" 196C"+(x-5)+" 186 "+(x+3)+" 172 "+(x+15)+" 172S"+(x+35)+" 186 "+(x+28)+" 196z",cu)+p("M"+(x+11)+" 173c-3-6 0-9 4-12 4 3 7 6 4 12z",cu)+R(x+14.300,152,1.600,10,c("#e9a91d",luz))+C(x+15,152,2.200,c("#e9a91d",luz))+p("M"+(x+6)+" 190c0-8 3-12 6-14","none",'stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"')});
 /* casas del pueblo */
 [[14,270,38,"#fffaf0","#9c5a34"],[56,276,34,"#f6d998","#8a4a2c"],[92,272,40,"#fffaf0","#7d4526"],[306,274,36,"#f1c7a0","#8a4a2c"]].forEach(function(h,j){var x=h[0],y=h[1],w=h[2];o+=R(x,y,w,30,c(h[3],"#4b5870"))+p("M"+(x-6)+" "+(y+2)+"L"+(x+w/2)+" "+(y-17)+" "+(x+w+6)+" "+(y+2)+"z",c(h[4],"#33303f"));for(var a=0;a<Math.floor(w/12);a++){o+=R(x+5+a*12,y+8,6,7,vent("#2f6d9e"))+R(x+3+a*12,y+16,10,2.500,c("#c42b2b","#7a3440"))}});
 /* el Maibaum */
 o+='<g transform="translate(384 0)">'+R(-4,132,8,176,"#fff");for(i=0;i<14;i++)o+=p("M-4 "+(140+i*12)+"l8-6v6l-8 6z","#1b6fb3");o+='<ellipse cx="0" cy="166" rx="21" ry="7" fill="none" stroke="'+c("#2c6b38","#2a5a3a")+'" stroke-width="6"/>'+p("M-20 168l-4 14M20 168l4 14M0 173v14","none",'stroke="#1b6fb3" stroke-width="3"')+p("M0 132l-5-10 5-8 5 8z",c("#e9a91d",luz));
 [[-1,196,"#c42b2b"],[1,196,"#e9a91d"],[-1,222,"#2c6b38"],[1,222,"#1b6fb3"],[-1,248,"#e9a91d"],[1,248,"#c42b2b"]].forEach(function(b){o+=R(b[0]>0?4:-28,b[1],24,3,c("#6e4224","#4a3428"))+p("M"+(b[0]*16-8)+" "+(b[1]-15)+"h16v9q0 5-8 7-8-2-8-7z",b[2],'stroke="#fff" stroke-width="1.200"')});o+='</g>';
 o+=p("M0 342V304q60-12 130-4t150-2 150 0v44z",c("#93c47c","#2f6246"));
 for(i=0;i<16;i++)o+=C(10+rnd()*410,310+rnd()*20,1.700,["#fff","#e9a91d","#e05a5a"][i%3],'opacity="'+c(1,.5)+'"');
 /* las guirnaldas de rombos */
 o+='<g>'+p("M-6 176Q30 190 62 172","none",'stroke="none"')+'</g>';
}
if(L==="el"){
 o+=sky(N?[[0,"#0a1c33"],[.6,"#163a63"],[1,"#3b6a96"]]:[[0,"#8fcbea"],[.5,"#c5e6f5"],[1,"#eef8fc"]])+stars();
 o+=N?C(94,196,14,"#fdf1cf"):C(96,190,20,"#fff6d6")+C(96,190,34,"#ffe9a0",'opacity=".4"');
 o+=p("M0 250l30-16 34 4 30-14 40 12 36 4 40 14z",c("#7fa8c8","#234a72"),'opacity=".75"')+R(0,248,430,94,c("#1f7fc0","#0f3b68"))+R(0,248,430,26,c("#4aa6d8","#17507f"),'opacity=".55"');
 for(var i=0;i<13;i++)o+=R(rnd()*230,254+i*6,14+rnd()*34,1.800,c("#fff",i<6?luz:"#8fb6dc"),'opacity="'+c(.6,.38)+'" rx="1"');
 o+='<g transform="translate(74 286)">'+p("M-20 0Q0 6 22-3L15 9H-13z",c("#fff","#a9bfd6"))+p("M-19 1Q0 7 21-2l-1 3Q0 10-18 4z",c("#c2352b","#8e3b3c"))+R(-1,-28,2,30,c("#6b4a2c","#2b3a4d"))+p("M2-26Q18-14 14-3H2z",c("#fbfcfd","#a9bfd6"))+'</g>';
 o+=p("M430 172C398 180 366 196 338 214 300 228 262 252 226 288L200 342H430z",c("#b98f6d","#3a3a4c"))+p("M430 172C398 180 366 196 338 214 320 222 300 232 282 246c40 4 90-6 148-4z",c("#cda584","#46455a"));
 var bl=c("#fff","#8fa6c2"),sb=c("#d6e6f2","#6b84a3"),cb=c("#1560a8","#2b66a6"),
 casa=function(x,y,w,h){var q=R(x,y,w,h,bl)+R(x,y,w*.3,h,sb);if(rnd()>.4)q+=R(x+w*.36,y-3.500,w*.64,4,bl);var n=Math.max(1,Math.floor(w/17));for(var a=0;a<n;a++){var wx=x+w*.36+a*14;if(wx+7<x+w)q+=R(wx,y+8,6.500,8,vent("#1560a8"),'rx="1"')}return q};
 [[366,196,30,34],[398,190,36,40],[330,214,32,34],[364,222,38,34],[404,226,30,36],[296,236,34,32],[270,258,34,32],[334,246,40,38],[378,254,30,36],[410,258,30,40],[240,282,36,40],[280,284,34,44],[318,280,34,46],[356,286,36,46],[396,292,40,50],[212,308,38,34],[254,312,30,34],[290,320,44,26],[340,322,40,24]].forEach(function(h){o+=casa.apply(null,h)});
 var cup=function(x,y,r){return R(x-r-2,y,2*r+4,r*1.150,bl)+R(x-r-2,y,(2*r+4)*.3,r*1.150,sb)+R(x-r*.86,y-5,r*1.720,6,bl)+p("M"+(x-r*.86)+" "+(y-5)+"a"+r*.86+" "+r*.9+" 0 0 1 "+r*1.720+" 0z",cb)+p("M"+(x-r*.5)+" "+(y-9)+"q2-"+r*.42+" "+r*.34+"-"+r*.5,"none",'stroke="#fff" stroke-opacity=".5" stroke-width="2.200" stroke-linecap="round"')+R(x-1,y-5-r*.9-12,2,12,c("#fff","#e8eef6"))+R(x-4,y-5-r*.9-9,8,2,c("#fff","#e8eef6"))+p("M"+(x-4)+" "+(y+r*1.150)+"v-9a4 4 0 0 1 8 0v9z",N?luz:cb)};
 o+=cup(322,240,25)+cup(388,212,17)+cup(258,288,18);
 /* campanario */
 o+=R(352,196,20,50,bl)+R(352,196,6,50,sb)+p("M352 196q10-15 20 0z",bl)+p("M357.500 214v-7a4.500 4.500 0 0 1 9 0v7z",c("#8fcbea","#234a72"))+C(362,210,2.400,c("#c99a2e",luz))+R(361,177,2,12,bl)+R(358,180,8,2,bl);
 /* molino */
 o+='<g transform="translate(416 160)">'+p("M-11 34L-8 0H8L11 34z",bl)+p("M-10 0L0-13 10 0z",c("#a8845c","#4f4a55"))+'<g stroke="'+c("#6b4a2c","#c3cfde")+'" stroke-width="1.300">';for(i=0;i<8;i++){var a=i*Math.PI/4+.2;o+='<path d="M0 2L'+Math.cos(a)*20+' '+(2+Math.sin(a)*20)+'"/>'}o+='</g></g>';
 /* la buganvilla */
 var fl=function(x,y,r,k,s){return '<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')" fill="'+(k?c("#b81d6e","#a2316f"):c("#dd4c97","#c25490"))+'">'+[0,120,240].map(function(z){return '<path d="M0 0C-9-5-8-16 0-19 8-16 9-5 0 0z" transform="rotate('+z+')"/>'}).join('')+'<circle r="2.200" fill="#ffe9a8"/></g>'};
 o+=p("M436 60C410 62 396 84 372 86M424 62c-6 20-4 34-14 48","none",'stroke="'+c("#556f1c","#3b4d2a")+'" stroke-width="3.500"');
 [[398,96,20],[384,78,200],[420,84,100],[412,104,300],[360,92,170]].forEach(function(h){o+='<g transform="translate('+h[0]+' '+h[1]+') rotate('+h[2]+')">'+p("M0 0C6-8 16-8 22 0 16 7 6 7 0 0z",c("#6f8a2c","#3f5630"))+'</g>'});
 [[428,64,10],[414,70,60],[400,78,20],[386,84,90],[372,88,40],[420,86,0],[408,94,70],[416,106,30],[404,112,80],[392,96,10],[430,82,40],[430,100,15]].forEach(function(f,j){o+=fl(f[0],f[1],f[2],j%2,.82+rnd()*.25)});
}
o='<defs><clipPath id="bor"><path d="'+(L==="pt"?"M0 0H430V342H0z":"M0 0H430V322q-90 22-215 12T0 328z")+'"/></clipPath></defs><g clip-path="url(#bor)">'+o+'</g>';if(0)o+='<defs><linearGradient id="fin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--suelo);stop-opacity:0"/><stop offset="1" style="stop-color:var(--suelo)"/></linearGradient></defs>'+R(0,316,430,27,"url(#fin)");
return '<svg viewBox="0 0 430 342" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+o+'</svg>'}
