import numpy as np, cv2, math, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
R=np.random.RandomState(7);random.seed(7)
def ruido(n,o=5,b=4,s=0,h=None):
    h=h or n;a=np.zeros((h,n),np.float32);am=1;r=np.random.RandomState(s);t=0
    for i in range(o):
        k=b*2**i;g=r.rand(max(1,k*h//n),k).astype(np.float32);g=np.pad(g,3,mode='wrap');q=cv2.resize(g,None,fx=n/k,fy=n/k,interpolation=cv2.INTER_CUBIC);e=int(3*n/k);a+=am*q[e:e+h,e:e+n];t+=am;am*=.55
    return a/t
def guarda(n,rgb,H,ro,f=2.,q=84):
    gx=(np.roll(H,-1,1)-np.roll(H,1,1))*f;gy=(np.roll(H,-1,0)-np.roll(H,1,0))*f;l=np.sqrt(gx*gx+gy*gy+1)
    nr=np.stack([-gx/l*.5+.5,gy/l*.5+.5,np.clip(ro,0,1)],2);Image.fromarray((np.clip(rgb,0,1)*255).astype('u1')).save(f'tx/{n}.webp',quality=q,method=6);Image.fromarray((np.clip(nr,0,1)*255).astype('u1')).save(f'tx/{n}_n.webp',quality=q,method=6)
c3=lambda *c:np.array(c,np.float32)
mix=lambda a,b,k:a+(b-a)*k[...,None]
# ladrillo visto: 2 m x 2 m
N=1024;yy,xx=np.mgrid[0:N,0:N];fil=32;h=N//fil;row=yy//h;w=N//8;x2=(xx+(row%2)*w//2)%N;col=x2//w;u=x2%w;v=yy%h
j=np.minimum(np.minimum(u,w-1-u),np.minimum(v,h-1-v)).astype(np.float32);jm=np.clip((j-2)/2.5,0,1);id_=R.rand(fil,8)[row,col];id2=R.rand(fil,8)[row,col];n=ruido(N,6,8,1);n2=ruido(N,4,3,2)
b=mix(np.ones((N,N,3))*c3(.42,.19,.12),np.ones((N,N,3))*c3(.60,.31,.19),id_)*(0.72+.5*n[...,None]);b=np.where((id2>.9)[...,None],b*.62,b);b=mix(np.ones((N,N,3))*c3(.46,.42,.38)*(.7+.5*n[...,None]),b,jm)*(.75+.4*n2[...,None])
guarda('ladrillo',b,jm*.9+n*.35,.88-.1*jm,1.6)
# revoco
n=ruido(512,7,6,3);n2=ruido(512,4,2,4);b=np.ones((512,512,3))*(.62+.34*n[...,None]*.6+.22*(n2[...,None]-.5));guarda('revoco',b,n*1.2+R.rand(512,512)*.12,np.full((512,512),.92),1.4)
# acera: loseta de botones y lisa, 1.6 m
N=1024;t=N//8;yy,xx=np.mgrid[0:N,0:N];u=xx%t;v=yy%t;j=np.minimum(np.minimum(u,t-1-u),np.minimum(v,t-1-v)).astype(np.float32);jm=np.clip((j-1.5)/2,0,1);idt=R.rand(8,8)[yy//t,xx//t];q=t//4;d=np.hypot((u%q)-q/2,(v%q)-q/2);bt=np.clip((q*.36-d)/2.5,0,1)
n=ruido(N,6,6,5);n2=ruido(N,4,2,6);b=(np.ones((N,N,3))*c3(.40,.385,.36))*(.62+.5*n[...,None])*(.82+.3*idt[...,None]);b=mix(b*.45,b,jm);b*=(.7+.5*n2[...,None])
ch=np.zeros((N,N),np.float32)
for _ in range(60): cv2.circle(ch,(R.randint(N),R.randint(N)),R.randint(4,12),R.uniform(.3,.8),-1)
ch=cv2.GaussianBlur(ch,(0,0),1.2);b=mix(b,b*.35,ch);guarda('acera',b,jm*.8+bt*.55+n*.2,.62+.25*n-.25*(1-jm),1.7)
# asfalto 3 m
N=1024;g=R.rand(N,N).astype(np.float32);g=cv2.GaussianBlur(g,(0,0),1.3);g=(g-g.min())/(g.max()-g.min());n=ruido(N,5,3,8);b=np.ones((N,N,3))*c3(.105,.105,.11)*(.6+.9*g[...,None])*(.7+.6*n[...,None])
gr=np.zeros((N,N),np.float32)
for _ in range(7):
    p=R.rand(2)*N;a=R.rand()*6
    for k in range(120): p2=p+np.array([math.cos(a),math.sin(a)])*9;cv2.line(gr,tuple(int(q) for q in p),tuple(int(q) for q in p2),1,2);p=p2;a+=R.uniform(-.5,.5)
gr=cv2.GaussianBlur(gr,(0,0),1);b=mix(b,b*.3,gr);guarda('asfalto',b,g*.8-gr*.5,.55+.4*n,1.8)
# hormigón
N=1024;n=ruido(N,7,5,9);n2=ruido(N,4,2,10);b=np.ones((N,N,3))*c3(.47,.455,.43)*(.68+.42*n[...,None])*(.8+.36*n2[...,None]);H=n*.7
for k in range(0,N,256): b[k:k+3]*=.5;b[:,k:k+3]*=.62;H[k:k+3]-=.5
po=np.zeros((N,N),np.float32)
for _ in range(420): cv2.circle(po,(R.randint(N),R.randint(N)),R.randint(1,4),1,-1)
b=mix(b,b*.45,po);ch=ruido(N,5,16,11,)*np.linspace(0,1,N)[:,None]**.5
guarda('hormigon',b*(1-.35*np.clip(ch-.45,0,1)[...,None]*2),H-po*.6,.75+.2*n,1.6)
# césped (franjas aparte en el sombreador)
g=R.rand(512,512).astype(np.float32);k=np.zeros((15,15),np.float32);k[:,7]=1/15;g=cv2.filter2D(g,-1,k,borderType=cv2.BORDER_REFLECT);g=(g-g.min())/(g.max()-g.min());n=ruido(512,4,4,12);b=np.ones((512,512,3))*c3(.13,.30,.055)*(.45+1.*g[...,None])*(.8+.4*n[...,None]);guarda('cesped',b,g,np.full((512,512),.8),1.5)
# metal/pintura neutra
n=ruido(256,6,5,13);guarda('liso',np.ones((256,256,3))*(.9+.2*(n[...,None]-.5)),n*.25,.42+.25*n,1)
# --- atlas de ventanas 4x4 (cada una 256x320) con emisión en alfa aparte
FB='/tmp/ff/node_modules/@fontsource/';
import glob,subprocess,os
def fuente(p,z):
    o='/tmp/p3d/tx/'+os.path.basename(p).replace('woff2','ttf')
    if not os.path.exists(o):
        from fontTools.ttLib import TTFont;f=TTFont(p);f.flavor=None;f.save(o)
    return ImageFont.truetype(o,z)
bc=lambda z,w=700:fuente(FB+f'barlow-condensed/files/barlow-condensed-latin-{w}-normal.woff2',z);ba=lambda z,w=600:fuente(FB+f'barlow/files/barlow-latin-{w}-normal.woff2',z);jq=lambda z:fuente('/home/claude/app/carne/jacquard24.woff2',z)
WW,HH=256,256;AL=np.zeros((4*HH,4*WW,3),np.float32);EM=np.zeros_like(AL)
cal=[(1,.62,.30),(1,.72,.45),(1,.55,.24),(.75,.85,1),(1,.80,.58)]
for i in range(16):
    a=np.zeros((HH,WW,3),np.float32)+c3(.03,.035,.045);e=np.zeros((HH,WW,3),np.float32);y,x=np.mgrid[0:HH,0:WW]/HH
    luzon=i%4!=0 and i not in(5,10,15);c=c3(*cal[i%5])
    if luzon:
        cx,cy=R.uniform(.3,.7),R.uniform(.08,.35);l=np.exp(-((x-cx)**2+(y-cy)**2)*5)[...,None]*1.0+.16;e=l*c;a+=l*c*.1
        # muebles
        m=Image.new('L',(WW,HH),0);d=ImageDraw.Draw(m)
        for _ in range(3): q=R.randint(0,220);t=R.randint(120,215);d.rectangle([q,t,q+R.randint(20,90),256],fill=200)
        d.rectangle([R.randint(20,160),60,R.randint(170,235),105],fill=110);m=np.asarray(m.filter(ImageFilter.GaussianBlur(2)))/255;e*=1-.8*m[...,None]
        if i%3!=1:   # visillos
            f=(.55+.45*np.sin(x*70+3*np.sin(x*9+i)))[...,None];ab=(np.abs(x-.5)>R.uniform(.12,.34))[...,None];e=np.where(ab,(e*.35+c*.20)*f,e);a=np.where(ab,.35*f*np.ones(3),a)
        if i in(6,13):  # silueta asomada
            m=Image.new('L',(WW,HH),0);d=ImageDraw.Draw(m);q=R.randint(80,170);d.ellipse([q-17,92,q+17,134],fill=255);d.rounded_rectangle([q-42,132,q+42,270],24,fill=255);m=np.asarray(m.filter(ImageFilter.GaussianBlur(1.5)))/255;e*=1-.95*m[...,None]
    ps=[.95,.12,.0,.45,.7,1.,.2,.55,.3,.0,.85,.38,.6,.15,.5,1.][i]   # persiana bajada
    lim=int(ps*HH);sl=(np.arange(HH)%9);per=np.where(sl<7,.62-.03*sl,.10)[:,None,None]*c3(.93,.90,.82);M=(np.arange(HH)<lim)[:,None,None];a=np.where(M,per*np.ones((1,WW,1)),a);e=np.where(M,(sl>=7)[:,None,None]*e*.55,e)
    # marco
    fr=np.zeros((HH,WW),bool);fr[:7]=fr[-9:]=True;fr[:,:7]=fr[:,-7:]=True;fr[lim:,WW//2-5:WW//2+5]=True;a[fr]=c3(.62,.62,.60);e[fr]=0
    r,cq=divmod(i,4);AL[r*HH:(r+1)*HH,cq*WW:(cq+1)*WW]=a;EM[r*HH:(r+1)*HH,cq*WW:(cq+1)*WW]=e
sv=lambda n,a,q=86:Image.fromarray((np.clip(a,0,1)*255).astype('u1')).save(f'tx/{n}.webp',quality=q,method=6)
sv('ventanas',AL);sv('ventanas_e',np.sqrt(np.clip(EM,0,1)))
# --- atlas de bajos comerciales: 4 columnas x 2 filas, 512x512
S=512;AL=Image.new('RGB',(S*4,S*2),(20,20,22));EM=Image.new('RGB',(S*4,S*2))
def bajo(i,f):
    a=Image.new('RGB',(S,S),(24,24,27));e=Image.new('RGB',(S,S));f(ImageDraw.Draw(a),ImageDraw.Draw(e),a,e);q=(i%4*S,i//4*S);AL.paste(a,q);EM.paste(e,q)
def cierre(col,graf):
    def f(d,g,a,e):
        for y in range(70,S,13): d.rectangle([14,y,S-14,y+9],fill=tuple(int(c*(1-.05*(y//13%3))) for c in col));d.line([14,y+10,S-14,y+10],fill=(18,18,18),width=3)
        d.rectangle([0,0,S,66],fill=(58,55,52))
        if graf: d.text((S/2,300),graf,font=jq(150),fill=(196,28,38),anchor='mm',stroke_width=5,stroke_fill=(235,232,226))
    return f
def tienda(tit,c1,ca,obj):
    def f(d,g,a,e):
        d.rectangle([0,0,S,86],fill=c1);g.rectangle([10,8,S-10,78],fill=tuple(int(v*.55) for v in c1));d.text((S/2,42),tit,font=bc(56),fill=(250,248,240),anchor='mm');g.text((S/2,42),tit,font=bc(56),fill=(255,246,230),anchor='mm')
        for y in range(100,S-30):
            k=1-.55*(y-100)/400;g.line([20,y,S-20,y],fill=tuple(int(v*k*.7) for v in ca))
        for _ in range(26):
            x=random.randint(30,460);y=random.choice([210,300,400]);w=random.randint(14,44);h=random.randint(24,74);c=random.choice(obj);k=random.uniform(.3,.9);g.rectangle([x,y-h,x+w,y],fill=tuple(int(v*k) for v in c));d.rectangle([x,y-h,x+w,y],fill=c)
        for y in(210,300,400): g.rectangle([20,y,S-20,y+7],fill=(70,52,36))
        for x in(0,168,340,S-14): d.rectangle([x,86,x+14,S],fill=(70,70,72));g.rectangle([x,86,x+14,S],fill=(0,0,0))
        g.rectangle([0,S-34,S,S],fill=0);d.rectangle([0,S-34,S,S],fill=(66,60,56))
    return f
bajo(0,cierre((112,112,116),None));bajo(1,cierre((96,40,40),'SFC'));bajo(2,tienda('ULTRAMARINOS PACO',(116,30,26),(255,214,160),[(200,40,30),(230,190,60),(240,235,220),(70,110,160)]));bajo(3,tienda('PELUQUERÍA LOLI',(60,24,70),(235,235,255),[(230,120,160),(250,250,250),(50,50,60)]))
bajo(4,cierre((128,120,104),'1890'));bajo(5,tienda('LOTERÍA · QUINIELAS',(28,52,120),(255,240,210),[(240,210,60),(220,50,40),(250,250,250)]))
def portal(d,g,a,e):
    d.rectangle([0,0,S,S],fill=(116,96,82));d.rectangle([120,70,392,S],fill=(60,42,26));
    for x in range(140,380,34):
        for y in range(76,S): g.line([x,y,x+24,y],fill=tuple(int(v*(.55-.35*(y-76)/436)) for v in(255,206,140)))
    d.text((S/2,40),'14',font=bc(48),fill=(230,220,200),anchor='mm');d.rectangle([420,220,462,330],fill=(170,170,172))
bajo(6,portal);bajo(7,tienda('COPISTERÍA NERVIÓN',(24,24,28),(225,240,255),[(240,240,240),(200,60,50),(60,60,70)]))
AL.save('tx/bajos.webp',quality=88,method=6);sv('bajos_e',np.sqrt(np.asarray(EM)/255.),88)
# --- rótulos (letra blanca/color sobre negro = emisión) 2048x1024, 8 filas de 128
RT=Image.new('RGB',(2048,1024));d=ImageDraw.Draw(RT)
def ro(i,t,f,c,halo=None):
    q=Image.new('RGB',(2048,128));g=ImageDraw.Draw(q);g.text((1024,64),t,font=f,fill=c,anchor='mm')
    if halo: h=q.filter(ImageFilter.GaussianBlur(9));q=Image.fromarray(np.maximum(np.asarray(q),(np.asarray(h)*1.0).clip(0,255).astype('u1')))
    RT.paste(q,(0,i*128))
ro(0,'RAMÓN SÁNCHEZ-PIZJUÁN',bc(120),(255,250,244));ro(1,'CERVECERÍA EL VOLADIZO',bc(104),(255,190,96),1);[d.text((256+512*k,320),f'PUERTA {7+k}',font=bc(100),fill=(255,255,255),anchor='mm') for k in range(4)];ro(3,'BUFANDAS · BANDERAS · PIPAS',bc(100),(255,236,190),1)
ro(4,'Casta y coraje',jq(120),(250,246,238));ro(5,'GOL NORTE      ·      PREFERENCIA',bc(92),(255,255,255));ro(6,'ENTRADA',bc(110),(90,255,120),1);ro(7,'SERVICIOS    ·    GRADA ALTA    ·    SECTOR 14',bc(84),(255,255,255))
RT.save('tx/rotulos.webp',quality=92,method=6)
# --- mosaico propio: rayos, balón, Giralda y siete estrellas
W,H=2048,1024;im=Image.new('RGB',(W,H),(150,18,26));d=ImageDraw.Draw(im);cx,cy=W/2,H*.62
for i in range(40):
    a0,a1=i/40*2*math.pi,(i+1)/40*2*math.pi;d.polygon([(cx,cy),(cx+3000*math.cos(a0),cy+3000*math.sin(a0)),(cx+3000*math.cos(a1),cy+3000*math.sin(a1))],fill=[(172,20,30),(232,224,208),(128,10,20),(212,70,50)][i%4])
for r,c in((420,(214,160,60)),(396,(110,10,18)),(372,(238,232,218))): d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=c)
def pent(x,y,r,a,c): d.polygon([(x+r*math.cos(a+k*2*math.pi/5),y+r*math.sin(a+k*2*math.pi/5)) for k in range(5)],fill=c)
pent(cx,cy,112,-math.pi/2,(40,22,24))
for k in range(5):
    a=-math.pi/2+k*2*math.pi/5;pent(cx+300*math.cos(a+.628),cy+300*math.sin(a+.628),84,a+.628+math.pi,(40,22,24));d.line([(cx+112*math.cos(a),cy+112*math.sin(a)),(cx+230*math.cos(a),cy+230*math.sin(a))],fill=(40,22,24),width=12)
for sx in(-1,1):
    gx=cx+sx*700;c=(236,214,160);o=(150,92,40)
    for w,y0,y1 in((180,430,1024),(200,410,430),(150,270,410),(168,256,270),(104,150,256),(116,138,150),(56,70,138)): d.rectangle([gx-w/2,y0,gx+w/2,y1],fill=c if y1-y0>25 else (206,150,50),outline=o,width=4)
    for y in range(470,1000,120): d.rounded_rectangle([gx-26,y,gx+26,y+78],24,fill=(96,40,30))
    for x in(-46,0,46): d.rounded_rectangle([gx+x-14,300,gx+x+14,404],14,fill=(96,40,30))
    d.line([gx,20,gx,74],fill=(206,150,50),width=10)
for k in range(7):
    x=cx+(k-3)*150;y=96+abs(k-3)*18;d.polygon([(x+(46 if q%2==0 else 19)*math.cos(-math.pi/2+q*math.pi/5),y+(46 if q%2==0 else 19)*math.sin(-math.pi/2+q*math.pi/5)) for q in range(10)],fill=(240,190,70),outline=(90,20,20))
a=np.asarray(im).astype(np.float32)/255;t=10;gh,gw=H//t,W//t;b=cv2.resize(a,(gw,gh),interpolation=cv2.INTER_AREA);b=b*(.80+.42*R.rand(gh,gw,1))+R.rand(gh,gw,3)*.05;b=cv2.resize(b,(gw*t,gh*t),interpolation=cv2.INTER_NEAREST);yy,xx=np.mgrid[0:gh*t,0:gw*t];j=((xx%t)<1)|((yy%t)<1);b[j]*=.35;b=cv2.resize(b,(W,H));sv('mosaico',b,88)
# --- hojas de naranjo (alfa)
L=Image.new('RGBA',(512,512));d=ImageDraw.Draw(L)
for i in range(520):
    x,y=R.normal(256,95),R.normal(256,95)
    if math.hypot(x-256,y-256)>225: continue
    a=R.rand()*6.3;l=R.uniform(20,34);w=l*.36;g=R.uniform(.35,1);c=(int(38*g+10),int(74*g+14),int(24*g+6),255);p=[]
    for k in range(12):
        t=k/11*2*math.pi;q=(l*math.cos(t),w*math.sin(t)*(1-.25*math.cos(t)));p.append((x+q[0]*math.cos(a)-q[1]*math.sin(a),y+q[0]*math.sin(a)+q[1]*math.cos(a)))
    d.polygon(p,fill=c);d.line([p[0],p[6]],fill=(70,104,44,255),width=1)
for i in range(9): x,y=R.normal(256,90,2);d.ellipse([x-13,y-13,x+13,y+13],fill=(222,112,18,255));d.ellipse([x-6,y-9,x+1,y-2],fill=(250,170,80,255))
L.save('tx/naranjo.webp',quality=86,method=6)
print({f:os.path.getsize('tx/'+f) for f in sorted(os.listdir('tx')) if f.endswith('webp')})
