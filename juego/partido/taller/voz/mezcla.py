from cantar import *
import subprocess,sys
O='/home/claude/app/juego/partido/audio/';os.makedirs(O,exist_ok=True)
rg=np.random.RandomState(7)
def coro2(no,b,n,sem,g,base):   # coro con más peso de las voces claras
    L=int((sum(x[2] for x in no)*60/b+1.2)*SR);out=np.zeros((L,2))
    for i in range(n):
        r=np.random.RandomState(sem*1000+i);v=int(r.choice([0,1,2,3],p=[.20,.27,.38,.15]));fem=v==3;al=r.uniform(.98,1.14) if fem else r.uniform(.87,1.10);oc=1 if fem else (0 if g or r.rand()<.75 else -1)
        y=canta(no,v,al,oc,r,b,base*(r.uniform(.86,1.2) if g else 1),g);y=sosfilt(butter(1,r.uniform(3200,9000),'low',fs=SR,output='sos'),y);p=.5+.5*np.sin(r.uniform(-1.5,1.5));a=r.uniform(.4,1);d=int(r.uniform(0,.04)*SR);m=min(len(y),L-d);out[d:d+m]+=y[:m,None]*a*np.array([np.cos(p*np.pi/2),np.sin(p*np.pi/2)])
    return out/np.sqrt(n)
def env(n,t): return np.exp(-np.arange(n)/SR/t)
def bombo(f=62):
    n=int(.55*SR);t=np.arange(n)/SR;x=np.sin(2*np.pi*(f*t+26*(1-np.exp(-t*22))/22*2.2))*env(n,.13);x+=sosfilt(butter(2,[180,1400],'band',fs=SR,output='sos'),rg.normal(0,1,n))*env(n,.018)*.9;return np.tanh(x*1.6)
def palmas(k=26,dis=.030):
    n=int(.25*SR);o=np.zeros((n,2))
    for _ in range(k):
        m=int(.05*SR);y=sosfilt(butter(2,[rg.uniform(700,1200),rg.uniform(2200,5200)],'band',fs=SR,output='sos'),rg.normal(0,1,m))*env(m,rg.uniform(.004,.011));d=int(abs(rg.normal(0,dis))*SR);p=rg.rand();o[d:d+m]+=(y[:,None]*np.array([1-p,p])*rg.uniform(.3,1))[:max(0,n-d)]
    return o/np.sqrt(k)*2.2
def silbido():
    n=int(rg.uniform(.35,.9)*SR);t=np.arange(n)/SR;f=rg.uniform(1900,2900)*(1+rg.uniform(.05,.25)*np.sin(np.pi*t/t[-1]));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.clip(np.sin(np.pi*t/t[-1]),0,1)**.5*(1+.25*rg.normal(0,1,n))*.5
def ir(T,pre,ecos=()):
    n=int(T*1.3*SR);h=rg.normal(0,1,(n,2))*env(n,T/6.9)[:,None];h=np.stack([sosfilt(butter(1,3000,'low',fs=SR,output='sos'),h[:,c]) for c in(0,1)],1);h[:int(pre*SR)]=0;h/=np.sqrt((h**2).sum()/2)
    for t,g in ecos: h[int(t*SR)]+=g*np.array([1,.8])
    return h
rev=lambda x,h,w: x*(1-w*.4)+w*np.stack([fftconvolve(x[:,c],h[:,c])[:len(x)] for c in(0,1)],1)
def pon(d,x,t,g=1.):
    i=int(t*SR);x=x if x.ndim>1 else np.repeat(x[:,None],2,1);n=len(d)
    k=(np.arange(len(x))+i)%n;np.add.at(d,k,x*g)      # circular: el bucle no se nota
def rumor(T,n=26,sem=3):    # gente hablando a la vez
    fr=['bwˈenas tˈaɾðes ke tˈal kˈomo estˈas','ˈoi ɣanˈamos dˈos θˈeɾo te lo dˈiɣo jˈo','dˈonde estˈa tu eɾmˈano ke no lo βˈeo','ˈesta nˈotʃe no se fˈaja','beniðpakˈa ke empjˈeθa','a kˈe puˈeɾta βˈas tˈu','jˈo no ˈe koˈmiðo na en tˈoðo el dˈia','mˈete la βufˈanda ke tja βˈa a ðˈaɾ kalˈoɾ']
    d=np.zeros((int(T*SR),2))
    for i in range(n):
        t=rg.uniform(0,T)
        for _ in range(3):
            v=rg.randint(4);x=tts(fr[rg.randint(len(fr))].replace('ð','ð')+'.',VO[v],rg.uniform(.9,1.3));x=x/abs(x).max();p=rg.rand();x=sosfilt(butter(1,rg.uniform(1200,5000),'low',fs=SR,output='sos'),x);pon(d,x[:,None]*np.array([1-p,p]),t%T,rg.uniform(.05,.35));t+=len(x)/SR+rg.uniform(.2,2)
    return d
def guarda(n,x,k=56,pico=.92):
    x=x/np.abs(x).max()*1.5;x=np.tanh(x)/np.tanh(1.5)*pico;sf.write(f'/tmp/voz/{n}.wav',x,SR);subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'/tmp/voz/{n}.wav','-codec:a','libmp3lame','-b:a',f'{k}k','-ar',str(SR),O+n+'.mp3'],check=True);print(n,round(len(x)/SR,1),os.path.getsize(O+n+'.mp3'),flush=True)
def montaje(orden,n,sem,H,w,bg,pg,fondo,base=208.,sil=10):
    C={}
    for k in set(orden): no,b,g=SEC[k];C[k]=(coro2(no,b,n,sem+hash_[k],g,205. if g else (247. if k=='cie' else base)),sum(x[2] for x in no)*60/b,b)
    T=sum(C[k][1]+60/C[k][2]*0 for k in orden);d=np.zeros((int(T*SR),2));per=np.zeros_like(d);t=0
    for k in orden:
        y,L,b=C[k];B=60/b;y=y/np.sqrt((y**2).mean())*.17;pon(d,y,t-.15);nb=int(round(L/B))
        for i in range(nb):
            u=t+i*B
            if k in('vam','lo'):
                if i%2==0: pon(per,bombo(),u,bg)
                if i%8==7: pon(per,bombo(74),u-B*.5,bg*.7)
                pon(per,palmas(),u+(B if i%2==0 else 0),pg*.8) if i%2==0 else None
            elif k=='cie':
                if i%3==0: pon(per,bombo(),u,bg)
                else: pon(per,palmas(),u,pg*.55)
            elif k=='bir':
                if i%4<2: pon(per,bombo(),u,bg)
                else: pon(per,palmas(40,.016),u,pg*1.4);pon(per,bombo(80),u,bg*.6)
            elif k=='sev':
                m=i%8
                if m in(0,1,2): pon(per,bombo(),u,bg)
                if m in(4,5,6): pon(per,palmas(40,.018),u,pg*1.5);pon(per,bombo(80),u,bg*.75)
            else:
                pon(per,bombo(),u,bg)
                if i%8 in(3,): pon(per,bombo(80),u+B*.5,bg*.7)
        t+=L
    for _ in range(sil): x=silbido();p=rg.rand();pon(per,x[:,None]*np.array([1-p,p]),rg.uniform(0,T),rg.uniform(.03,.11))
    q=d+per;q=np.concatenate([q[-int(3*SR):],q]);q=rev(q,H,w)[int(3*SR):]
    if fondo: r=rumor(T,14,2);q+=r/np.sqrt((r**2).mean())*fondo
    return q
hash_={'cie':15,'bir':16,'vam':11,'lo':12,'sev':13,'bot':14}
HC=ir(.9,.012,[(.07,.35),(.13,.2)]);HE=ir(2.6,.03,[(.16,.4),(.31,.25)])
if 'g' in sys.argv[1]: guarda('grada',montaje(['cie','sev','vam','bir','bot'],84,40,HE,.52,.68,.42,.010),72)
if 'c' in sys.argv[1]: guarda('corteo',montaje(['sev','cie','bot','vam','bir'],54,60,HC,.6,.85,.42,.02),64)
if 'p' in sys.argv[1]: guarda('grupo',montaje(['cie','sev'],9,80,HC,.28,.55,.30,.0,sil=3),48)
if 'r' in sys.argv[1]: x=rumor(16,44);guarda('rumor',x*.6+rev(x,HC,.8)*.4,48)
if 'o' in sys.argv[1]:   # rugido de gol/salida: vocal sostenida con cientos de voces
    no=[('_ˈe',0,1)];L=int(6*SR);d=np.zeros((L,2))
    for i in range(110):
        r=np.random.RandomState(900+i);v=int(r.randint(4));dur=r.uniform(2.6,4.6);y=canta([(r.choice(['_ˈe','_ˈo','_βˈa']),r.uniform(-3,8),dur)],v,r.uniform(.86,1.14),1 if v==3 else 0,r,60,r.uniform(230,330),True);t=abs(r.normal(0,.28));p=r.rand();n=min(len(y),L-int(t*SR));k=int(t*SR);d[k:k+n]+=y[:n,None]*np.array([1-p,p])*r.uniform(.3,1)*np.minimum(1,np.arange(n)/SR/.25)[:,None]
    a=rg.normal(0,1,(L,2));a=np.stack([sosfilt(butter(2,[500,2600],'band',fs=SR,output='sos'),a[:,c]) for c in(0,1)],1)*(np.minimum(1,np.arange(L)/SR/.5)*np.exp(-np.arange(L)/SR/2.2))[:,None];d=d/d.std()+a/a.std()*.55;guarda('rugido',rev(d,HE,.9)*np.minimum(1,(L-np.arange(L))/SR/1.5)[:,None],56)
if 'v' in sys.argv[1]:   # frases de la calle
    F=[('tif1',0,'ˈetʃanos una mˈano. kwˈal sakˈamos ˈoi?',1),('tif2',2,'aʝˈa βˈa la lˈona! aɾˈiβa esas mˈanos!',1),('d1',1,'ˈoi no se tɾaβˈaxa, ˈoi no se kˈome, ˈoi ˈes dˈeɾβi',1),('d2a',3,'papˈa, ja se βˈe el kˈampo?',1.1),('d2b',2,'al fˈondo. no βˈes los fˈokos?',1),('d3a',0,'poɾ dˈonde ˈentɾas?',1),('d3b',1,'poɾ la βˈejnte tɾˈes, kon los ðe sjˈempɾe',1),('d4',2,'eskˈutʃa. los ˈojes?',.95),('d5',1,'ke ja βjˈenen poɾ lwˈis aɾˈenas!',1.1),('d6',0,'kaɾnˈe en la mˈano, seɲˈoɾes',1),('d7',1,'ʎˈeβo tˈoða la βˈiða βinjˈendo, i mˈiɾa kˈomo tˈenɣo los pˈelos',1),('bar1',0,'ˈombɾe, el ke faltˈaβa! ke se kaljˈenta',1),('bar2',2,'poɾ los ke ˈoi no pwˈeðen estˈaɾ',.88),('bar3',0,'bˈamonos, ke empjˈeθa',1),('bus1',1,'aˈi βjˈenen! ke se entˈeɾe tˈoða seβˈiʎa!',1.05),('pue1',3,'kwˈal te pˈonɣo, aɾtˈista?',1),('pue2',3,'kon ˈesa no ˈemos peɾðˈiðo ˈun dˈeɾβi',1),('pre1',2,'bufˈandas! bandˈeɾas! pˈipas!',.9),('meg',1,'bˈamos, mˈas fwˈeɾte! ke no se ˈoje!',.95),('niño',3,'mˈiɾa, papˈa! laz βeŋɡˈalas!',1.1)]
    for n,v,t,s in F:
        x=recorta(tts(t if t[-1] in'?!' else t+'.',VO[v],s),.02);x=x/np.sqrt(np.mean(x**2))*.16
        if n in('tif2','d5','bus1','pre1','bar1','niño'): x=np.tanh((x+sosfilt(butter(2,[1200,4500],'band',fs=SR,output='sos'),x)*.8)*1.8)
        if n in('d2a','niño'):   # voz infantil
            f0,tt=pw.harvest(x,SR,f0_ceil=500,frame_period=FP);sp=pw.cheaptrick(x,f0,tt,SR);ap=pw.d4c(x,f0,tt,SR);k=np.arange(sp.shape[1]);sp=np.array([np.interp(k/1.24,k,q) for q in sp]);x=pw.synthesize(f0*1.38,sp.copy(order='C'),ap,SR,FP)
        if n=='meg': x=np.tanh(sosfilt(butter(3,[480,3300],'band',fs=SR,output='sos'),x)*7)*.4
        x=np.concatenate([x,np.zeros(int(.5*SR))]);y=np.repeat(x[:,None],2,1);y=rev(y,HE if n=='meg' else HC,.35 if n=='meg' else .16);nn=n.replace('ñ','n');y=y.mean(1);y=y/abs(y).max()*.9;sf.write(f'/tmp/voz/v_{nn}.wav',y,SR);subprocess.run(['ffmpeg','-loglevel','error','-y','-i',f'/tmp/voz/v_{nn}.wav','-codec:a','libmp3lame','-b:a','40k',O+f'v_{nn}.mp3'],check=True)
    print('voces',flush=True)
