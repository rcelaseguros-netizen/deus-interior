"""Voz e linha do tempo. voz.py: provisória (Kokoro local) | voz.py gravacao.wav: corta a narração pelos trechos "src" de lines.json | voz.py --tempo: só recalcula."""
import json,os,subprocess,sys,numpy as np,soundfile as sf
H=os.path.dirname(os.path.abspath(__file__));LIB=os.environ.get('LIB',os.path.expanduser('~/lemo-opuscar'));L=json.load(open(H+'/lines.json'));A=sys.argv[1:]
if not A:
    json.dump([dict(id=l['id'],text=l['text'],speed=l['s'],voice='pm_alex',lang='pt-br')for l in L],open(H+'/voz/tts.json','w'),ensure_ascii=False)
    subprocess.run([sys.executable,LIB+'/core/tts/tts.py',H+'/voz/tts.json',H+'/voz'],check=True)
elif A[0]!='--tempo':
    x,sr=sf.read(A[0])
    for l in L:
        p=[]
        for a,b in l['src']:
            y=x[int((a-.07)*sr):int((b+.12)*sr)].copy();n=int(.03*sr);y[:n]*=np.linspace(0,1,n);y[-2*n:]*=np.linspace(1,0,2*n);p.append(y)
        sf.write(f"{H}/voz/{l['id']}.wav",np.concatenate(p),sr)
T={};D={};t=.5
for l in L:
    x,sr=sf.read(f"{H}/voz/{l['id']}.wav");T[l['id']]=round(t,3);D[l['id']]=round(len(x)/sr,3);t+=len(x)/sr+l['g']
json.dump(dict(T=T,D=D,DUR=round(t,2)),open(H+'/tempo.json','w'),indent=1);print(T,round(t,2))
