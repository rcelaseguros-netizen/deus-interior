"""Trilha, efeitos e mixagem, tudo sintetizado aqui. Lê tempo.json e cues.json."""
import json,os,numpy as np,soundfile as sf
from scipy.ndimage import uniform_filter1d
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
H=os.path.dirname(os.path.abspath(__file__));q=json.load(open(H+'/tempo.json'));T,D=q['T'],q['D'];Q=json.load(open(H+'/cues.json'))
SR=48000;N=int(q['DUR']*SR);R=np.random.default_rng(4)
mus=np.zeros((N,2));fx=np.zeros((N,2));vo=np.zeros(N)
hz=lambda m:440*2**((m-69)/12)
def add(b,x,t,g=1,p=0):
    i=int(t*SR);
    if i<0 or i>=N:return
    x=x[:N-i]*g
    if b.ndim==1:b[i:i+len(x)]+=x
    else:
        b[i:i+len(x),0]+=x*np.cos((p+1)*np.pi/4)*1.2;b[i:i+len(x),1]+=x*np.sin((p+1)*np.pi/4)*1.2
def tt(d):return np.arange(int(d*SR))/SR
def filt(x,k,f):return sosfilt(butter(2,f,k,fs=SR,output='sos'),x)
def piano(m,d=4,v=1):# feltro
    t=tt(d);f=hz(m);x=sum(a*np.sin(2*np.pi*f*n*(1+.0003*n*n)*t)*np.exp(-t*(1.0+.7*n))for n,a in((1,1),(2,.38),(3,.14),(4,.06)))
    return x*(1-np.exp(-t*180))*np.minimum(1,(d-t)/.3)*v*.22
def caixinha(m,d=3):
    t=tt(d);f=hz(m);return(np.sin(2*np.pi*f*t)*np.exp(-t*2.2)+.3*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*6))*(1-np.exp(-t*600))*.09
def pad(ms,d,a=1.6,r=2.0,cor=900):
    t=tt(d+r);o=np.zeros((len(t),2))
    for m in ms:
        for c in(0,1):
            for de in(-.05,.04):
                f=hz(m+de*(1 if c else -1));o[:,c]+=sum(np.sin(2*np.pi*f*n*t+R.random()*6)/n**1.7 for n in(1,2,3,4))
    e=np.minimum(1,t/a)*np.clip((d+r-t)/r,0,1);e=e*e*(3-2*e)
    return np.stack([filt(o[:,c],'low',cor)*e for c in(0,1)],1)/len(ms)*.085
def addp(x,t):
    i=int(t*SR);x=x[:N-i];mus[i:i+len(x)]+=x
def buzina(d,f=(620,775)):
    t=tt(d);x=np.tanh(2*np.sin(2*np.pi*f[0]*t))+.8*np.tanh(2*np.sin(2*np.pi*f[1]*t));x*=.6+.4*np.sign(np.sin(2*np.pi*22*t))
    return filt(filt(x,'low',2300),'high',350)*np.minimum(1,np.minimum(t/.01,(d-t)/.03))*.16
def sopro(d,lo,hi):
    t=tt(d);x=filt(R.standard_normal(len(t)),'band',[lo,hi]);return x*np.sin(np.pi*t/d)**2
def papel():return sopro(.16,1800,7000)*.5
def grave(f=62,d=.7):
    t=tt(d);return np.sin(2*np.pi*(f*t+14*(1-np.exp(-t*18))/18))*np.exp(-t*6)*.5

cu=Q['cuts'];n=np.arange(N)/SR;F1=lambda k:T[k]+D[k]
def frase(a,b,ch,k,sino=False,dens=4):# acordes de a até b
    d=(b-a)/len(ch)
    for j,c in enumerate(ch):
        addp(pad(c,d,a=1.2,r=1.7,cor=700+400*k)*(.75+.14*k),a+j*d-.1);add(mus,piano(c[0],5,.95),a+j*d)
        for i in range(dens):add(mus,piano([c[1],c[2],c[3],c[2]][i%4]+12,3.5,.42+.09*k),a+j*d+(i+.5)*d/dens,1,(-1)**i*.25)
        if sino:
            for i,m in enumerate([c[3]+24,c[2]+24,c[1]+24]):add(mus,caixinha(m),a+j*d+(i+.25)*d/3,.7,(-1)**i*.4)
# ambiente: madrugada, depois pássaros
amb=filt(R.standard_normal(N),'band',[180,800])*.009*(1+.4*np.sin(n*.5));fx+=np.stack([amb,np.roll(amb,1300)],1)
def passaro(f,d=.16):
    t=tt(d);return np.sin(2*np.pi*(f*t+900*t*t+60*np.sin(2*np.pi*28*t)/28))*np.sin(np.pi*t/d)**2*.05
def fogo(d,lo=300,hi=2600):
    t=tt(d);x=filt(R.standard_normal(len(t)),'band',[lo,hi]);g=.55+.45*filt(R.standard_normal(len(t)),'low',14)*18;return x*np.clip(g,0,1.6)*np.sin(np.pi*np.clip(t/d,0,1))**.6*.16
def lamina(d=.8):
    t=tt(d);return(sopro(d,1500,9000)*.45+sum(np.sin(2*np.pi*f*t)*np.exp(-t*(5+i*2))for i,f in enumerate((2093,3322,4710)))*.05*(1-np.exp(-t*90)))
# a luz acende
frase(.2,cu[1],[[45,57,60,64],[41,57,60,65],[48,60,64,67]],1)
for j,m in enumerate([76,79,84,88]):add(fx,caixinha(m+12,4),T['a1']+2.4+j*.13,1,-.3+.2*j)
add(fx,sopro(.9,300,1800),T['a1']+1.6,.16)# lençol
# a comitiva
frase(cu[1],cu[2],[[48,60,64,67],[43,59,62,67],[45,57,60,64],[41,57,60,65],[48,60,64,72]],1.4)
add(fx,sopro(2,400,5000),T['c0']-.3,.14);add(fx,grave(65,1.2),T['c0'],.5)
for i,k in enumerate(['c1','c2','c3','c4','c5','c6']):
    add(fx,sopro(1.1,500,3500),T[k]-.2,.08,[-.3,.5,0,-.5,.3,.6][i])
    for j in range(3):add(fx,caixinha([72,76,79,84,88,74][i]+12+[0,4,7][j]*(i!=1),3),T[k]+j*.1,.75,-.4+.4*j)
add(fx,sopro(1.3,1500,6000),T['c6']+.5,.12)# folhas
for t,x in zip(Q['ele'],(fogo(.9),grave(58,.8)*.9,passaro(700,.3)*2.4,sopro(.9,900,6000)*.2)):add(fx,x,t,.8);add(fx,caixinha(88),t,.7)
for j in range(5):add(fx,passaro(2500+j*170),T['c8']+.3+j*.42,.5,-.6+.3*j)
# gratidão
frase(cu[2],cu[3],[[41,57,60,69],[43,59,62,71],[48,60,64,67]],1.8,True)
for j in range(14):add(fx,caixinha([84,88,91,96,86][j%5],2.5),T['g1']+1.6+j*.27,.42,(-1)**j*.5)
# tubo azul e Arcanjo Miguel
addp(pad([38,50,57,62],T['d2']-cu[3],a=1,cor=900)*1.2,cu[3]);add(fx,sopro(3.6,300,2600),T['d1']+.8,.15)
add(fx,grave(60,1),T['d1']+4.4,.8)
for j,m in enumerate([62,69,74,81]):add(fx,caixinha(m+12,4),T['d1']+2.6+j*.14,1,-.3+.2*j)
# espada
a=T['d2']-.2;e=T['v1'];n4=(e-a)/3
for i,c in enumerate([[41,53,57,60],[43,55,59,62],[45,57,60,64]]):addp(pad(c,n4+.6,a=.8,cor=1000+i*200)*1.2,a+i*n4)
add(fx,lamina(1.2),T['d2']-.1,.9)
for i,t in enumerate(sorted(Q['fios'])):add(fx,lamina(.55),t-.06,.32,(-1)**i*.4)
for k in range(3):add(fx,fogo(4.6,300,1800),T['d2']+k*3.6,.36)
# fogo violeta
frase(T['v1'],cu[4],[[45,57,60,64],[43,59,62,67],[48,60,64,72]],2,True,6);add(fx,sopro(2.1,300,5000),T['v1']+.8,.2)
for k in range(2):add(fx,fogo(5.6),T['v1']+.8+k*4.2,.75)
for j,m in enumerate([72,76,79,84,88]):add(fx,caixinha(m+12,3),T['v4']+.3+j*.12,.9,-.4+.2*j)
# Terra
addp(pad([41,53,60,64],T['e1']-cu[4],cor=900)*1.2,cu[4])
for k,c,f in zip(['e1','e2','e3','e4'],[[41,57,60,69],[43,59,62,71],[45,60,64,72],[48,60,67,76]],[T['e2'],T['e3'],T['e4'],cu[5]]):
    addp(pad(c,f-T[k],a=.5,r=1.6,cor=2100)*1.3,T[k]-.1);add(mus,piano(c[0],5,1.1),T[k]);add(fx,fogo(2.2),T[k]-.2,.6);add(fx,sopro(1.2,300,4000),T[k]-.35,.12)
    for j,m in enumerate(c[1:]):add(fx,caixinha(m+24,3),T[k]+.1+j*.12,.9,-.4+.4*j)
# orações, com pássaros
frase(cu[5],cu[6],[[45,57,60,64],[41,57,60,69],[43,59,62,71],[48,60,64,72]],2,True)
for t in Q['ora']:add(fx,papel(),t,.45);add(fx,caixinha(84),t+.05,.8)
t=cu[5]+.8
while t<q['DUR']-1.5:
    f=2300+R.random()*1500;pn=R.random()*1.6-.8
    for j in range(2+int(R.random()*3)):add(fx,passaro(f+j*120),t+j*.17,.6,pn)
    t+=1.4+R.random()*2.2
# pé direito
frase(cu[6],q['DUR']-1.2,[[41,57,60,69],[43,59,62,71],[48,60,64,67]],2.6,True,5)
add(fx,grave(74,.6),Q['pouso'],1.3);add(fx,sopro(.12,300,1500),Q['pouso']-.02,.5)
for j,m in enumerate([72,76,79,84,88,91]):add(fx,caixinha(m+12,3),Q['pouso']+.08+j*.09,1,-.5+.2*j)
for x in(1.8,2.2):add(fx,papel(),T['h2']+x,.35)
# voz
for k in T:
    x,s=sf.read(f'{H}/voz/{k}.wav');x=resample_poly(x,SR,s);x=filt(x,'high',85)
    env=np.sqrt(np.convolve(x**2,np.ones(960)/960,'same'))+1e-5;g=np.minimum(1,(.09/env)**.45);x=x*g
    a=np.abs(x)>.01;x*=np.clip(.115/np.sqrt(np.mean(x[a]**2)),.5,2.2);add(vo,x,T[k])
ir=R.standard_normal((int(1.8*SR),2))*np.exp(-tt(1.8)*3.4)[:,None];ir[:,0]=filt(ir[:,0],'low',3500);ir[:,1]=filt(ir[:,1],'low',3500);ir/=np.sqrt((ir**2).sum(0))
rev=lambda x:np.stack([fftconvolve(x[:,c],ir[:,c])[:N]for c in(0,1)],1)
v2=np.stack([vo,vo],1);act=uniform_filter1d((np.abs(vo)>.012).astype(float),14400,mode='constant');duck=1-.42*np.clip(act*1.6,0,1)
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
m=(mus+.35*rev(mus));m*=10**((-25.5-rms(m))/20)*duck[:,None]
F=fx*.55+.2*rev(fx)
mix=v2+.10*rev(v2)+m+F;fd=np.minimum(1,(q['DUR']-n)/1.8)[:,None];mix*=np.clip(fd,0,1)
mix=np.tanh(mix*1.1)/1.1
sf.write(H+'/out/mix.wav',mix,SR,subtype='PCM_24');print('voz',rms(vo[np.abs(vo)>.01]),'música',rms(m),'efeitos',rms(F),'pico',np.abs(mix).max())
