import json
q=json.load(open('tempo.json'));f=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t//60%60,t%60,t*1000%1000)
L=json.load(open('lines.json'));open('subtitles_pt.srt','w').write('\n'.join(f"{i+1}\n{f(q['T'][l['id']])} --> {f(q['T'][l['id']]+q['D'][l['id']]+.4)}\n{l['text']}\n" for i,l in enumerate(L)))
