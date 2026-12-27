"""Measures the finished MP4: stream facts, loudness, black/frozen stretches, caption timing. Saves the review frames.
usage: qa.py film.mp4"""
import sys, json, subprocess, re, os
from concurrent.futures import ThreadPoolExecutor
F=sys.argv[1]; sh=lambda *a:subprocess.run(a,capture_output=True,text=True); os.makedirs('output/work/qa',exist_ok=True)
p=json.loads(sh('ffprobe','-v','error','-show_format','-show_streams','-of','json',F).stdout); v=[s for s in p['streams'] if s['codec_type']=='video'][0]; a=[s for s in p['streams'] if s['codec_type']=='audio'][0]
T=[0,5,10,20,30,40,50,60,70,80,89]
def frame(t): sh('ffmpeg','-y','-v','error','-ss',str(t),'-i',F,'-frames:v','1',f'output/work/qa/f_{t:02d}.png')
def lvl(): return sh('ffmpeg','-hide_banner','-nostats','-i',F,'-vn','-af','ebur128=peak=true','-f','null','-').stderr.split('Summary:')[1]
def count(): return sh('ffprobe','-v','error','-select_streams','v:0','-count_packets','-show_entries','stream=nb_read_packets','-of','csv=p=0',F).stdout.strip()
def black(): return re.findall(r'(black_start:\S+ black_end:\S+|freeze_start: \S+|freeze_end: \S+)',sh('ffmpeg','-hide_banner','-nostats','-i',F,'-an','-vf','scale=270:-2,blackdetect=d=0.1:pix_th=0.03,freezedetect=n=0.0003:d=0.6','-f','null','-').stderr)
with ThreadPoolExecutor(3) as x: L,C,B,_=x.submit(lvl),x.submit(count),x.submit(black),list(x.map(frame,T))
g=lambda k:float(L.result().split(k)[1].split()[0])
r=dict(size=f"{v['width']}x{v['height']}",fps=v['r_frame_rate'],frames=int(C.result()),video_s=float(v['duration']),container_s=float(p['format']['duration']),codec=v['codec_name']+' '+v['profile'],pix=v['pix_fmt'],colour=[v.get(k) for k in('color_primaries','color_transfer','color_space','color_range')],video_mbps=round(int(v['bit_rate'])/1e6,2),audio=f"{a['codec_name']} {a['sample_rate']} Hz {a['channels']} ch {int(a['bit_rate'])//1000} kbps",audio_s=float(a['duration']),lufs=g('I:'),true_peak=g('Peak:'),lra=g('LRA:'),size_mb=round(int(p['format']['size'])/1e6,1),black_or_frozen=B.result())
srt=open('output/Google_Search_Console_7_Tricks_Hindi.srt',encoding='utf-8-sig').read().strip().split('\n\n'); s=lambda t:sum(float(x)*m for x,m in zip(t.replace(',','.').split(':'),(3600,60,1))); q=[(*map(s,b.split('\n')[1].split(' --> ')),b.split('\n')[2:]) for b in srt]
r['captions']=dict(count=len(q),overlaps=sum(q[i][1]>q[i+1][0]+.001 for i in range(len(q)-1)),max_lines=max(len(x[2]) for x in q),shortest_s=round(min(x[1]-x[0] for x in q),2),last_end=q[-1][1])
json.dump(r,open('output/logs/qa.json','w'),indent=1); print(json.dumps(r,indent=1))
