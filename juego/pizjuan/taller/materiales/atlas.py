import numpy as np,cv2,sys
O='/tmp/p4/tx/'
for n,mx in(('bajos',6.0),('ventanas',4.0)):
    try: E=np.load(f'/tmp/p5/{n}_e.npy');A=np.load(f'/tmp/p5/{n}_a.npy')
    except Exception as x: print('falta',n);continue
    E=np.clip(E,0,None);A=np.clip(A,0,1);print(n,E.shape,'med lit',np.median(E[E>.05]),np.percentile(E,[90,99,99.9]))
    e=np.sqrt(np.clip(E/mx,0,1))   # el sombreador hace x*x*e
    a=np.clip(A,0,1)**(1/2.2)
    for im,k,q in((a,'',90),(e,'_e',90)):
        im=cv2.resize(im,(2048,1024) if n=='ventanas' else (3072,960),interpolation=cv2.INTER_AREA);cv2.imwrite(O+n+k+'.webp',(im[...,::-1]*255+np.random.rand(*im.shape)-.5).clip(0,255).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,q])
