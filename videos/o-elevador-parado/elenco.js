// Elenco e peças da série A Luz de Dentro
import {W,H,C,cl,ss,seg,mix,back,rng,mk,layer,poly,rr,circ,cut,glow,at} from './papel.js';
const estrelas=(n,s,w,h)=>{const r=rng(s);return[...Array(n)].map(()=>[r()*w,r()*h,1+r()*2.6,r()*6,r()])};
const EST=estrelas(150,5,W,H);
const ceu=(t,dy=0,al=1,wrap=H)=>{for(const[x,y,r,p,q]of EST){C.globalAlpha=al*(.4+.4*Math.sin(t*2+p));C.fillStyle=q<.2?'#ffc6e2':q<.4?'#a9c1ff':'#ffeccb';circ(C,x,(((y+dy*(.5+q*.5))%wrap)+wrap)%wrap,r)}C.globalAlpha=1};
const centelha=(x,y,s,a=1)=>{if(s<=0||a<=0)return;glow(x,y,210*s,.85*a,'255,195,95');glow(x,y,80*s,.9*a,'255,240,200');C.globalAlpha=a;C.fillStyle='#fff8e0';circ(C,x,y,15*s);C.globalCompositeOperation='screen';C.fillStyle='rgba(255,236,180,.75)';for(const[a,b]of[[70,4],[4,70]]){C.beginPath();C.ellipse(x,y,a*s,b*s,0,0,7);C.fill()}C.globalCompositeOperation='source-over';C.globalAlpha=1};
const anel=(x,y,u,R=1050,a=.5)=>{if(u<=0||u>=1)return;C.globalCompositeOperation='screen';C.strokeStyle=`rgba(255,215,140,${a*(1-u)})`;C.lineWidth=34*(1-u)+3;C.beginPath();C.arc(x,y,80+u*R,0,7);C.stroke();C.globalCompositeOperation='source-over'};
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

const TERRA=layer(1500,1500,[c=>{c.fillStyle='#3d6bd0';circ(c,750,750,640)},c=>{c.fillStyle='#5fa98c';const r=rng(44);c.save();c.beginPath();c.arc(750,750,640,0,7);c.clip();for(const[x,y,s]of[[480,420,190],[900,300,150],[1050,650,210],[560,820,170],[300,860,120],[820,1090,170],[1180,980,130],[330,560,110]]){c.beginPath();for(let a=0;a<14;a++){const u=a/14*6.283,q=s*(.7+r()*.55);c[a?'lineTo':'moveTo'](x+Math.cos(u)*q,y+Math.sin(u)*q)}c.fill()}c.restore()}],{blur:1.5});
const manto=(col,col2,asa)=>layer(asa?640:380,820,[...(asa?[c=>{c.fillStyle=asa;for(const s of[-1,1]){c.save();c.translate(320,270);c.scale(s,1);for(let i=0;i<5;i++){c.save();c.rotate(-1.15+i*.36);c.beginPath();c.ellipse(150-i*8,0,165-i*14,34,0,0,7);c.fill();c.restore()}c.restore()}}]:[]),
 c=>{const x=asa?320:190;c.fillStyle=col;c.beginPath();c.moveTo(x,190);c.bezierCurveTo(x+110,200,x+100,330,x+120,820);c.lineTo(x-120,820);c.bezierCurveTo(x-100,330,x-110,200,x,190);c.fill()},
 c=>{const x=asa?320:190;c.fillStyle=col2;poly(c,[[x-22,215],[x+22,215],[x+34,820],[x-34,820]]);c.beginPath();c.ellipse(x,130,52,64,0,0,7);c.fill()}],{sb:18,sy:8,sh:.3,rim:'rgba(255,255,255,.8)'});
const GUIA=manto('#e9b45f','#ffe3a4'),ANJO=manto('#f3c6d8','#fff0ea','#fff3e2'),SER=manto('#7f9cf0','#d3e0ff');
const TIT=(()=>{const c=mk(1080,220),x=c.getContext('2d');const g=x.createLinearGradient(0,30,0,190);g.addColorStop(0,'#fff0c0');g.addColorStop(.5,'#f3d08a');g.addColorStop(1,'#d39a4a');x.shadowColor='rgba(20,5,40,.65)';x.shadowBlur=18;x.shadowOffsetY=6;x.font='800 100px Cinzel';x.textAlign='center';x.textBaseline='middle';x.fillStyle=g;x.fillText('DEUS INTERIOR',540,110);return c})();
const ente=(img,x,y,s,k,t,cor,p,cam,br)=>{if(k<=0)return;const[a,b,z]=at(x,y+Math.sin(t*1.2+x)*7,p,cam),w=img.width*s*z,h=img.height*s*z,e=back(k);glow(a,b-h*.55,h*.75,(.42+.3*br)*k,cor);C.globalAlpha=cl(k*1.6)*(.74+.12*br);C.drawImage(img,a-w/2,b-h+(1-e)*140,w,h);C.globalAlpha=1};
export{ceu,centelha,anel,pessoa,EU,BRACO,ANTE,eu,peito,TERRA,manto,GUIA,ANJO,SER,TIT,ente};
