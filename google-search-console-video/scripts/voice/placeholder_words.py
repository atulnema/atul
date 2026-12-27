"""Rough word timings from text length, only used to lay out scenes before the real alignment exists."""
import json
L=json.load(open('src/config/script.json'))['lines']; o={}
for l in L:
    a,b=l['slot']; ws=l['text'].split(); wt=[len(w)+2 for w in ws]; t=a+.25; k=(b-a-.6)/sum(wt); r=[]
    for w,x in zip(ws,wt): r.append(dict(w=w,t0=round(t,3),t1=round(t+x*k*.95,3))); t+=x*k
    o[l['id']]=r
json.dump(o,open('src/config/words.json','w'),ensure_ascii=False,indent=0)
