import numpy as np,subprocess,os
R=44100;rg=np.random.default_rng(7);O='/home/claude/app/juego/pizjuan/audio/'
def lee(f,ch=1): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,'<f4').astype('f8').reshape(-1,ch).squeeze()
def filt(x,a):
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(R),'-ac',str(1 if x.ndim==1 else x.shape[1]),'-i','-','-af',a,'-f','f32le','-'],input=x.astype('<f4').tobytes(),capture_output=True).stdout
    y=np.frombuffer(r,'<f4').astype('f8');return y if x.ndim==1 else y.reshape(-1,x.shape[1])
def sube(n,x,pk=.89,br='96k'):
    x=x/np.abs(x).max()*pk;subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac',str(1 if x.ndim==1 else x.shape[1]),'-i','-','-c:a','libmp3lame','-b:a',br,O+n+'.mp3'],input=x.astype('<f4').tobytes(),check=True)
def vel(x,k): t=np.arange(0,len(x)-1,k);return np.interp(t,np.arange(len(x)),x)
def bucle(x,f=1.5):
    n=int(f*R);w=np.sqrt(np.linspace(0,1,n));w=w if x.ndim==1 else w[:,None];y=x[n:].copy();y[-n:]=y[-n:]*w[::-1]+x[:n]*w;return y
def conv(x,ir): n=1<<int(np.ceil(np.log2(len(x)+len(ir))));return np.fft.irfft(np.fft.rfft(x,n)*np.fft.rfft(ir,n),n)[:len(x)]
for f in os.listdir(O): os.remove(O+f)
G=filt(lee('gente.ogg'),'highpass=f=140,equalizer=f=2600:t=q:w=1:g=4');G/=np.abs(G).max()
def capas(n,seg,a,b,sep=1.):
    L=int(seg*R);out=np.zeros((L,2))
    for i in range(n):
        y=vel(G,rg.uniform(a,b));y=np.roll(y,rg.integers(len(y)));y=np.tile(y,L//len(y)+1)[:L];p=rg.uniform(0,1);out+=y[:,None]*np.array([np.cos(p*1.57),np.sin(p*1.57)])*rg.uniform(.6,1)
    return out/np.sqrt(n)
def ir(seg,cor): t=np.arange(int(seg*R))/R;x=rg.standard_normal(len(t))*np.exp(-t*6.9/seg);x=filt(x,f'lowpass=f={cor}');return x/np.sqrt((x**2).sum())
sube('gente',bucle(capas(2,26,.97,1.03)))
S=capas(5,25,.94,1.10);E=np.stack([conv(S[:,c],ir(2.2,3200)) for c in(0,1)],1);sube('grada',bucle(S*.9+E*.30))
# rugido: las mismas voces reales, muchas y más agudas, con crecida y caída
S=capas(8,6.5,1.08,1.36);t=np.arange(len(S))/R;env=np.clip(t/.45,0,1)**1.4*np.where(t<2.6,1,np.exp(-(t-2.6)*.85));S*=env[:,None];E=np.stack([conv(S[:,c],ir(1.8,4500)) for c in(0,1)],1);y=np.tanh((S*1.0+E*.35)*2.0);y[-R//2:]*=np.linspace(1,0,R//2)[:,None];sube('rugido',y)
C=[lee(f'cl{i}.wav') for i in(1,2,3,4)]
for k in range(3):
    y=np.zeros(int(.55*R))
    for i in range(16): c=vel(C[rg.integers(4)],rg.uniform(.9,1.15));o=int(abs(rg.normal(0,.016))*R);m=min(len(c),len(y)-o);y[o:o+m]+=c[:m]*rg.uniform(.4,1)
    y[-4000:]*=np.linspace(1,0,4000);sube(f'palmas{k+1}',y,br='80k')
for n,f in(('bombo1','bo1'),('bombo2','bo2')):
    x=lee(f+'.wav');i=int(np.argmax(np.abs(x)>np.abs(x).max()*.1));x=x[max(0,i-80):i+int(1.1*R)].copy();x*=np.exp(-np.arange(len(x))/R*2.4);x=filt(x,'equalizer=f=1800:t=q:w=.8:g=9,equalizer=f=95:t=q:w=1:g=3');sube(n,np.tanh(x/np.abs(x).max()*1.8),br='80k')
def corta(n,f,d,a='anull',br='80k'):
    x=filt(lee(f),a);i=int(np.argmax(np.abs(x)>np.abs(x).max()*.08));x=x[max(0,i-60):i+int(d*R)].copy();k=min(3000,len(x)//4);x[-k:]*=np.linspace(1,0,k);sube(n,x,br=br)
corta('bengala','ben.flac',1.1);corta('petardo','b5.ogg',1.0);corta('cohete','fw4.ogg',2.3);corta('cohete2','fw3.ogg',1.3);corta('pito','pito.wav',1.3,'highpass=f=900');corta('latido','cor.flac',.9,'lowpass=f=400')
# un choque de vasos limpio: golpe con silencio antes y cola después
x=lee('vaso2.wav');h=int(.01*R);e=np.sqrt(np.add.reduceat(x**2,np.arange(0,len(x),h))/h);best=None
for i in range(40,len(e)-60):
    if e[i]==e[i-20:i+45].max():
        s=e[i]/(e[i-18:i-3].mean()+1e-4)*(e[i]/e.max())**.5/(1+e[i+6:i+40].max()/e[i]*2)
        if best is None or s>best[0]: best=(s,i)
i=best[1]*h;print('vaso en',i/R,best[0]);v=x[i-300:i+int(.6*R)].copy();v[-6000:]*=np.linspace(1,0,6000);sube('vaso',v)
