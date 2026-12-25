import numpy as np,cv2
im=cv2.imread('/mnt/user-data/uploads/94f92455-image.jpg')
BAY,H=4.3,4.0
def X(u): t=u/BAY;return (463+48.2*t)/(1-.1147*t)
def pix(u,v):
    x=X(u);h=316+.3660*(x-463);b=1768+.1629*(x-463);return x,b-v/H*h
def rec(u0,u1,v0,v1,k):
    W,Hh=int((u1-u0)*k),int((v1-v0)*k);uu,vv=np.meshgrid(u0+(np.arange(W)+.5)/k,v1-(np.arange(Hh)+.5)/k);x,y=pix(uu,vv)
    return cv2.remap(im,x.astype('f4'),y.astype('f4'),cv2.INTER_LANCZOS4 if k>90 else cv2.INTER_AREA,borderMode=cv2.BORDER_CONSTANT)
if __name__=='__main__':
    r=rec(-9,20.3,-.3,17.4,64)
    for i in range(-9,21): x=int((i+9)*64);cv2.line(r,(x,0),(x,12),(0,255,255),2);cv2.putText(r,str(i),(x+2,28),0,.6,(255,0,255),2)
    for j in range(0,18): y=int((17.4-j)*64);cv2.line(r,(0,y),(14,y),(0,255,255),2);cv2.putText(r,str(j),(16,y+5),0,.6,(255,0,255),2)
    cv2.imwrite('rect.jpg',r);print(r.shape)
