import json,os
from PIL import Image
import numpy as np
D='/home/claude/app/juego/nervion/';L='/tmp/lnv/'
W=Image.new('RGBA',(72*24,120*12))
for t in range(12):
    for a,ac in enumerate(('bufanda','anima','palmas','anda')):
        for f in range(6):
            p=L+f'sp/{t:02d}_{ac}_{f}.png'
            if os.path.exists(p): W.paste(Image.open(p).convert('RGBa').resize((72,120),Image.LANCZOS).convert('RGBA'),((a*6+f)*72,t*120))
W.save(D+'gente.webp',quality=80,method=6,alpha_quality=85)
J={k:json.load(open(L+f'g_{k}.json')) for k in('sur','fondo','pref','norte')}
for k in J: J[k]={'s':J[k]['s'],'p':J[k]['p']}
J['aire']=[[round(a,3),round(b,3),c,d] for a,b,c,d in json.load(open(L+'aire.json'))];json.dump(J,open(D+'gradas.json','w'),separators=(',',':'))
for n,o,q in(('g_sur','sur',80),('g_fondo','fondo',80),('g_pref','pref',80),('g_norte','norte',80),('aire_vacio','aire0',80),('aire_lleno','aire1',80)):
    im=Image.open(L+n+'.png').convert('RGB');im.save(D+o+'.webp',quality=q,method=6);print(o,im.size,os.path.getsize(D+o+'.webp'))
os.system(f'cp {L}au/*.mp3 {D}');print(os.path.getsize(D+'gente.webp'),os.path.getsize(D+'gradas.json'))
