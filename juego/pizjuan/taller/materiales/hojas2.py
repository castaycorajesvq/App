import cv2,numpy as np
a=cv2.imread('/tmp/p5/hojas.png',-1);A=a[...,3].copy()
for i in range(12):
    y,x=i//4*512,i%4*512
    for q in(slice(y,y+4),slice(y+508,y+512)): A[q,x:x+512]=0
    for q in(slice(x,x+4),slice(x+508,x+512)): A[y:y+512,q]=0
w=(A/255.)[...,None].astype('f4');c=a[...,:3].astype('f4')*w;out=np.where(w>.5,a[...,:3],0).astype('f4');H=(w[...,0]>.5)
for r in(3,9,31,101,255):
    b=cv2.blur(c,(r,r));d=cv2.blur(w,(r,r));m=(~H)&(d>1e-3);out[m]=(b/np.maximum(d,1e-6)[...,None])[m];H|=m
cv2.imwrite('hojas2.png',np.dstack([out.clip(0,255).astype('u1'),A]))
