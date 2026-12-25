import numpy as np,cv2,math,os
from rect import rec
from PIL import Image,ImageDraw,ImageFont
rng=np.random.RandomState(4)
K=68;U0,U1=-39.5,20.5;V0,V1=4.0,17.35
def sharp(a,s=1.2,k=.6): a=a.astype('f4');return np.clip(a+(a-cv2.GaussianBlur(a,(0,0),s))*k,0,255)
W=int((U1-U0)*K);H=int((V1-V0)*K)
A=rec(-8.0,20.5,V0,V1,K).astype('f4');cx=lambda u:int((u+8.0)*K)
P0,L0=cx(15.25),cx(13.75)
for y in range(A.shape[0]):   # donde la foto se acaba, se sigue la misma lama en espejo
    r=A[y];n=r.sum(1)<6;b=np.where(n[P0:])[0]
    if len(b) and not n[L0:P0].any():
        i=np.arange(P0,A.shape[1]);j=(i-P0)%(2*(P0-L0));j=np.where(j<P0-L0,P0-1-j,L0+(j-(P0-L0)));s=r[j]
        f=np.clip((i-P0-(b[0]-40))/40,0,1)[:,None];r[P0:]=np.where(n[P0:,None],s,r[P0:]*(1-f)+s*f)
# --- tapa los medallones de la foto (irán en 3D) con chapa de la misma altura
def tapa(u0,u1,v0,v1,src):
    y0,y1=int((V1-v1)*K),int((V1-v0)*K);a,b=cx(u0),cx(u1);n=b-a;s=A[y0:y1,cx(src):cx(src)+n].copy();d=A[y0:y1,a:b]
    # iguala tono por filas
    s*=np.clip((A[y0:y1,max(a-30,0):a-4].mean((0,1))+A[y0:y1,b+4:b+30].mean((0,1)))/2/s.mean((0,1)),.8,1.25)
    m=np.ones((y1-y0,n),'f4');e=12;m[:,:e]=np.linspace(0,1,e);m[:,-e:]=np.linspace(1,0,e);A[y0:y1,a:b]=d*(1-m[...,None])+s*m[...,None]
tapa(7.7,13.6,4.4,13.4,14.2)
# tramo alto: la zona sin foto y los medallones de arriba, con chapa de la izquierda
for v0,v1 in((13.4,15.45),(15.45,V1)):
    y0,y1=int((V1-v1)*K),int((V1-v0)*K);a=cx(5.9);n=A.shape[1]-a
    fu=A[y0:y1,cx(5.6):cx(7.7)] if v0<14 else A[y0:y1,cx(1.5):cx(7.7)];t=np.concatenate([fu,fu[:,::-1]],1);t=np.tile(t,(1,n//t.shape[1]+2,1))[:,:n];b0=cx(7.6)-a
    m=np.zeros((y1-y0,n),'f4');m[:,b0:]=1;m[:,b0-60:b0]=np.linspace(0,1,60);A[y0:y1,a:]=A[y0:y1,a:]*(1-m[...,None])+t*m[...,None]
A[:,cx(-8):cx(-7.0)]=A[:,cx(-7.0):cx(-6.0)][:,::-1]
# cámara blanca del lado izquierdo fuera
y0,y1=int((V1-7.5)*K),int((V1-6.6)*K);A[y0:y1,cx(-8):cx(-5.35)]=A[y0:y1,cx(14):cx(14)+cx(-5.35)-cx(-8)]*(A[y0:y1,cx(-5.5)].mean(0)/A[y0:y1,cx(15)].mean(0))
# --- fachada completa: a la izquierda, chapa repetida en espejo
B=np.zeros((H,W,3),'f4');x0=int((-8.0-U0)*K);B[:,x0:x0+A.shape[1]]=A[:,:W-x0]
t=A[:,cx(13.8):cx(20.2)];t=np.concatenate([t[:,::-1],t],1);n=x0+60;q=np.tile(t,(1,n//t.shape[1]+2,1))[:,:n]
g=B[:,x0+60:x0+130].mean((0,1))/q[:,-100:].mean((0,1));q=q*np.clip(g,.8,1.2);m=np.ones(n,'f4');m[-60:]=np.linspace(1,0,60);B[:,:n]=B[:,:n]*(1-m[None,:,None])+q*m[None,:,None]
# variación suave para que la repetición no cante
lo=cv2.resize(rng.randn(5,24).astype('f4'),(W,H),interpolation=cv2.INTER_CUBIC);B*=(1+.03*lo)[...,None]
B=sharp(B,1.0,.5);out=cv2.resize(B,(4096,912),interpolation=cv2.INTER_AREA);cv2.imwrite('fachada.png',out.clip(0,255));cv2.imwrite('fach_v.jpg',cv2.resize(out,(2400,534)))

# ================= atlas de bajos (2048): celdas de un módulo de 4,3 x 4 m
FB='/tmp/ff/node_modules/@fontsource/';import glob
def fu(p,z): return ImageFont.truetype(p,z)
jo=lambda z,w=500:fu(f'/tmp/p3d/tx/jost-latin-{w}-normal.ttf',z);bc=lambda z,w=700:fu(f'/tmp/p3d/tx/barlow-condensed-latin-{w}-normal.ttf',z)
S=512;KU,KV=S/4.3,S/4.0;yv=lambda v:int(S-v*KV);xu=lambda u:int(u*KU)
def cel_(u0):
    a=rec(u0,u0+4.3,0,4.0,238);a=cv2.resize(a,(S,S),interpolation=cv2.INTER_AREA).astype('f4');return sharp(a,1.5,.9)
muro=cel_(17.3);mu=muro[:, xu(.75):xu(2.7)];mu=np.concatenate([mu,mu[:,::-1]],1);muro=np.tile(mu,(1,3,1))[:,:S].copy();r0=muro[yv(3.8):yv(1.2)];muro[yv(1.2):]=r0[::-1][:S-yv(1.2)]
gr=lambda h,w,k=3.:cv2.GaussianBlur(rng.randn(h,w).astype('f4'),(0,0),.7)[...,None]*k
def banda(c,v0,v1,tono):   # cartel liso donde va el texto
    a,b=yv(v1),yv(v0);lo=cv2.resize(rng.randn(3,7).astype('f4'),(S,b-a),interpolation=cv2.INTER_CUBIC)[...,None];c[a:b]=np.array(tono,'f4')*(1+.03*lo)+gr(b-a,S)
P24=cel_(8.6);SA=cel_(12.9);PK=cel_(0)
for c in(P24,):
    y=yv(.78);n=xu(11.15-8.6);s=c[y:,xu(11.52-8.6):xu(12.3-8.6)];s=np.concatenate([s[:,::-1],s],1);c[y:,:n]=np.tile(s,(1,4,1))[:,-n:]
SA[yv(.78):,xu(1.85):]=np.tile(np.concatenate([SA[yv(.78):,xu(.35):xu(1.75)][:,::-1],SA[yv(.78):,xu(.35):xu(1.75)]],1),(1,2,1))[:,:S-xu(1.85)]
a=PK[yv(1.75):yv(.75)];n=S-yv(.8);PK[yv(.8):]=np.concatenate([a,a[::-1]])[:n]
tb=P24[yv(2.5):yv(2.2),xu(3.0):xu(3.6)].reshape(-1,3);TO=np.array([30.,28.,88.]);print('tono cartel',TO)
BL=(232,228,224)
def pon(c,f):
    im=Image.fromarray(cv2.cvtColor(c.clip(0,255).astype('u1'),cv2.COLOR_BGR2RGB));f(ImageDraw.Draw(im));return cv2.cvtColor(np.asarray(im),cv2.COLOR_RGB2BGR).astype('f4')
def puerta(n):
    c=P24.copy();banda(c,1.98,2.78,TO)
    def f(d): d.text((xu(2.52),yv(2.47)),f'PUERTA {n}',font=jo(47,600),fill=BL,anchor='rm');d.text((xu(2.5),yv(2.20)),'grada baja',font=jo(20,600),fill=BL,anchor='rm');d.line([xu(2.68),yv(2.66),xu(2.68),yv(2.12)],fill=(196,170,166),width=2);d.text((xu(2.82),yv(2.46)),f'GATE {n}',font=jo(27,400),fill=(214,196,192),anchor='lm');d.text((xu(2.82),yv(2.24)),'lower tier',font=jo(23,400),fill=(214,196,192),anchor='lm')
    return pon(c,f)
def salida():
    c=SA.copy();banda(c,1.98,2.78,TO);return pon(c,lambda d:(d.text((S/2,yv(2.47)),'SALIDA DE EMERGENCIA',font=jo(36,500),fill=BL,anchor='mm'),d.text((xu(3.85),yv(2.18)),'EMERGENCY EXIT',font=jo(23,400),fill=(214,196,192),anchor='rm')))
def park():
    c=PK.copy();banda(c,2.0,2.78,TO);return pon(c,lambda d:(d.text((xu(.45),yv(2.33)),'PARKING NORTE',font=jo(33,600),fill=BL,anchor='lm'),d.line([xu(2.72),yv(2.55),xu(2.72),yv(2.12)],fill=(196,170,166),width=2),d.text((xu(2.82),yv(2.33)),'NORTH CAR P.',font=jo(20,400),fill=(214,196,192),anchor='lm')))
def panel(n,izq):
    def f(d):
        d.text((S/2,yv(1.85)),n,font=bc(196,600),fill=BL,anchor='mm');ch=lambda x,s:d.line([(x,yv(2.75)),(x-s*42,yv(1.9)),(x,yv(1.05))],fill=BL,width=24,joint='curve')
        if izq: ch(xu(1.12),1);d.rectangle([xu(3.22)-5,yv(2.75),xu(3.22)+5,yv(1.05)],fill=BL)
        else: ch(xu(3.18),-1);d.rectangle([xu(1.08)-5,yv(2.75),xu(1.08)+5,yv(1.05)],fill=BL)
    c=muro.copy();q=pon(c,f);m=np.clip(np.abs(q-c).sum(2,keepdims=True)/200,0,1);return c+(q-c)*(.93+.07*0)*1+gr(S,S,2)*m
AT=np.zeros((2048,2048,3),'f4')
for k,c in enumerate((puerta(22),puerta(23),puerta(24),salida(),panel('23',1),panel('24',0),park(),muro)): AT[k//4*S:(k//4+1)*S,k%4*S:(k%4+1)*S]=c
# medallones, de la foto frontal
im=cv2.imread('/mnt/user-data/uploads/1d342e86-image.jpg');M=[(1035,333),(1166,330),(1018,407),(1153,405),(998,487),(1138,488),(979,577),(1124,573),(1106,668),(2009,318),(2144,318),(2023,398),(2164,396),(2038,478),(2184,475),(2053,565),(2206,565)]
for k,(x,y) in enumerate(M):
    X,Y=int((x-837)*1.717),int((y-4)*1.717);q=im[Y-90:Y+90,X-90:X+90];h=cv2.cvtColor(q,cv2.COLOR_BGR2HSV);m=((h[...,1]>150)&((h[...,0]<9)|(h[...,0]>171))&(h[...,2]>70)).astype('u1')*255;m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),'u1'));cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);c=max(cs,key=cv2.contourArea);(ex,ey),(d0,d1),an=cv2.fitEllipse(c)
    if k<2: d0,d1,an=104,140,64;ex-=6*(k==0)
    # círculo -> elipse sin girar el dibujo: A = R S R^T
    t=math.radians(an);R=np.array([[math.cos(t),-math.sin(t)],[math.sin(t),math.cos(t)]]);Q=R@np.diag([d0/2,d1/2])@R.T/122
    g=(np.stack(np.meshgrid(np.arange(256)-127.5,np.arange(256)-127.5),-1)@Q.T);c=cv2.remap(q,(g[...,0]+ex).astype('f4'),(g[...,1]+ey).astype('f4'),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype('f4')
    # tono del disco como en la otra foto
    c=sharp(c,1.5,.8);l=c.mean(2,keepdims=True);w=np.clip((c[...,1:2]-70)/110,0,1);rr0=np.hypot(*np.meshgrid(np.arange(256)-127.5,np.arange(256)-127.5));nb,lb,st,_=cv2.connectedComponentsWithStats((w[...,0]>.18).astype('u1'));bad=[q for q in range(1,nb) if (rr0[lb==q]>107).any() or st[q,4]<9];b2=cv2.dilate(np.isin(lb,bad).astype('u1'),np.ones((5,5),'u1'));w=w*(1-b2[...,None]);l=l*(1-b2[...,None])+l.mean()*b2[...,None];c=np.where(b2[...,None]>0,np.array([40.,40,95]),c);c=(np.array([62,48,158])*(.72+.28*np.clip(c[...,2:]/140,0,1.2)))*(1-w)+np.array([222,226,234])*w;rr=np.hypot(*np.meshgrid(np.arange(256)-127.5,np.arange(256)-127.5))[...,None];mm=np.clip((rr-106)/5,0,1);c=c*(1-mm)+np.array([58,44,150.])*mm;AT[1024+k//8*256:1280+k//8*256,k%8*256:k%8*256+256]=c;print(k,round(d0),round(d1),round(an),end=' | ')
cv2.imwrite('mosaico.png',AT.clip(0,255).astype('u1'));cv2.imwrite('mos_v.jpg',cv2.resize(AT[:1792],(1600,1400)))
