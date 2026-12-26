// O elevador parado (série A Luz de Dentro). render(t) é determinístico.
import {W,H,C,cl,ss,seg,mix,back,rng,mk,layer,poly,rr,circ,cut,glow,grad,txt,put,at,drift,cloud,strip,strips} from './papel.js';
import {ceu,centelha,anel,pessoa,EU,TIT} from './elenco.js';
const {T,D,DUR}=await (await fetch('tempo.json')).json();const fim=k=>T[k]+D[k];
// ---------- gente ----------
const gente=(o,extra)=>{const b=pessoa(o),c=mk(460,900),x=c.getContext('2d');x.drawImage(b,0,0);if(extra)x.drawImage(layer(460,900,extra,{sb:8,sy:4}),0,0);
 return{img:c,br:layer(120,240,[c=>{c.fillStyle=o.manga;rr(c,33,20,54,170,27)}],{sb:10,sy:6}),an:layer(120,240,[c=>{c.fillStyle=o.pele;circ(c,60,196,24)},c=>{c.fillStyle=o.manga;rr(c,35,20,50,158,25)}],{sb:10,sy:6})}};
const ELE=gente({calca:'#2c2258',pele:'#c98f66',roupa:'#efe3cf',manga:'#dccbb0',cabelo:'#3a2430'});
const TERNO=gente({calca:'#28304f',pele:'#e0ae86',roupa:'#4a5a8c',manga:'#3f4d7a',cabelo:'#5a4038'},[c=>{c.fillStyle='#f4ead8';poly(c,[[200,212],[260,212],[230,330]])},c=>{c.fillStyle='#d9576a';poly(c,[[222,222],[238,222],[243,310],[230,330],[217,310]])}]);
const JOVEM=gente({calca:'#3b3a66',pele:'#8f5b3e',roupa:'#e08a5a',manga:'#c9764a',cabelo:'#221820'},[c=>{c.fillStyle='#3d6bff';c.beginPath();c.moveTo(166,92);c.bezierCurveTo(166,20,294,20,294,92);c.fill();rr(c,250,80,84,18,9)}]);
const VIZ=gente({calca:'#6a3f6e',pele:'#dba27c',roupa:'#c46a9a',manga:'#ad5a87',cabelo:'#7a4a34',longo:true});
const PORT=gente({calca:'#22284a',pele:'#a9714f',roupa:'#5f8f86',manga:'#4f7c74',cabelo:'#2c2026'},[c=>{c.fillStyle='#2c3f6a';c.beginPath();c.moveTo(168,84);c.bezierCurveTo(170,26,290,26,292,84);c.fill();rr(c,158,76,144,16,8)},c=>{c.fillStyle='#f3d08a';circ(c,230,58,10)}]);
// (x,y)=pés; a=ombro, f=antebraço, inc=inclinação, cab
function boneco(g,x,y,s,a=-.1,f=-.05,inc=0){C.save();C.translate(x,y);C.rotate(inc);C.scale(s,s);C.translate(-230,-862);C.drawImage(g.img,0,0);const sx=312,sy=246,ex=sx-Math.sin(a)*142,ey=sy+Math.cos(a)*142;
 C.save();C.translate(sx,sy);C.rotate(a);C.drawImage(g.br,-60,-34);C.restore();C.save();C.translate(ex,ey);C.rotate(f);C.drawImage(g.an,-60,-34);C.restore();C.restore();
 return[x+(ex-Math.sin(f)*162-230)*s,y+(ey+Math.cos(f)*162-862)*s]}
const pt=(x,y,s)=>[x-4*s,y-562*s];
const SAC=layer(220,300,[c=>{c.strokeStyle='#8a5a3c';c.lineWidth=11;c.beginPath();c.arc(110,92,44,Math.PI,0);c.stroke()},c=>{c.fillStyle='#6fae6a';for(const[x,r]of[[70,-.4],[96,-.1],[120,.2]]){c.save();c.translate(x,110);c.rotate(r);c.beginPath();c.ellipse(0,-26,14,46,0,0,7);c.fill();c.restore()}c.fillStyle='#e5b063';c.save();c.translate(152,100);c.rotate(.3);rr(c,-15,-54,30,100,15);c.restore()},c=>{c.fillStyle='#d9a86c';poly(c,[[36,96],[184,96],[174,282],[46,282]])},c=>{c.fillStyle='#f2a7c9';circ(c,110,190,24)}],{sb:14});
const saco=(x,y,s,r=0)=>{C.save();C.translate(x,y);C.rotate(r);C.scale(s,s);C.drawImage(SAC,-110,-56);C.restore()};

// ---------- porta de casa ----------
const CASA=layer(1300,2100,[c=>{c.fillStyle='#4a3a86';c.fillRect(0,0,1300,2100);cut(c,c=>rr(c,400,470,500,1090,[24,24,0,0]))},c=>{c.fillStyle='#7a5cae';rr(c,366,436,568,1124,[40,40,0,0]);cut(c,c=>rr(c,400,470,500,1100,[24,24,0,0]))},c=>{c.fillStyle='#33265f';c.fillRect(0,1560,1300,540)},c=>{c.fillStyle='#d977a4';c.beginPath();c.ellipse(650,1650,330,66,0,0,7);c.fill()},c=>{c.fillStyle='#f3c07e';c.beginPath();c.ellipse(650,1648,240,44,0,0,7);c.fill()}]);
const FOLHA=layer(330,1180,[c=>{c.fillStyle='#93596a';poly(c,[[30,40],[250,-0+80],[250,1130],[30,1100]])},c=>{c.fillStyle='#a96a7b';poly(c,[[66,140],[214,165],[214,520],[66,520]]);poly(c,[[66,600],[214,600],[214,1040],[66,1022]]);c.fillStyle='#f3d08a';circ(c,226,590,13)}]);
const VASO=layer(560,520,[c=>{c.fillStyle='#4aa06c';for(let i=0;i<7;i++){c.save();c.translate(280,330);c.rotate(-1.05+i*.35);c.beginPath();c.ellipse(0,-130,26,135,0,0,7);c.fill();c.restore()}},c=>{c.fillStyle='#e0956a';poly(c,[[210,320],[350,320],[330,490],[230,490]]);rr(c,200,304,160,34,8)}]);
const HOOK=strip(['Você orou.','E o dia','testou você.'],100);
function s0(t){const u=seg(t,.2,T.b1-.4),cam={...drift(t),z:1+.12*u,cy:1100};C.fillStyle='#ffd8a4';C.fillRect(0,0,W,H);const g=C.createLinearGradient(0,350,0,1600);g.addColorStop(0,'#8ea2ea');g.addColorStop(.5,'#ffc79a');g.addColorStop(1,'#ffedc0');C.fillStyle=g;C.fillRect(0,0,W,H);const sy=mix(1180,960,u);glow(540,sy,620,.8,'255,220,140');C.fillStyle='#fff3cf';circ(C,540,sy,120);
 put(CASA,-110,-60,1,cam);put(FOLHA,765,370,1.02,cam);put(VASO,-90,1090,1.05,cam);
 const w=seg(t,T.a2-.3,T.a3+1),x=540,y=mix(1500,1610,w)-Math.abs(Math.sin(w*9.4))*16,s=mix(.92,1.1,w),[a,b,z]=at(x,y,1,cam);C.fillStyle='rgba(20,8,40,.35)';C.beginPath();C.ellipse(a,at(x,mix(1500,1610,w),1,cam)[1]+4,130*s,20,0,0,7);C.fill();
 const k=1-seg(t,T.a1+1.1,T.a2+.2);boneco(ELE,a,b,s*z,mix(-.10,-.24,k),mix(-.05,2.05,k));const[px,py]=pt(a,b,s*z);glow(px,py,560,.45);centelha(px,py,1.05+.06*Math.sin(t*4));anel(px,py,(t-.6)/1.9);
 strips(HOOK,120,cl(1-(t-(T.a3-.2))/.3))}

// ---------- hall ----------
const HALL=layer(1300,2100,[c=>{c.fillStyle='#4f4590';c.fillRect(0,0,1300,2100)},c=>{c.fillStyle='#5f54a4';c.fillRect(0,1080,1300,400);c.fillStyle='#7466b8';c.fillRect(0,1066,1300,18)},c=>{c.fillStyle='#2f2563';c.fillRect(0,1470,1300,630);c.fillStyle='#3b2f76';for(let i=0;i<6;i++)c.fillRect(0,1500+i*i*20,1300,7)},
 c=>{c.fillStyle='#8a78c8';rr(c,440,560,420,920,[20,20,0,0]);cut(c,c=>c.fillRect(476,600,348,900))},c=>{c.fillStyle='#b4a8dc';c.fillRect(476,600,172,874);c.fillRect(652,600,172,874)},c=>{c.fillStyle='#9d90cc';c.fillRect(500,640,16,790);c.fillRect(784,640,16,790)},c=>{c.fillStyle='#2a1f55';rr(c,570,470,160,70,16);rr(c,890,960,54,110,14)}]);
const PLACA=layer(420,260,[c=>{c.strokeStyle='#e9d9b0';c.lineWidth=5;c.beginPath();c.moveTo(90,110);c.lineTo(210,30);c.lineTo(330,110);c.stroke()},c=>{c.fillStyle='#f8ecd6';rr(c,50,104,320,110,12)},c=>txt(c,'PARADO',210,161,62,'#b8364e')]);
const BALC=layer(360,420,[c=>{c.fillStyle='#7a4a5e';rr(c,20,40,320,360,12)},c=>{c.fillStyle='#a5697a';rr(c,6,24,348,44,12);c.fillStyle='#8d5769';rr(c,54,110,250,240,10)}]);
const LUM=layer(260,200,[c=>{c.fillStyle='#e9c98a';c.fillRect(127,0,6,70);c.beginPath();c.moveTo(60,150);c.bezierCurveTo(70,50,190,50,200,150);c.fill()}]);
const balao=(cor,f,dir)=>layer(330,300,[c=>{c.fillStyle=cor;c.beginPath();c.ellipse(165,130,138,96,0,0,7);c.fill();poly(c,dir>0?[[190,200],[250,190],[250,282]]:[[90,200],[150,205],[96,282]])},f]);
const B1=balao('#d9576a',c=>{c.strokeStyle='#fff0e4';c.lineWidth=15;c.lineJoin=c.lineCap='round';c.beginPath();for(let i=0;i<8;i++)c.lineTo(75+i*26,130+(i%2?34:-34));c.stroke()},-1);
const B2=balao('#d9576a',c=>{c.fillStyle='#fff0e4';c.beginPath();c.moveTo(66,140);c.bezierCurveTo(68,72,172,72,174,140);c.fill();rr(c,54,134,134,17,8);c.fillStyle='#d9576a';circ(c,120,112,11);c.fillStyle='#fff0e4';rr(c,222,72,24,78,12);circ(c,234,176,14)},-1);
const VOLTA=T.e1-.55;
const LUZ=[T.e2+.55,T.e2+.95,T.e2+1.35,T.e2+1.75];
function balloon(im,x,y,t,a,b){const k=back(cl((t-a)/.4)),q=cl((t-b)/.8);if(k<=0||q>=1)return;C.save();C.globalAlpha=1-q;C.translate(x,y+q*160+Math.sin(t*2+x)*6);C.rotate(Math.sin(t*22)*.025*(1-q)+q*.5);C.scale(k,k);C.drawImage(im,-165,-280);C.restore()}
function hall(t){const calma=seg(t,T.e1,T.e2+2.2),tre=seg(t,T.c3-.2,T.c3+1)*(t<T.e1?1:1-seg(t,T.e1,T.e1+1)),z=1+.05*seg(t,T.b1,T.c1)+.2*seg(t,T.c3-.2,fim('c3')+1)*(1-seg(t,T.e1+.6,T.e2+.4)),cam={...drift(t),z,cx:500,cy:1120};
 put(HALL,-110,-60,.9,cam);
 for(const x of[90,730]){put(LUM,x,-20,.92,cam);const[a,b]=at(x+130,140,.92,cam);glow(a,b,mix(330,560,calma),mix(.45,.8,calma),'255,210,130')}
 const[ix,iy,iz]=at(540,445,.9,cam);C.save();C.translate(ix,iy);C.scale(iz,iz);C.globalAlpha=.55+.45*Math.sin(t*5);C.fillStyle='#ff6a6a';circ(C,-34,0,15);C.globalAlpha=1;C.fillStyle='#ffb0a0';rr(C,2,-6,48,12,6);C.restore();glow(ix-34,iy,110,.4+.3*Math.sin(t*5),'255,90,90');
 {const[a,b,zz]=at(540,500,.92,cam),q=back(cl((t-T.b1-.7)/.6));if(q>0){C.save();C.translate(a,b);C.rotate(Math.sin(t*2.2)*.03*(1+2*Math.exp(-(t-T.b1)*1.2)));C.scale(zz*q,zz*q);C.drawImage(PLACA,-210,-20);C.restore()}}
 const P=(g,x,y,s,p,a,f,inc=0)=>{const[u,v,zz]=at(x,y,p,cam);const h=boneco(g,u,v+Math.sin(t*1.7+x)*2,s*zz,a,f,inc);return[u,v,s*zz,h]};
 const bravo=k=>(t>T[k]?1:0)*Math.exp(-Math.max(0,t-T[k]-2.2))*(1-calma),b1=seg(t,T.c1-.1,T.c1+.3)*(1-calma),b2=seg(t,T.c2-.1,T.c2+.3)*(1-calma),cul=seg(t,T.c2+.5,T.c2+1.2)*(1-calma);
 // porteiro no balcão
 const po=P(PORT,968,1490+cul*26,.8,.94,-.1,-.05,cul*.04);put(BALC,800,1215,.95,cam);
 const jo=P(JOVEM,632,1500,.84,.95,mix(-.1,-1.25,b2),mix(-.05,-1.5+.12*Math.sin(t*14),b2));
 const te=P(TERNO,130,1510,.88,.96,mix(-.1,-.7,b1),mix(-.05,-2.5+.14*Math.sin(t*13),b1));
 balloon(B1,...at(250,700,1,cam).slice(0,2),t,T.c1,T.e1+.7);balloon(B2,...at(800,700,1,cam).slice(0,2),t,T.c2,T.e1+1);
 const pas=seg(t,T.f1+.1,T.f1+1.2),vi=P(VIZ,792,1590,.98,1,mix(-.1,-.1,1),-.05);
 // escuro da reclamação
 const esc=.42*seg(t,T.c1,T.c3+1)*(1-calma);if(esc>0){C.fillStyle=`rgba(16,6,40,${esc})`;C.fillRect(0,0,W,H)}
 const ax=mix(385,455,seg(t,T.f1-.2,T.f1+.7)),pega=seg(t,T.f1-.1,T.f1+.7),el=P(ELE,ax,1610,1.06,1,mix(-.1,-.62,pega*(1-seg(t,T.f1+1.1,T.f1+1.9))),mix(-.05,-.75,pega*(1-seg(t,T.f1+1.1,T.f1+1.9))));
 // sacola muda de mão
 const hv=vi[3],he=el[3];saco(mix(hv[0],he[0],pas),mix(hv[1],he[1],pas)-Math.sin(pas*Math.PI)*50+18,1.0*cam.z,Math.sin(t*2)*.04);
 if(calma>0){glow(540,1000,1300,.34*calma,'255,205,130')}
 const L=[te,jo,po,vi];L.forEach((q,i)=>{const k=cl((t-LUZ[i])/.6);if(k>0){const[x,y]=pt(...q);glow(x,y,330*q[2],.6*k);centelha(x,y,.85*back(k)*q[2]+.04*Math.sin(t*4+i),k);anel(x,y,(t-LUZ[i])/1.3,420,.45)}});
 const[x,y]=pt(...el),fl=1-tre*(.55+.35*Math.sin(t*17)*Math.sin(t*7.3));glow(x,y,620,.42*fl);centelha(x,y,(1+.3*calma)*Math.max(.18,fl),Math.max(.3,fl));
 // respiração
 for(const q of[T.e1+.05,T.e1+1.2])anel(x,y,(t-q)/1.6,700,.5);
 // fio de luz ligando os peitos
 L.forEach((q,i)=>{const k=seg(t,LUZ[i]-.35,LUZ[i]+.1);if(k>0){const[a,b]=pt(...q);C.save();C.globalCompositeOperation='screen';C.strokeStyle=`rgba(255,226,150,${.5*(1-.4*seg(t,LUZ[3]+.6,LUZ[3]+2))})`;C.lineWidth=5;C.beginPath();for(let j=0;j<=20;j++){const e=j/20*k,X=mix(x,a,e),Y=mix(y,b,e)-Math.sin(e*Math.PI)*70;j?C.lineTo(X,Y):C.moveTo(X,Y)}C.stroke();C.restore()}});
 strips(FALA,250,i=>back(cl((t-T.f2-i*1.05)/.4)))}
const FALA=strip(['Vamos de escada.','Eu ajudo.'],92);

// ---------- o caminho e a pedra ----------
const MORRO=layer(1300,1100,[c=>{c.fillStyle='#4b3a92';c.beginPath();c.moveTo(0,260);c.bezierCurveTo(300,90,900,330,1300,120);c.lineTo(1300,1100);c.lineTo(0,1100);c.fill()},c=>{c.fillStyle='#38297a';c.beginPath();c.moveTo(0,440);c.bezierCurveTo(420,300,800,470,1300,340);c.lineTo(1300,1100);c.lineTo(0,1100);c.fill()},c=>{c.fillStyle='#e9c98a';c.beginPath();c.moveTo(380,1100);c.bezierCurveTo(420,760,900,700,690,480);c.bezierCurveTo(600,390,760,330,730,250);c.lineTo(752,250);c.bezierCurveTo(800,340,680,390,790,480);c.bezierCurveTo(1060,720,800,800,960,1100);c.fill()}]);
const PEDRA=layer(520,420,[c=>{c.fillStyle='#6f6a9c';poly(c,[[40,390],[70,190],[170,70],[320,50],[440,150],[486,390]])},c=>{c.fillStyle='#8a85b8';poly(c,[[110,370],[130,210],[210,110],[300,100],[270,240],[300,370]])}]);
const DEGR=layer(520,420,[c=>{c.fillStyle='#c98f4e';poly(c,[[30,390],[30,290],[150,290],[150,190],[270,190],[270,90],[490,90],[490,390]])},c=>{c.fillStyle='#ffe3a4';for(const[x,y,w]of[[22,276,132],[142,176,132],[262,76,236]])rr(c,x,y,w,28,6)}]);
function s2(t){const u=t-T.d1,q=cl((t-T.d1-2.5)/.45),pd=q*q,vira=seg(t,T.d2-.1,T.d2+.9),cam={...drift(t),z:1+.05*seg(u,0,7)},sac=t>T.d1+2.95?Math.exp(-(t-T.d1-2.95)*5)*Math.sin((t-T.d1)*50)*14:0;cam.y+=sac;
 grad([[0,'#120b2e'],[.5,'#3a1f6e'],[.75,mix2('#8a4a86','#f0a07a',vira)],[1,'#4b2a72']]);ceu(t);const[sx,sy]=at(632,1010,.8,cam);glow(sx,sy,mix(330,900,vira),.85,'255,220,140');centelha(sx,sy,mix(.8,1.7,vira));
 put(MORRO,-110,800,1,cam);
 const[a,b,z]=at(660,1560,1,cam);if(q>0){C.save();C.translate(a,b-(1-pd)*1500);C.scale(z,z);C.globalAlpha=1-vira;C.drawImage(PEDRA,-260,-390);C.globalAlpha=vira;C.drawImage(DEGR,-260,-390);C.restore();if(vira>0)glow(a,b-160,520,.6*Math.sin(vira*Math.PI)+.2*vira)}
 // ele sobe três degraus
 const st=[T.d2+.95,T.d2+1.35,T.d2+1.75],P0=[[270,1580],[490,1448],[610,1348],[760,1248]];let i=0,k=0;st.forEach((s,j)=>{if(t>s){i=j;k=ss((t-s)/.36)}});const pa=t>st[0]?[mix(P0[i][0],P0[i+1][0],k),mix(P0[i][1],P0[i+1][1],k)-Math.sin(k*Math.PI)*34]:P0[0];
 const[x,y]=at(...pa,1,cam),s=.66*z,m=seg(t,T.d1+.2,T.d1+1.2);boneco(ELE,x,y+Math.sin(t*1.6)*1.5,s,mix(-.1,-.24,m),mix(-.05,2.05,m),-.06*q*(1-vira));const[px,py]=pt(x,y,s);glow(px,py,mix(330,620,vira),.5);centelha(px,py,mix(.62,1.05,vira)+.04*Math.sin(t*4));anel(px,py,(t-T.d2)/1.7)}
function mix2(a,b,k){const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),p=h(a),q=h(b);return`rgb(${p.map((v,i)=>mix(v,q[i],k)|0)})`}

// ---------- a escada ----------
const FL=6,FH=420,SW=84,SH=FH/8,XL=204,XR=XL+8*SW,Y0=1500;
const lance=dir=>layer(1080,760,[c=>{c.fillStyle=dir>0?'#8d6fc0':'#6f58a8';c.beginPath();const X=i=>dir>0?XL+i*SW:XR-i*SW,b=620;c.moveTo(X(0),b);for(let i=0;i<8;i++){c.lineTo(X(i),b-(i+1)*SH);c.lineTo(X(i+1),b-(i+1)*SH)}c.lineTo(dir>0?1080:0,b-FH);c.lineTo(dir>0?1080:0,b-FH+46);c.lineTo(X(8),b-FH+46);c.lineTo(X(0)+dir*70,b+30);c.lineTo(X(0),b+30);c.closePath();c.fill()},
 c=>{c.fillStyle=dir>0?'#ffe3a4':'#e9b9c9';for(let i=0;i<8;i++)rr(c,(dir>0?XL+i*SW:XR-(i+1)*SW)-6,620-(i+1)*SH-4,SW+8,14,5);c.fillRect(dir>0?XR:0,620-FH-4,XL+14,14)}],{sb:18});
const LA=lance(1),LB=lance(-1);
const PARE=layer(1300,860,[c=>{c.fillStyle='#4a3a8c';c.fillRect(0,0,1300,860);cut(c,c=>rr(c,540,190,220,330,[110,110,6,6]))},c=>{c.fillStyle='#6a56b0';rr(c,516,166,268,378,[134,134,6,6]);cut(c,c=>rr(c,540,190,220,330,[110,110,6,6]));c.fillRect(645,190,10,330)}],{sy:4,sb:14});
// s em degraus: 8 de subida + 2 de patamar por lance
function pos(s){if(s<0)return[XL-60+s*60,Y0-Math.abs(Math.sin(s*Math.PI))*12,0];const k=Math.floor(s/10),i=s-10*k,dir=k%2?-1:1,b=Y0-k*FH;const xs=dir>0?XL:XR;
 if(i<8){const n=Math.floor(i),f=i-n,e=ss(f/.6);return[xs+dir*(n-.5+e)*SW,b-(n+e)*SH-Math.sin(Math.PI*cl(f/.6))*20,k]}
 const e=ss((i-8)/2);return[xs+dir*(7.5+Math.sin(e*Math.PI)*1.0+e*1)*SW,b-FH-Math.abs(Math.sin((i-8)*Math.PI))*10,i>9?k+1:k]}
const TURMA=[[VIZ,0],[ELE,1.9],[JOVEM,3.9],[TERNO,5.7],[PORT,7.5]];
const topo=1;// lance final aberto ao céu
function s4(t){const a=cuts[5],b=T.h2+1.2,u=cl((t-a)/(b-a)),S=mix(3.2,35.5,.5*u+.5*ss(u)),lead=pos(S-2.5),alvo=1060-lead[1],cy=Math.min(alvo,-200+Y0-1060+ (FL-1.35)*FH-400>0?1e9:alvo),cam={...drift(t),z:1};
 const camY=Math.max(-60,alvo);const L=seg(S,4,32);
 C.fillStyle='#2a1f55';C.fillRect(0,0,W,H);C.save();C.translate(cam.x,camY+cam.y);
 // céu e paredes, andar por andar
 for(let f=-1;f<7;f++){const y=Y0-(f+1)*840+0;if(y+camY>H+40||y+860+camY<-40)continue;const ac=seg(S,(f)*20+2,(f)*20+9);C.fillStyle=mix2('#241a52','#ffc98c',ac);C.fillRect(400,y+150,300,420);glow(540,y+380,mix(160,560,ac),.75*ac,'255,215,140');C.drawImage(PARE,-110,y);if(ac>0)glow(540,y+360,420,.5*ac,'255,225,160')}
 const pl=TURMA.map(([g,d])=>[g,...pos(S-d),S-d]);
 const aceso=par=>{for(let n=0;n<S;n++){if(n%10>7||Math.floor(n/10)%2!=par)continue;const[dx,dy]=pos(n+.99);if(dy+camY<-60||dy+camY>H+60)continue;const q=cl((S-n)/1.2);C.globalAlpha=q;C.fillStyle='#fff6d2';rr(C,dx-SW/2-3,dy-4,SW+6,14,5);C.globalAlpha=1;glow(dx,dy+6,120,.34*q+.3*q*Math.exp(-(S-n)/4),'255,215,130')}};
 for(const par of[1,0]){for(let k=0;k<8;k++)if(k%2==par){const y=Y0-k*FH-620;if(y+camY<H+50&&y+760+camY>-50)C.drawImage(par?LB:LA,0,y)}
  aceso(par);if(!par){C.fillStyle='#5a4796';C.fillRect(0,Y0,1080,700);C.fillStyle='#ffe3a4';C.fillRect(0,Y0-2,1080,10)}
  for(const[g,x,y,k,s]of pl.slice().reverse())if(k%2==par&&y+camY<H+400){const h=boneco(g,x,y,.43,-.1,-.05,Math.sin(s*Math.PI)*.025);if(g==ELE)saco(h[0],h[1]+8,.42,Math.sin(s*3)*.08);const[p,q]=pt(x,y,.43);glow(p,q,230,.55);centelha(p,q,.42+.03*Math.sin(t*4+s));}}
 C.restore();glow(540,300,1200,.42*L,'255,215,150');
 const f=t-T.h3+.5;if(f>0){const k=ss(f/.8);C.fillStyle=`rgba(42,21,80,${.62*k})`;C.fillRect(0,0,W,H);glow(540,640,760,.5*k,'255,205,130');C.globalAlpha=k;C.drawImage(TIT,0,430);C.globalAlpha=1;centelha(540,350,1.5*back(cl(f/.8)),k);strips(SER,640,cl((f-.5)/.4));strips(CM2,900,cl((f-.9)/.4));strips(CM,965,i=>back(cl((f-1.2-i*.25)/.45)))}}
const SER=strip(['A Luz de Dentro'],50,'#4a2468','#ffe9cc'),CM2=strip(['Escreva nos comentários:'],48,'#4a2468','#ffe9cc'),CM=strip(['Um degrau','de cada vez.'],108);

// ---------- legendas ----------
const CAP=[];const leg=(id,s,y=1740,ate,de)=>CAP.push({a:de??T[id],b:ate??fim(id)+.35,s,y});
leg('a1',['Ele fez as orações.']);leg('a2',['Pisou com o pé direito.']);leg('a3',['Saiu do apartamento em paz.']);leg('b1',['Na volta, o elevador do prédio','estava parado.']);leg('c1',['Um reclamou.']);leg('c2',['Outro culpou o porteiro.']);leg('c3',['E a luz dele','começou a tremer.'],1740,fim('c3')+.6);
const dm=T.d1+D.d1*.42;leg('d1',['Foi aí que ele entendeu:'],1740,dm);leg('d1',['a oração não tira','o desafio do caminho.'],1740,undefined,dm);leg('d2',['Ela prepara você para ele.']);leg('e1',['Ele respirou. Olhou de novo.']);leg('e2',['E viu, em cada peito,','a mesma luz.'],1740,fim('e2')+.7);leg('f1',['Segurou a sacola da vizinha,','e disse:']);
leg('g1',['O elevador continuou parado.']);leg('g2',['Mas todo mundo subiu.'],1740,fim('g2')+.6);leg('h1',['O amor incondicional','se aprende assim:']);leg('h2',['um degrau de cada vez.'],1740,fim('h2')+.6);
CAP.sort((p,q)=>p.a-q.a);CAP.forEach((c,i)=>{if(CAP[i+1])c.b=Math.min(c.b,CAP[i+1].a-.02)});
function legenda(t){for(const c of CAP){const a=cl(Math.min((t-c.a+.02)/.12,(c.b-t)/.12));if(a<=0)continue;const z=56,lh=z*1.36;C.save();C.globalAlpha=a;C.font=`700 ${z}px Lora`;const w=Math.max(...c.s.map(s=>C.measureText(s).width))+72,h=c.s.length*lh+40,y=c.y-30-h/2+40;C.fillStyle='rgba(14,8,36,.74)';rr(C,540-w/2,y-h/2,w,h,26);C.textBaseline='middle';C.textAlign='center';C.fillStyle='#fff4e0';c.s.forEach((s,i)=>C.fillText(s,540,y-h/2+20+lh/2+i*lh));C.restore()}}
const cuts=[0,T.b1-.5,T.d1-.55,VOLTA,VOLTA,T.g1-.55],F=[s0,hall,s2,hall,hall,s4],buf=mk(W,H),B=buf.getContext('2d');
window.CUES={cuts,luz:LUZ,pedra:T.d1+2.95,volta:VOLTA};window.DUR=DUR;
window.render=t=>{t=cl(t,0,DUR);let n=0;while(n<5&&t>=cuts[n+1])n++;const d=x=>{C.globalAlpha=1;C.globalCompositeOperation='source-over';F[x](t)};d(n);const u=t-cuts[n],pr=n==4?2:n-1;
 if(n>0&&u<.55){B.drawImage(C.canvas,0,0);d(pr);C.globalAlpha=ss(u/.55);C.drawImage(buf,0,0);C.globalAlpha=1}
 const v=C.createRadialGradient(540,960,640,540,960,1260);v.addColorStop(0,'rgba(8,4,28,0)');v.addColorStop(1,'rgba(8,4,28,.38)');C.fillStyle=v;C.fillRect(0,0,W,H);legenda(t)};
window.READY=true;
