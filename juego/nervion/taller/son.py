# Sonidos de Llena Nervión: abucheos (coro sintetizado + público real CC0 + silbidos) y animación (rugido real, bombo, palmas y voces)
import sys;sys.path.insert(0,'/tmp/voz');import subprocess,os,numpy as np
from cantar import *
os.makedirs('/tmp/lnv/au',exist_ok=True);PA='/home/claude/app/juego/pizjuan/audio/';S=SR
def lee(f): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(S),'-f','f32le','-'],capture_output=True).stdout,'<f4').astype(float).reshape(-1,2)
def fil(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=S,output='sos'),x,axis=0)
rg=np.random.default_rng(5)
def voces(n,frases,base,L,mujer=.3,disp=.10,sem=0,al=(.84,1.12)):
    out=np.zeros((int(L*S),2))
    for i in range(n):
        r=np.random.RandomState(sem*999+i);f=r.rand()<mujer;v=3 if f else r.randint(3);y=canta(frases(r),v,r.uniform(1.0,1.16) if f else r.uniform(*al),1 if f else 0,r,60,base*r.uniform(.86,1.2),True);y=sosfilt(butter(1,r.uniform(2200,7000),'low',fs=S,output='sos'),y);d=int(abs(r.normal(0,disp))*S);m=min(len(y),len(out)-d)
        if m<=0: continue
        p=r.rand()*np.pi/2;out[d:d+m]+=y[:m,None]*np.array([np.cos(p),np.sin(p)])*r.uniform(.35,1)
    return out/np.sqrt(n)
def sala(x,seg=1.6,k=.35,cor=3200):
    t=np.arange(int(seg*S))/S;o=np.zeros((len(x),2))
    for c in(0,1): ir=rg.standard_normal(len(t))*np.exp(-t*6.9/seg);ir=sosfilt(butter(1,cor,'low',fs=S,output='sos'),ir);ir/=np.sqrt((ir**2).sum());o[:,c]=fftconvolve(x[:,c],ir)[:len(x)]
    return x+o*k*2.2
def env(n,a,b): t=np.arange(n)/S;T=n/S;return (np.clip(t/a,0,1)**1.2*np.clip((T-t)/b,0,1)**1.3)[:,None]
def silbido(L,n,sem):
    r=np.random.RandomState(sem);o=np.zeros((int(L*S),2))
    for i in range(n):
        d=r.uniform(.35,.95);k=int(d*S);t=np.arange(k)/S;f0=r.uniform(1900,3100);f=f0*(1+.16*np.sin(np.pi*np.clip(t/d,0,1))*r.choice([1,-1,1.4]))*(1+.004*np.sin(2*np.pi*r.uniform(18,30)*t));y=np.sin(2*np.pi*np.cumsum(f)/S)*.8+rg.standard_normal(k)*.10;y*=np.sin(np.pi*t/d)**.5;a=int(r.uniform(0,max(.05,L-d-.1))*S);p=r.rand()*np.pi/2;m=min(k,len(o)-a);o[a:a+m]+=y[:m,None]*np.array([np.cos(p),np.sin(p)])*r.uniform(.25,1)
    return o
def sube(n,x,pk=.9,br='72k'):
    x=np.tanh(x/np.abs(x).max()*1.5);x=x/np.abs(x).max()*pk;subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(S),'-ac','2','-i','-','-c:a','libmp3lame','-ar','32000','-b:a',br,f'/tmp/lnv/au/{n}.mp3'],input=x.astype('<f4').tobytes(),check=True);print(n,round(len(x)/S,2),os.path.getsize(f'/tmp/lnv/au/{n}.mp3'),flush=True)
nz=lambda x:x/(np.sqrt((x**2).mean())+1e-9)
gr=lee(PA+'grada.mp3');ru=lee(PA+'rugido.mp3');bo=[lee(PA+f'bombo{i}.mp3') for i in(1,2)];pa=[lee(PA+f'palmas{i}.mp3') for i in(1,2,3)]
def buu(L,n,sem):
    x=voces(n,lambda r:[('_βˈu',r.uniform(-4,3),L*r.uniform(.72,.92))],150,L+.7,.25,.13,sem);x=nz(fil(x,110,2600))+.25*nz(fil(x,240,520));k=len(x);b=nz(fil(gr[S*3:S*3+k],150,1200));x=x+.35*b;x=x*env(k,.16,.8);return sala(x+.10*silbido(k/S,int(9*L),sem)*4*env(k,.3,.5),1.4,.30)
sube('buu',buu(2.9,54,1));sube('buu2',buu(1.15,34,2))
def ritmo(L,bpm,pat,g=1):
    o=np.zeros((int(L*S),2));q=60/bpm
    for t,w in pat:
        a=int(t*q*S);y=bo[w%2]
        for sig,gg in((y,1.),(pa[rg.integers(3)],.75),(pa[rg.integers(3)],.5)):
            e=a+int(rg.uniform(0,.012)*S);m=min(len(sig),len(o)-e)
            if m>0: o[e:e+m]+=sig[:m]*gg*g
    return o
# acierto: rugido y «¡SE-VI-LLA!» a golpe de bombo
def sev(t0,q,n,L,sem,base=205):
    d=voces(n,lambda r:[('_se',0+r.normal(0,.3),q),('βˈi',3+r.normal(0,.3),q),('ʎa',2+r.normal(0,.3),q*1.7)],base,q*4+.8,.3,.018,sem);o=np.zeros((int(L*S),2));a=int(t0*S);m=min(len(d),len(o)-a);o[a:a+m]+=d[:m];return o
q=60/126;L=4.6;v=sev(.55,q,46,L,3)+sev(.55+4*q,q,46,L,4);R=ritmo(L,126,[(0+.55/q,0),(1+.55/q,0),(2+.55/q,0),(3+.55/q,1),(4+.55/q,0),(5+.55/q,0),(6+.55/q,0),(7+.55/q,1)])
k=int(L*S);r_=np.zeros((k,2));m=min(k,len(ru));r_[:m]=ru[:m];x=nz(r_)*.85+nz(v)*.95+R/np.abs(R).max()*2.6;sube('gol',sala(x*env(k,.03,.9),1.5,.22))
# acierto flojo: aplauso y ánimo corto
L=2.4;k=int(L*S);ap=np.zeros((k,2))
for i in range(150): y=pa[rg.integers(3)];a=int(rg.beta(1.4,2.2)*(L-.6)*S);m=min(len(y),k-a);p=rg.random()*np.pi/2;ap[a:a+m]+=y[:m]*rg.uniform(.2,1)*np.array([np.cos(p),np.sin(p)])
sube('ap',sala((nz(ap)+.55*nz(r_[:k]))*env(k,.05,.8),1.2,.2))
# final: compás completo con voces
L=60/126*16+1.6;k=int(L*S);q=60/126;v=sum(sev(4*i*q+.05,q,46,L,10+i) for i in range(4));R=ritmo(L,126,[(4*i+j+.05/q,1 if j==3 else 0) for i in range(4) for j in range(4)]+[(4*i+3.5+.05/q,0) for i in range(4)]);rr=np.zeros((k,2))
for a in(0,3.6): i=int(a*S);m=min(len(ru),k-i);rr[i:i+m]+=ru[:m]
sube('fin',sala((nz(rr)*.75+nz(v)*1.05+R/np.abs(R).max()*2.6)*env(k,.03,1.3),1.7,.24))
