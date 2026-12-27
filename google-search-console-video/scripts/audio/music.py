"""Original score, 120 BPM in D minor. Every locked scene cut (7,17,27,38,49,60,71,82 s) falls on a beat.
Drums are earshot kit samples; bass, pulse, pads and drones are synthesised here. Writes assets/music/score.wav"""
import numpy as np, soundfile as sf, sys
from scipy.signal import butter, sosfilt, sosfiltfilt, fftconvolve, lfilter
SR=48000; DUR=90.0; N=int(SR*DUR); B=.5; rng=np.random.default_rng(3)
HIT=float(sys.argv[1]) if len(sys.argv)>1 else 4.5     # the 7 lands
LOGO=float(sys.argv[2]) if len(sys.argv)>2 else 86.0   # logo reveal
K='assets/music/kit/'
def load(n):
    x,sr=sf.read(K+n+'.wav',always_2d=True); assert sr==SR; x=x if x.shape[1]==2 else np.repeat(x,2,1); return x/np.abs(x).max()
mt=lambda n:440*2**((n-69)/12)
def lp(x,f,o=2): return sosfilt(butter(o,min(f,22000),'low',fs=SR,output='sos'),x,axis=0)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x,axis=0)
def put(bus,x,t,g=1.0,pan=0.0):
    i=int(round(t*SR)); 
    if i>=N or i<0: return
    x=x if x.ndim==2 else np.repeat(x[:,None],2,1); n=min(len(x),N-i); bus[i:i+n]+=x[:n]*g*np.array([np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)])*1.414
buses={k:np.zeros((N,2)) for k in ('kick','drum','bass','pulse','pad','fx')}
# chord per scene bar: (bass midi, chord tones)
Dm=(38,[62,65,69,72]);Bb=(34,[62,65,70,74]);F=(41,[60,65,69,72]);Cc=(36,[60,64,67,74]);Gm=(43-12,[62,67,70,74]);A=(33,[61,64,69,71])
prog={ 0:[Dm,Dm,Bb,Bb], 7:[Dm,Dm,Bb,F,Cc], 17:[Dm,F,Bb,Gm,Cc], 27:[Gm,Gm,Dm,Bb,Bb,A], 38:[Bb,Cc,Dm,F,Bb,Cc], 49:[Dm,Bb,F,Cc,Dm,A], 60:[Gm,Dm,Gm,Dm,Bb,A], 71:[Bb,Cc,Dm,Bb,Cc,A], 82:[Bb,Cc,Dm,Dm,Dm]}
starts=sorted(prog); seg=[]
for i,s in enumerate(starts):
    e=starts[i+1] if i+1<len(starts) else 90
    for j,c in enumerate(prog[s]):
        a=s+j*2; 
        if a<e: seg.append((a,min(a+2,e) if j<len(prog[s])-1 else e,c))
def chord(t):
    for a,b,c in seg:
        if a<=t<b: return c
    return Dm
def sect(t): return max(s for s in starts if s<=t+1e-6)
# --- pads: detuned saws, slow filter
def pad(notes,d,cut):
    n=int((d+1.2)*SR); t=np.arange(n)/SR; o=np.zeros((n,2))
    for k,m in enumerate(notes):
        for v in range(5):
            f=mt(m-12)*2**((v-2)*7/1200); ph=rng.random(); s=2*((f*t+ph)%1)-1; p=(v-2)/2.5; o+=s[:,None]*np.array([1-p,1+p])*.5
    env=np.minimum(1,t/.5)*np.clip((d+1.1-t)/1.1,0,1); return lp(o,cut,3)*env[:,None]/len(notes)/3
bright={0:420,7:900,17:1100,27:600,38:1300,49:1250,60:560,71:1500,82:2000}
for a,b,c in seg:
    if a<LOGO: put(buses['pad'],pad(c[1],min(b,LOGO)-a,bright[sect(a)]),a,.8)
# --- bass: eighth pulse with filter pluck
def bass(m,d,acc):
    n=int(d*SR); t=np.arange(n)/SR; f=mt(m); s=np.sin(2*np.pi*f*t)*.9+.45*np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*9)+.3*(2*((f*2*t)%1)-1)*np.exp(-t*14)
    return lp(s,620 if acc else 380)*np.minimum(1,t/.004)*np.exp(-t*(3.2))*np.clip((d-t)/.02,0,1)
pat={7:'x.xx.xx.',17:'xxx.xxx.',27:'x...x...',38:'x.xxx.xx',49:'xxxxxxxx',60:'x.....x.',71:'xxxxxxxx',82:'x.xx.xx.'}
t=7.0
while t<LOGO-1e-6:
    s=sect(t); i=int(round((t-s)/(B/2)))%8
    if pat[s][i]=='x': put(buses['bass'],bass(chord(t)[0],.24,i%4==0),t,.95 if i%4==0 else .7)
    t+=B/2
# --- pulse: sixteenth plucks on chord tones only, no melody
def pluck(m,br):
    n=int(.34*SR); t=np.arange(n)/SR; f=mt(m); mod=np.sin(2*np.pi*f*2.001*t)*np.exp(-t*24)*br; return np.sin(2*np.pi*f*t+mod)*np.exp(-t*13)*np.minimum(1,t/.002)
order=[0,2,1,3,2,0,3,1]; t=0.5; q=0
dens={0:.0,7:.55,17:.75,27:.35,38:.9,49:.8,60:.45,71:1,82:.8}
while t<LOGO-1e-6:
    s=sect(t); st=int(round(t/(B/4))); c=chord(t); on=(st%2==0) or dens[s]>.7
    if s==0: on=(st%4==0) and t>1.0
    if on:
        up=12 if s in (38,71,82) and st%8>3 else 0
        put(buses['pulse'],pluck(c[1][order[st%8]]+up,1.2+bright[s]/700),t,(.5 if st%4==0 else .33)*(.45+.55*dens[s]),pan=.55*np.sin(st*1.3))
    t+=B/4
# ping-pong delay, 3/16
x=buses['pulse']; dl=int(B*.75*SR); y=np.zeros_like(x)
for k in range(1,5):
    sh=x[:-dl*k,::(-1 if k%2 else 1)]*(.42**k); y[dl*k:]+=sh
buses['pulse']=x+hp(y,350)
# --- drums
kE,kP,hE,hC,sh,cl,sn,rm,cr=[load(n) for n in ('kick_electro','kick_punch','hat_electro','hat_closed','shaker_tick','clap_electro','snap_finger','rim_click','crash_dark')]
kt=[]
def kick(t,g=1): kt.append(t); n=int(.42*SR); e=np.clip((.42-np.arange(n)/SR)/.2,0,1)[:,None]; put(buses['kick'],kE[:n]*e,t,.85*g); put(buses['kick'],kP[:int(.12*SR)],t,.28*g)
t=0.0
while t<LOGO-1e-6:
    s=sect(t); st=int(round((t-s)/(B/4))); b=st//4; nxt=min([x for x in starts if x>t+1e-6]+[90]); fill=nxt-t<=.5+1e-6
    if s==0:
        if t>=HIT-1e-6 and st%4==0 and abs((t-HIT)%1)<1e-6: kick(t)
    else:
        if s in (27,60): k=(st%16 in (0,10))
        elif s==7: k=(st%8==0) or st%16==14
        else: k=(st%4==0)
        if k and not (fill and st%4!=0): kick(t,.9 if s in (27,60) else 1)
        if s in (17,38,49,71,82) and st%8==4: put(buses['drum'],cl,t,.36); put(buses['drum'],sn,t+.004,.25)
        if s in (27,60) and st%16==8: put(buses['drum'],rm,t,.4)
        if st%4==2 and s not in (60,): put(buses['drum'],hE,t,.26,.2)
        if s in (38,49,71,82) and st%2==1: put(buses['drum'],sh,t,.15,-.4)
        if s==60 and st%4==0: put(buses['drum'],hC[:int(.05*SR)],t,.16,.3)
        if fill and st%2==0: put(buses['drum'],sn,t,.2+.05*(st%4),-.2)
    t+=B/4
for t in (HIT,17,38,49,71,82): put(buses['drum'],hp(cr,400),t,.20)
# --- intro drone and risers into cuts
n=int(HIT*SR); t=np.arange(n)/SR; dr=np.zeros((n,2))
for f,p in ((mt(26),0),(mt(38),.2),(mt(38)*1.006,-.4),(mt(45),.5)): dr+=(np.sin(2*np.pi*f*t)+.35*(2*((f*t)%1)-1))[:,None]*np.array([1-p,1+p])*.25
buses['pad'][:n]+=lp(dr,300)*(np.minimum(1,t/1.2)*np.minimum(1,(HIT-t)/.03))[:,None]*.9
def riser(t1,d,g):
    n=int(d*SR); p=np.linspace(0,1,n); w=rng.standard_normal((n,2)); o=np.zeros_like(w); 
    for k in range(16):
        a,b=k*n//16,(k+1)*n//16; o[a:b]=sosfilt(butter(2,[300+k*330,min(900+k*800,20000)],'band',fs=SR,output='sos'),w[max(0,a-2000):b],axis=0)[-(b-a):]
    put(buses['fx'],o*(p**2.6)[:,None]*np.clip((1-p)*60,0,1)[:,None],t1-d,g)
riser(HIT,2.2,.33)
for c in (17,38,49,71): riser(c,1.5,.16)
riser(82,2.0,.26); riser(LOGO,1.2,.2)
# --- logo: one open D chord and a low root, rings to silence
def ring(m,d,g,p):
    n=int(d*SR); t=np.arange(n)/SR; f=mt(m); s=sum(a*np.sin(2*np.pi*f*h*t+h)*np.exp(-t*(.55+.5*h)) for h,a in ((1,1),(2.001,.4),(3.003,.18),(4.01,.08))); put(buses['fx'],s*np.minimum(1,t/.012),LOGO+.02,g,p)
for m,g,p in ((38,.42,0),(50,.24,-.2),(57,.2,.3),(62,.2,-.45),(66,.14,.45),(69,.13,.1),(74,.10,-.1)): ring(m,90-LOGO-.02,g,p)
kick(LOGO,1)
put(buses['pad'],pad([50,57,62,66],3.0,1100)*np.clip(1.25-np.arange(int(4.2*SR))/SR/3.4,0,1)[:,None],LOGO,.55)
# --- sidechain from the kick
sc=np.ones(N)
for t0 in kt:
    i=int(t0*SR); n=min(int(.3*SR),N-i); u=np.arange(n)/SR; sc[i:i+n]=np.minimum(sc[i:i+n],1-.62*np.exp(-u*11))
for k,a in (('pad',1),('bass',.8),('pulse',.5)): buses[k]*=(1-a*(1-sc))[:,None]
# --- hall for pad and pulse
n=int(2.1*SR); u=np.arange(n)/SR; ir=hp(lp(rng.standard_normal((n,2)),5200),260)*np.exp(-u*3.1)[:,None]; ir/=np.sqrt((ir**2).sum(0))
send=buses['pad']*.30+buses['pulse']*.42+buses['fx']*.3+buses['drum']*.07; wet=np.stack([fftconvolve(send[:,c],ir[:,c])[:N] for c in (0,1)],1)
g=dict(kick=.62,drum=.55,bass=.42,pulse=.30,pad=.52,fx=.8); mix=sum(buses[k]*v for k,v in g.items())+wet*.42
mix=hp(mix,28); m=mix.mean(1); low=lp(np.stack([m,m],1),110); mix=hp(mix,110)+low      # mono below 110 Hz
mix=np.tanh(mix*1.1)/1.1; mix/=np.abs(mix).max()/.8
f=int(.9*SR); mix[-f:]*=np.linspace(1,0,f)[:,None]**1.5
sf.write('assets/music/score.wav',mix,SR,subtype='PCM_24'); print('score',mix.shape,'rms dB per section',{s:round(20*np.log10(np.sqrt((mix[int(s*SR):int((s+4)*SR)]**2).mean())),1) for s in starts})
