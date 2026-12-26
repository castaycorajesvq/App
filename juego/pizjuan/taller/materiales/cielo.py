import cv2,numpy as np
# cielo limpio de Sevilla al anochecer (como en la foto de Alejandro desde la grada): azul hondo arriba, naranja a poniente
h=cv2.imread('/tmp/n4/src/industrial_sunset_02_puresky/industrial_sunset_02_puresky_2k.hdr',-1).astype('f4');H,W=h.shape[:2]
g=cv2.GaussianBlur(np.minimum(h[int(H*.40):int(H*.485)],40),(0,0),9).mean((0,2));u=g.argmax()/W;h=np.roll(h,int((.385-u)*W),1)
y=np.linspace(1,0,H//2)[:,None,None];s=H//2;q=np.minimum(h[:s],6)
# detalle de nubes (relación con lo borroso) sobre un degradado propio: así el rango queda controlado
l=q.mean(2);lb=cv2.GaussianBlur(l,(0,0),60,borderType=cv2.BORDER_REPLICATE);det=np.clip(l/np.maximum(lb,1e-3),.35,1.9)[...,None]
x=(np.arange(W)+.5)/W;az=(.5-x)*2*np.pi;ds=np.cos(az-.72)[None,:,None]   # 1 hacia poniente, -1 al contrario
el=y*np.pi/2;st=lambda a,b,v:np.clip((v-a)/(b-a),0,1)**2*(3-2*np.clip((v-a)/(b-a),0,1));B=lambda r,g_,b:np.array([b,g_,r],'f4')
cen=B(.115,.190,.420);med=B(.235,.330,.560);hor=B(.52,.45,.50);oc=B(1.15,.56,.26)
c=hor+(med-hor)*st(.0,.34,el);c=c+(cen-c)*st(.22,1.25,el);w=np.clip(ds*.5+.5,0,1)
c=c*(.62+.50*w**1.5);c=c+oc*np.exp(-el*6.5)*w**5*.85+B(.62,.40,.42)*np.exp(-el*3.4)*w**3*.42
nub=det<1;c=c*(1+(det-1)*(.55+.35*w));c=np.maximum(c,.02)
f=np.zeros((H,W,3),'f4');f[:s]=c;f[s:]=B(.11,.10,.10);print('rango',np.percentile(c.mean(2),[1,50,99]));cv2.imwrite('/tmp/p5/cielo.hdr',f)
q=np.sqrt(np.clip(c/2.5,0,1));cv2.imwrite('/tmp/p4/tx/cielo.png',(cv2.resize(q,(1024,256),interpolation=cv2.INTER_AREA)*255+.5).clip(0,255).astype('u1'))
a=c*1.5;a=np.clip(a*(2.51*a+.03)/(a*(2.43*a+.59)+.14),0,1)**(1/2.2);cv2.imwrite('/tmp/p5/v2.jpg',cv2.resize((a*255).astype('u1'),(1800,450)))
