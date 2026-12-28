import numpy as np,json,potrace
from PIL import Image,ImageFilter
from scipy import ndimage as nd
from scipy.optimize import least_squares
im=Image.open('/home/claude/app/icon-512.png').convert('RGB').crop((110,110,402,452));K=8
a=np.asarray(im.resize((im.width*K,im.height*K),Image.BICUBIC).filter(ImageFilter.GaussianBlur(3))).astype(float)
r,g,b=a[...,0],a[...,1],a[...,2]
W=np.minimum(g,b)>118; Rm=(r>95)&(np.minimum(g,b)<=118)&(r-g>60)
# escala: escudo de 200 de ancho centrado en x=0
lab,n=nd.label(W);ob=nd.find_objects(lab);sz=nd.sum(W,lab,range(1,n+1))
big=max(range(n),key=lambda i:(ob[i][0].stop-ob[i][0].start));o=ob[big];print('contorno',o,'comp',n)
cxp=(o[1].start+o[1].stop)/2;wp=o[1].stop-o[1].start;S=200/wp;top=o[0].start
def path(m):
    pl=potrace.Bitmap(Image.fromarray(np.where(m,0,255).astype('uint8'))).trace(turdsize=40,alphamax=1.05,opttolerance=.6);d='';f=lambda p:f'{(p.x-cxp)*S:.2f} {(p.y-top)*S:.2f}'
    for c in pl:
        d+='M'+f(c.start_point)
        for s in c.segments: d+=('L'+f(s.c)+' '+f(s.end_point)) if s.is_corner else ('C'+f(s.c1)+' '+f(s.c2)+' '+f(s.end_point))
        d+='Z'
    return d
res={};let=[]
for i in range(n):
    if i==big or sz[i]<900 or ((ob[i][0].start+ob[i][0].stop)/2-top)*S>185: continue
    q=ob[i];x=((q[1].start+q[1].stop)/2-cxp)*S;y=((q[0].start+q[0].stop)/2-top)*S;let.append((i,x,y,sz[i]))
def grupo(x,y):
    if x<0: return 'CAS' if y<131 else 'TA'
    return 'CO' if y<92 else('RA' if y<142 else 'JE')
for i,x,y,s in let: print(round(x),round(y),int(s),grupo(x,y))
for k in('CAS','TA','CO','RA','JE'):
    m=np.zeros_like(W)
    for i,x,y,s in let:
        if grupo(x,y)==k: m|=lab==i+1
    res[k]=path(m)
Rm=nd.binary_opening(Rm,iterations=3);l2,n2=nd.label(Rm);s2=nd.sum(Rm,l2,range(1,n2+1));m=np.zeros_like(W)
for i in range(n2):
    e=nd.find_objects(l2)[i]
    if s2[i]>6000 and e[1].start>8 and e[1].stop<W.shape[1]-8 and e[0].stop<W.shape[0]-8: m|=l2==i+1;print('rojo',int(s2[i]))
res['Y']=path(m)
# contorno: línea media ajustada a curvas y simétrica
C=lab==big+1;FF=nd.binary_fill_holes(C);ys,xs=np.nonzero(FF^nd.binary_erosion(FF,iterations=1));P=np.c_[np.abs((xs-cxp)*S),(ys-top)*S]
gro=C.sum()*S*S;print('area trazo',gro)
yy=np.nonzero(C[:,int(cxp)])[0];tc=yy[yy<yy.mean()].mean();bc=yy[yy>yy.mean()].mean();tc=(tc-top)*S;bc=(bc-top)*S;print('centro arriba/abajo',tc,bc)
def bez(p,t): t=t[:,None];return (1-t)**3*p[0]+3*(1-t)**2*t*p[1]+3*(1-t)*t*t*p[2]+t**3*p[3]
from scipy.spatial import cKDTree
t=np.linspace(0,1,160);Q=P[::7]
TX=99.3;TY=(np.nonzero(C[:,int(cxp+99*wp/200)])[0].mean()-top)*S;print('punta',TY)
GR=2.1
def pts(v): return [np.array([0,v[10]]),v[0:2],v[2:4],v[8:10]],[v[8:10],v[4:6],v[6:8],np.array([0,v[11]])]
def f(v):
    s1,s2=pts(v);X=np.r_[bez(np.array(s1),t),bez(np.array(s2),t)];d,_=cKDTree(X).query(Q);d2,_=cKDTree(P).query(X);return np.r_[d-GR/2,(d2-GR/2)*3]
v=least_squares(f,[22,18,60,34,103,90,60,190,98.5,2.5,tc,bc],loss='soft_l1',f_scale=.5).x;s1,s2=pts(v);v12=GR/2
F=lambda p:f'{p[0]:.2f} {p[1]:.2f}';N=lambda p:f'{-p[0]:.2f} {p[1]:.2f}'
res['der']=f'M{F(s1[0])}C{F(s1[1])} {F(s1[2])} {F(s1[3])}C{F(s2[1])} {F(s2[2])} {F(s2[3])}';res['izq']=f'M{N(s1[0])}C{N(s1[1])} {N(s1[2])} {N(s1[3])}C{N(s2[1])} {N(s2[2])} {N(s2[3])}'
res['g']=round(2*v12,2);print(res['der'],res['g'],'error',np.abs(f(v)).mean())
from PIL import ImageDraw
im2=Image.new('L',(W.shape[1],W.shape[0]));dr=ImageDraw.Draw(im2)
for sg in(1,-1):
    X=np.r_[bez(np.array(s1),t),bez(np.array(s2),t)];dr.line([(sg*x/S+cxp,y/S+top) for x,y in X],fill=255,width=int(3.6/S))
L=C&~(np.asarray(im2)>0);l3,n3=nd.label(L);
for i,q in enumerate(nd.find_objects(l3)):
    z=(l3[q]==i+1).sum()
    if z<9000: continue
    y=((q[0].start+q[0].stop)/2-top)*S;x=((q[1].start+q[1].stop)/2-cxp)*S;k='CAS' if y<140 else 'TA';print('pegada',round(x),round(y),z,k)
    m=nd.binary_dilation(l3==i+1,iterations=2);res[k]+=path(m)
json.dump(res,open('escudo.json','w'));print({k:len(str(v)) for k,v in res.items()})
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-125 -20 250 285" width="1000" height="1140"><rect x="-125" y="-20" width="250" height="285" fill="#000"/><path d="{res["Y"]}" fill="#c90a0a" fill-rule="evenodd"/>'+''.join(f'<path d="{res[k]}" fill="#fff" fill-rule="evenodd"/>' for k in('CAS','TA','CO','RA','JE'))+f'<path d="{res["izq"]}{res["der"]}" fill="none" stroke="#fff" stroke-width="{res["g"]}" stroke-linejoin="round"/></svg>'
open('escudo.svg','w').write(svg)
