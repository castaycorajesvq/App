# materiales fotografiados → texturas del juego (color .webp + normal/rugosidad _n.webp)
import cv2,numpy as np,glob
S='/tmp/n4/src/';O='/tmp/p4/tx/'
def lee(d,k): f=[x for x in glob.glob(S+d+'/*') if k in x];return cv2.imread(f[0])
def lin(a): return (a/255.)**2.2
def srgb(a): return (np.clip(a,0,1)**(1/2.2)*255+.5).astype('u1')
def guarda(n,c,nm,ro,T=1024,q=86,fz=1.0,rk=(0,1)):
    cv2.imwrite(O+n+'.webp',cv2.resize(c,(T,T),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,q]);n2=nm.astype('f4')/255*2-1;n2[...,:]=n2;n2[...,1]*=fz;n2[...,2]*=fz
    r=ro[...,0].astype('f4')/255*(rk[1]-rk[0])+rk[0];o=np.dstack([r,(n2[...,1]*.5+.5),(n2[...,2]*.5+.5)]);cv2.imwrite(O+n+'_n.webp',cv2.resize((np.clip(o,0,1)*255).astype('u1'),(T//2 if n not in('acera','asfalto') else T,)*2,interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,86])
def media(c,obj,sat=1.0,con=1.0): # lleva el color medio (lineal) a un objetivo sin tocar el dibujo
    l=lin(c.astype('f4'));m=l.reshape(-1,3).mean(0);l=l/m*np.array(obj[::-1]) if obj else l;g=l.mean(2,keepdims=True);l=g+(l-g)*sat;m=l.mean((0,1));l=m*(np.maximum(l/np.maximum(m,1e-6),0)**con);return srgb(l)
def cg(d): return lee(d,'Color'),lee(d,'NormalGL'),lee(d,'Roughness')
def ph(d): return lee(d,'_diff_'),lee(d,'nor_gl'),lee(d,'_rough_')
c,n,r=cg('Bricks101');guarda('ladrillo',media(c,(.285,.115,.070),.92,.9),n,r,1024,88)
c,n,r=cg('Bricks105');guarda('crema',media(c,(.40,.27,.15),.95,.95),n,r,1024,86)
c,n,r=cg('PaintedPlaster017');guarda('revoco',media(c,(.60,.585,.56),1,1.3),n,r,512,86,1.0)
c,n,r=cg('Asphalt026B');guarda('asfalto',media(c,(.070,.070,.073),.7,.85),n,r,1024,88)
c,n,r=ph('floor_pavement');guarda('acera',media(c,(.235,.215,.19),.8,.9),n,r,1024,88)
c,n,r=ph('dirt_floor');guarda('albero',media(c,(.33,.215,.115),.9,1.0),n,r,1024,84)
c,n,r=cg('Concrete034');guarda('hormigon',media(c,(.36,.35,.33),1,1.35),n,r,1024,84)
# losa gris de la explanada: piezas de 60×40 a rompejunta sobre hormigón fotografiado, cada una con su tono
T=2048;m=4.8;c,n,r=cg('Concrete034');c2,n2,r2=[lee('grey_plaster_03',k) for k in('_diff_','nor_gl','_rough_')];c=cv2.resize(c,(T,T));n=cv2.resize(n,(T,T));r=cv2.resize(r,(T,T));g=lin(cv2.cvtColor(cv2.resize(c2,(T,T)),cv2.COLOR_BGR2GRAY).astype('f4'));g/=g.mean();b=lin(cv2.cvtColor(c,cv2.COLOR_BGR2GRAY).astype('f4'));b/=b.mean();rs=np.random.RandomState(4)
L=np.zeros((T,T,3),'f4');H=np.ones((T,T),'f4');pw,phh=T/8,T/12
for j in range(12):
    for i in range(-1,9):
        x0=int(round((i+(j%2)*.5)*pw));x1=int(round((i+1+(j%2)*.5)*pw));y0=int(round(j*phh));y1=int(round((j+1)*phh));t=rs.normal(1,.075);w=rs.normal(0,.02);xs=np.arange(x0,x1)%T;ys=np.arange(y0,y1);dx,dy=rs.randint(0,T,2)
        if i==8 or(i==-1 and not j%2): continue
        i0=(i%8,j);rr=np.random.RandomState(i0[0]*31+j*7);t=rr.normal(1,.07);w=rr.normal(0,.013);dx,dy=rr.randint(0,T,2)
        q=b[np.ix_((ys+dy)%T,(xs+dx)%T)]**.55*g[np.ix_((ys+dx)%T,(xs+dy)%T)]**.5*t;L[np.ix_(ys,xs)]=q[...,None]*np.array([1-w*1.6,1,1+w*1.4]);X,Y=np.meshgrid(np.arange(x1-x0),np.arange(y1-y0));e=np.minimum(np.minimum(X,x1-x0-1-X),np.minimum(Y,y1-y0-1-Y));H[np.ix_(ys,xs)]=np.clip(e/5.5,0,1)
man=cv2.GaussianBlur(np.random.RandomState(9).rand(T//64,T//64).astype('f4'),(0,0),1.2,borderType=cv2.BORDER_REPLICATE);man=cv2.resize(man,(T,T),interpolation=cv2.INTER_CUBIC);man=(man-man.mean())/man.std()
L*=(.42+.58*H)[...,None]*(1+.055*man)[...,None];L=L/L.mean()*.235;L*=np.array([.98,1,1.015])
hh=cv2.GaussianBlur(H,(0,0),1.6);gx=np.gradient(hh,axis=1)*3.2;gy=np.gradient(hh,axis=0)*3.2;N=n.astype('f4');N[...,2]-=gx*127;N[...,1]+=gy*127
guarda('losa',srgb(L),np.clip(N,0,255).astype('u1'),r,1536,88)
for e,d in(('corteza_pl','Bark009'),): c,n,r=cg(d);cv2.imwrite(O+e+'.webp',cv2.resize(media(c,(.17,.155,.112),.85,1.7),(512,512),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,86])
c=cv2.imread(S+'jacaranda_tree/textures/jacaranda_tree_branches_diff_1k.jpg');cv2.imwrite(O+'corteza_ja.webp',cv2.resize(media(c,(.10,.080,.060),.6,.9),(512,512),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,84])
# ruido viejo para charcos y manchas
import shutil,os
if not os.path.exists(O+'ruido.webp'): cv2.imwrite(O+'ruido.webp',cv2.resize(cv2.imread('/tmp/p4/_hormigon.png')[6:-6,6:-6],(512,512)),[cv2.IMWRITE_WEBP_QUALITY,88])
h=cv2.imread('/tmp/p5/hojas2.png',-1);cv2.imwrite(O+'hojas.webp',h,[cv2.IMWRITE_WEBP_QUALITY,88])
T=[cv2.resize(cv2.imread(O+x+'.webp'),(400,400),interpolation=cv2.INTER_AREA) for x in('ladrillo','crema','revoco','asfalto','acera','albero','hormigon','losa','corteza_pl','corteza_ja')];cv2.imwrite('/tmp/p5/vt.jpg',np.vstack([np.hstack(T[:5]),np.hstack(T[5:])]))
