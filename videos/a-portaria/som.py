"""Trilha, efeitos e mixagem, tudo sintetizado aqui. Lê tempo.json e cues.json."""
import json,os,numpy as np,soundfile as sf
from scipy.ndimage import uniform_filter1d
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
H=os.path.dirname(os.path.abspath(__file__));q=json.load(open(H+'/tempo.json'));T,D,G=q['T'],q['D'],q['G'];Q=json.load(open(H+'/cues.json'))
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
r1,r2,r3=T['r1'],T['r2'],T['r3'];c5=Q['c5']
# noite: ambiente
n=np.arange(N)/SR;amb=filt(R.standard_normal(N),'band',[120,700])*.012*(1+.3*np.sin(n*.8))
gr=np.sin(2*np.pi*4300*n)*np.maximum(0,np.sin(2*np.pi*27*n))*(np.sin(2*np.pi*.9*n)>.2)*.0035;gr=filt(gr,'low',6000)
e=np.interp(n,[0,Q['c1']-.3,Q['c1']+.3,c5-1,c5+1,q['DUR']],[1,1,.25,.25,0,0]);fx[:,0]+=(amb+gr)*e;fx[:,1]+=(np.roll(amb,900)+gr)*e
# trilha
addp(pad([45,57,60,64],4.2),0)
for i,m in enumerate([69,72,76,72,69,64]):add(mus,piano(m,4,.8),.15+i*.68,1,-.2+.08*i)
addp(pad([41,53,57,60],3.2,cor=600),Q['c2']-.2)
for t,m in zip(Q['chega'],[45,44,43]):add(mus,piano(m,4,1.1),t);add(mus,piano(m+13,3,.45),t+.05,1,.3)
addp(pad([40,52,59],3.4,cor=500),Q['chega'][2]-.2)
# (silêncio antes da primeira repetição)
PR=[(r1,r2,[[45,57,60,64],[41,53,60,65]]),(r2,r3,[[48,55,64,67],[43,55,59,67]]),(r3,Q['c4']-.4,[[41,57,60,69],[43,59,62,71],[48,60,64,67]])]
for k,(a,b,ch) in enumerate(PR):
    d=(b-a)/len(ch)
    for j,c in enumerate(ch):
        addp(pad(c,d,a=1.2,r=1.6,cor=800+500*k)*(.8+.18*k),a+j*d-.1)
        add(mus,piano(c[0],5,1),a+j*d)
        for i,m in enumerate([c[1]+12,c[2]+12,c[3]+12,c[2]+12]):
            if k>0 or i%2==0:add(mus,piano(m,3.5,.5+.1*k),a+j*d+(i+.5)*d/4,1,(-1)**i*.25)
        if k==2:
            for i,m in enumerate([c[3]+24,c[2]+24,c[1]+24]):add(mus,caixinha(m),a+j*d+(i+.25)*d/3,.7,(-1)**i*.4)
addp(pad([48,55,60,64],3.6,a=.8,cor=900)*.7,Q['c4']+.9)
d=(q['DUR']-c5)/3
for j,c in enumerate([[41,57,60,69],[43,59,62,71],[48,60,64,67]]):
    addp(pad(c,d+.2,a=.7,r=2,cor=2000)*1.15,c5+j*d-.1);add(mus,piano(c[0],5,1.1),c5+j*d)
    for i,m in enumerate([c[1]+12,c[2]+12,c[3]+12,c[2]+24,c[3]+12]):add(mus,piano(m,3,.6),c5+j*d+(i+.3)*d/5,1,(-1)**i*.3)
    for i in range(2):add(mus,caixinha(c[2+i]+24),c5+j*d+(i+.6)*d/2,.7,.4-.8*i)
# efeitos
for k in(0,.42):add(fx,buzina(.3),Q['c1']+.12+k)
add(fx,papel(),T['l2']+G['l2'][1],.5);add(fx,grave(),T['l2']+G['l2'][1],.7)
for i,t in enumerate(Q['chega']):add(fx,grave(56-4*i),t+.1,.8);add(fx,papel(),t+.35,.45,[-.5,0,.5][i])
add(fx,sopro(1.9,250,1100),T['l5']+G['l5'][1]+.1,.09)# respiração
for i,t in enumerate(Q['sai']):
    add(fx,sopro(1.8,300,2200),t,.13,[-.6,-.4,.6][i])
    for j,m in enumerate([72,76,79,84][:2+i]):add(fx,caixinha(m+12),t+.1+j*.12,.9,-.3+.2*j)
for j,m in enumerate([76,72]):add(fx,caixinha(m,2.5),Q['c4']+.12+j*.42,2.6)# interfone da Paz: sino, não buzina
add(fx,papel(),T['l6']+G['l6'][1],.4)
add(fx,sopro(.03,900,5000),Q['press'],1.6);add(fx,grave(90,.3),Q['press'],.5)
add(fx,sopro(1.8,400,4000),Q['press']-.2,.16)
for j,m in enumerate([72,76,79,84,88]):add(fx,caixinha(m+12),Q['press']+.15+j*.11,.8,-.4+.2*j)
f=T['l8']+D['l8']-1.35
for a in(0,.55,1.0):add(fx,papel(),f+a,.35)
# voz
for k in T:
    x,s=sf.read(f'{H}/voz/{k}.wav');x=resample_poly(x,SR,s);x=filt(x,'high',85)
    env=np.sqrt(np.convolve(x**2,np.ones(960)/960,'same'))+1e-5;g=np.minimum(1,(.09/env)**.45);x=x*g
    a=np.abs(x)>.01;x*=.115/np.sqrt(np.mean(x[a]**2));add(vo,x,T[k])
ir=R.standard_normal((int(1.8*SR),2))*np.exp(-tt(1.8)*3.4)[:,None];ir[:,0]=filt(ir[:,0],'low',3500);ir[:,1]=filt(ir[:,1],'low',3500);ir/=np.sqrt((ir**2).sum(0))
rev=lambda x:np.stack([fftconvolve(x[:,c],ir[:,c])[:N]for c in(0,1)],1)
v2=np.stack([vo,vo],1);act=uniform_filter1d((np.abs(vo)>.012).astype(float),14400,mode='constant');duck=1-.42*np.clip(act*1.6,0,1)
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
m=(mus+.35*rev(mus));m*=10**((-26-rms(m))/20)*duck[:,None]
F=fx*.55+.2*rev(fx)
mix=v2+.10*rev(v2)+m+F;fd=np.minimum(1,(q['DUR']-n)/1.2)[:,None];mix*=np.clip(fd,0,1)
mix=np.tanh(mix*1.1)/1.1
sf.write(H+'/out/mix.wav',mix,SR,subtype='PCM_24');print('voz',rms(vo[np.abs(vo)>.01]),'música',rms(m),'efeitos',rms(F),'pico',np.abs(mix).max())
