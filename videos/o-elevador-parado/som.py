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
def bipe(f=1500,d=.09):
    t=tt(d);return np.sin(2*np.pi*f*t)*np.minimum(1,np.minimum(t/.008,(d-t)/.02))*.07
def passo(f=95):
    t=tt(.22);return np.sin(2*np.pi*f*t)*np.exp(-t*28)*.35+filt(R.standard_normal(len(t)),'band',[400,2500])*np.exp(-t*60)*.12
def resmungo(d,f):# conversa irritada, sem palavras
    t=tt(d);v=np.tanh(3*np.sin(2*np.pi*f*t+3*np.sin(2*np.pi*5*t)));return filt(v,'band',[300,900])*(.5+.5*np.sign(np.sin(2*np.pi*6.3*t)))*np.sin(np.pi*t/d)*.10
# manhã: oração, porta, pé direito
frase(.2,cu[1],[[48,60,64,67],[41,57,60,65],[43,59,62,67]],1.4,True)
for t in(1.4,2.3,4.1,5.2,6.3):add(fx,passaro(2500+R.random()*900),t,.6,R.random()-.5)
for j in range(4):add(fx,passo(),T['a2']+.25+j*.55,.7,.1*(-1)**j)
# elevador parado: tensão
s=cu[1];addp(pad([45,57,60,64],T['c1']-s,cor=800),s);addp(pad([41,53,56,60],T['c3']-T['c1'],a=1,cor=900)*1.2,T['c1']);addp(pad([40,52,55,58],cu[2]-T['c3'],a=1,cor=850)*1.3,T['c3'])
for t,m in zip((s+.2,T['c1'],T['c2'],T['c3']),(45,41,41,40)):add(mus,piano(m,5,1.1),t)
for t in np.arange(T['b1']+.3,cu[2]-.3,1.257):add(fx,bipe(),t,.5);add(fx,bipe(1180),t+.13,.4)
add(fx,grave(50,.9),T['b1']+.35,1);add(fx,papel(),T['b1']+.75,.9)
for t,f,p in((T['c1']+.7,120,-.5),(T['c2']+1.1,175,.5)):add(fx,papel(),t-.7,.8,p);add(fx,resmungo(1.1,f),t,.6,p)
for j in range(6):add(fx,grave(48,.4),T['c3']+.2+j*.42,.7)# coração
# a pedra vira degraus
s=cu[2];addp(pad([45,52,57,60],T['d2']-s,cor=900)*1.1,s);add(mus,piano(45,5,1),s)
add(fx,sopro(.7,200,1500),Q['pedra']-.6,.3);add(fx,grave(42,1.3),Q['pedra']-.05,2)
addp(pad([41,57,60,69],cu[3]-T['d2'],a=.6,cor=1700)*1.3,T['d2']);add(mus,piano(53,5,1.1),T['d2'])
for j,m in enumerate([72,77,81,84,89]):add(fx,caixinha(m+12,3),T['d2']+.2+j*.12,.9,-.4+.2*j)
for j in range(3):add(fx,passo(110+j*15),T['d2']+1.3+j*.4,.9);add(mus,piano([69,72,76][j],3,.7),T['d2']+1.3+j*.4)
# respiração e a mesma luz
s=cu[3];frase(s,T['f1']-.2,[[41,57,60,64],[43,59,62,67],[45,60,64,72]],1.8,False)
for t in(T['e1'],T['e1']+1.2):add(fx,sopro(1.3,250,1800),t,.2)
for i,t in enumerate(Q['luz']):
    for j,m in enumerate([0,7,12]):add(fx,caixinha([72,76,79,84][i]+12+m,3.5),t+j*.07,1,[-.6,.3,.7,.5][i])
    add(mus,piano([60,64,67,72][i],4,.8),t)
frase(T['f1']-.2,cu[5],[[41,57,60,69],[43,59,62,71]],2,True);add(fx,papel(),T['f1']+.5,.6)
for j in range(2):add(fx,papel(),T['f2']+j*1.05,.8)
# a escada sobe
frase(cu[5],T['h3']-.4,[[48,60,64,67],[43,59,62,67],[45,60,64,69],[41,57,60,69],[43,59,62,71]],2.6,True,6)
t=cu[5]+.5;j=0
while t<T['h2']+1:add(fx,passo(90+R.random()*50),t,.42,R.random()-.5);t+=.19+R.random()*.12
esc=[60,62,64,67,69,72,74,76,79,81,84,86,88]
for i,m in enumerate(esc):add(fx,caixinha(m+12,3),cu[5]+1+i*(T['h2']+1-cu[5]-1)/len(esc),.9,(-1)**i*.35)
frase(T['h3']-.4,q['DUR']-1.2,[[41,57,60,69],[48,60,64,72]],2.6,True)
for x in(0,.4,.7,.95):add(fx,papel(),T['h3']+x,.5)
for j,m in enumerate([72,76,79,84,88,91]):add(fx,caixinha(m+12,3.5),T['h3']+.1+j*.09,.9,-.5+.2*j)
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
