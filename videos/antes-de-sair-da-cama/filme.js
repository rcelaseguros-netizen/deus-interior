// Antes de sair da cama (episódio 2). render(t) é determinístico.
import {W,H,C,cl,ss,seg,mix,back,rng,mk,layer,poly,rr,circ,cut,glow,grad,txt,put,at,drift,cloud,strip,strips} from './papel.js';
import {ceu,centelha,anel,EU,eu,peito,TERRA,manto,GUIA,ANJO,SER,TIT,ente} from './elenco.js';
const {T,D,DUR}=await (await fetch('tempo.json')).json();
const fim=k=>T[k]+D[k];
const NOITE=[[0,'#120b2e'],[.55,'#2a1550'],[1,'#4b2a72']];
// chama: sprite tingido, desenhado em modo claro
const CH={};for(const[k,a,b]of[['azul','60,120,255','190,225,255'],['violeta','150,50,255','240,190,255'],['verde','40,200,110','205,255,205'],['ouro','255,170,40','255,240,180'],['branco','190,200,255','255,255,255']]){const c=mk(160,260),x=c.getContext('2d');x.filter='blur(9px)';x.fillStyle=`rgba(${a},.9)`;const f=(w,h,y)=>{x.beginPath();x.moveTo(80,y-h);x.bezierCurveTo(80+w*.3,y-h*.6,80+w,y-h*.4,80+w*.7,y-h*.1);x.bezierCurveTo(80+w*.4,y+8,80-w*.4,y+8,80-w*.7,y-h*.1);x.bezierCurveTo(80-w,y-h*.4,80-w*.1,y-h*.55,80,y-h);x.fill()};f(52,215,235);x.filter='blur(6px)';x.fillStyle=`rgba(${b},.95)`;f(26,125,226);CH[k]=c}
const chama=(k,x,y,s,r=0,a=1)=>{if(a<=0||s<=0)return;C.save();C.globalCompositeOperation='screen';C.globalAlpha=a;C.translate(x,y);C.rotate(r);C.scale(s,s);C.drawImage(CH[k],-80,-230);C.restore()};

// ---------- quarto ----------
const PAR=layer(1300,2100,[c=>{c.fillStyle='#43347c';c.fillRect(0,0,1300,2100);cut(c,c=>rr(c,650,390,420,560,[210,210,6,6]))},c=>{c.fillStyle='#6a53a6';c.beginPath();c.roundRect(626,366,468,600,[234,234,6,6]);c.fill();cut(c,c=>rr(c,650,390,420,560,[210,210,6,6]));c.fillStyle='#6a53a6';c.fillRect(852,390,14,560);c.fillRect(650,690,420,12);rr(c,600,950,520,30,6)}]);
const CHAO=layer(1300,800,[c=>{c.fillStyle='#2a1c58';c.fillRect(0,20,1300,780);c.fillStyle='#352468';for(let i=0;i<5;i++)c.fillRect(0,60+i*120,1300,6)}]);
const CAMA=layer(1200,760,[c=>{c.fillStyle='#7a4a5e';rr(c,40,60,70,600,[34,34,6,6]);rr(c,850,330,54,330,[26,26,6,6])},c=>{c.fillStyle='#93596a';c.fillRect(60,440,820,110)},c=>{c.fillStyle='#e9dcf2';rr(c,96,340,770,120,40)},c=>{c.fillStyle='#fff4e6';c.save();c.translate(215,318);c.rotate(-.12);rr(c,-105,-48,215,96,46);c.restore()},
 c=>{c.fillStyle='#c98f66';c.beginPath();c.ellipse(262,262,66,56,-.18,0,7);c.fill();rr(c,300,268,70,54,20)},c=>{c.fillStyle='#3a2430';c.beginPath();c.moveTo(196,284);c.bezierCurveTo(176,196,250,186,296,212);c.bezierCurveTo(262,216,236,238,226,300);c.closePath();c.fill()},
 c=>{c.fillStyle='#efe3cf';c.beginPath();c.moveTo(340,370);c.bezierCurveTo(340,262,420,250,520,270);c.lineTo(560,380);c.fill()},
 c=>{c.fillStyle='#5a7fd0';c.beginPath();c.moveTo(470,470);c.bezierCurveTo(470,280,520,262,600,276);c.bezierCurveTo(690,290,730,250,790,280);c.bezierCurveTo(850,300,870,380,872,520);c.lineTo(470,520);c.fill()},c=>{c.fillStyle='#7d9ee4';c.beginPath();c.moveTo(468,500);c.bezierCurveTo(462,300,500,262,556,268);c.bezierCurveTo(530,320,530,420,540,520);c.lineTo(468,520);c.fill()}],{sb:20});
const CAMAF=layer(1200,760,[c=>{c.fillStyle='#7a4a5e';rr(c,40,60,70,600,[34,34,6,6])},c=>{c.fillStyle='#fff4e6';c.save();c.translate(190,300);c.rotate(-.35);rr(c,-105,-60,200,110,46);c.restore()}]);
const CAMAC=layer(1200,760,[c=>{c.fillStyle='#7a4a5e';rr(c,850,330,54,330,[26,26,6,6])},c=>{c.fillStyle='#93596a';c.fillRect(60,440,820,130)},c=>{c.fillStyle='#e9dcf2';rr(c,96,370,770,100,40)},c=>{c.fillStyle='#5a7fd0';c.beginPath();c.moveTo(270,520);c.bezierCurveTo(262,360,330,318,440,326);c.bezierCurveTo(560,300,640,330,720,322);c.bezierCurveTo(830,320,872,390,874,530);c.fill()},c=>{c.fillStyle='#7d9ee4';c.beginPath();c.moveTo(262,508);c.bezierCurveTo(262,352,340,306,450,314);c.bezierCurveTo(560,296,640,318,712,310);c.bezierCurveTo(730,340,560,352,450,360);c.bezierCurveTo(350,366,330,420,332,512);c.fill()}],{sb:20});
const CRI=layer(300,460,[c=>{c.fillStyle='#93596a';c.fillRect(40,170,220,250);rr(c,24,146,252,34,8)},c=>{c.fillStyle='#7a4a5e';rr(c,64,206,172,80,8);c.fillStyle='#e9c98a';circ(c,150,246,10)}]);
const TEL=layer(160,220,[c=>{c.fillStyle='#1a1436';c.save();c.translate(80,110);c.rotate(.12);rr(c,-42,-76,84,152,14);c.restore()}],{sb:10});
const JX=540,JY=300;// janela na tela
const SX=440,SY=1500,SS=.64,PS=peito(SX,SY,SS);
const senta=(t,cam,k,al=1)=>{const y=940+Math.sin(t*1.3)*1.5;if(al<=0)return;C.save();C.globalAlpha=al;put(CAMAF,0,y,1,cam,al);C.globalAlpha=al;const[a,b,z]=at(SX,SY,1,cam);eu(a,b,SS*z,k,Math.sin(t*1.6)*2);put(CAMAC,0,y,1,cam,al);C.restore()};
function quarto(t,cam,luz,par=1,tel=1,dorme=1){grad(NOITE);ceu(t,0,1-luz*.7);
 if(par>0){const[a,b,z]=at(540,300,.9,cam);const g=C.createLinearGradient(0,b,0,b+580*z);g.addColorStop(0,'#2a1f66');g.addColorStop(1,`rgb(${mix(90,255,luz)|0},${mix(60,190,luz)|0},${mix(140,130,luz)|0})`);C.globalAlpha=par;C.fillStyle=g;C.fillRect(a-10,b,450*z,590*z);C.globalAlpha=1;for(const[x,y]of[[620,420],[700,380],[850,470],[760,560],[900,620]]){const[p,q]=at(x,y,.9,cam);glow(p,q,24,.8*par*(1-luz),'255,240,210')}
  put(PAR,-110,-90,.9,cam,par)}
 put(CHAO,-110,1500,1,cam);put(CRI,790,1130,1,cam);
 put(TEL,858,1068,1,cam);if(tel>0){const[a,b,z]=at(938,1178,1,cam);C.save();C.translate(a,b);C.rotate(.12);C.scale(z,z);C.fillStyle=`rgba(150,190,255,${.9*tel})`;rr(C,-35,-68,70,136,8);C.fillStyle=`rgba(255,90,80,${tel})`;circ(C,22,-54,9);C.restore();glow(a,b,230*z,.5*tel*(.85+.15*Math.sin(t*9)),'130,170,255')}
 if(dorme>0)put(CAMA,0,940+Math.sin(t*1.3)*1.5,1,cam,dorme)}
const LP=[430,1262];// peito de quem está deitado
const HOOK=strip(['Antes de sair','da cama'],108);
function s0(t){const q=seg(t,T.a1+1.7,T.a1+2.5),k=seg(t,T.a1+2.3,T.a1+3.6),k2=seg(t,T.a2,T.a2+2),cam={...drift(t),z:1.0+.03*t/8+.08*seg(t,T.a2-.6,T.a2+2.4),cx:430,cy:1200};quarto(t,cam,.05+.14*k2,1,0,1);
 if(q>0){B2.clearRect(0,0,W,H);const o=C.canvas;B2.drawImage(o,0,0);quarto(t,cam,.05+.14*k2,1,0,0);senta(t,cam,k2);const c2=buf2;C.globalAlpha=1-q;C.drawImage(c2,0,0);C.globalAlpha=1}
 C.fillStyle=`rgba(10,5,30,${.3*(1-k)})`;C.fillRect(0,0,W,H);const[x,y]=at(...PS,1,cam);if(k>0){glow(x,y,640,.3*k+.15*k2);centelha(x,y,(.6+.3*k2)*back(k)+.04*Math.sin(t*4),k)}anel(x,y,(t-T.a1-2.5)/1.8);strips(HOOK,215,cl(1-(t-(T.a2-.5))/.3))}
const buf2=mk(W,H),B2=buf2.getContext('2d');

// ---------- os que chegam ----------
const BRANCA=manto('#e8e6f6','#ffffff');
const FOL=layer(700,1100,[0,1,2].map(j=>c=>{const r=rng(50+j);c.strokeStyle=c.fillStyle=['#2f7a5a','#4aa06c','#83c77f'][j];c.lineWidth=11-j*2;const x0=70+j*95,h=980-j*230;c.beginPath();c.moveTo(x0,1100);c.bezierCurveTo(x0-70,1100-h*.4,x0+90,1100-h*.7,x0+20,1100-h);c.stroke();for(let i=0;i<13;i++){const q=i/13,x=x0+Math.sin(q*5)*32,y=1100-h*q,s=i%2?1:-1;c.save();c.translate(x,y);c.rotate(s*(.9+r()*.4));c.beginPath();c.ellipse(0,-52,19,50,0,0,7);c.fill();c.restore()}if(j==2){c.fillStyle='#f2a7c9';for(const[y,x]of[[620,40],[800,-20],[470,20]])for(let a=0;a<5;a++)circ(c,x0+x+Math.cos(a*1.257)*20,y+Math.sin(a*1.257)*20,15);c.fillStyle='#ffe0a0';for(const[y,x]of[[620,40],[800,-20],[470,20]])circ(c,x0+x,y,11)}}));
const ORA=[['A Grande Invocação',T.o1+4.35],['Pai Nosso',T.o2+.1],['Ave Maria',T.o2+1.05]].map(([s,a],i)=>[strip([s],[74,88,88][i]),a]);
const ARC=manto('#ffd98a','#fff6dc','#ffeebb'),MIG=manto('#4f86ff','#d6e6ff','#a9c8ff'),GAIA=manto('#4aa06c','#a9dba0');
const some=im=>{const c=mk(im.width,im.height),x=c.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='destination-out';const g=x.createLinearGradient(0,im.height*.55,0,im.height*.97);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,0,im.width,im.height);return c},ARCF=some(ARC),SERF=some(SER);
const PLA=[['#e0709a',46],['#6fd0c4',34],['#f0b45f',40]].map(([c1,r],i)=>layer(220,160,[c=>{c.fillStyle=c1;circ(c,110,80,r)},c=>{c.strokeStyle='#ffe6a8';c.lineWidth=9;c.beginPath();c.ellipse(110,80,r*1.75,r*.5,-.3,-.25,Math.PI+.25);c.stroke()}],{sb:14}));
const ELE=[['#ff8a4a',c=>{c.fillStyle='#fff0c0';c.beginPath();c.moveTo(80,30);c.bezierCurveTo(130,75,120,122,80,124);c.bezierCurveTo(38,122,36,86,62,68);c.bezierCurveTo(64,84,80,72,80,30);c.fill()}],['#8a6a4a',c=>{c.fillStyle='#bfe3a0';poly(c,[[34,116],[72,50],[92,84],[104,66],[128,116]])}],['#3d8bdc',c=>{c.fillStyle='#d8f2ff';c.beginPath();c.moveTo(80,30);c.bezierCurveTo(104,72,122,88,112,108);c.bezierCurveTo(100,132,58,132,48,108);c.bezierCurveTo(40,88,58,70,80,30);c.fill()}],['#8f6bd8',c=>{c.strokeStyle='#fff';c.lineWidth=9;c.lineCap='round';c.beginPath();for(let i=0;i<60;i++){const a=i*.2,r=4+i*.72;c.lineTo(80+Math.cos(a)*r,80+Math.sin(a)*r)}c.stroke()}]].map(([k,f])=>layer(160,160,[c=>{c.fillStyle=k;circ(c,80,80,64)},f],{sb:16}));
const COR=['255,140,60','170,210,120','110,190,255','200,160,255'],ELT=[1.1,1.55,1.95,2.4].map(d=>T.c7+d);
const CONS=(x,y,s,a)=>{C.save();C.globalAlpha=a;C.translate(x,y);C.scale(s,s);C.strokeStyle='rgba(190,215,255,.6)';C.lineWidth=2/s;const p=[[0,-90],[-24,-50],[24,-50],[-34,60],[34,60],[0,-20]];C.beginPath();for(const[i,j]of[[0,1],[0,2],[1,5],[2,5],[1,3],[2,4],[3,4]]){C.moveTo(...p[i]);C.lineTo(...p[j])}C.stroke();for(const q of p){C.fillStyle='#fff';circ(C,...q,5);}C.restore();for(const q of p)glow(x+q[0]*s,y+q[1]*s,22,.8*a,'200,220,255')};
const BOR=(x,y,t,k,cor)=>{const f=Math.abs(Math.sin(t*9+x))*.8+.2;C.save();C.globalAlpha=k;C.translate(x,y);C.rotate(.3*Math.sin(t+x));C.fillStyle=cor;for(const s of[1,-1]){C.save();C.scale(s*f,1);C.beginPath();C.ellipse(20,-12,22,17,-.5,0,7);C.fill();C.beginPath();C.ellipse(15,14,15,12,.5,0,7);C.fill();C.restore()}C.fillStyle='#2a1550';rr(C,-3,-20,6,38,3);C.restore()};
function s1(t){const ap=(k,d=0,v=.8)=>cl((t-T[k]+.1-d)/v),br=seg(t,T.c9-.2,T.c9+1.2),pai=seg(t,T.c0-.2,T.c0+1.4),cam={...drift(t),z:1.12-.12*seg(t,cuts[1],T.c2+.5),cx:430,cy:1200};
 const par=1-seg(t,cuts[1],T.c0+1);quarto(t,cam,.18,par,0,0);
 // o Criador: luz do alto
 if(pai>0){const v=pai*(.75-.35*seg(t,T.c1,T.c4))+.2*br;C.save();C.globalCompositeOperation='screen';C.translate(540,-60);for(let i=0;i<13;i++){const a=(i-6)*.17+.03*Math.sin(t*.7+i);C.save();C.rotate(a);const g=C.createLinearGradient(0,0,0,1500);g.addColorStop(0,`rgba(255,225,150,${.34*v})`);g.addColorStop(1,'rgba(255,200,120,0)');C.fillStyle=g;poly(C,[[-14,0],[14,0],[70,1500],[-70,1500]]);C.restore()}C.restore();glow(540,40,760,.8*v,'255,220,150');glow(540,20,300,.9*v,'255,250,225')}
 // família interplanetária, estelar
 [[185,330,.9],[880,300,1],[700,205,.7]].forEach(([x,y,s],i)=>{const k=ap('c5',.25+i*.22,.7);if(k>0){glow(x,y,150*s,.35*k,'190,170,255');C.save();C.globalAlpha=cl(k*2);C.translate(x,y+Math.sin(t+i)*8);C.scale(s*back(k)*1.25,s*back(k)*1.25);C.drawImage(PLA[i],-110,-80);C.restore()}});
 [[300,400],[420,335],[540,310],[660,335],[780,400]].forEach(([x,y],i)=>{const k=ap('c5',1.15+.09*i,.6);if(k>0)CONS(x,y+Math.sin(t*.9+i)*5,.72,k)});
 for(let i=0;i<7;i++){const a=(i-3)/3;ente(SERF,540+a*445,800+a*a*120,.45,ap('c4',Math.abs(i-3)*.13),t,'150,185,255',.8,cam,br)}
 ente(ARCF,330,1040,.78,ap('c3'),t,'255,225,140',.86,cam,br);ente(ARCF,750,1040,.78,ap('c3',.12),t,'255,225,140',.86,cam,br);
 ente(ANJO,150,1290,.80,ap('c2'),t,'255,215,225',.9,cam,br);ente(ANJO,930,1290,.80,ap('c2',.12),t,'255,215,225',.9,cam,br);
 ente(GUIA,250,1310,.76,ap('c1'),t,'255,200,110',.93,cam,br);ente(GUIA,690,1310,.76,ap('c1',.15),t,'255,200,110',.93,cam,br);
 const n=back(cl((t-T.c6-.35)/1.1));ente(GAIA,880,1560,1.02,ap('c6',.1,1),t,'120,235,150',.97,cam,br);
 if(t>T.c6+.1){const[gx,gy]=at(880,1560,.97,cam),k=ap('c6',.6),h=836*cam.z*1.02;for(let i=0;i<9;i++){const a=-Math.PI+i*Math.PI/8;C.save();C.globalAlpha=.95*k;C.translate(gx+Math.cos(a)*56,gy-h+122+Math.sin(a)*66+Math.sin(t*1.2+880)*7);C.rotate(a+Math.PI/2);C.scale(back(k),back(k));C.fillStyle=i%2?'#f2a7c9':'#83c77f';C.beginPath();C.ellipse(0,-10,12,27,0,0,7);C.fill();C.restore()}}
 put(CHAO,-110,1500,1,cam);put(CRI,790,1130,1,cam);senta(t,cam,1);
 if(t>T.c6+.3)for(const s of[1,-1]){C.save();C.translate(s>0?-40:1120,2010);C.scale(s*.86,.86*Math.max(.01,n));C.rotate(Math.sin(t*1.1)*.012);C.drawImage(FOL,0,-1100);C.restore()}
 const[x,y]=at(...PS,1,cam);glow(x,y,700,.4+.3*br);centelha(x,y,1.0+.4*br+.05*Math.sin(t*4));
 ELT.forEach((e,i)=>{const k=cl((t-e+.08)/.5);if(k<=0)return;const a=-Math.PI*(.86-.24*i)+.05*Math.sin(t*.8+i),X=x+Math.cos(a)*315,Y=y-10+Math.sin(a)*330,z=back(k)*.98;glow(X,Y,190,.6*k,COR[i]);C.save();C.translate(X,Y);C.scale(z,z);C.drawImage(ELE[i],-80,-80);C.restore();anel(X,Y,(t-e)/1,260,.4)});
 for(let i=0;i<7;i++){const k=ap('c8',i*.17,.6);if(k>0)BOR(130+i*138+Math.sin(t*.9+i*2)*46,1560-((i*317)%430)-Math.sin(t*.7+i)*40,t,k,['#ffd27a','#f2a7c9','#9cc4ff'][i%3])}
 anel(x,y,(t-T.c9)/1.9)}

// ---------- tubo azul, espada, fogo violeta ----------
const PED=layer(900,260,[c=>{c.fillStyle='#2c1c60';c.beginPath();c.ellipse(450,130,400,82,0,0,7);c.fill()},c=>{c.fillStyle='#4a3490';c.beginPath();c.ellipse(450,118,320,60,0,0,7);c.fill()}]);
const ESP=layer(260,860,[c=>{c.fillStyle='#4f8dff';poly(c,[[130,20],[166,110],[158,600],[102,600],[94,110]])},c=>{c.fillStyle='#bfe0ff';poly(c,[[130,50],[146,120],[140,596],[120,596],[114,120]])},c=>{c.fillStyle='#f0c469';rr(c,30,590,200,38,18);rr(c,112,620,36,130,12);circ(c,130,770,30)},c=>{c.fillStyle='#3d6bff';circ(c,130,609,17);circ(c,130,770,14)}],{sb:14,sy:6,rim:'rgba(230,245,255,.9)'});
const FX=540,FY=1450,FS=1.0,A0=T.d2-.1,AV=3.1,ang=t=>AV*(t-A0)-1.2;
const FIO=(()=>{const r=rng(77);return[...Array(10)].map((_,i)=>{const s=i%2?1:-1,y=640+Math.floor(i/2)*150+r()*40,w=(s>0?Math.PI/2:Math.PI*1.5)+2*Math.PI*(i>=7?3:i>=3?2:1);let tc=A0+(w+1.2)/AV;return{s,y,tc:tc+.02*i,p:r()*6,a:r()*80-40}})})();
function espada(t,frente){const q=seg(t,A0,A0+.7)*(1-seg(t,fim('d4')-.1,fim('d4')+.7));if(q<=0)return;const a=ang(t),c=Math.cos(a);if((c>0)!=frente)return;const x=FX+Math.sin(a)*330,y=960+Math.cos(a)*34-(1-q)*700,s=(.86+.16*c);
 for(let i=0;i<9;i++)chama('azul',x-Math.cos(a)*18+Math.sin(t*13+i)*12,y+170*s-i*66*s,s*(.95+.3*Math.sin(t*17+i*2.1)),-Math.cos(a)*.35,.75*q);
 C.save();C.globalAlpha=q;C.translate(x,y);C.rotate(Math.cos(a)*.10);C.scale(s*(.55+.45*Math.abs(c)+.1),s);C.drawImage(ESP,-130,-430);C.restore();glow(x,y-80,330*s,.5*q,'90,150,255')}
function violeta(t,frente){const u=(t-T.v1-.9)/1.9;if(u<=0)return;const top=ss(u),fora=1-seg(t,cuts[4]-.1,cuts[4]+.5);
 for(let k=0;k<3;k++)for(let i=0;i<46;i++){const s=i/45;if(s>top)break;const th=k*2.094+s*Math.PI*3.2+t*6.2,c=Math.cos(th);if((c>0)!=frente)continue;const R=225*(.72+.5*Math.sin(Math.PI*Math.min(1,s*1.05))),x=FX+Math.sin(th)*R,y=FY+20-s*1010+c*30,p=.72+.4*Math.sin(t*15-s*30+k*2)+.12*c;chama('violeta',x,y,Math.max(.2,p*(.78+.2*c)),c*.55,(frente?.8:.62)*fora*cl((top-s)*12+.25))}}
function s2(t){const tb=seg(t,T.d1+.9,T.d1+4.6),v=seg(t,T.v1+.9,T.v1+2.6),mg=seg(t,T.d1+2.3,T.d1+3.6)*(1-.75*seg(t,T.v1,T.v1+1.5)),lz=seg(t,T.v4,T.v4+1.6),cam={...drift(t),z:1};grad(NOITE);ceu(t);
 if(mg>0){glow(540,620,820,.5*mg,'90,140,255');C.save();C.globalAlpha=.72*mg;C.translate(540,1330+Math.sin(t)*8+60*(1-mg));C.scale(1.5,1.5);C.drawImage(MIG,-320,-820);C.restore()}
 if(v>0){glow(540,960,1100,.32*v,'160,70,255')}put(PED,90,1330,1,cam);
 // tubo, metade de trás
 const y1=mix(-60,1450,tb),xl=FX-262,xr=FX+262;const az=1-.45*v;
 if(tb>0){const g=C.createLinearGradient(xl,0,xr,0);g.addColorStop(0,`rgba(90,150,255,${.62*az})`);g.addColorStop(.22,`rgba(70,120,255,${.24*az})`);g.addColorStop(.5,`rgba(130,180,255,${.14*az})`);g.addColorStop(.78,`rgba(70,120,255,${.24*az})`);g.addColorStop(1,`rgba(90,150,255,${.62*az})`);C.fillStyle=g;C.beginPath();C.moveTo(xl,-20);C.lineTo(xl,y1);C.ellipse(FX,y1,262,54,0,Math.PI,0,true);C.lineTo(xr,-20);C.fill();
  C.globalCompositeOperation='screen';const r=rng(9);for(let i=0;i<34;i++){const x=xl+20+r()*484,sp=500+r()*600,L=80+r()*170,o=r()*2200,y=((t*sp+o)%2100)-250;if(y<y1){C.fillStyle=`rgba(190,220,255,${(.12+r()*.25)*az})`;C.fillRect(x,y,3+r()*3,Math.min(L,y1-y))}}C.globalCompositeOperation='source-over'}
 // fios escuros: o que não é seu
 const ff=seg(t,T.d2+.8,T.d2+2);if(ff>0)for(const f of FIO){const q=cl((t-f.tc)/1.1),cutd=t>f.tc;C.save();C.globalAlpha=ff*(1-q);C.strokeStyle='#0c0620';C.lineWidth=12;C.lineCap='round';C.translate(f.s*q*160,q*q*520);C.beginPath();const x0=FX+f.s*(cutd?262:78);for(let i=0;i<=16;i++){const e=i/16,x=x0+f.s*e*560,y=f.y+Math.sin(e*7+t*2+f.p)*26*e+e*f.a;i?C.lineTo(x,y):C.moveTo(x,y)}C.stroke();C.strokeStyle='rgba(150,120,210,.55)';C.lineWidth=2.5;C.stroke();C.restore();if(cutd&&q<.35)glow(FX+f.s*300,f.y,170,.9*(1-q/.35),'190,220,255')}
 espada(t,false);violeta(t,false);const[px,py]=peito(FX,FY,FS);glow(px,py,470,.42);eu(FX,FY,FS,0,Math.sin(t*1.6)*2.5);centelha(px,py,.95+.05*Math.sin(t*4));violeta(t,true);
 if(tb>0){C.globalCompositeOperation='screen';C.strokeStyle=`rgba(170,205,255,${.75*az})`;C.lineWidth=5;C.beginPath();C.ellipse(FX,y1,262,54,0,0,7);C.stroke();C.fillStyle=`rgba(150,195,255,${.6*az})`;C.fillRect(xl-2,-20,5,y1+20);C.fillRect(xr-3,-20,5,y1+20);C.globalCompositeOperation='source-over';glow(FX,y1,420,.4*az*(1-seg(t,T.d1+4.6,T.d1+5.6)*.6),'120,170,255')}
 if(lz>0){glow(px,py,1100,.55*lz,'255,235,190');centelha(px,py,1+1.2*lz,lz);const r=rng(21);for(let i=0;i<30;i++){const u=((t*.45+r())%1),x=FX+(r()-.5)*560;centelha(x,1450-u*1200,.16+r()*.16,lz*Math.sin(u*3.14))}}
 espada(t,true)}

// ---------- a Terra ----------
const EC=[['e1','verde','60,215,120'],['e2','ouro','255,195,70'],['e3','violeta','165,75,255'],['e4','branco','240,242,255']];
const GEN=(()=>{const r=rng(61);return[...Array(60)].map(()=>[r()*6.283,Math.sqrt(r())*.9,r()])})();
function s3(t){const u=t-cuts[4],cx=540,cy=830,z=mix(.5,.62,ss(u/3))+.012*u/10,R=640*z;grad([[0,'#0b0722'],[.6,'#1f1145'],[1,'#33205e']]);ceu(t,u*8);
 const k=EC.map(([id],i)=>seg(t,T[id]-.15,T[id]+.6)*(i<3?1-seg(t,T[EC[i+1][0]]-.05,T[EC[i+1][0]]+.7):1));
 const fogo=(f)=>EC.forEach(([,c],j)=>{if(k[j]<=.01)return;const n=f?40:56;for(let i=0;i<n;i++){const a=i/n*6.283+t*.35*(f?-1:1)+j,s=(f?.62:1.05)*(1+.32*Math.sin(t*9+i*2.4)+.16*Math.sin(t*15+i*5))*k[j];const r=R*(f?.955:.965);chama(c,cx+Math.cos(a)*r,cy+Math.sin(a)*r,s,a+Math.PI/2+.25*Math.sin(t*5+i),(f?.55:.8)*k[j])}});
 EC.forEach(([,,rgb],j)=>glow(cx,cy,R*2.5,.62*k[j],rgb));fogo(false);
 C.save();C.translate(cx,cy);C.scale(z,z);C.rotate(t*.05);C.drawImage(TERRA,-750,-750);C.restore();
 C.save();C.beginPath();C.arc(cx,cy,R,0,7);C.clip();EC.forEach(([,,rgb],j)=>{if(k[j]>0){const g=C.createRadialGradient(cx-R*.3,cy-R*.35,R*.1,cx,cy,R);g.addColorStop(0,`rgba(${rgb},${.42*k[j]})`);g.addColorStop(1,`rgba(${rgb},${.86*k[j]})`);C.fillStyle=g;C.fillRect(cx-R,cy-R,2*R,2*R)}});C.restore();fogo(true);
 const w=seg(t,T.e4,T.e4+1.6);for(const[a,r,d]of GEN){const q=cl((seg(t,T.e0+1,T.e4+1.5)-d*.8)*5);if(q>0)centelha(cx+Math.cos(a+t*.05)*r*R,cy+Math.sin(a+t*.05)*r*R,.2+.1*w,q)}
 EC.forEach(([id])=>anel(cx,cy,(t-T[id])/1.7,1200,.45))}

// ---------- oração: o sol nasce ----------
const PAR2=layer(1300,2100,[c=>{c.fillStyle='#5a4390';c.fillRect(0,0,1300,2100);cut(c,c=>rr(c,250,260,800,1100,[400,400,6,6]))},c=>{c.fillStyle='#8262ae';c.beginPath();c.roundRect(214,224,872,1190,[436,436,6,6]);c.fill();cut(c,c=>rr(c,250,260,800,1100,[400,400,6,6]))}]);
const CORT=layer(420,2100,[c=>{c.fillStyle='#c97f8f';c.beginPath();c.moveTo(0,0);c.lineTo(330,0);c.bezierCurveTo(300,700,190,1000,250,2100);c.lineTo(0,2100);c.fill()},c=>{c.fillStyle='#b26a80';for(let i=0;i<3;i++){c.beginPath();c.moveTo(40+i*90,0);c.bezierCurveTo(50+i*85,700,20+i*65,1000,30+i*70,2100);c.lineTo(62+i*70,2100);c.bezierCurveTo(56+i*65,1000,90+i*85,700,80+i*90,0);c.fill()}}]);
const NV=cloud('#ffd0b4');
function sol(t,L,k,z0){const cam={...drift(t),z:z0,cy:1050};
 const m=(a,b)=>`rgb(${a.map((v,i)=>mix(v,b[i],L)|0)})`;grad([[0,m([42,31,102],[126,150,226])],[.4,m([110,66,140],[255,196,150])],[.7,m([200,110,130],[255,232,180])],[1,m([200,110,130],[255,232,180])]]);ceu(t,0,.8*(1-L));
 const sy=mix(1330,560,L);glow(540,sy,900,.4+.4*L,'255,215,140');C.fillStyle='#fff0c0';circ(C,540,sy,mix(120,215,L));put(NV,90+t*3,560,.4,cam);put(NV,560-t*3,760,.4,cam,.9);
 put(PAR2,-110,-90,.85,cam);put(CORT,-60,-60,.95,cam);C.save();C.translate(W,0);C.scale(-1,1);put(CORT,-60,-60,.95,{...cam,x:-cam.x});C.restore();
 C.fillStyle=`rgba(10,5,30,${.36*(1-L)})`;C.fillRect(0,0,W,H);
 const[x,y,z]=at(540,2300,1.1,cam),s=1.9*z,[px,py]=peito(x,y,s);glow(px,py,900,.25+.35*L);eu(x,y,s,k,Math.sin(t*1.6)*1.6);glow(px,py,420,.4+.3*L);centelha(px,py,1.3+1.1*L+.06*Math.sin(t*4));return[px,py]}
const s4a=t=>{const L=.12+.5*seg(t,T.g1,fim('g2')+.8),[x,y]=sol(t,L,1,1.07-.05*seg(t,T.g1,fim('g2')+1));anel(x,y,(t-T.g1)/2,1250,.5);const q=seg(t,T.g1+1.6,T.g1+3);const r=rng(5);for(let i=0;i<34;i++){const u=(t*.16+r())%1,X=r()*W;centelha(X,-40+u*1500,.13+r()*.17,q*Math.sin(u*3.14))}
 const p=seg(t,T.g2,T.g2+1);if(p>0){C.save();C.globalCompositeOperation='screen';C.strokeStyle=`rgba(255,225,150,${.55*p})`;C.lineWidth=7;C.beginPath();C.arc(x,y,470*back(p),0,7);C.stroke();C.restore();glow(x,y,620,.35*p)}};
const s4b=t=>{const L=.66+.34*seg(t,T.o1,T.o2+2),[x,y]=sol(t,L,1,1.02);anel(x,y,(t-T.o1)/2,1250,.5);ORA.forEach(([s,a],i)=>{const q=cl((t-a)/.45);if(q>0){glow(540,190+i*122,420,.25*q);strips(s,110+i*122,q)}})};

// ---------- o pé direito ----------
const COLX=layer(1300,760,[c=>{c.fillStyle='#93596a';c.fillRect(0,430,1300,170)},c=>{c.fillStyle='#f3e8f5';rr(c,30,250,1240,250,60)},c=>{c.fillStyle='#5a7fd0';c.beginPath();c.moveTo(0,0);c.lineTo(1300,0);c.lineTo(1300,300);c.bezierCurveTo(1000,380,900,290,650,330);c.bezierCurveTo(420,370,260,290,0,350);c.fill()}]);
const PISO=layer(1300,1100,[c=>{c.fillStyle='#a86f63';c.fillRect(0,20,1300,1080);c.fillStyle='#965e56';for(let i=0;i<7;i++)c.fillRect(0,120+i*i*22,1300,7)}]);
const TAP=layer(1200,520,[c=>{c.fillStyle='#f0d3a0';c.beginPath();c.ellipse(600,260,520,205,0,0,7);c.fill()},c=>{c.fillStyle='#d977a4';c.beginPath();c.ellipse(600,256,440,165,0,0,7);c.fill()},c=>{c.fillStyle='#f3c07e';for(let i=0;i<12;i++){c.save();c.translate(600,254);c.scale(1,.38);c.rotate(i*.5236);c.beginPath();c.ellipse(0,-265,58,120,0,0,7);c.fill();c.restore()}}],{sb:18});
const PERNA=layer(320,1200,[c=>{c.fillStyle='#c98f66';rr(c,112,760,96,190,40);c.beginPath();c.moveTo(112,900);c.bezierCurveTo(70,980,62,1060,84,1092);c.bezierCurveTo(120,1112,210,1112,238,1092);c.bezierCurveTo(258,1060,250,980,208,900);c.fill()},c=>{c.fillStyle='#d9a17a';for(const[x,r]of[[212,27],[172,21],[139,19],[110,17],[87,14]])circ(c,x,1092,r)},c=>{c.fillStyle='#efe3cf';poly(c,[[70,0],[250,0],[232,840],[88,840]]);c.fillStyle='#dccbb0';rr(c,80,806,160,44,14)}],{sb:16});
const CM2=strip(['Escreva nos comentários:'],46,'#4a2468','#ffe9cc'),CM=strip(['Pé direito.'],112);
const POUSO=T.h1+.95;
function s5(t){const u=t-cuts[6],q=ss((t-POUSO+.95)/.95),L=seg(t,POUSO,POUSO+1.6),cam={...drift(t),z:1.1-.07*seg(u,0,6),cx:430,cy:1400};C.fillStyle='#a86f63';C.fillRect(0,0,W,H);
 put(PISO,-110,840,1,cam);put(TAP,-60,1190,1,cam);
 C.fillStyle=`rgba(40,16,60,${.34*(1-L)})`;C.fillRect(0,0,W,H);
 const[fx,fy]=at(405,1440,1,cam);if(L>0){glow(fx,fy,900,.55*L,'255,220,140');C.globalCompositeOperation='screen';for(let i=0;i<4;i++){const w=((t-POUSO)/2.2-i*.22);if(w>0&&w<1){C.strokeStyle=`rgba(255,235,170,${.8*(1-w)})`;C.lineWidth=16*(1-w)+3;C.beginPath();C.ellipse(fx,fy,90+w*620,34+w*235,0,0,7);C.stroke()}}C.globalCompositeOperation='source-over'}
 const pe=(x,y,fl)=>{const[a,b,z]=at(x,y,1,cam);C.save();C.translate(a,b);C.scale(z*(fl?-1:1),z);C.drawImage(PERNA,-160,-1100);C.restore()};
 pe(690,1185+Math.sin(t*1.5)*6,true);const y=mix(1185,1440,q);C.fillStyle=`rgba(30,10,40,${.3*q})`;C.beginPath();C.ellipse(fx,fy+14,110,26,0,0,7);C.fill();pe(405,y,false);
 put(COLX,-110,-60,1.05,cam);
 if(L>0){const r=rng(3);for(let i=0;i<26;i++){const a=r()*6.28,v=.4+r(),d=r()*1.4,w=(t-POUSO-d)/2.6,s0=.14+r()*.22;if(w>0&&w<1)centelha(fx+Math.cos(a)*w*v*420,fy-40-w*v*620,s0,Math.sin(w*Math.PI))}}
 if(t>T.h2+1.4){C.globalAlpha=seg(t,T.h2+1.4,T.h2+2.2);C.fillStyle='rgba(42,21,80,.55)';C.fillRect(0,0,W,330);C.drawImage(TIT,0,75);C.globalAlpha=1}
 strips(CM2,500,cl((t-T.h2-1.8)/.4));strips(CM,562,cl((t-T.h2-2.2)/.45))}

// ---------- legendas ----------
const CAP=[];const leg=(id,s,y=1650,ate,de)=>CAP.push({a:de??T[id],b:ate??fim(id)+.35,s,y});
leg('a1',['Ao despertar, antes de levantar,'],1690,T.a1+1.95);leg('a1',['fique um momento','sentado na cama'],1650,undefined,T.a1+1.95);leg('a2',['e faça os agradecimentos','e invocações.']);
leg('c0',['Querido Criador, Deus Pai Mãe.'],1690);leg('c1',['Comitiva de guias,'],1690,T.c2-.06);leg('c2',['anjos,'],1690,T.c3-.06);leg('c3',['arcanjos,'],1690,T.c4-.06);leg('c4',['seres de luz cósmicos,'],1690);leg('c5',['família interplanetária,','estelar de luz.'],1650);leg('c6',['Querida e amada','Mãe da Natureza, Gaia.'],1650);
leg('c7',['Seres elementais:','fogo, terra, água, éter,'],1650,T.c8-.06);leg('c8',['queridos e amados','seres da natureza.'],1650);leg('c9',['Agradecemos por mais um dia.'],1690);
leg('g1',['Gratidão por mais um dia,'],1610,T.g1+1.65);leg('g1',['cheio de bênçãos,','repleto de saúde,'],1590,T.g2-.06,T.g1+1.65);leg('g2',['proteção e harmonia.'],1610);
leg('d1',['Depois, imagine um tubo de luz azul,'],1690,T.d1+2.2);leg('d1',['do bem-amado Arcanjo Miguel,','descendo sobre a sua cabeça,'],1650,T.d2-.06,T.d1+2.2);leg('d2',['e uma espada azul flamejante,','fogo azul flamejante,']);leg('d3',['circulando em torno de você,'],1690);leg('d4',['seccionando, cortando','qualquer impureza ou energia negativa.']);
leg('v1',['Depois, imagine o fogo violeta,'],1690);leg('v2',['serpenteando,'],1690);leg('v3',['dos pés à cabeça,','no sentido anti-horário,'],1650,T.v4-.06);leg('v4',['queimando e transmutando','tudo em luz.']);
leg('e0',['Depois, imagine o planeta Terra'],1560);leg('e1',['verde, na cor verde.'],1560);leg('e2',['Depois, dourado.'],1560,T.e3-.06);leg('e3',['Depois, violeta,','a chama violeta nele,'],1560,T.e4-.06);leg('e4',['e o branco da paz.'],1560,fim('e4')+.6);
leg('o1',['Faça uma das três orações'],1610,T.o1+2.75);leg('o1',['que a gente pode deixar','como modelo:'],1590,T.o1+4.2,T.o1+2.75);
leg('h1',['Pise com o pé direito,'],1690,T.h1+1.75);leg('h1',['sempre agradecido.'],1690,undefined,T.h1+1.75);leg('h2',['É uma sugestão muito importante.'],1690);
CAP.sort((p,q)=>p.a-q.a);CAP.forEach((c,i)=>{if(CAP[i+1])c.b=Math.min(c.b,CAP[i+1].a-.02)});
function legenda(t){for(const c of CAP){const a=cl(Math.min((t-c.a+.02)/.12,(c.b-t)/.12));if(a<=0)continue;const z=54,lh=z*1.36;C.save();C.globalAlpha=a;C.font=`700 ${z}px Lora`;const w=Math.max(...c.s.map(s=>C.measureText(s).width))+72,h=c.s.length*lh+40;C.fillStyle='rgba(14,8,36,.7)';rr(C,540-w/2,c.y-h/2,w,h,26);C.textBaseline='middle';C.textAlign='left';
  let done=1e9;if(c.pray){const g=G[c.pray],u=t-c.a,L=s=>s.replace(/ /g,'').length,n1=L(c.s[0])+L(c.s[1]),n2=L(c.s[2]);done=u<g[0]?u/g[0]*n1:u<g[1]?n1:n1+(u-g[1])/(D[c.pray]-g[1])*n2}
  let n=0;c.s.forEach((s,i)=>{let x=540-C.measureText(s).width/2;for(const wd of s.split(' ')){const on=c.pray?cl((done-n+1.5)/2):1;C.fillStyle=c.pray?`rgb(${mix(170,255,on)|0},${mix(165,224,on)|0},${mix(190,150,on)|0})`:'#fff4e0';C.fillText(wd,x,c.y-h/2+20+lh/2+i*lh);x+=C.measureText(wd+' ').width;n+=wd.length}});C.restore()}}

const cuts=[0,T.c0-.45,T.g1-.5,T.d1-.5,T.e0-.55,T.o1-.6,T.h1-.55],F=[s0,s1,s4a,s2,s3,s4b,s5],buf=mk(W,H),B=buf.getContext('2d');
window.CUES={cuts,pouso:POUSO,ora:ORA.map(o=>o[1]),fios:FIO.map(f=>f.tc),ele:ELT};window.DUR=DUR;
window.render=t=>{t=cl(t,0,DUR);let n=0;while(n<6&&t>=cuts[n+1])n++;C.globalAlpha=1;C.globalCompositeOperation='source-over';F[n](t);const u=t-cuts[n],TR=.55;
 if(n>0&&u<TR){B.drawImage(C.canvas,0,0);F[n-1](t);C.globalAlpha=ss(u/TR);C.drawImage(buf,0,0);C.globalAlpha=1}
 const v=C.createRadialGradient(540,960,640,540,960,1260);v.addColorStop(0,'rgba(8,4,28,0)');v.addColorStop(1,`rgba(8,4,28,${n==6?.22:.42})`);C.fillStyle=v;C.fillRect(0,0,W,H);legenda(t)};
window.READY=true;
