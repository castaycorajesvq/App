import cv2,numpy as np
S='/tmp/n4/src/';C=512;A=np.zeros((4*C,4*C,4),'f4');rs=np.random.RandomState(3)
def L(d,k): return cv2.imread(f'{S}{d}/{d}_1K-JPG_{k}.jpg')
def pon(i,rgb,a): y,x=i//4*C,i%4*C;A[y:y+C,x:x+C,:3]=cv2.resize(rgb.astype('f4'),(C,C),interpolation=cv2.INTER_AREA);A[y:y+C,x:x+C,3]=cv2.resize(a.astype('f4'),(C,C),interpolation=cv2.INTER_AREA)
X,Y=np.meshgrid(np.linspace(-1,1,1024),np.linspace(-1,1,1024));bor=lambda p=.12:np.clip((1-np.maximum(abs(X),abs(Y)))/p,0,1)
c=L('ScatteredLeaves003','Color');o=L('ScatteredLeaves003','Opacity')[...,0]/255. # franja densa a la derecha
c=c*np.array([.62,.72,.80]);x0=int(1024*.52);f=cv2.resize(c[:,x0:],(1024,1024));fo=cv2.resize(o[:,x0:],(1024,1024));m=np.exp(-(X/.62)**2*1.2);r=cv2.resize(cv2.GaussianBlur(rs.rand(40,40).astype('f4'),(0,0),1.4),(1024,1024),interpolation=cv2.INTER_CUBIC);r=(r-r.mean())/r.std()
pon(0,f,(fo>.45)*((r*.35+m*1.25)>.55)*(bor(.05)>.3))
c=L('ScatteredLeaves006','Color')*np.array([.62,.72,.80]);o=L('ScatteredLeaves006','Opacity')[...,0]/255.;pon(1,c,(o>.4)*((np.hypot(X,Y)+r*.15)<.93))
a=cv2.imread('/tmp/p4/tx/asfalto.webp');n=cv2.resize(cv2.GaussianBlur(rs.rand(90,90).astype('f4'),(0,0),1),(1024,1024),interpolation=cv2.INTER_CUBIC);n=(n-n.mean())/n.std()
e=np.maximum(abs(X)*1.05,abs(Y)*1.1)+n*.012;p=np.clip((.93-e)/.02,0,1);jun=np.clip(1-abs(e-.92)/.018,0,1);pon(2,a*.80*(1-.35*jun)[...,None],p*.62)
d=np.hypot(X+r*.10,Y*1.1+np.roll(r,99,0)*.10);pon(3,a*0+np.array([12,11,11]),np.clip(1-d,0,1)**1.6*.62)
for i,d_,k in((4,'ManholeCover003',.9),(5,'ManholeCover011',.75),(6,'ManholeCover006',.8)): pon(i,L(d_,'Color')*k,L(d_,'Opacity')[...,0]/255.)
# papelillos y cáscaras de pipas
im=np.zeros((1024,1024,3),'u1');mk=np.zeros((1024,1024),'u1');rp=np.random.RandomState(8)
for _ in range(150):
    r_=abs(rp.normal(0,.36));t=rp.rand()*6.28;cx,cy=512+r_*512*np.cos(t),512+r_*512*np.sin(t);w,h=rp.uniform(9,26),rp.uniform(5,14)
    if not(30<cx<994 and 30<cy<994): continue
    b=cv2.boxPoints(((cx,cy),(w,h),rp.rand()*180)).astype('i4');v=rp.uniform(.55,.95);col=[(200*v,205*v,210*v),(200*v,205*v,210*v),(40*v,28*v,150*v)][rp.randint(3)];cv2.fillPoly(im,[b],col,cv2.LINE_AA);cv2.fillPoly(mk,[b],255,cv2.LINE_AA)
for _ in range(420):
    r_=abs(rp.normal(0,.22));t=rp.rand()*6.28;cx,cy=560+r_*512*np.cos(t),470+r_*512*np.sin(t)
    if 20<cx<1004 and 20<cy<1004: a_=rp.rand()*180;v=rp.uniform(.4,1);cv2.ellipse(im,(int(cx),int(cy)),(6,3),a_,0,360,(120*v,140*v,150*v),-1,cv2.LINE_AA);cv2.ellipse(mk,(int(cx),int(cy)),(6,3),a_,0,360,235,-1,cv2.LINE_AA)
pon(7,im,mk/255.)
# pintura gastada: el dibujo del desgaste sale del propio grano del asfalto
g=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY).astype('f4');g=(g-cv2.GaussianBlur(g,(0,0),25));g/=g.std()
for j in range(4):
    q=np.roll(g,j*211,0)*.55+np.roll(n,j*97,1)*.45+np.roll(r,j*300,0)*.55;w=np.clip((q+1.75-.12*j)/.5,0,1)*np.clip((1-abs(X)+n*.006-.03)/.02,0,1)*np.clip((1-abs(Y)+n*.004-.012)/.01,0,1)
    pon(8+j,np.ones((1024,1024,3))*np.array([176,182,184])*(1+.035*n+.03*r)[...,None],w*.94)
rgb=A[...,:3].clip(0,255).astype('u1');al=(A[...,3].clip(0,1)*255).astype('u1')
# rellena color bajo lo transparente
w=(al/255.)[...,None].astype('f4');o=rgb.astype('f4');H=al>100
for r_ in(5,21,81): b=cv2.blur(rgb.astype('f4')*w,(r_,r_));d=cv2.blur(w,(r_,r_));m=(~H)&(d>1e-3);o[m]=(b/np.maximum(d,1e-6)[...,None])[m];H|=m
cv2.imwrite('/tmp/p4/tx/calca.webp',cv2.resize(np.dstack([o.clip(0,255).astype('u1'),al]),(1536,1536),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,84]);bg=cv2.resize(cv2.cvtColor(a,cv2.COLOR_BGR2BGRA)[...,:3],(2048,2048)).astype('f4');v=bg*(1-w)+o*w;cv2.imwrite('/tmp/p5/vc.jpg',cv2.resize(v,(1024,1024),interpolation=cv2.INTER_AREA))
