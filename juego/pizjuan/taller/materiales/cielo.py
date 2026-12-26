import cv2,numpy as np
h=cv2.imread('/tmp/n4/src/belfast_sunset_puresky/belfast_sunset_puresky_2k.hdr',-1)
if h is None: h=cv2.imread('/tmp/n4/src/belfast_sunset_puresky/belfast_sunset_puresky_1k.hdr',-1)
H,W=h.shape[:2];g=cv2.GaussianBlur(h[int(H*.42):int(H*.49)],(0,0),9).mean((0,2));u=g.argmax()/W;print(W,'sol en',u);h=np.roll(h,int((.385-u)*W),1)
l=h.mean(2,keepdims=True);h=l+(h-l)*1.05;h*=np.array([1.10,1.0,.90],'f4')   # BGR: algo más azul arriba
s=int(H*.497);h[s:]=np.array([.10,.10,.11],'f4');cv2.imwrite('/tmp/p5/cielo.hdr',h.astype('f4'))
q=h[:s];q=np.concatenate([q,q[-1:]],0);q=np.sqrt(np.clip(q/8,0,1));cv2.imwrite('/tmp/p4/tx/cielo.webp',cv2.resize((q*255+np.random.rand(*q.shape)-.5).clip(0,255).astype('u1'),(2048,512),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,92])
