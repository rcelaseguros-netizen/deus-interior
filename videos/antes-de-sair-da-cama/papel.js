// Ferramentas de papel recortado (camadas, brilho, câmera) da série A Luz de Dentro
export const W=1080,H=1920,C=document.getElementById('c').getContext('2d',{alpha:false});
await Promise.all(['700 60px Lora','700 60px Cinzel'].map(f=>document.fonts.load(f)));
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
const glow=(x,y,r,a,col='255,190,95')=>{if(r<=0)return;if(a<=0)return;const g=C.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.25,`rgba(${col},${a*.55})`);g.addColorStop(.6,`rgba(${col},${a*.14})`);g.addColorStop(1,`rgba(${col},0)`);C.globalCompositeOperation='screen';C.fillStyle=g;C.fillRect(x-r,y-r,2*r,2*r);C.globalCompositeOperation='source-over'};
const grad=(stops)=>{const g=C.createLinearGradient(0,0,0,H);stops.forEach(([p,c])=>g.addColorStop(p,c));C.fillStyle=g;C.fillRect(0,0,W,H)};
const txt=(c,s,x,y,z,col,w=700,al='center')=>{c.font=`${w} ${z}px Lora`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)};
// câmera: zoom em torno de um ponto, com paralaxe por profundidade p
function put(img,x,y,p,cam,al=1){if(al<=0)return;const z=1+(cam.z-1)*p,cx=cam.cx??540,cy=cam.cy??960;C.save();C.globalAlpha=al;C.translate(cx+(cam.x||0)*p,cy+(cam.y||0)*p);C.scale(z,z);C.translate(-cx,-cy);C.drawImage(img,x,y);C.restore()}
const at=(x,y,p,cam)=>{const z=1+(cam.z-1)*p,cx=cam.cx??540,cy=cam.cy??960;return[cx+(cam.x||0)*p+(x-cx)*z,cy+(cam.y||0)*p+(y-cy)*z,z]};
const drift=t=>({x:Math.sin(t*.7)*3+Math.sin(t*1.3)*2,y:Math.cos(t*.6)*3});

const cloud=col=>layer(620,200,[c=>{c.fillStyle=col;for(const[x,y,r]of[[130,130,60],[220,95,80],[330,85,85],[430,115,65],[510,140,45]])circ(c,x,y,r);c.fillRect(80,140,470,50)}],{blur:2,sh:.35});
// tira de papel com texto
const strip=(lines,z,bg='#f8ecd6',fg='#231a3a')=>lines.map(s=>{const m=mk(9,9).getContext('2d');m.font=`700 ${z}px Lora`;const w=Math.ceil(m.measureText(s).width)+z*.9,h=Math.round(z*1.42);const c=layer(w+60,h+60,[c=>{c.fillStyle=bg;poly(c,[[30,33],[w+28,30],[w+30,h+27],[32,h+30]]);txt(c,s,30+w/2,30+h/2+2,z,fg)}],{sh:.55});return{c,w:w+60,h:h+60}});
function strips(S,y,k,cx=540,gap=-46){let yy=y;S.forEach((s,i)=>{const q=typeof k=='function'?k(i):k;if(q>0){C.save();C.globalAlpha=cl(q*2);C.translate(cx,yy+s.h/2);C.scale(1,Math.max(.01,q));C.rotate((i%2?1:-1)*.006);C.drawImage(s.c,-s.w/2,-s.h/2);C.restore()}yy+=s.h+gap})}

export{cl,ss,seg,mix,back,rng,mk,layer,poly,rr,circ,cut,glow,grad,txt,put,at,drift,cloud,strip,strips};
