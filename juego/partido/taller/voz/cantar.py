import numpy as np,pyworld as pw,os,sys,time,functools
from scipy.signal import resample_poly,butter,sosfilt,fftconvolve
import soundfile as sf
SR=24000;FP=5.;R=np.random.RandomState(1890)
D='/tmp/voz/m/vits-piper-es_ES-'
import onnxruntime as ort,json
class Voz:
    def __init__(s,n):
        d=D+n;f=[x for x in os.listdir(d) if x.endswith('.onnx')][0];o=ort.SessionOptions();o.intra_op_num_threads=2;s.s=ort.InferenceSession(f'{d}/{f[:-5]}.dur',o);s.c=json.load(open(f'{d}/{f}.json'));s.m=s.c['phoneme_id_map'];s.sr=s.c['audio']['sample_rate'];s.ns=s.c['num_speakers']
    def __call__(s,ph,sid=0,largo=1.,ruido=.6):
        i=[*s.m['^'],*s.m['_']]
        for p in ph:
            if p in s.m: i+=s.m[p]+s.m['_']
            else: print('falta',repr(p))
        i+=s.m['$'];fe={'input':np.array([i],np.int64),'input_lengths':np.array([len(i)],np.int64),'scales':np.array([ruido,largo,.75],np.float32)}
        if s.ns>1: fe['sid']=np.array([sid],np.int64)
        y,w=s.s.run(None,fe);s.w=np.asarray(w).ravel();s.hop=len(np.ravel(y))/s.w.sum();return y.squeeze().astype(np.float64)
MO={'d':Voz('davefx-medium'),'c':Voz('carlfm-x_low'),'s':Voz('sharvard-medium')};VO=[('d',0),('c',0),('s',0),('s',1)]
def tts(t,v,vel=1.):
    m,s=v;x=MO[m](t,s,1/vel);sr=MO[m].sr;g=np.gcd(sr,SR);return resample_poly(x,SR//g,sr//g)
IPA=dict(l.split('=') for l in 'va=bˈa mos=mos mi=mi se=se ví=βˈi lla=ʎa llá=ʎˈa kés=kˈes ta=ta nó=nˈo che=tʃe ái=ˈaj que=ke ga=ɣa nár=nˈaɾ ner=neɾ vión=βjˈon es=es tá=tˈa de=ðe fiés=fjˈes i=i pá=pˈa ra=ɾa dé=ðˈe can=kan tár=tˈaɾ lo=lo ló=lˈo sé=sˈe bó=bˈo te=te bé=bˈe ti=ti co=ko él=ˈel'.split())
def recorta(x,u=.03):
    e=np.abs(x);k=int(.01*SR);e=np.convolve(e,np.ones(k)/k,'same');i=np.where(e>u*e.max())[0];return x[max(0,i[0]-60):i[-1]+60]
@functools.lru_cache(None)
def frase(silabas,v,toma=0):
    """dice la frase entera y devuelve parámetros WORLD + límites (ini, vocal, fin) de cada sílaba"""
    m,sd=VO[v];ph='';ma=[]
    for i,q in enumerate(silabas):
        pal=q.startswith('_');q=q.lstrip('_')
        if pal and ph: ph+=' '
        a=len(ph);ph+=q;ma.append((a,len(ph),q))
    ph+='.';x=MO[m](ph,sd,1.55,.45);w=MO[m].w;hop=MO[m].hop;sr=MO[m].sr;ac=np.concatenate([[0],np.cumsum(w)])*hop/sr
    tk=lambda i:2+2*i   # ^ _ luego cada fonema y su relleno
    B=[]
    for a,b,q in ma:
        vo=[k for k,c in enumerate(q) if c in 'aeiou'][-1] if q[-2:] not in('aj',) else q.index('a');vi=vo
        if q[vo-1:vo]=='ˈ': vi=vo-1
        B.append((ac[tk(a)],ac[tk(a+vi)],ac[tk(a+vo)+2],ac[min(tk(b),len(ac)-1)]))
    g=np.gcd(sr,SR);x=resample_poly(x,SR//g,sr//g);x=x/np.sqrt(np.mean(x**2))*.1
    f0,tt=pw.harvest(x,SR,f0_floor=60,f0_ceil=420,frame_period=FP);sp=pw.cheaptrick(x,f0,tt,SR);ap=pw.d4c(x,f0,tt,SR);return sp,ap,f0>0,[[int(t*1000/FP) for t in b] for b in B]
def canta(notas,v,al,oct_,rng,bpm,base=220.,grito=False,t0=.15):
    T=sum(n[2] for n in notas)*60/bpm;N=int((T+t0+.5)*1000/FP);nb=pw.get_cheaptrick_fft_size(SR)//2+1
    SP=np.full((N,nb),1e-12);AP=np.ones((N,nb));F=np.zeros(N);fr=np.arange(nb)/al;t=t0;drift=rng.normal(0,.2);lento=rng.normal(0,.016)
    # frases separadas por silencios o por marca '|'
    fs=[];cur=[]
    for s,n,d in notas:
        if s is None: fs.append((cur,t));cur=[];t+=d*60/bpm;continue
        if s.startswith('|') and cur: fs.append((cur,t));cur=[]
        cur.append((s.lstrip('|'),n,d,t));t+=d*60/bpm
    fs.append((cur,t))
    for cur,fin in fs:
        if not cur: continue
        sp,ap,vo,B=frase(tuple(c[0] for c in cur),v,rng.randint(3));K=[];I=[];F2=[]
        for j,((s,n,d,ts),b) in enumerate(zip(cur,B)):
            sig=cur[j+1][3] if j+1<len(cur) else ts+d*60/bpm;L=sig-ts;ons=b[1]-b[0];on=min(ons,int(.13*1000/FP));st=int((ts+lento+rng.normal(0,.011))*1000/FP)
            nx=min(int(.13*1000/FP),B[j+1][1]-B[j+1][0]) if j+1<len(cur) else 0
            total=int(L*(1 if j+1<len(cur) else (.8 if grito else .92))*1000/FP);coda=min(b[3]-b[2],int(.09*1000/FP));nv=max(5,total-nx-coda)
            idx=np.concatenate([np.linspace(b[0],b[1],on,endpoint=False),b[1]+(b[2]-b[1])*(.12+.76*np.linspace(0,1,nv)) if b[2]-b[1]>4 else np.full(nv,(b[1]+b[2])/2),np.linspace(b[2],b[3],coda) if coda else []]).astype(int).clip(0,len(sp)-1)
            k=np.arange(st-on,st-on+len(idx));u=(k-st)*FP/1000;f=base*2**((n+oct_*12+drift+rng.normal(0,.14))/12);c=np.full(len(k),f);c*=2**(-(1.4 if grito else .7)*np.exp(-np.clip(u,0,9)/.04)/12)
            if grito: c*=2**(-2.4*np.clip((u-.10)/max(L,.2),0,1)**1.3/12)
            else: c*=2**(.2*np.sin(2*np.pi*5.3*u+rng.rand()*6)*np.clip(u/.4,0,1)/12)
            ok=(k>=0)&(k<N)
            for kk,ii,cc in zip(k[ok],idx[ok],c[ok]): SP[kk]=np.interp(fr,np.arange(nb),sp[ii]);AP[kk]=np.interp(fr,np.arange(nb),ap[ii]);F[kk]=cc if vo[ii] else 0
    F[F>0]*=2**(np.convolve(rng.normal(0,1,N),np.ones(9)/9,'same')[F>0]*.12/12)
    AP=np.clip(AP+(.08 if grito else .03),0,1);y=pw.synthesize(F.copy(order='C'),SP.copy(order='C'),AP.copy(order='C'),SR,FP)
    y=y/(np.sqrt(np.mean(y**2))+1e-9)*.16;so=butter(2,[1100,4200],'band',fs=SR,output='sos');y=y+sosfilt(so,y)*(1.1 if grito else .7);return np.tanh(y*2.0)
def coro(notas,bpm,n,sem,grito=False,base=220.,mujeres=.22):
    out=None;L=int((sum(x[2] for x in notas)*60/bpm+1.2)*SR);out=np.zeros((L,2))
    for i in range(n):
        rng=np.random.RandomState(sem*1000+i);fem=rng.rand()<mujeres;v=3 if fem else rng.randint(3);al=rng.uniform(1.0,1.16) if fem else rng.uniform(.86,1.10);oc=1 if fem else (0 if rng.rand()<.72 else -1)
        y=canta(notas,v,al,oc if not grito else (1 if fem else 0),rng,bpm,base*(rng.uniform(.86,1.18) if grito else 1),grito);lp=butter(1,rng.uniform(2600,8000),'low',fs=SR,output='sos');y=sosfilt(lp,y)
        p=rng.uniform(0,1);g=rng.uniform(.35,1);d=int(rng.uniform(0,.055)*SR);m=min(len(y),L-d);out[d:d+m,0]+=y[:m]*g*np.cos(p*np.pi/2);out[d:d+m,1]+=y[:m]*g*np.sin(p*np.pi/2)
    return out/np.sqrt(n)
def ex(s,m,d): return [(a,b,c) for a,b,c in zip(s.split(),m,d)]
V=(ex('_bˈa mos _βˈa mos _mi _se βˈi ʎa',[0,4,5,7,5,4,5,2],[1]*8)+ex('|_kˈes ta _nˈo tʃe _ˈaj _ke _ɣa nˈaɾ',[2,5,7,9,9,7,5,7],[1,1,1,.5,.5,1,1,2])
 +ex('|_ke _neɾ βjˈon _es tˈa _ðe _fjˈes ta',[9,9,7,5,7,7,5,4],[1]*8)+ex('|_i _nˈo _pˈa ɾa _ðe _kan tˈaɾ',[2,4,5,7,4,2,0],[1,1,1,1,1,1,2]))
LO=[(('|' if s[0]=='|' else '')+('_lˈo' if i%2==0 else '_lo'),n,d) for i,(s,n,d) in enumerate(V)]
SE=(ex('_se βˈi ʎa',[0,3,2],[1,1,2])+[(None,0,4)])*4
BO=(ex('_bˈo te _βˈo te _βˈo te',[3,0,3,0,3,0],[.5]*6)+[(None,0,1)]+ex('_βˈe ti ko _el _ke _no _βˈo te',[1,0,0,1,0,3,3,0],[.5]*8))*3
_ay=[4,2,0,-3];_d=[3,2,1,5.6]
CI=[('|_ˈaj' if i==0 else '_ˈaj',n,d) for i,(n,d) in enumerate(zip(_ay,_d))]+[(None,0,.4)]
CI+=ex('|_kˈan taj _no _ʎˈo ɾes',[2,2,0,4,0],[1,1,1,3,2.6])+[(None,0,.4)]
CI+=ex('|_poɾ ke _kan tˈan do _sea lˈe ɣɾan',[-5,-3,-5,-3,-3,5,5,5],[1,1,1,2,1,1,2,3])
CI+=ex('|_θje lˈi to _lˈin do _los _ko ɾa θˈo nes',[2,-1,-5,-3,-3,-5,-7,-8,-10,-12],[1,1,1,2,1,1,1,1,3,2.6])+[(None,0,.4)]
BI=(ex('_bˈi ɾis',[2,0],[1,1])+[(None,0,2)]+ex('_bˈi ɾis',[2,0],[1,1])+[(None,0,2)])*3
SEC={'cie':(CI,186,False),'bir':(BI,120,True),'vam':(V,150,False),'lo':(LO,150,False),'sev':(SE,126,True),'bot':(BO,138,True)}
if __name__=='__main__':
    n=int(sys.argv[1]);t=time.time()
    for k,(no,b,g) in SEC.items():
        y=coro(no,b,n,int(sys.argv[2]),g,205. if g else 208.);np.save(f'{sys.argv[3]}_{k}.npy',y.astype(np.float32));sf.write(f'{sys.argv[3]}_{k}.wav',y/np.abs(y).max()*.8,SR);print(k,y.shape[0]/SR,round(time.time()-t))
