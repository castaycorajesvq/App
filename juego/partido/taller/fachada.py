# texturas nuevas medidas sobre las fotos de Alejandro (IMG_9073, 9064, 4562, 9067)
exec(open('texturas.py').read().split('# --- atlas de ventanas')[0].split('# ladrillo visto')[0])
import os,glob
def fuente(p,z):
    o='/tmp/p3d/tx/'+os.path.basename(p).replace('woff2','ttf')
    if not os.path.exists(o):
        from fontTools.ttLib import TTFont;f=TTFont(p);f.flavor=None;f.save(o)
    return ImageFont.truetype(o,z)
jo=lambda z,w=500:fuente(f'/tmp/fj/node_modules/@fontsource/jost/files/jost-latin-{w}-normal.woff2',z)
FB='/tmp/ff/node_modules/@fontsource/';bc=lambda z,w=700:fuente(FB+f'barlow-condensed/files/barlow-condensed-latin-{w}-normal.woff2',z);jq=lambda z:fuente('/home/claude/app/carne/jacquard24.woff2',z)
# chapa desplegada (escamas) 1 m
N=512;yy,xx=np.mgrid[0:N,0:N].astype(np.float32);fh=32;fw=64;r=(yy//fh).astype(int);u=((xx+(r%2)*fw/2)%fw)/fw-.5;v=(yy%fh)/fh
borde=.18+.62*np.sqrt(np.clip(1-(u*2)**2,0,1));H=np.where(v<borde,1-v*.55,.05);n=ruido(N,5,4,31);b=np.ones((N,N,3))*c3(.60,.585,.55)*(np.where(v<borde,.80+.28*(1-v),.20))[...,None]*(.86+.28*n[...,None])
guarda('malla',b,cv2.GaussianBlur(H.astype(np.float32),(0,0),1.2),np.full((N,N),.55),1.5)
# atlas de fachada 2048
W=2048;im=Image.new('RGB',(W,W),(94,16,24));d=ImageDraw.Draw(im);RO=(118,17,27);BL=(236,232,226)
S=512;K=S/5.6
def yv(v): return S-v*K
def base(o):
    q=Image.new('RGB',(S,S),RO);g=ImageDraw.Draw(q)
    g.rectangle([0,0,S,yv(4.35)],fill=(104,15,24))
    for k in range(13): y=8+k*8;g.line([26,y,S-26,y],fill=(34,8,11),width=4) if k!=6 else g.rectangle([14,y-6,S-14,y+7],fill=(124,20,30))
    return q,g
def puerta(n,sub,en):
    q,g=base(0);y=yv(3.78);g.rectangle([0,yv(4.12),S,yv(3.32)],fill=(110,14,25))
    if n: g.text((36,y-8),f'PUERTA {n}',font=jo(48,600),fill=BL,anchor='lm');g.text((308,y+33),sub,font=jo(21,600),fill=BL,anchor='rm');g.line([332,y-28,332,y+34],fill=(200,170,165),width=2);g.text((348,y-10),f'GATE {n}',font=jo(28,400),fill=(222,200,196),anchor='lm');g.text((348,y+18),en,font=jo(23,400),fill=(222,200,196),anchor='lm')
    else: g.text((S/2,y-6),'SALIDA DE EMERGENCIA',font=jo(38,500),fill=BL,anchor='mm');g.text((S-36,y+32),'EMERGENCY EXIT',font=jo(25,400),fill=(222,200,196),anchor='rm')
    for k in range(5):
        a=6+k*100;g.rectangle([a,yv(3.28),a+97,S],fill=(108,16,27) if k%2 else (114,18,29));g.line([a+98,yv(3.28),a+98,S],fill=(48,8,13),width=3);g.rectangle([a+14,yv(2.05),a+84,yv(1.72)],fill=(24,14,16));g.line([a+16,yv(2.0),a+60,yv(1.95)],fill=(120,96,92),width=3)
    g.line([0,yv(3.3),S,yv(3.3)],fill=(50,8,13),width=5);return q
for k,a in enumerate((('22','grada baja','lower tier'),('23','grada baja','lower tier'),('24','grada baja','lower tier'),(None,'',''))): im.paste(puerta(*a),(k*S,0))
def panel(n,izq):
    q=Image.new('RGB',(S,S),RO);g=ImageDraw.Draw(q);f=bc(300,600);g.text((S/2,yv(2.6)),n,font=f,fill=BL,anchor='mm');x0=84;x1=S-84
    ch=lambda x,s:g.line([(x,yv(4.0)),(x-s*52,yv(2.6)),(x,yv(1.2))],fill=BL,width=26,joint='curve')
    if izq: ch(x0,1);g.rectangle([x1-6,yv(4.0),x1+6,yv(1.2)],fill=BL)
    else: ch(x1,-1);g.rectangle([x0-6,yv(4.0),x0+6,yv(1.2)],fill=BL)
    return q
im.paste(panel('23',1),(0,S));im.paste(panel('24',0),(S,S))
q,g=base(0);g.rectangle([0,yv(4.12),S,yv(3.32)],fill=(110,14,25));g.text((36,yv(3.72)),'PARKING NORTE',font=jo(34,600),fill=BL,anchor='lm');g.line([338,yv(3.98),338,yv(3.46)],fill=(200,170,165),width=2);g.text((350,yv(3.72)),'NORTH CAR P.',font=jo(22,400),fill=(222,200,196),anchor='lm')
for y in range(int(yv(3.28)),S,11): g.line([8,y,S-8,y],fill=(70,9,16),width=3)
im.paste(q,(2*S,S))
q=Image.new('RGB',(S,S),RO);im.paste(q,(3*S,S))
# medallones: disco rojo, copa genérica dibujada aquí y rótulo
def copa(g,t,x,y):
    w=BL
    if t=='uefa': g.polygon([(x-22,y-52),(x+22,y-52),(x+10,y+20),(x+19,y+52),(x-19,y+52),(x-10,y+20)],fill=w)
    elif t=='mundo': g.ellipse([x-26,y-52,x+26,y],fill=w);g.polygon([(x-9,y-4),(x+9,y-4),(x+14,y+24),(x-14,y+24)],fill=w);g.rectangle([x-32,y+24,x+32,y+50],fill=w)
    else:
        g.pieslice([x-27,y-78,x+27,y+14],0,180,fill=w);g.rectangle([x-29,y-36,x+29,y-30],fill=w);g.arc([x-46,y-32,x-12,y+4],90,270,fill=w,width=6);g.arc([x+12,y-32,x+46,y+4],-90,90,fill=w,width=6);g.rectangle([x-5,y+8,x+5,y+32],fill=w);g.rectangle([x-22,y+32,x+22,y+(52 if t=='copa' else 44)],fill=w)
        if t=='super': g.rectangle([x-13,y-50,x+13,y-38],fill=w)
MED=[('mundo','MEJOR EQUIPO DEL MUNDO','2006'),('copa','CAMPEONATO DE ESPAÑA','2009/2010'),('super','SUPERCOPA DE EUROPA','2006'),('copa','CAMPEONATO DE LIGA','1945/1946'),('copa','CAMPEONATO DE ESPAÑA','1947/1948'),('copa','CAMPEONATO DE ESPAÑA','2006/2007'),('uefa','UEFA EUROPA LEAGUE','2015/2016'),('uefa','COPA DE LA UEFA','2005/2006'),('uefa','COPA DE LA UEFA','2006/2007'),('mundo','MEJOR EQUIPO DEL MUNDO','2007'),('uefa','UEFA EUROPA LEAGUE','2013/2014'),('uefa','UEFA EUROPA LEAGUE','2019/2020'),('uefa','UEFA EUROPA LEAGUE','2022/2023'),('copa','CAMPEONATO DE ESPAÑA','1938/1939'),('uefa','UEFA EUROPA LEAGUE','2014/2015'),('copa','CAMPEONATO DE ESPAÑA','1934/1935'),('super','SUPERCOPA DE ESPAÑA','2007')]
for i,(t,tx,a) in enumerate(MED):
    q=Image.new('RGB',(256,256),(150,22,34));g=ImageDraw.Draw(q);copa(g,t,128,126);f=jo(21,600);L=[f.getlength(c)+1.5 for c in tx];T=sum(L);R0=100;s=0
    for c,l in zip(tx,L):
        an=(s+l/2-T/2)/R0;s+=l;m=Image.new('L',(44,44),0);ImageDraw.Draw(m).text((22,22),c,font=f,fill=255,anchor='mm');m=m.rotate(-math.degrees(an),Image.BICUBIC);q.paste(BL,(int(128+R0*math.sin(an)-22),int(128-R0*math.cos(an)-22)),m)
    g.text((128,218),a,font=jo(24,600),fill=BL,anchor='mm');im.paste(q,(i%8*256,1024+i//8*256))
a=np.asarray(im).astype(np.float32)/255;n=ruido(W,6,5,33);n2=ruido(W,4,40,34);a=a*(.80+.30*n[...,None])*(.92+.14*n2[...,None])
Image.fromarray((np.clip(a,0,1)*255).astype('u1')).save('tx/mosaico.webp',quality=88,method=6)
# rótulos
RT=Image.new('RGB',(2048,1024));d=ImageDraw.Draw(RT)
def ro(i,t,f,c,halo=None):
    q=Image.new('RGB',(2048,128));g=ImageDraw.Draw(q);g.text((1024,64),t,font=f,fill=c,anchor='mm')
    if halo: h=q.filter(ImageFilter.GaussianBlur(9));q=Image.fromarray(np.maximum(np.asarray(q),np.asarray(h)))
    RT.paste(q,(0,i*128))
ro(0,'ESTADIO RAMÓN SÁNCHEZ-PIZJUÁN',bc(116,600),(255,250,244));ro(1,'CERVECERÍA EL VOLADIZO',bc(104),(255,190,96),1);ro(2,'FORZA SEVILLA CAMPEÓN',bc(116),(255,255,255));ro(3,'BUFANDAS · BANDERAS · PIPAS',bc(100),(255,236,190),1)
ro(4,'Casta y coraje',jq(120),(250,246,238));ro(5,'BIENVENIDOS AL RAMÓN SÁNCHEZ-PIZJUÁN',bc(116),(255,255,255));ro(6,'C/ LUIS ARENAS LADISLAO',bc(104),(235,240,255));ro(7,'GOL NORTE    ·    GRADA BAJA    ·    PUERTA 23',bc(84),(255,255,255))
RT.save('tx/rotulos.webp',quality=92,method=6)
# plátano de sombra
L=Image.new('RGBA',(512,512));d=ImageDraw.Draw(L)
for i in range(330):
    x,y=R.normal(256,98),R.normal(256,98)
    if math.hypot(x-256,y-256)>222: continue
    a=R.rand()*6.3;l=R.uniform(17,30);g=R.rand();c=[(92,96,30),(70,84,28),(122,98,36),(120,70,28),(54,72,24)][R.randint(5)];c=tuple(int(q*(.6+.6*g)) for q in c)+(255,);p=[]
    for k in range(10): an=a+(k/9-.5)*4.4;rr=l*(1 if k%2==0 else .55);p.append((x+rr*math.cos(an),y+rr*math.sin(an)))
    d.polygon(p+[(x-l*.35*math.cos(a),y-l*.35*math.sin(a))],fill=c)
L.save('tx/platano.webp',quality=86,method=6)
# dorsales
D=Image.new('L',(1024,128));g=ImageDraw.Draw(D)
for i,t in enumerate(('16','10','7','3','9','8','1890','')): g.text((64+128*i,66),t,font=bc(112 if len(t)<3 else 62),fill=255,anchor='mm')
P=Image.new('L',(256,128));ImageDraw.Draw(P).text((128,64),'POLICÍA',font=bc(78),fill=255,anchor='mm');D2=Image.new('L',(1024,256));D2.paste(D,(0,0));D2.paste(P.resize((256,128)),(0,128));D2.convert('RGB').save('tx/dorsal.webp',quality=86)
