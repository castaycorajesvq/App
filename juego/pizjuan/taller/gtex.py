import cv2,numpy as np,glob,os
from PIL import Image
TI=['Male_Adult_01','Male_Adult_06','Male_Adult_09','Male_Adult_10','Male_Adult_11','Male_Adult_14','Male_Adult_16','Male_Adult_17','Male_Adult_18','Female_Adult_01','Female_Adult_08','Female_Adult_17','Male_Child_01','Police_Male_04','Sports_Male_02']
A=cv2.imread('gente2.png');M=cv2.imread('gente2_m.png',0)
for i,T in enumerate(TI):
    b=A[i*512:i*512+512,:512];m=cv2.resize(M[i*256:i*256+256,:256],(512,512));lee=lambda f:np.asarray(Image.open(f).convert('RGB'))
    if T in('Sports_Male_02','Male_Adult_01'): m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((31,31),'u1'));h=cv2.cvtColor(b,cv2.COLOR_BGR2HSV);sk=(h[...,0]<18)&(h[...,1]>60)&(h[...,1]<150)&(h[...,2]>130);m[sk]=0;m[b.max(2)<4]=0
    M[i*256:i*256+256,:256]=cv2.resize(m,(256,256),interpolation=cv2.INTER_AREA)
    n=lee(glob.glob(f'av/{T}/*body_normal.tga')[0]);n=cv2.resize(n,(512,512),interpolation=cv2.INTER_AREA).astype('f4')/127.5-1
    w=np.clip(.80+.55*n[...,1]+.30*n[...,0]-.6*(1-n[...,2]),.35,1.25);g=cv2.cvtColor(b,cv2.COLOR_BGR2GRAY).astype('f4');bl=cv2.GaussianBlur(g,(0,0),9)+4;w*=np.clip(.75+.25*(cv2.GaussianBlur(g,(0,0),2.5)+4)/bl,.7,1.2)
    fo=b.max(2)<6;m=np.where(fo,cv2.dilate(m,np.ones((21,21),'u1')),m);M[i*256:i*256+256,:256]=cv2.resize(m,(256,256),interpolation=cv2.INTER_AREA)
    k=(m/255.)[...,None];b[:]=(b*(1-k)+np.clip(w[...,None]*190,0,255)*k).astype('u1')
    # sangra los bordes de cada isla para que no asome negro
    for x in(0,512):
        q=A[i*512:i*512+512,x:x+512];v=(q.max(2)>6).astype('u1');v=cv2.morphologyEx(v,cv2.MORPH_OPEN,np.ones((3,3),'u1'));f=q.astype('f4')*v[...,None];c=v.astype('f4')
        s=np.zeros_like(f);t=np.zeros_like(c)
        for r in(1.5,4,12,40):
            ff=cv2.GaussianBlur(f,(0,0),r);cc=cv2.GaussianBlur(c,(0,0),r);u=(t<.02)&(cc>.02);s[u]=ff[u]/cc[u][:,None];t[u]=1
        q[v==0]=s[v==0]
# pelo: menos rubios de los que trae la biblioteca
for i,k in((6,.36),(11,.50),(9,.72)):
    q=A[i*512:i*512+512,512:];h=cv2.cvtColor(q,cv2.COLOR_BGR2HSV).astype('f4');yy,xx=np.mgrid[0:512,0:512];cara=((xx-256)/118.)**2+((yy-190)/118.)**2<1;cu=yy>300-40*np.cos((xx-256)/80.) if i==6 else yy>330
    p=((~cara)&(~cu)).astype('f4');p=cv2.GaussianBlur(p,(0,0),9)[...,None];q[:]=np.clip(q*(1-p)+q*np.array([.62,.80,1.])*k*p,0,255).astype('u1')
cv2.imwrite('g3.png',A);Image.fromarray(cv2.cvtColor(A,cv2.COLOR_BGR2RGB)).save('/tmp/p4/tx/gente.webp',quality=80,method=6);Image.fromarray(M[:, :256]).convert('RGB').save('/tmp/p4/tx/gente_m.webp',quality=70,method=6);print(os.path.getsize('/tmp/p4/tx/gente.webp'),os.path.getsize('/tmp/p4/tx/gente_m.webp'))
