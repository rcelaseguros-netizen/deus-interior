// A Portaria: papel recortado em camadas, luz por trás. render(t) é determinístico.
const W=1080,H=1920,C=document.getElementById('c').getContext('2d',{alpha:false});
const {T,D,G,DUR}=await (await fetch('tempo.json')).json();
await document.fonts.load('600 60px Lora');await document.fonts.load('700 60px Lora');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=x=>{x=cl(x);return x*x*(3-2*x)},seg=(t,a,b)=>ss((t-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k;
const back=x=>{x=cl(x)-1;return 1+2.4*x*x*x+1.4*x*x};
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// fibra do papel
const GR=mk(512,512);{const g=GR.getContext('2d'),r=rng(7);for(let i=0;i<5200;i++){const x=r()*512,y=r()*512,a=r()*6.3,l=3+r()*13;g.strokeStyle=r()<.5?'rgba(255,240,215,.07)':'rgba(0,0,20,.08)';g.lineWidth=.6+r();g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}}
// uma camada = várias folhas; cada folha tem borda clara em cima, escura embaixo e sombra na de trás
function layer(w,h,fns,o={}){const out=mk(w,h),O=out.getContext('2d');
 for(const f of fns){const a=mk(w,h),A=a.getContext('2d');A.save();f(A);A.restore();
  A.globalCompositeOperation='source-atop';A.fillStyle=A.createPattern(GR,'repeat');A.fillRect(0,0,w,h);
  const e=(dy,col)=>{const m=mk(w,h),M=m.getContext('2d');M.drawImage(a,0,0);M.globalCompositeOperation='destination-out';M.drawImage(a,0,dy);M.globalCompositeOperation='source-in';M.fillStyle=col;M.fillRect(0,0,w,h);return m};
  const up=e(3,o.rim||'rgba(255,214,160,.5)'),dn=e(-4,'rgba(0,0,15,.42)');A.drawImage(up,0,0);A.drawImage(dn,0,0);
  O.save();O.shadowColor='rgba(2,3,16,'+(o.sh??.6)+')';O.shadowBlur=o.sb??22;O.shadowOffsetY=o.sy??13;O.drawImage(a,0,0);O.restore()}
 if(o.blur){const b=mk(w,h),B=b.getContext('2d');B.filter=`blur(${o.blur}px)`;B.drawImage(out,0,0);return b}
 return out}
const poly=(c,p)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const circ=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const cut=(c,f)=>{c.globalCompositeOperation='destination-out';c.fillStyle='#000';f(c);c.globalCompositeOperation='source-over'};
const glow=(x,y,r,a,col='255,190,95')=>{if(a<=0)return;const g=C.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.25,`rgba(${col},${a*.55})`);g.addColorStop(.6,`rgba(${col},${a*.14})`);g.addColorStop(1,`rgba(${col},0)`);C.globalCompositeOperation='screen';C.fillStyle=g;C.fillRect(x-r,y-r,2*r,2*r);C.globalCompositeOperation='source-over'};
const grad=(stops)=>{const g=C.createLinearGradient(0,0,0,H);stops.forEach(([p,c])=>g.addColorStop(p,c));C.fillStyle=g;C.fillRect(0,0,W,H)};
const txt=(c,s,x,y,z,col,w=700,al='center')=>{c.font=`${w} ${z}px Lora`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)};
// câmera: zoom em torno de um ponto, com paralaxe por profundidade p
function put(img,x,y,p,cam,al=1){if(al<=0)return;const z=1+(cam.z-1)*p,cx=cam.cx??540,cy=cam.cy??960;C.save();C.globalAlpha=al;C.translate(cx+(cam.x||0)*p,cy+(cam.y||0)*p);C.scale(z,z);C.translate(-cx,-cy);C.drawImage(img,x,y);C.restore()}
const at=(x,y,p,cam)=>{const z=1+(cam.z-1)*p,cx=cam.cx??540,cy=cam.cy??960;return[cx+(cam.x||0)*p+(x-cx)*z,cy+(cam.y||0)*p+(y-cy)*z,z]};
const drift=t=>({x:Math.sin(t*.7)*3+Math.sin(t*1.3)*2,y:Math.cos(t*.6)*3});

// ---------- fachada (noite e amanhecer) ----------
const WINS=[];{const r=rng(21);for(let j=0;j<9;j++)for(let i=0;i<4;i++)WINS.push({x:232+i*164,y:130+j*200,lit:r()<.4,d:r()})}
const BH=3400;
function facade(pal){return{
 far:layer(1300,1500,[c=>{c.fillStyle=pal[0];const r=rng(3);for(let x=0;x<1300;){const w=70+r()*120,h=500+r()*600;c.fillRect(x,1500-h,w+2,h);x+=w}}],{blur:5}),
 mid:layer(1300,1300,[c=>{c.fillStyle=pal[1];const r=rng(9);for(let x=0;x<1300;){const w=110+r()*130,h=300+r()*560;c.fillRect(x,1300-h,w+2,h);if(r()<.5)c.fillRect(x+w/2-3,1300-h-60,6,60);x+=w}}],{blur:3}),
 bld:layer(W,BH,[c=>{c.fillStyle=pal[2];c.fillRect(170,60,740,BH);c.fillRect(140,40,800,34);c.fillRect(420,-10,240,60);
   cut(c,c=>{for(const w of WINS)rr(c,w.x,w.y,120,140,[60,60,4,4]);rr(c,390,2140,300,420,[150,150,0,0])})},
  c=>{c.fillStyle=pal[3];for(const w of WINS){c.fillRect(w.x-14,w.y+136,148,16)}c.fillRect(330,2090,420,30);poly(c,[[300,2092],[540,2020],[780,2092]]);
   c.fillRect(360,2120,30,440);c.fillRect(690,2120,30,440)},
  c=>{c.fillStyle=pal[4];c.fillRect(0,2560,W,840);poly(c,[[330,2560],[750,2560],[800,2600],[280,2600]]);
   for(const[x,s]of[[90,1],[985,1.1]]){c.beginPath();c.ellipse(x,2440,110*s,160*s,0,0,7);c.fill();c.fillRect(x-9,2500,18,90)}}])}}
const NIGHT=facade(['#5d74b4','#3f5394','#26346c','#33437f','#0e1534']),DAWN=facade(['#f1b58c','#d98f7c','#a75f68','#c27a72','#4b2a48']);
const cloud=col=>layer(620,200,[c=>{c.fillStyle=col;for(const[x,y,r]of[[130,130,60],[220,95,80],[330,85,85],[430,115,65],[510,140,45]])circ(c,x,y,r);c.fillRect(80,140,470,50)}],{blur:2,sh:.35});
const CLN=cloud('#5468a8'),CLD=cloud('#ffd9b8');
const STARS=(()=>{const r=rng(5);return[...Array(70)].map(()=>[r()*W,r()*1100,1+r()*2.2,r()*6])})();
// tira de papel com texto
const strip=(lines,z,bg='#f8ecd6',fg='#231a3a')=>lines.map(s=>{const m=mk(9,9).getContext('2d');m.font=`700 ${z}px Lora`;const w=Math.ceil(m.measureText(s).width)+z*.9,h=Math.round(z*1.42);const c=layer(w+60,h+60,[c=>{c.fillStyle=bg;poly(c,[[30,33],[w+28,30],[w+30,h+27],[32,h+30]]);txt(c,s,30+w/2,30+h/2+2,z,fg)}],{sh:.55});return{c,w:w+60,h:h+60}});
function strips(S,y,k,cx=540,gap=-46){let yy=y;S.forEach((s,i)=>{const q=typeof k=='function'?k(i):k;if(q>0){C.save();C.globalAlpha=cl(q*2);C.translate(cx,yy+s.h/2);C.scale(1,Math.max(.01,q));C.rotate((i%2?1:-1)*.006);C.drawImage(s.c,-s.w/2,-s.h/2);C.restore()}yy+=s.h+gap})}
const HOOK=strip(['Quem você','deixa entrar','na sua mente?'],104),FIM=strip(['Pode subir.'],118),FIM2=strip(['Escreva nos comentários:'],50,'#5a2f52','#ffe9cc'),SER=strip(['Deus Interior · A Luz de Dentro'],38,'#5a2f52','#ffe9cc');

function cenaFachada(t,cam,dawn,litK){const L=dawn?DAWN:NIGHT,y=cam.top; // y = topo da vista dentro do prédio
 if(dawn)grad([[0,'#f6b27f'],[.45,'#ffd8a4'],[.8,'#ffeccb'],[1,'#f3b995']]);else grad([[0,'#101a48'],[.5,'#2b3d80'],[1,'#5a72b8']]);
 if(!dawn){for(const[a,b,r,p]of STARS){C.globalAlpha=.35+.35*Math.sin(t*2+p);C.fillStyle='#ffeccb';circ(C,a,b-y*.08,r)}C.globalAlpha=1;
  const my=170-y*.1;glow(860,my,430,.55,'255,214,150');C.fillStyle='#ffe6b0';circ(C,860,my,92);C.fillStyle='rgba(222,176,112,.35)';circ(C,832,my-22,17);circ(C,888,my+26,23);circ(C,850,my+42,9)}
 const cam2={...cam};
 if(dawn&&cam.sun){const[sx,sy,sr]=cam.sun;glow(sx,sy,sr*4.4,.75,'255,226,150');C.fillStyle='#fff3cf';circ(C,sx,sy,sr)}
 const cd=dawn?CLD:CLN;put(cd,(dawn?-560:-120)+t*7,250-y*.16,.3,cam2);put(cd,(dawn?1010:640)-t*5,620-y*.2,.3,cam2,.9);
 put(L.far,-110,700-y*.22,.45,cam2);put(L.mid,-110,1050-y*.32,.65,cam2);
 // luz atrás das janelas
 const p=1,[ox,oy,z]=at(0,-y,p,cam2);
 C.save();C.translate(ox,oy);C.scale(z,z);
 C.fillStyle=dawn?'#6d3c55':'#141d49';C.fillRect(180,80,720,2060);
 for(const w of WINS){const k=dawn?cl((litK-w.d*.75)*5):(w.lit?1:0);if(k>0){C.globalAlpha=k;C.fillStyle=dawn?'#ffe7a6':'#ffbd62';C.fillRect(w.x-3,w.y-3,126,146);C.globalAlpha=k*.5;C.fillStyle='#fff2cf';C.fillRect(w.x+20,w.y+60,80,80);C.globalAlpha=1}}
 const g=C.createLinearGradient(0,2140,0,2560);g.addColorStop(0,'#ffcf80');g.addColorStop(1,'#e8933f');C.fillStyle=g;C.fillRect(385,2135,310,430);C.restore();
 put(L.bld,0,-y,p,cam2);
 for(const w of WINS){const k=dawn?cl((litK-w.d*.75)*5):(w.lit?1:0);if(k>0){const[a,b]=at(w.x+60,w.y+70-y,p,cam2);if(b>-150&&b<H+150)glow(a,b,150*z,.34*k*(1+.05*Math.sin(t*5+w.d*30)))}}
 const[a,b]=at(540,2370-y,p,cam2);glow(a,b,470*z,.55)}

// ---------- interfone ----------
const INT=layer(1300,2100,[c=>{c.fillStyle='#2a3872';c.fillRect(0,0,1300,2100)},c=>{c.fillStyle='#34457f';for(let i=0;i<7;i++)c.fillRect(40+i*190,0,150,2100)},
 c=>{c.fillStyle='#d9c6a4';rr(c,330,430,640,1050,60)},c=>{c.fillStyle='#f0e0c0';rr(c,372,472,556,966,40);cut(c,c=>{for(let j=0;j<4;j++)for(let i=0;i<9;i++)circ(c,458+i*48,560+j*44,11);circ(c,650,1190,118)})}]);
const RING=layer(400,400,[c=>{c.fillStyle='#b79a6e';circ(c,200,200,150);cut(c,c=>circ(c,200,200,112))}]);
const LAB={};for(const[k,b,f]of[['Medo','#3a2b57','#f6e6ff'],['Paz','#ffe2a0','#5b3210']])LAB[k]=strip([k],112,b,f)[0];
const HAND=layer(700,900,[c=>{c.fillStyle='#22305f';poly(c,[[250,560],[620,520],[700,900],[330,900]])},c=>{c.fillStyle='#c98f66';rr(c,120,40,86,360,43);rr(c,120,270,330,330,90);c.fillStyle='#b97f58';rr(c,215,250,75,190,36);rr(c,292,262,75,190,36);rr(c,368,285,70,180,34)}]);
const BTN={x:485,y:1150}; // centro do botão na tela
function cenaInterfone(t,t0,paz,press){const u=t-t0,cam={...drift(t),z:1+.10*seg(u,0,4.5)+(paz?0:.02),cx:BTN.x,cy:BTN.y};
 C.fillStyle='#1a2350';C.fillRect(0,0,W,H);
 const[bx,by,z]=at(BTN.x,BTN.y,1,cam);C.fillStyle='#1c1430';circ(C,bx,by,500*z);
 put(INT,-165,-40,1,cam);
 const blink=paz?.75+.25*Math.sin(t*4):(u<1.6?(Math.sin(u*24)>-.2?1:.25):.8),col=paz?'255,205,110':'255,92,74';
 const r=(108-press*8)*z;C.fillStyle=paz?`rgb(255,${200+40*blink|0},${120+60*blink|0})`:`rgb(${150+90*blink|0},${40+30*blink|0},${46+16*blink|0})`;circ(C,bx,by,r);
 put(RING,BTN.x-200,BTN.y-200,1,cam);C.fillStyle='rgba(255,255,255,.22)';C.beginPath();C.ellipse(bx-26*z,by-46*z,40*z,20*z,-.5,0,7);C.fill();
 glow(bx,by,(paz?620:480)*z,(paz?.8:.6)*blink,col);
 return cam}
function etiqueta(l,k,y=880){if(k<=0)return;C.save();C.translate(BTN.x,y);C.globalAlpha=cl(k*2);C.scale(1,Math.max(.01,back(k)));C.drawImage(l.c,-l.w/2,-l.h/2);C.restore()}

// ---------- visitantes ----------
const vis=[
 layer(420,900,[c=>{c.fillStyle='#161437';c.beginPath();c.moveTo(210,20);c.bezierCurveTo(330,30,330,190,310,250);c.bezierCurveTo(400,420,380,700,400,900);c.lineTo(20,900);c.bezierCurveTo(40,700,20,420,110,250);c.bezierCurveTo(90,190,90,30,210,20);c.fill();cut(c,c=>{c.beginPath();c.ellipse(172,170,17,25,.2,0,7);c.ellipse(248,170,17,25,-.2,0,7);c.fill()})}],{rim:'rgba(170,190,255,.55)'}),
 layer(460,800,[c=>{c.fillStyle='#231a44';circ(c,165,300,72);c.beginPath();c.moveTo(130,350);c.bezierCurveTo(230,250,380,330,370,520);c.lineTo(385,800);c.lineTo(110,800);c.bezierCurveTo(100,600,90,450,130,350);c.fill()},c=>{c.fillStyle='#3a3160';poly(c,[[210,300],[250,170],[360,120],[450,210],[440,350],[330,410],[240,390]])}],{rim:'rgba(170,190,255,.55)'}),
 layer(460,820,[c=>{c.fillStyle='#1b1a40';c.save();c.translate(230,420);c.rotate(-.13);circ(c,0,-270,78);c.fillRect(-105,-345,210,24);rr(c,-66,-425,132,90,14);poly(c,[[-95,-190],[95,-190],[125,190],[90,430],[10,430],[0,220],[-50,430],[-130,430],[-110,150]]);c.restore()},c=>{c.fillStyle='#4a427a';circ(c,145,420,84);cut(c,c=>{circ(c,145,420,64)});c.fillStyle='#4a427a';c.fillRect(140,372,10,52);c.fillRect(140,416,42,10)}],{rim:'rgba(170,190,255,.55)'})];
const VT=['Medo','Culpa','Pressa'].map(s=>strip([s],58,'#3a2b57','#f6e6ff')[0]);
const VX=[270,540,812],VW=[420,460,460],VH=[900,800,820];
// ---------- saguão ----------
const DOOR={x:140,y:330,w:800,h:900};
const LOB=layer(1300,2100,[c=>{c.fillStyle='#4a3a6b';c.fillRect(0,0,1300,2100);cut(c,c=>rr(c,DOOR.x+110,DOOR.y+90,DOOR.w,DOOR.h,[400,400,0,0]))},
 c=>{c.fillStyle='#6a4f7c';c.beginPath();c.roundRect(DOOR.x+74,DOOR.y+54,DOOR.w+72,DOOR.h+40,[436,436,0,0]);c.fill();cut(c,c=>rr(c,DOOR.x+110,DOOR.y+90,DOOR.w,DOOR.h+10,[400,400,0,0]));c.fillStyle='#6a4f7c';c.fillRect(640,DOOR.y+90,20,DOOR.h);c.fillRect(250,900,800,14)},
 c=>{c.fillStyle='#372a55';c.fillRect(0,1310,1300,800);c.fillStyle='#43345f';c.fillRect(0,1310,1300,22)}]);
const COSTAS=layer(900,1000,[c=>{c.fillStyle='#1f2c5e';c.beginPath();c.moveTo(90,1000);c.bezierCurveTo(90,560,190,440,360,410);c.lineTo(540,410);c.bezierCurveTo(710,440,810,560,810,1000);c.fill()},
 c=>{c.fillStyle='#b97f58';rr(c,378,320,144,130,30);c.fillStyle='#e9e2d6';poly(c,[[352,408],[548,408],[566,452],[334,452]])},
 c=>{c.fillStyle='#b97f58';c.beginPath();c.ellipse(302,232,26,42,0,0,7);c.ellipse(598,232,26,42,0,0,7);c.fill();c.fillStyle='#8f8a96';c.beginPath();c.ellipse(450,205,150,178,0,0,7);c.fill()},
],{sb:34});
const BALC=layer(1300,700,[c=>{c.fillStyle='#8a5a48';c.fillRect(0,40,1300,660)},c=>{c.fillStyle='#b4785a';c.fillRect(0,20,1300,56)},c=>{c.fillStyle='#74483d';for(let i=0;i<6;i++)rr(c,50+i*210,130,170,460,14)}],{sb:30,sy:-8});
// Bento de frente, olhos fechados
const FRENTE=layer(1000,1900,[c=>{c.fillStyle='#26366f';c.beginPath();c.moveTo(70,1900);c.lineTo(70,1400);c.bezierCurveTo(70,800,170,650,400,600);c.lineTo(600,600);c.bezierCurveTo(830,650,930,800,930,1400);c.lineTo(930,1900);c.fill()},
 c=>{c.fillStyle='#31448a';poly(c,[[400,600],[500,760],[440,1900],[330,1900],[300,640]]);poly(c,[[600,600],[500,760],[560,1900],[670,1900],[700,640]])},
 c=>{c.fillStyle='#c98f66';rr(c,416,470,168,170,50);poly(c,[[416,590],[584,590],[500,740]])},
 c=>{c.fillStyle='#efe6d4';poly(c,[[400,585],[500,735],[430,770],[350,630]]);poly(c,[[600,585],[500,735],[570,770],[650,630]])},
 c=>{c.fillStyle='#bd8259';c.beginPath();c.ellipse(312,330,32,52,0,0,7);c.ellipse(688,330,32,52,0,0,7);c.fill()},
 c=>{c.fillStyle='#d39b71';c.beginPath();c.moveTo(322,240);c.bezierCurveTo(322,90,678,90,678,240);c.bezierCurveTo(690,420,630,555,500,560);c.bezierCurveTo(370,555,310,420,322,240);c.fill()},
 c=>{c.fillStyle='#a09aa6';c.beginPath();c.moveTo(306,300);c.bezierCurveTo(280,60,420,30,520,40);c.bezierCurveTo(680,40,716,150,694,300);c.bezierCurveTo(672,210,640,170,560,176);c.bezierCurveTo(470,184,370,150,340,210);c.closePath();c.fill()},
 c=>{c.fillStyle='#c48860';c.beginPath();c.moveTo(500,300);c.bezierCurveTo(520,350,548,395,532,412);c.bezierCurveTo(510,426,486,426,468,412);c.bezierCurveTo(460,395,488,350,500,300);c.fill()},
 c=>{c.fillStyle='#8f8996';c.beginPath();c.moveTo(500,432);c.bezierCurveTo(560,420,600,450,606,478);c.bezierCurveTo(570,470,530,468,500,460);c.bezierCurveTo(470,468,430,470,394,478);c.bezierCurveTo(400,450,440,420,500,432);c.fill();rr(c,360,258,100,16,8);rr(c,540,258,100,16,8)}],{sb:16,sy:9});
{const c=FRENTE.getContext('2d');c.strokeStyle='#4d2f2a';c.lineWidth=7;c.lineCap='round';for(const x of[410,590]){c.beginPath();c.arc(x,300,38,.35,Math.PI-.35);c.stroke()}c.lineWidth=5;c.beginPath();c.arc(500,478,36,.5,Math.PI-.5);c.stroke()}
const MAO=layer(720,1100,[c=>{c.fillStyle='#1e2b5c';poly(c,[[400,185],[540,270],[625,560],[640,1100],[430,1100],[378,350]])},c=>{c.fillStyle='#efe6d4';poly(c,[[385,185],[425,196],[405,358],[365,346]])},c=>{c.fillStyle='#cf966c';rr(c,215,170,190,170,60);for(let i=0;i<4;i++){c.save();c.translate(250,190+i*38);c.rotate(.05-i*.03);rr(c,-160+i*9,-19,190,36,18);c.restore()}},c=>{c.fillStyle='#c48860';c.save();c.translate(300,190);c.rotate(-.75);rr(c,-30,-110,44,130,22);c.restore()}],{sb:14,sy:8});
const NOITE=(cam,k=0)=>{const g=C.createLinearGradient(0,300,0,1300),m=(a,b)=>`rgb(${a.map((v,i)=>mix(v,b[i],k)|0)})`;g.addColorStop(0,m([38,54,116],[255,196,120]));g.addColorStop(1,m([104,128,196],[255,226,168]));C.fillStyle=g;C.fillRect(0,0,W,H)};
const chega=[T.l2+D.l2+.05,T.l3-.35,T.l4-.35];
const sai=['r1','r2','r3'].map(r=>T[r]+G[r][1]);
function visit(i,t,cam,ent,lv,tag=1){if(ent<=0)return;const dir=[-1,-1,1][i],off=(1-ent)*[-420,420,420][i]+dir*lv*760,sw=Math.sin(t*1.1+i*2)*5,x=VX[i]-VW[i]/2+off,y=1235-VH[i]+sw*.4;put(vis[i],x+sw,y,.72,cam,1-lv*.9)}
function tag(i,t,cam,k,lv){if(k<=0||lv>=1)return;const s=VT[i];const[x,y,z]=at(VX[i],[620,490,535][i]+60,.9,cam);C.save();C.translate(x,y+lv*lv*520);C.rotate(Math.sin(t*1.4+i)*.02+lv*[-.7,.6,.8][i]);C.globalAlpha=cl(k*2)*(1-lv);C.scale(z,z*Math.max(.01,back(k)));C.drawImage(s.c,-s.w/2,-s.h/2);C.restore()}
function cenaBalcao(t,t0,t1){const cam={...drift(t),z:1.02+.09*seg(t,t0,t1),cy:900};NOITE(cam);
 for(let i=0;i<3;i++)visit(i,t,cam,seg(t,chega[i],chega[i]+.8),0);
 put(LOB,-110,-90,.9,cam);
 for(let i=0;i<3;i++)tag(i,t,cam,cl((t-chega[i]-.3)/.45),0);
 const slump=seg(t,chega[1],t1)*26;put(COSTAS,90,870+slump+Math.sin(t*1.5)*3,1.15,cam);put(BALC,-110,1600,1.3,cam);
 // penumbra que aperta
 const d=.06+.16*seg(t,chega[0],t1);C.fillStyle=`rgba(8,6,30,${d})`;C.fillRect(0,0,W,H);const[a,b]=at(540,1180,1.15,cam);glow(a,b,300,.18-.13*seg(t,chega[0],t1))}
function cenaFrente(t,t0){const R=[T.r1,T.r2,T.r3],E=R.map((r,i)=>r+D['r'+(i+1)]);
 const luz=.06+.3*seg(t,T.r1-1.2,T.r1+1.5)+.22*seg(t,sai[0],sai[0]+1.6)+.22*seg(t,sai[1],sai[1]+1.6)+.3*seg(t,sai[2],sai[2]+1.8);
 const zz=1.16+.07*seg(t,t0,T.r1+2)-.10*seg(t,sai[0]-.3,sai[0]+2)-.07*seg(t,sai[1]-.3,sai[1]+2)-.05*seg(t,sai[2]-.3,sai[2]+2.5);
 const cam={...drift(t),z:zz,cy:1050};NOITE(cam,.55*seg(t,sai[2],sai[2]+2.5));
 const lv=sai.map(s=>{const u=cl((t-s)/1.7);return u*u*(3-2*u)});
 for(let i=0;i<3;i++)visit(i,t,cam,1,lv[i]);
 put(LOB,-110,-90,.9,cam);for(let i=0;i<3;i++)tag(i,t,cam,1,cl((t-sai[i])/1.2));
 // a luz pinta a parede
 const f=1+.05*Math.sin(t*7.3)*Math.sin(t*3.1);const br=Math.sin(t*1.5)*4;
 const bz=.84,PB=(img,x,y)=>{const z=(1+(cam.z-1)*1.1);C.save();C.translate(540+cam.x*1.1,1050+cam.y*1.1);C.scale(z,z);C.translate(0,-85);C.scale(bz,bz);C.translate(-540,-1050);C.drawImage(img,x,y);C.restore()};
 const lz=1+(cam.z-1)*1.1,lx=540+cam.x*1.1,ly=1050+cam.y*1.1+lz*(-85+bz*(345+br));
 C.fillStyle=`rgba(8,6,30,${.32*(1-cl(luz*1.15))})`;C.fillRect(0,0,W,H);
 glow(lx,ly-120,1250,luz*.55*f,'255,170,80');
 for(const s of sai){const u=(t-s)/1.8;if(u>0&&u<1){C.globalCompositeOperation='screen';C.strokeStyle=`rgba(255,215,140,${.5*(1-u)})`;C.lineWidth=34*(1-u)+4;C.beginPath();C.arc(lx,ly,120+u*1050,0,7);C.stroke();C.globalCompositeOperation='source-over'}}
 PB(FRENTE,40,640+br);
 C.fillStyle=`rgba(8,6,30,${.2*(1-cl(luz*1.4))})`;C.fillRect(0,0,W,H);
 glow(lx,ly,430+330*luz,cl(luz*1.1)*f);C.globalCompositeOperation='screen';C.globalCompositeOperation='source-over';
 C.fillStyle=`rgba(255,240,200,${cl(luz*1.1)})`;circ(C,lx,ly,(16+34*luz)*f);glow(lx,ly,120+80*luz,cl(luz*1.2)*f,'255,240,200');
 const m=seg(t,t0+.7,t0+1.9);PB(MAO,mix(620,330,m),mix(1950,1330,m)+br);glow(lx-10,ly+20,190+120*luz,.45*luz*f)}

// ---------- legendas ----------
const CAP=[];const add=(id,parts)=>{let t=T[id],e=t+D[id];parts.forEach(p=>CAP.push(p(t,e,G[id])))};
add('l2',[(t,e,g)=>({a:t,b:t+g[0]+.1,s:['Toda noite, alguém','toca o interfone.']})]);
add('l5',[(t,e,g)=>({a:t,b:t+g[1],s:['Bento quase abriu a porta.']}),(t,e,g)=>({a:t+g[1],b:e+.6,top:1,s:['Mas respirou,','e falou com Deus.']})]);
for(const r of['r1','r2','r3'])CAP.push({a:T[r],b:T[r]+D[r]+.5,pray:r,s:['Entrego a você toda ansiedade','e toda preocupação,','e nada mais me pesa.']});
add('l6',[(t,e,g)=>({a:t,b:t+g[1]-.05,s:['O interfone tocou de novo.']})]);
add('l7',[(t,e,g)=>({a:t,b:e+.1,top:1,s:['Pode subir.']})]);
add('l8',[(t,e,g)=>({a:t,b:e-1.45,s:['E você, quem vai','deixar entrar hoje?']})]);
function legenda(t){for(const c of CAP){const a=cl(Math.min((t-c.a+.15)/.2,(c.b-t)/.2));if(a<=0)continue;const z=c.pray?62:60,lh=z*1.36,y0=c.pray||c.top?195:1500;C.save();C.globalAlpha=a;
  C.font=`700 ${z}px Lora`;const w=Math.max(...c.s.map(s=>C.measureText(s).width))+84,h=c.s.length*lh+44;C.fillStyle='rgba(12,9,34,.66)';rr(C,540-w/2,y0-h/2+30,w,h,26);
  const top=y0-h/2+30+22+lh/2;C.textBaseline='middle';C.textAlign='left';
  let done=1e9;if(c.pray){const g=G[c.pray],u=t-c.a,n1=(c.s[0]+c.s[1]).replace(/ /g,'').length,n2=c.s[2].replace(/ /g,'').length;done=u<g[0]?u/g[0]*n1:u<g[1]?n1:n1+(u-g[1])/(D[c.pray]-g[1])*n2}
  let n=0;c.s.forEach((s,i)=>{let x=540-C.measureText(s).width/2;for(const wd of s.split(' ')){const on=c.pray?cl((done-n+1.5)/2):1;C.fillStyle=c.pray?`rgb(${mix(170,255,on)|0},${mix(165,224,on)|0},${mix(190,150,on)|0})`:'#fff4e0';C.fillText(wd,x,top+i*lh);x+=C.measureText(wd+' ').width;n+=wd.length}});C.restore()}}

// ---------- montagem ----------
const c1=T.l2-.95,c2=T.l2+D.l2+.35,c3=T.l5+D.l5*.42,c4=T.l6-1.0,press=T.l7+D.l7*.75,c5=press+.75;
window.CUES={c1,c2,c3,c4,press,c5,chega,sai};window.DUR=DUR;
function plano(n,t){
 if(n==0){const k=ss((t+.6)/(c1+1.1));cenaFachada(t,{...drift(t),z:1+.5*seg(t,c1-1.3,c1+.5),cy:1180,top:mix(-840,1190,k)},0,0);strips(HOOK,330,cl(1-(t-(c1-.55))/.3))}
 if(n==1){cenaInterfone(t,c1,0,0);etiqueta(LAB.Medo,cl((t-(T.l2+G.l2[1]))/.4))}
 if(n==2)cenaBalcao(t,c2,c3);
 if(n==3)cenaFrente(t,c3);
 if(n==4){const pr=seg(t,press-.12,press);const cam=cenaInterfone(t,c4,1,pr);etiqueta(LAB.Paz,cl((t-(T.l6+G.l6[1]))/.4));
  const h=seg(t,press-.9,press-.1),o=seg(t,press+.25,press+.7);put(HAND,mix(760,BTN.x-165,h)+o*300,mix(1960,BTN.y+10-pr*14,h)+o*300,1,cam);
  const g=seg(t,press,c5);if(g>0){glow(BTN.x,BTN.y,700+1500*g,g,'255,220,140');C.fillStyle=`rgba(255,243,207,${g})`;circ(C,BTN.x,BTN.y,108+30*g);C.fillStyle=`rgba(255,226,170,${ss(g)*.9})`;C.fillRect(0,0,W,H);C.fillStyle=`rgba(255,243,207,1)`;C.globalAlpha=g;circ(C,BTN.x,BTN.y,138);C.globalAlpha=1}}
 if(n==5){const u=t-c5,k=ss(u/4.5);const s=[mix(BTN.x,800,k),mix(BTN.y,300,k),mix(138,120,k)];
  cenaFachada(t,{...drift(t),z:1,cy:1180,top:mix(-1750,-420,k),sun:s},1,seg(u,1,6)*1.0);
  const w=1-seg(u,0,1.1);if(w>0){C.fillStyle=`rgba(255,226,170,${w*.9})`;C.fillRect(0,0,W,H);C.globalAlpha=w;C.fillStyle='#fff3cf';circ(C,...s);C.globalAlpha=1}
  const q=T.l8+D.l8-1.35;strips(FIM2,900,cl((t-q)/.4));strips(FIM,968,cl((t-q-.55)/.45));strips(SER,1560,cl((t-q-1.0)/.4))}}
const cuts=[0,c1,c2,c3,c4,c5],TR=.36;const buf=mk(W,H),B=buf.getContext('2d');
window.render=t=>{t=cl(t,0,DUR);let n=0;while(n<5&&t>=cuts[n+1])n++;C.globalAlpha=1;C.globalCompositeOperation='source-over';
 plano(n,t);const u=t-cuts[n];
 if(n>0&&n<5&&u<TR){B.drawImage(C.canvas,0,0);plano(n-1,cuts[n]-.001+u*.3);C.globalAlpha=ss(u/TR);C.drawImage(buf,0,0);C.globalAlpha=1}
 const v=C.createRadialGradient(540,960,620,540,960,1250);v.addColorStop(0,'rgba(5,4,25,0)');v.addColorStop(1,`rgba(5,4,25,${n==5?.22:n==4?mix(.5,.22,seg(t,press,c5)):.5})`);C.fillStyle=v;C.fillRect(0,0,W,H);
 legenda(t)};
window.READY=true;
