"""Contact sheet: python3 scripts/sheet.py dir out.png [cols] [width]"""
import sys,glob
from PIL import Image,ImageDraw
d,o=sys.argv[1:3]; c=int(sys.argv[3]) if len(sys.argv)>3 else 4; w=int(sys.argv[4]) if len(sys.argv)>4 else 450
f=sorted(glob.glob(d+'/*.png')); hh=w*16//9; S=Image.new('RGB',(c*w,-(-len(f)//c)*hh))
for i,p in enumerate(f):
    im=Image.open(p).convert('RGB').resize((w,hh),Image.LANCZOS); ImageDraw.Draw(im).text((8,8),p.split('/')[-1][:-4],fill='yellow'); S.paste(im,(i%c*w,i//c*hh))
S.save(o)
