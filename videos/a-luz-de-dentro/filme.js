// A Luz de Dentro (abertura da série). render(t) é determinístico.
import {W,H,C,cl,ss,seg,mix,back,rng,mk,layer,poly,rr,circ,cut,glow,grad,txt,put,at,drift,cloud,strip,strips} from './papel.js';
const {T,D,G,DUR}=await (await fetch('tempo.json')).json();
const fim=k=>T[k]+D[k];
const estrelas=(n,s,w,h)=>{const r=rng(s);return[...Array(n)].map(()=>[r()*w,r()*h,1+r()*2.6,r()*6,r()])};
const EST=estrelas(150,5,W,H);
const ceu=(t,dy=0,al=1,wrap=H)=>{for(const[x,y,r,p,q]of EST){C.globalAlpha=al*(.4+.4*Math.sin(t*2+p));C.fillStyle=q<.2?'#ffc6e2':q<.4?'#a9c1ff':'#ffeccb';circ(C,x,(((y+dy*(.5+q*.5))%wrap)+wrap)%wrap,r)}C.globalAlpha=1};
const centelha=(x,y,s,a=1)=>{glow(x,y,210*s,.85*a,'255,195,95');glow(x,y,80*s,.9*a,'255,240,200');C.globalAlpha=a;C.fillStyle='#fff8e0';circ(C,x,y,15*s);C.globalCompositeOperation='screen';C.fillStyle='rgba(255,236,180,.75)';for(const[a,b]of[[70,4],[4,70]]){C.beginPath();C.ellipse(x,y,a*s,b*s,0,0,7);C.fill()}C.globalCompositeOperation='source-over';C.globalAlpha=1};
const anel=(x,y,u,R=1050,a=.5)=>{if(u<=0||u>=1)return;C.globalCompositeOperation='screen';C.strokeStyle=`rgba(255,215,140,${a*(1-u)})`;C.lineWidth=34*(1-u)+3;C.beginPath();C.arc(x,y,80+u*R,0,7);C.stroke();C.globalCompositeOperation='source-over'};
const NOITE=[[0,'#120b2e'],[.55,'#2a1550'],[1,'#4b2a72']];

// ---------- 1. corpo recortado, universo dentro ----------
const busto=c=>{c.beginPath();c.moveTo(150,2100);c.bezierCurveTo(140,1560,230,1400,470,1335);c.bezierCurveTo(545,1310,550,1270,548,1215);c.bezierCurveTo(470,1140,445,1040,452,930);c.bezierCurveTo(462,770,560,700,650,700);c.bezierCurveTo(740,700,838,770,848,930);c.bezierCurveTo(855,1040,830,1140,752,1215);c.bezierCurveTo(750,1270,755,1310,830,1335);c.bezierCurveTo(1070,1400,1160,1560,1150,2100);c.closePath();c.fill()};
const FOLHA=layer(1300,2100,[c=>{c.fillStyle='#4a3a8a';c.fillRect(0,0,1300,2100);cut(c,c=>{c.save();c.translate(650,1500);c.scale(1.1,1.08);c.translate(-650,-1500);busto(c);c.restore()})},c=>{c.fillStyle='#5f4aa3';c.fillRect(0,0,1300,2100);cut(c,c=>{c.save();c.translate(650,1500);c.scale(1.2,1.16);c.translate(-650,-1500);busto(c);c.restore()});}]);
const VEU=layer(1300,2100,[c=>{c.fillStyle='#33276a';c.fillRect(0,0,1300,2100);cut(c,busto)}]);
const GX=(()=>{const c=mk(1300,1300),x=c.getContext('2d'),r=rng(12);for(let i=0;i<2600;i++){const a=r()*2,k=r()<.5?0:Math.PI,R=30+a*300,an=a*3.4+k+(r()-.5)*.9/(a+.4),px=650+Math.cos(an)*R,py=650+Math.sin(an)*R*.8;x.globalAlpha=.25+r()*.6;x.fillStyle=['#ffd98a','#f2a7c9','#8fa8ff','#fff3d8'][r()*4|0];x.beginPath();x.arc(px,py,.8+r()*2.4,0,7);x.fill()}return c})();
const HOOK=strip(['E se você for','muito mais','do que este corpo?'],92);
const PX=540,PY=1500;
function s0(t){const k=ss((t-T.a1-1.2)/(cuts[1]-T.a1-1.0)),z=1.02+.03*t+2.2*k*k,cam={...drift(t),z,cx:PX,cy:PY};
 grad([[0,'#0b0722'],[1,'#251252']]);ceu(t);
 C.save();C.translate(540,1230);C.scale(1+k*.8,1+k*.8);C.rotate(t*.05);C.globalAlpha=.9;C.drawImage(GX,-650,-650);C.restore();
 glow(540,1230,560,.4,'242,150,190');centelha(PX+cam.x,PY,1.15+.1*Math.sin(t*3)+k*2.2);
 put(VEU,-110,-60,.92,cam);put(FOLHA,-110,-60,1.05,cam);
 strips(HOOK,210,cl(1-(t-(cuts[1]-.75))/.3))}

// ---------- 2. a Fonte ----------
const FC=['#1b1244','#2f1d66','#55307f','#94488d','#d9807f','#f2bd76'],FR=[640,520,405,300,205,125],FN=[16,14,12,12,10,8];
const FONTE=FC.map((col,i)=>layer(2240,2240,[c=>{c.fillStyle=col;c.fillRect(0,0,2240,2240);cut(c,c=>{c.beginPath();for(let a=0;a<=360;a++){const u=a*Math.PI/180,r=FR[i]*(1+.16*Math.abs(Math.sin(u*FN[i]/2)));c[a?'lineTo':'moveTo'](1120+Math.cos(u)*r,1120+Math.sin(u)*r)}c.fill()})}],{sb:34,sy:16,rim:'rgba(255,224,170,.7)'}));
const ONDA=['#f0a98a','#a8558f','#4a2f86','#241650'].map((col,i)=>layer(1700,760,[c=>{c.fillStyle=col;c.beginPath();c.moveTo(0,760);c.lineTo(0,90);for(let x=0;x<=1700;x+=10)c.lineTo(x,90+Math.sin(x/(105-i*6)+i)*30+Math.sin(x/47+i*2)*7);c.lineTo(1700,760);c.fill()}],{sb:26,sy:-8,rim:'rgba(255,232,185,.85)'}));
const TUDO=strip(['Tudo é Deus'],100);
const SP=(()=>{const r=rng(31);return[...Array(46)].map(()=>[r()*6.283,.5+r()*.9,r()*1.5,.25+r()*.35])})();
function s1(t){const u=t-cuts[1],cx=540,cy=930;C.fillStyle='#fff0c4';C.fillRect(0,0,W,H);glow(cx,cy,300,.9,'255,250,225');
 for(let i=5;i>=0;i--){const o=back(cl((u-.1-(5-i)*.13)/1.1)),s=mix(.25,1,o)*(1+.02*Math.sin(t*.9+i))*(1+.035*(6-i)*seg(t,T.b2,cuts[2]));C.save();C.translate(cx,cy);C.rotate((i%2?1:-1)*(t*.035+.3*(1-o)));C.scale(Math.max(s,.72),Math.max(s,.72));C.drawImage(FONTE[i],-1120,-1120);if(s<1.02){C.fillStyle=FC[i];C.beginPath();C.arc(0,0,3200,0,7);C.arc(0,0,1000,0,7,true);C.fill('evenodd')}C.restore()}
 glow(cx,cy,900,.42+.08*Math.sin(t*2),'255,205,120');glow(cx,cy,300,.8,'255,244,210');
 for(const[a,v,d,s]of SP){const q=(t-T.b3+.5-d)/2.6;if(q>0&&q<1)centelha(cx+Math.cos(a+q*.7)*q*v*900,cy+Math.sin(a+q*.7)*q*v*900,s*(.4+q),Math.sin(q*Math.PI))}
 {const m0=seg(t,T.b2-.2,T.b2+1.3)*(1-seg(t,T.b4+.2,cuts[2]));if(m0>0)ONDA.forEach((o,i)=>C.drawImage(o,-310+Math.sin(t*(.7+i*.12)+i*1.7)*70,1230+i*105+(1-m0)*(760-i*60)+Math.sin(t*1.1+i)*14))}
 const m=seg(t,T.b3+.2,T.b3+2);if(m>0)centelha(cx,mix(cy,820,m),mix(.3,1.5,m),m);
 const w=1-u/.5;if(w>0){C.fillStyle=`rgba(255,244,210,${w})`;C.fillRect(0,0,W,H)}
 strips(TUDO,190,cl((t-T.b1)/.4)*cl(1-(t-T.b3+.1)/.3))}

// ---------- figura humana, sem rosto ----------
const pessoa=(o)=>layer(460,900,[c=>{c.fillStyle=o.calca;poly(c,[[165,520],[295,520],[300,860],[240,860],[230,600],[220,860],[160,860]])},
 c=>{c.fillStyle=o.pele;rr(c,204,150,52,70,18)},
 c=>{c.fillStyle=o.roupa;c.beginPath();c.moveTo(140,235);c.bezierCurveTo(170,200,290,200,320,235);c.bezierCurveTo(332,330,318,470,322,560);c.lineTo(138,560);c.bezierCurveTo(142,470,128,330,140,235);c.fill()},
 c=>{c.fillStyle=o.pele;circ(c,120,520,22)},c=>{c.fillStyle=o.manga;c.save();c.translate(148,240);c.rotate(.10);rr(c,-28,-14,54,275,27);c.restore()},
 c=>{c.fillStyle=o.pele;c.beginPath();c.ellipse(230,105,56,68,0,0,7);c.fill()},
 c=>{c.fillStyle=o.cabelo;c.beginPath();c.moveTo(170,112);c.bezierCurveTo(158,10,302,10,290,112);c.bezierCurveTo(280,72,250,62,215,66);c.bezierCurveTo(190,68,178,84,170,112);c.fill();if(o.longo){c.beginPath();c.moveTo(170,90);c.bezierCurveTo(140,160,160,220,186,226);c.bezierCurveTo(176,180,172,140,176,100);c.fill();c.beginPath();c.moveTo(290,90);c.bezierCurveTo(320,160,300,220,274,226);c.bezierCurveTo(284,180,288,140,284,100);c.fill()}}],{sb:14,sy:8});
const VC={calca:'#2c2258',pele:'#c98f66',roupa:'#efe3cf',manga:'#dccbb0',cabelo:'#3a2430'};
const EU=pessoa(VC),BRACO=layer(120,240,[c=>{c.fillStyle=VC.manga;rr(c,33,20,54,170,27)}],{sb:10,sy:6}),ANTE=layer(120,240,[c=>{c.fillStyle=VC.pele;circ(c,60,196,24)},c=>{c.fillStyle='#e6d6bd';rr(c,35,20,50,158,25)}],{sb:10,sy:6});
// (x,y) = pés; k = mão no peito
function eu(x,y,s,k,br=0){C.save();C.translate(x,y);C.scale(s,s);C.translate(-230,-862+br);C.drawImage(EU,0,0);
 const sx=312,sy=246,a=mix(-.10,-.24,k),ex=sx-Math.sin(a)*142,ey=sy+Math.cos(a)*142,f=mix(-.05,2.05,k);
 C.save();C.translate(sx,sy);C.rotate(a);C.drawImage(BRACO,-60,-34);C.restore();
 C.save();C.translate(ex,ey);C.rotate(f);C.drawImage(ANTE,-60,-34);C.restore();C.restore()}
const peito=(x,y,s)=>[x-4*s,y-(862-300)*s];

// ---------- colina e vila ----------
const LUZ=[];const vila=(cor,cor2)=>layer(1300,900,[c=>{c.fillStyle=cor;const r=rng(17);for(let x=-20;x<1300;){const w=80+r()*80,h=130+r()*230*(Math.abs(x-650)/650*.8+.4);c.fillRect(x,420-h,w,900);if(r()<.55)poly(c,[[x-10,420-h],[x+w/2,420-h-50],[x+w+10,420-h]]);if(LUZ.length<90)for(let j=0;j<Math.floor(h/62);j++)for(let i=0;i<2;i++)LUZ.push([x+w*(.22+i*.34),420-h+22+j*58,r()]);x+=w+4+r()*14}},
 c=>{c.fillStyle=cor2;c.beginPath();c.moveTo(0,460);c.bezierCurveTo(300,330,1000,330,1300,460);c.lineTo(1300,900);c.lineTo(0,900);c.fill()}],{});
const VILA=vila('#392466','#1c1140');
const COL=c2=>layer(1300,700,[c=>{c.fillStyle=c2;c.beginPath();c.moveTo(0,240);c.bezierCurveTo(300,60,1000,60,1300,240);c.lineTo(1300,700);c.lineTo(0,700);c.fill();const r=rng(8);for(let i=0;i<120;i++){const x=r()*1300,y=240-180*Math.sin(Math.PI*x/1300)*.77;poly(c,[[x-4,y+30],[x+(r()-.5)*16,y-10-r()*22],[x+5,y+30]])}}]);
const COLN=COL('#150c33');
function luzes(cam,x0,y0,p,k,cor='255,196,105'){for(const[x,y,r]of LUZ){const q=cl((k-r*.8)*5);if(q<=0)continue;const[a,b,z]=at(x0+x,y0+y,p,cam);C.globalAlpha=q;C.fillStyle='#ffd98c';C.fillRect(a,b,20*z,28*z);C.globalAlpha=1;if(r<.45)glow(a+10,b+14,60*z,.4*q,cor)}}

// ---------- 3. a descida ----------
const CL1=cloud('#6a4c9a'),CL2=cloud('#8a5fa8');
const PLAN=layer(520,520,[c=>{c.fillStyle='#c46a94';circ(c,260,260,150)},c=>{c.fillStyle='#e6a27f';c.beginPath();c.ellipse(260,260,245,46,-.35,0,7);c.fill();cut(c,c=>{c.beginPath();c.ellipse(260,252,196,26,-.35,0,7);c.fill();})},c=>{c.fillStyle='#c46a94';c.save();c.translate(260,260);c.rotate(-.35);c.beginPath();c.arc(0,0,150,Math.PI,2*Math.PI);c.fill();c.restore()}],{blur:1.5});
const TERRA=layer(1500,1500,[c=>{c.fillStyle='#3d6bd0';circ(c,750,750,640)},c=>{c.fillStyle='#5fa98c';const r=rng(44);c.save();c.beginPath();c.arc(750,750,640,0,7);c.clip();for(const[x,y,s]of[[480,420,190],[900,300,150],[1050,650,210],[560,820,170]]){c.beginPath();for(let a=0;a<14;a++){const u=a/14*6.283,q=s*(.7+r()*.55);c[a?'lineTo':'moveTo'](x+Math.cos(u)*q,y+Math.sin(u)*q)}c.fill()}c.restore()}],{blur:1.5});
const land=T.c1+D.c1-.75;
function s2(t){const u=seg(t,cuts[2]-.2,land),q=u*3400,cam={...drift(t),z:1+.16*seg(t,land,cuts[3]),cy:1200};grad(NOITE);ceu(t,-q*.35,1-.35*u);
 put(PLAN,60,900-q*.55,1,cam);put(TERRA,-60,1750-q*.95,1,{...cam,z:1},cl((2700-q)/500));
 put(CL1,-190+t*8,2750-q*.85,1,cam);put(CL2,620-t*6,3050-q*.85,1,cam);put(CL1,60,4350-q*1.0,1,cam);
 const y0=mix(2500,0,ss((u-.55)/.45));
 put(VILA,-110,1090+y0,.8,cam);luzes(cam,-110,1090+y0,.8,.55*u);put(COLN,-110,1330+y0,1,cam);
 const[fx,fy,z]=at(540,1440+y0,1,cam),d=1-seg(t,land,land+.5);C.save();eu(fx,fy,.98*z,0,Math.sin(t*1.6)*2);C.restore();
 C.globalAlpha=.55*d;C.fillStyle='#1c1140';if(d>0)C.fillRect(0,0,0,0);C.globalAlpha=1;
 const[px,py]=peito(fx,fy,.98*z),sx=mix(540+Math.sin(t*2.2)*60*(1-u),px,ss((u-.6)/.4)),sy=mix(820,py,ss((u-.55)/.45));
 if(u<1){for(let i=1;i<16;i++)glow(sx+Math.sin((t-i*.05)*2.2)*8,sy-i*30,60-i*2.6,.45*(1-i/16)*(1-ss((u-.75)/.25)));}
 centelha(sx,sy,mix(1.5,.85,u)*(1+.06*Math.sin(t*5)));anel(px,py,(t-land)/1.6);glow(px,py,520,.35*seg(t,land,land+.8))}

// ---------- 4. o dia a dia: quatro janelas ----------
const JX=[70,560],JY=[190,800],JW=450,JH=560;
const PAREDE=layer(1300,2100,[c=>{c.fillStyle='#3b2c70';c.fillRect(0,0,1300,2100);cut(c,c=>{for(const x of JX)for(const y of JY)rr(c,x+110,y+60,JW,JH,[225,225,8,8])})},c=>{c.fillStyle='#553f8e';for(const x of JX)for(const y of JY)rr(c,x+92,y+60+JH-4,JW+36,30,6)}],{sb:30});
const g=(c,x,y,s,p,r,cb)=>{c.fillStyle=r;c.beginPath();c.moveTo(x-95*s,y+330*s);c.bezierCurveTo(x-100*s,y+110*s,x-60*s,y+80*s,x,y+76*s);c.bezierCurveTo(x+60*s,y+80*s,x+100*s,y+110*s,x+95*s,y+330*s);c.fill();c.fillStyle=p;c.beginPath();c.ellipse(x,y,46*s,56*s,0,0,7);c.fill();rr(c,x-20*s,y+40*s,40*s,50*s,10);c.fillStyle=cb;c.beginPath();c.ellipse(x,y-18*s,52*s,46*s,0,Math.PI,2*Math.PI);c.fill()};
const JAN=[
 layer(JW,JH,[c=>g(c,225,210,1.05,'#b97f58','#7a4a86','#2b1c38'),c=>{c.fillStyle='#8a5a4c';c.fillRect(0,430,JW,140)},c=>{c.fillStyle='#f3e8d2';for(const[x,y,a]of[[70,350,-.2],[300,340,.16],[180,385,.04]]){c.save();c.translate(x+45,y+60);c.rotate(a);c.fillStyle='#f3e8d2';c.fillRect(-48,-62,96,124);c.fillStyle='#b9a88c';for(let i=0;i<4;i++)c.fillRect(-34,-40+i*20,i==3?34:68,6);c.fillStyle='#c5484a';c.fillRect(-34,40,68,10);c.restore()}}],{sb:12,sy:7}),
 layer(JW,JH,[c=>{c.fillStyle='#463a70';for(let i=0;i<5;i++)c.fillRect(i*95,120+(i*37%90),80,460)},c=>{c.fillStyle='#2a2148';c.fillRect(0,300,JW,300)},c=>{for(const[x,y,s,k]of[[60,300,.6,'#6d7fb8'],[250,300,.6,'#a86a86'],[-30,360,.95,'#8a6ab0'],[220,360,.95,'#5b86a8']]){c.fillStyle=k;rr(c,x+30*s,y-46*s,160*s,80*s,[50*s,50*s,0,0]);rr(c,x,y,220*s,80*s,18*s);c.fillStyle='#2a1c3c';rr(c,x+48*s,y-32*s,124*s,40*s,14*s);circ(c,x+45*s,y+84*s,20*s);circ(c,x+175*s,y+84*s,20*s);c.fillStyle='#ff5b4a';rr(c,x+12*s,y+24*s,34*s,18*s,6);rr(c,x+174*s,y+24*s,34*s,18*s,6)}}],{sb:12,sy:7}),
 layer(JW,JH,[c=>{g(c,112,265,.95,'#d6a37c','#b0576c','#5a3324')},c=>{g(c,338,250,1,'#a56e4b','#4f6fae','#241a30')},c=>{c.fillStyle='#e8574a';poly(c,[[190,150],[262,130],[238,196],[285,190],[205,290],[224,222],[180,228]])}],{sb:12,sy:7}),
 layer(JW,JH,[c=>{c.fillStyle='#5a4a86';c.fillRect(290,150,90,130);c.fillStyle='#f0e0c0';circ(c,335,205,38);c.fillStyle='#3a2b57';c.fillRect(332,178,6,30);c.fillRect(332,204,24,6)},c=>{c.fillStyle='#4f7a92';c.beginPath();c.moveTo(80,460);c.bezierCurveTo(90,300,200,270,300,330);c.lineTo(360,460);c.fill()},c=>{c.fillStyle='#c48c66';c.beginPath();c.ellipse(150,372,60,50,-.3,0,7);c.fill();c.fillStyle='#8f8996';c.beginPath();c.ellipse(142,350,64,42,-.3,Math.PI*.9,Math.PI*2.05);c.fill()},c=>{c.fillStyle='#5f8ea8';rr(c,70,398,260,52,26)},c=>{c.fillStyle='#8a5a4c';c.fillRect(0,440,JW,140)}],{sb:12,sy:7})];
const JC=[[[225,345]],[[90,392],[325,392]],[[112,390],[338,388]],[[262,372]]],JT=['d1','d2','d3','d4'];
function s3(t){const esq=seg(t,T.d5+.3,fim('d5')+.2),volta=seg(t,T.e1+.2,T.e1+2.2),k=1-volta,cam={...drift(t),z:1.0+.05*seg(t,cuts[3],T.d5)-.02*volta,cy:800};C.fillStyle='#1a1038';C.fillRect(0,0,W,H);
 const pts=[];for(let i=0;i<4;i++){const a=T[JT[i]]-.12,on=back(cl((t-a)/.45)),x=JX[i%2],y=JY[i>>1];const[X,Y,z]=at(x,y,1,cam);
  C.save();C.beginPath();C.roundRect(X-2,Y-2,JW*z+4,JH*z+4,[225*z,225*z,0,0]);C.clip();const q=cl((t-a)/.3);
  C.fillStyle=`rgb(${mix(mix(26,120,q),238,volta)|0},${mix(mix(16,104,q),176,volta)|0},${mix(mix(56,168,q),120,volta)|0})`;C.fillRect(X-4,Y-4,JW*z+8,JH*z+8);
  if(q>0){const sh=(i==2&&t<T.d5?Math.sin(t*34)*3*cl(1-(t-a)/1.4):0),mv=i==1?Math.sin(t*1.1)*6:0;C.translate(X+sh+mv,Y+(1-on)*300);C.scale(z,z);C.drawImage(JAN[i],0,Math.sin(t*1.4+i)*2)}C.restore();
  if(q>0)for(const[a1,b1]of JC[i])pts.push([X+a1*z,Y+b1*z+Math.sin(t*1.4+i)*2])}
 put(PAREDE,-110,-60,1,cam);
 const es=.20*seg(t,T.d2,T.d4+1)+.60*esq;C.fillStyle=`rgba(10,5,30,${es*k})`;C.fillRect(0,0,W,H);
 for(const[x,y]of pts){const s=mix(mix(.55,.17,esq),1.05,volta);if(volta>0)glow(x,y,520,.34*volta,'255,180,90');centelha(x,y,s*(1+.08*Math.sin(t*4+x)),mix(1,.75,esq*k))}
 anel(540,800,(t-T.e1-.3)/2,1300,.35)}

// ---------- 5. nunca só ----------
const manto=(col,col2,asa)=>layer(asa?640:380,820,[...(asa?[c=>{c.fillStyle=asa;for(const s of[-1,1]){c.save();c.translate(320,270);c.scale(s,1);for(let i=0;i<5;i++){c.save();c.rotate(-1.15+i*.36);c.beginPath();c.ellipse(150-i*8,0,165-i*14,34,0,0,7);c.fill();c.restore()}c.restore()}}]:[]),
 c=>{const x=asa?320:190;c.fillStyle=col;c.beginPath();c.moveTo(x,190);c.bezierCurveTo(x+110,200,x+100,330,x+120,820);c.lineTo(x-120,820);c.bezierCurveTo(x-100,330,x-110,200,x,190);c.fill()},
 c=>{const x=asa?320:190;c.fillStyle=col2;poly(c,[[x-22,215],[x+22,215],[x+34,820],[x-34,820]]);c.beginPath();c.ellipse(x,130,52,64,0,0,7);c.fill()}],{sb:18,sy:8,sh:.3,rim:'rgba(255,255,255,.8)'});
const GUIA=manto('#e9b45f','#ffe3a4'),ANJO=manto('#f3c6d8','#fff0ea','#fff3e2'),SER=manto('#7f9cf0','#d3e0ff');
const CONST=[[[150,150],[112,215],[188,215],[92,390],[208,390],[150,300]],[[0,1],[0,2],[1,2],[1,3],[2,4],[3,4],[1,5],[2,5]]];
const FAM=[[60,150,.8],[255,40,1],[470,0,1.12],[700,40,1],[880,150,.8]];
function constelacao(t,k){if(k<=0)return;const[P,E]=CONST;FAM.forEach(([x,y,s],i)=>{const q=cl(k*1.8-i*.18);if(q<=0)return;C.save();C.globalAlpha=q;C.strokeStyle='rgba(190,205,255,.75)';C.lineWidth=2.5;for(const[a,b]of E){C.beginPath();C.moveTo(x+(P[a][0]-90)*s,y+P[a][1]*s-20);C.lineTo(x+(P[b][0]-90)*s,y+P[b][1]*s-20);C.stroke()}C.restore();P.forEach(([a,b],j)=>{const X=x+(a-90)*s,Y=y+b*s-20;glow(X,Y,j?26:44,q*(.7+.2*Math.sin(t*3+i+j)),'200,215,255');C.globalAlpha=q;C.fillStyle='#fff';circ(C,X,Y,j?4.5:9);C.globalAlpha=1})})}
function ente(img,x,y,s,k,t,cor,p,cam,br){if(k<=0)return;const[a,b,z]=at(x,y+Math.sin(t*1.2+x)*7,p,cam),w=img.width*s*z,h=img.height*s*z,e=back(k);glow(a,b-h*.55,h*.75,(.42+.3*br)*k,cor);C.globalAlpha=cl(k*1.6)*(.74+.12*br);C.drawImage(img,a-w/2,b-h+(1-e)*140,w,h);C.globalAlpha=1}
const RR=['r1','r2','r3'];
const LC=[];
function s4(t){const ap=id=>cl((t-T[id]+.1)/.8),rp=RR.map(r=>seg(t,T[r]+G[r][1],fim(r)+.5)),br=(rp[0]+rp[1]+rp[2])/3;
 const cam={...drift(t),z:1.12-.12*seg(t,cuts[4],T.f1+.6)+.05*seg(t,T.g1,T.r1)-.05*seg(t,T.r2,fim('r3')),cy:1150};grad(NOITE);
 if(br>0){glow(540,1150,1500,.38*br,'255,150,120')}ceu(t,0,1);constelacao(t,ap('f4'));
 put(VILA,-110,1090,.8,cam);luzes(cam,-110,1090,.8,.18+.25*rp[0]+.3*rp[1]+.35*rp[2]);
 ente(ANJO,150,1300,.86,ap('f2'),t,'255,215,225',.88,cam,br);ente(ANJO,930,1300,.86,ap('f2')*cl((t-T.f2)/.9),t,'255,215,225',.88,cam,br);
 ente(SER,62,1430,.66,ap('f3'),t,'130,160,255',.95,cam,br);ente(SER,1018,1430,.66,ap('f3'),t,'130,160,255',.95,cam,br);
 ente(GUIA,300,1400,.90,ap('f1'),t,'255,200,110',.94,cam,br);ente(GUIA,780,1400,.90,ap('f1'),t,'255,200,110',.94,cam,br);
 put(COLN,-110,1330,1,cam);
 const[fx,fy,z]=at(540,1440,1,cam),s=.98*z,[px,py]=peito(fx,fy,s),so=1-ap('f1');
 if(so>0){C.fillStyle=`rgba(10,5,30,${.32*so})`;C.fillRect(0,0,W,H)}
 glow(px,py,480+500*br,.4+.35*br);eu(fx,fy,s,ss((t-T.g1-.1)/1.3),Math.sin(t*1.6)*2.5);
 for(let i=0;i<3;i++)anel(px,py,(t-T[RR[i]]-G[RR[i]][1])/2.0,1250,.55);
 centelha(px,py,.8+.75*br+.05*Math.sin(t*4));
 const w=seg(t,cuts[5]-.8,cuts[5]);if(w>0){glow(px,py,1800,w,'255,235,190');C.fillStyle=`rgba(255,238,200,${w})`;C.fillRect(0,0,W,H)}}

// ---------- 6. fim: o lótus se abre ----------
const petala=(a,b)=>layer(300,520,[c=>{c.fillStyle=a;c.beginPath();c.moveTo(150,500);c.bezierCurveTo(-20,330,60,120,150,20);c.bezierCurveTo(240,120,320,330,150,500);c.fill()},c=>{c.fillStyle=b;c.beginPath();c.moveTo(150,495);c.bezierCurveTo(60,350,95,200,150,130);c.bezierCurveTo(205,200,240,350,150,495);c.fill()}],{sb:16,sy:8,rim:'rgba(255,240,205,.8)'});
const P1=petala('#c55f97','#dd84ae'),P2=petala('#e58fb5','#f2b1ca'),P3=petala('#f3c07e','#ffe0a0');
const VILAD=layer(1300,900,[c=>{c.drawImage(VILA,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(214,110,120,.55)';c.fillRect(0,0,1300,900)}]);
const TIT=(()=>{const c=mk(1080,220),x=c.getContext('2d');const g=x.createLinearGradient(0,30,0,190);g.addColorStop(0,'#fff0c0');g.addColorStop(.5,'#f3d08a');g.addColorStop(1,'#d39a4a');x.shadowColor='rgba(20,5,40,.65)';x.shadowBlur=18;x.shadowOffsetY=6;x.font='800 100px Cinzel';x.textAlign='center';x.textBaseline='middle';x.fillStyle=g;x.fillText('DEUS INTERIOR',540,110);return c})();
const SUB=strip(['A Luz de Dentro'],64),CM2=strip(['Escreva nos comentários:'],46,'#4a2468','#ffe9cc'),CM=strip(['Eu sou centelha.'],96);
function s5(t){const u=t-cuts[5],cam={...drift(t),z:1.05-.05*ss(u/6)};grad([[0,'#2a1550'],[.38,'#7b3a7e'],[.66,'#e58a7c'],[.85,'#ffcf98'],[1,'#ffe2b0']]);ceu(t,0,.6);
 const cx=540,cy=700;glow(cx,cy,980,.6,'255,200,130');
 put(VILAD,-110,1190,.8,cam);luzes(cam,-110,1190,.8,1,'255,220,150');
 const pet=(img,ang,s,d)=>{const o=back(cl((u-.25-d)/1.5));C.save();C.translate(cx,cy+150);C.rotate(ang*o);C.scale(s*mix(.55,1,o),s*mix(.55,1,o));C.drawImage(img,-150,-500);C.restore()};
 const sw=Math.sin(t*.9)*.015;for(const[a,d]of[[-1.35,.5],[1.35,.5],[-.95,.4],[.95,.4],[-.5,.3],[.5,.3],[0,.3]])pet(P1,a+sw,1.0,d);for(const[a,d]of[[-1.05,.25],[1.05,.25],[-.68,.2],[.68,.2],[-.3,.12],[.3,.12]])pet(P2,a-sw,.8,d);
 glow(cx,cy+20,340,.9,'255,226,150');for(const a of[-.62,.62,-.24,.24])pet(P3,a+sw,.55,0);centelha(cx,cy+55,1.5+.1*Math.sin(t*3));
 C.globalAlpha=seg(u,.7,1.5);C.drawImage(TIT,0,890);C.globalAlpha=1;
 strips(SUB,1075,cl((u-1.3)/.45));strips(CM2,1385,cl((t-T.h2+.1)/.4));strips(CM,1446,cl((t-T.h2-.45)/.45));
 const w=1-u/.9;if(w>0){C.fillStyle=`rgba(255,238,200,${w})`;C.fillRect(0,0,W,H)}}

// ---------- legendas ----------
const CAP=[];const leg=(id,s,y=1560,ate)=>CAP.push({a:T[id],b:ate??fim(id)+.35,s,y});
leg('b2',['Como um oceano,','em que toda a criação existe.'],1600);leg('b4',['Uma mônada.','Uma consciência.'],1600);leg('b3',['E você é uma centelha','dessa luz.'],1600,T.b4-.08);
leg('c1',['Um dia, a centelha desceu à Terra','e vestiu um corpo,'],1650,T.c2-.1);leg('c2',['para aprender','o amor incondicional.'],1650);
leg('d1',['Aí veio a conta para pagar.'],1560,T.d2-.08);leg('d2',['O trânsito.'],1560,T.d3-.08);leg('d3',['A discussão em casa.'],1560,T.d4-.08);leg('d4',['O cansaço.'],1560);leg('d5',['E, no meio de tudo,','você esqueceu quem é.'],1560,fim('d5')+.7);leg('e1',['Mas a sua luz','nunca se apagou.'],1560,T.e2-.08);leg('e2',['É impossível apagar.'],1560);
leg('f0',['E você nunca esteve só.','Peça ajuda:'],1650,T.f1-.08);leg('f1',['aos seus guias,'],1650,T.f2-.08);leg('f2',['aos anjos,'],1650,T.f3-.08);leg('f3',['aos seres de luz,'],1650,T.f4-.08);leg('f4',['à sua família estelar.'],1650);leg('g1',['Ponha a mão no peito,','e repita comigo.'],1650,fim('g1')+.6);
for(const r of RR)CAP.push({a:T[r],b:fim(r)+.7,y:1650,pray:r,s:['Eu existo no Criador,','e o Criador existe em mim.']});
leg('h1',['Toda semana, uma história','para lembrar quem você é.'],1500,T.h2-.35);CAP.at(-1).s=['Toda semana, uma história do dia a dia,','para você lembrar quem é.'];CAP.at(-1).z=50;
function legenda(t){for(const c of CAP){const a=cl(Math.min((t-c.a+.12)/.18,(c.b-t)/.18));if(a<=0)continue;const z=c.z||(c.pray?68:58),lh=z*1.36;C.save();C.globalAlpha=a;C.font=`700 ${z}px Lora`;const w=Math.max(...c.s.map(s=>C.measureText(s).width))+76,h=c.s.length*lh+40;C.fillStyle='rgba(14,8,36,.68)';rr(C,540-w/2,c.y-h/2,w,h,26);C.textBaseline='middle';C.textAlign='left';
  let done=1e9;if(c.pray){const g=G[c.pray],u=t-c.a,n1=c.s[0].replace(/ /g,'').length,n2=c.s[1].replace(/ /g,'').length;done=u<g[0]?u/g[0]*n1:u<g[1]?n1:n1+(u-g[1])/(D[c.pray]-g[1])*n2}
  let n=0;c.s.forEach((s,i)=>{let x=540-C.measureText(s).width/2;for(const wd of s.split(' ')){const on=c.pray?cl((done-n+1.5)/2):1;C.fillStyle=c.pray?`rgb(${mix(170,255,on)|0},${mix(165,224,on)|0},${mix(190,150,on)|0})`:'#fff4e0';C.fillText(wd,x,c.y-h/2+20+lh/2+i*lh);x+=C.measureText(wd+' ').width;n+=wd.length}});C.restore()}}

const cuts=[0,T.b1-.35,T.c1-.45,T.d1-.45,T.f0-.5,T.h1-.75],F=[s0,s1,s2,s3,s4,s5],TR=.5,buf=mk(W,H),B=buf.getContext('2d');
window.CUES={cuts,land,rp:RR.map(r=>T[r]+G[r][1])};window.DUR=DUR;
window.render=t=>{t=cl(t,0,DUR);let n=0;while(n<5&&t>=cuts[n+1])n++;C.globalAlpha=1;C.globalCompositeOperation='source-over';F[n](t);const u=t-cuts[n];
 if(n>1&&n<5&&u<TR){B.drawImage(C.canvas,0,0);F[n-1](t);C.globalAlpha=ss(u/TR);C.drawImage(buf,0,0);C.globalAlpha=1}
 const v=C.createRadialGradient(540,960,640,540,960,1260);v.addColorStop(0,'rgba(8,4,28,0)');v.addColorStop(1,`rgba(8,4,28,${n==5?.2:.42})`);C.fillStyle=v;C.fillRect(0,0,W,H);legenda(t)};
window.READY=true;
