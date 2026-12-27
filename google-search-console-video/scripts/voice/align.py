"""Places the approved takes on the timeline and forced-aligns every word (Whisper cross-attention, given the known text).
usage: align.py takes_dir s1=s1a_300+s1b_300 s2=...   writes assets/audio/voiceover.wav and src/config/words.json"""
import sys, json, glob, re, subprocess, os, numpy as np, soundfile as sf, librosa
from faster_whisper import WhisperModel
from faster_whisper.tokenizer import Tokenizer
SR=48000; root=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..')); os.chdir(root)
J=json.load(open('src/config/script.json')); L=J['lines'] if isinstance(J,dict) else J
pick=dict(a.split('=') for a in sys.argv[2:]); D=sys.argv[1]; opts=json.load(open('src/config/voice.json')) if os.path.exists('src/config/voice.json') else {}
m=WhisperModel(glob.glob('/root/.cache/huggingface/hub/models--Systran--faster-whisper-medium/snapshots/*')[0],device='cpu',compute_type='int8',cpu_threads=4)
tk=Tokenizer(m.hf_tokenizer,True,task='transcribe',language='hi'); vo=np.zeros(SR*90); out={}
N3={'CTR','SEO','URL','XML','URLs'}; N2={'कौन-से','कौन-सी','अलग-अलग','Quick-Win','28'}; cl=lambda w:re.sub(r'[।,?!]','',w)
for l in L:
    # one file per sentence: trim, level-match, join with short breaths, then fit the slot (tempo change capped at 6 %)
    parts=[]; o=opts.get(l['id'],{})
    for f in pick[l['id']].split('+'):
        x,sr=sf.read(f'{D}/{f}.wav'); assert sr==SR; q=np.flatnonzero(np.abs(x)>.015*np.abs(x).max()); x=x[max(0,q[0]-480):q[-1]+1900]; x=x/np.sqrt((x[np.abs(x)>.04*np.abs(x).max()]**2).mean())*.12; k=480; x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k); parts.append(x)
    start=o.get('start',l['slot'][0]+.15); room=o.get('end',l['slot'][1]-.22)-start; d=sum(map(len,parts))/SR; ng=len(parts)-1; gap=.14; tempo=1.0
    if d+gap*ng>room: tempo=min(1.06,d/(room-gap*ng))
    elif ng: gap=min(.42,(room-d)/ng)
    if tempo>1.002:
        for i,x in enumerate(parts): sf.write('/tmp/_i.wav',x,SR,subtype='FLOAT'); subprocess.run(['ffmpeg','-y','-v','error','-i','/tmp/_i.wav','-af',f'rubberband=tempo={tempo}:pitchq=quality:formant=preserved','-ar','48000','/tmp/_t.wav'],check=True); parts[i]=sf.read('/tmp/_t.wav')[0]
    y=np.concatenate([z for i,x in enumerate(parts) for z in ([np.zeros(int(gap*SR))] if i else [])+[x]])
    n=int(.008*SR); y[:n]*=np.linspace(0,1,n); y[-n:]*=np.linspace(1,0,n); i=int(start*SR); e=min(len(y),len(vo)-i); vo[i:i+e]+=y[:e]
    a=librosa.resample(y,orig_sr=SR,target_sr=16000).astype(np.float32); feat=m.feature_extractor(a); nf=feat.shape[-1]
    from faster_whisper.audio import pad_or_trim
    enc=m.encode(pad_or_trim(feat[:, :nf])); toks=tk.encode(' '+l['say']); al=m.find_alignment(tk,[toks],enc,nf)[0]
    # merge the aligner's word pieces back onto the whitespace words of the spoken text
    say=l['say'].split(); pos=[]; 
    for k,w in enumerate(say): pos+= [k]*len(w)
    t0=[None]*len(say); t1=[None]*len(say); c=0
    for w in al:
        s=w['word'].replace(' ','')
        for _ in s:
            if c<len(pos):
                k=pos[c]; t0[k]=w['start'] if t0[k] is None else t0[k]; t1[k]=max(t1[k] or 0,w['end']); c+=1
    env=np.convolve(np.abs(a),np.ones(160)/160,'same'); thr=.04*env.max(); last=0; r=[]; k=0; first=np.flatnonzero(env>thr)[0]/16000; end=np.flatnonzero(env>thr)[-1]/16000
    for w in l['text'].split():
        n=3 if cl(w) in N3 else 2 if cl(w) in N2 else 1; b=t0[k]; z=t1[k+n-1]; k+=n
        b=max(b,last,first); z=max(z,b+.06); last=b; r.append([w,b,min(z,end)])
    assert k==len(say),(l['id'],k,len(say))
    for q in range(len(r)-1): r[q][2]=min(r[q][2],r[q+1][1]) if r[q+1][1]>r[q][1] else r[q][2]
    # a word ends where its sound ends, not at the start of the next word
    for q in r:
        i0,i1=int(q[1]*16000),int(q[2]*16000); on=np.flatnonzero(env[i0:i1]>thr*1.5)
        if len(on): q[2]=min(q[2],q[1]+on[-1]/16000+.03)
    out[l['id']]=[dict(w=w,t0=round(start+b,3),t1=round(start+z,3)) for w,b,z in r]
    print(l['id'],pick[l['id']],'tempo %.3f gap %.2f'%(tempo,gap),'%.2f -> %.2f'%(start,start+len(y)/SR),'slot',l['slot'],'| min prob %.2f'%min(w['probability'] for w in al)); print('   ',' '.join(f'{w}@{b:.2f}' for w,b,z in r))
sf.write('assets/audio/voiceover.wav',vo/max(1,np.abs(vo).max()/.95),SR,subtype='PCM_24'); json.dump(out,open('src/config/words.json','w'),ensure_ascii=False,indent=0)
