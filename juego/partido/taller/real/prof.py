import onnxruntime as o,cv2,numpy as np,time
s=o.InferenceSession('depth_anything_vitb14.onnx')
for f in ['0e7cf4e2','af693ca4','656ac83b','2695c275','795f88af','94f92455']:
    t=time.time();a=cv2.imread(f+'.jpg');h,w=a.shape[:2];k=1050/max(h,w);W,H=[max(14,round(q*k/14)*14) for q in(w,h)]
    x=cv2.cvtColor(cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA),cv2.COLOR_BGR2RGB)/255.;x=((x-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype(np.float32)
    d=s.run(None,{'image':x})[0].squeeze();d=(d-d.min())/(d.max()-d.min());np.save(f+'_d.npy',d);cv2.imwrite(f+'_d.png',(d*255).astype('u1'));print(f,(W,H),round(time.time()-t,1))
