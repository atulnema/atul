"""Places every effect on its picture cue, ducks music under the voice, masters to -14 LUFS / -1 dBTP.
Cue times come from dist/cues.json, exported from the same scene code that draws the picture."""
import json, subprocess, numpy as np, soundfile as sf
from scipy.ndimage import uniform_filter1d
from scipy.signal import butter, sosfilt, sosfiltfilt, resample_poly
SR=48000; N=SR*90; cues=json.load(open('dist/cues.json'))
def st(p):
    x,sr=sf.read(p,always_2d=True); x=resample_poly(x,SR,sr,axis=0) if sr!=SR else x; return x if x.shape[1]==2 else np.repeat(x,2,1)
def filt(x,f,k,o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),x,axis=0)
db=lambda d:10**(d/20)
# effects: peak of the sample lands on the cue
sfx=np.zeros((N,2)); cache={}; log=[]
for c in cues:
    n=c['s']; c['g']=c.get('g',-12)-(4 if n[:4] in ('tick','key1','key2','key3','pop','pop2') else 1.5 if n in ('click','card','dock','hit_air') else -6 if n[:2]=='w_' else -3 if n in ('hit_punch','hit_short','whoosh_tile1','whoosh_tile2','whoosh_tile3','whoosh_tile4') else 0)
    if n not in cache:
        x=st(f'assets/sfx/{n}.wav'); cache[n]=(x/np.abs(x).max(),int(np.argmax(np.abs(x).max(1))))
    x,pk=cache[n]
    if c.get('dur'):
        L=min(len(x),int(c['dur']*SR)); x=x[:L].copy(); f=min(L,int(.06*SR)); x[-f:]*=np.linspace(1,0,f)[:,None]
    i=int(c['t']*SR)-(pk if c.get('align','peak')=='peak' else 0); a=max(0,-i); i=max(i,0); m=min(len(x)-a,N-i)
    if m<=0: continue
    p=c.get('pan',0); sfx[i:i+m]+=x[a:a+m]*db(c.get('g',-12))*np.array([np.cos((p+1)*np.pi/4),np.sin((p+1)*np.pi/4)])*1.414
# voice
vo=st('assets/audio/voiceover.wav')[:N]; vo=np.vstack([vo,np.zeros((N-len(vo),2))]); music=st('assets/music/score.wav')[:N]
env=np.abs(vo).max(1); win=int(.03*SR); env=np.sqrt(np.maximum(uniform_filter1d(env**2,win,mode='constant'),0)); act=(env>.02*env.max()/.5*.5).astype(float)
hold=int(.28*SR); act=np.minimum(1,uniform_filter1d(act,hold,mode='constant')*4); act=np.clip(sosfiltfilt(butter(2,3.2,'low',fs=SR,output='sos'),act),0,1)
duck=db(-7.5*act)[:,None]
# widen the bed above 180 Hz; low end and voice stay centred
side=(music[:,0]-music[:,1])/2; mid=(music[:,0]+music[:,1])/2; hs=sosfiltfilt(butter(2,180,'high',fs=SR,output='sos'),side); hm=sosfiltfilt(butter(1,[300,7000],'band',fs=SR,output='sos'),mid)
dl=lambda x,ms:np.concatenate([np.zeros(int(ms*SR/1000)),x])[:len(x)]
sd=hs*2.0+.42*(dl(hm,11)-dl(hm,17)*.7); music=np.stack([mid+sd,mid-sd],1)
# carve a small space for speech in the bed while the voice is on
pres=filt(music,[900,4200],'band',1); music=(music-pres*.42*act[:,None])*duck
sfx*=db(-6.5*act)[:,None]
def lufs(x):
    sf.write('/tmp/_l.wav',x,SR,subtype='FLOAT'); o=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i','/tmp/_l.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[1]
    g=lambda k:float(o.split(k)[1].split()[0]); return g('I:'),g('Peak:'),g('LRA:')
vo*=db(-16.0-lufs(vo)[0]); music*=db(-26.5-lufs(music)[0]); 
mix=vo+music+sfx*.9
def limit(x,ceil):
    from scipy.ndimage import minimum_filter1d, uniform_filter1d
    up=np.abs(resample_poly(x,4,1,axis=0)).max(1).reshape(-1,4).max(1)[:len(x)]; g=np.minimum(1,ceil/np.maximum(up,1e-9)); w=int(.004*SR); g=uniform_filter1d(minimum_filter1d(g,2*w+1),w); return x*g[:,None]
for _ in range(4):
    mix*=db(-14.0-lufs(mix)[0]); mix=limit(mix,db(-1.6))
f=int(.012*SR); mix[:f]*=np.linspace(0,1,f)[:,None]; e=int(.35*SR); mix[-e:]*=np.linspace(1,0,e)[:,None]**1.3
sf.write('assets/audio/master_mix.wav',mix,SR,subtype='PCM_24')
for n,x in (('stem_music',music),('stem_sfx',sfx*.9),('stem_voice',vo)): sf.write(f'assets/audio/{n}.wav',x,SR,subtype='PCM_24')
print('master LUFS / dBTP / LRA',lufs(mix),'| cues',len(cues)); vm=act>.5
r=lambda x:20*np.log10(np.sqrt((x[vm]**2).mean())+1e-9); print('while speaking: voice %.1f dB, music %.1f dB, sfx %.1f dB'%(r(vo),r(music),r(sfx*.9)))
