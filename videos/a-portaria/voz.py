"""Voz provisória (Kokoro, local) e linha do tempo. Para usar outra voz, troque os .wav em voz/ e rode com --tempo."""
import json,os,subprocess,sys,numpy as np,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__));LIB=os.environ.get('LIB',os.path.expanduser('~/lemo-opuscar'))
L=json.load(open(H+'/lines.json'))
if '--tempo' not in sys.argv:
    json.dump([dict(id=l['id'],text=l['text'],speed=l['s'],voice='pm_alex',lang='pt-br') for l in L],open(H+'/voz/tts.json','w'),ensure_ascii=False)
    subprocess.run([sys.executable,LIB+'/core/tts/tts.py',H+'/voz/tts.json',H+'/voz'],check=True)
D={};G={}
for l in L:
    x,sr=sf.read(f"{H}/voz/{l['id']}.wav");D[l['id']]=len(x)/sr
    n=int(.02*sr);r=np.sqrt(np.convolve(x**2,np.ones(n)/n,'same'))<.012
    # maior pausa interna: separa as duas partes da frase
    b=(0,0,0);a=None
    for i in range(int(.3*sr),len(x)-int(.4*sr),n):
        if r[i]: a=i if a is None else a; b=max(b,(i-a,a,i))
        else: a=None
    G[l['id']]=(b[1]/sr,b[2]/sr)
T={};t=.5
gap=dict(l1=1.5,l2=1.35,l3=.7,l4=.9,l5=1.9,r1=1.1,r2=1.1,r3=2.0,l6=.9,l7=2.0,l8=2.8)
for l in L: T[l['id']]=round(t,3); t+=D[l['id']]+gap[l['id']]
o=dict(T=T,D=D,G=G,DUR=round(t,2));json.dump(o,open(H+'/tempo.json','w'),indent=1);print(json.dumps(o))
