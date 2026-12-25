import ctypes,sys,os;ctypes.CDLL('/usr/local/lib/libtbb.so.12.21',mode=ctypes.RTLD_GLOBAL)
import oidn,numpy as np;from PIL import Image
O='/home/claude/app/juego/pizjuan/tx/';os.makedirs(O,exist_ok=True)
d=oidn.NewDevice();oidn.CommitDevice(d)
for n in (sys.argv[1] if len(sys.argv)>1 else 'ABCD'):
    f=f'lm{n}.npy'
    if not os.path.exists(f): Image.new('RGB',(8,8),(60,55,50)).save(O+f'L{n}.webp') ;print(n,'provisional');continue
    a=np.ascontiguousarray(np.load(f)[...,:3].astype(np.float32));r=np.zeros_like(a);F=oidn.NewFilter(d,'RTLightmap')
    oidn.SetSharedFilterImage(F,'color',a,oidn.FORMAT_FLOAT3,a.shape[1],a.shape[0]);oidn.SetSharedFilterImage(F,'output',r,oidn.FORMAT_FLOAT3,a.shape[1],a.shape[0]);oidn.CommitFilter(F);oidn.ExecuteFilter(F);print(n,a.mean(),r.mean(),np.percentile(a,[50,90,99,99.9]),oidn.GetDeviceError(d))
    k=5 if n=='D' else 1;q=np.sqrt(np.clip(r/k/8,0,1));q=q+(np.random.rand(*q.shape)-.5)/255
    Image.fromarray((np.clip(q,0,1)*255+.5).astype('u1')).save(O+f'L{n}.webp',quality=88,method=6)
