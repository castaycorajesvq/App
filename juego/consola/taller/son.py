import numpy as np,subprocess,os
R=44100;rg=np.random.default_rng(4);os.makedirs('out',exist_ok=True)
def lee(f):
    if not f.startswith('/'): f='s/'+f+'.wav'
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,'<f4').astype('f8').reshape(-1,2)
    m=np.abs(x).max(1);i=int(np.argmax(m>m.max()*.03));return x[max(0,i-40):]/m.max()
def filt(x,a): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(R),'-ac','2','-i','-','-af',a,'-f','f32le','-'],input=x.astype('<f4').tobytes(),capture_output=True).stdout,'<f4').astype('f8').reshape(-1,2)
def tono(x,st): k=2**(st/12);t=np.arange(0,len(x)-1,k);return np.stack([np.interp(t,np.arange(len(x)),x[:,c]) for c in(0,1)],1)
def apaga(x,ini,tau): t=np.arange(len(x))/R;return x*np.where(t<ini,1,np.exp(-(t-ini)/tau))[:,None]
def pan(x,p): return x*np.array([np.cos((p+1)*np.pi/4),np.sin((p+1)*np.pi/4)])*1.414
def ir(seg,cor,pre=.018):
    n=int(seg*1.4*R);t=np.arange(n)/R;x=rg.standard_normal((n,2))*np.exp(-t*6.9/seg)[:,None];x=filt(x,f'lowpass=f={cor}:p=1,highpass=f=170');x=np.r_[np.zeros((int(pre*R),2)),x];return x/np.sqrt((x**2).sum(0).mean())
def rev(x,I):
    n=1<<int(np.ceil(np.log2(len(x)+len(I))));return np.stack([np.fft.irfft(np.fft.rfft(x[:,c],n)*np.fft.rfft(I[:,c],n),n) for c in(0,1)],1)[:len(x)]
class Mix:
    def __init__(s,seg): s.d=np.zeros((int(seg*R),2));s.w=np.zeros_like(s.d)
    def pon(s,x,t,v,w=0,p=0):
        i=int(t*R);y=pan(x,p)*v;n=min(len(y),len(s.d)-i);s.d[i:i+n]+=y[:n];s.w[i:i+n]+=y[:n]*w
def fin(x,n,pk=.84,br='128k',cola=.35):
    k=int(cola*R);x=x.copy();x[-k:]*=(np.linspace(1,0,k)**1.6)[:,None];x=filt(x,'highpass=f=32');x=x/np.abs(x).max()*1.25;x=np.tanh(x)/np.tanh(1.25);x*=pk/np.abs(x).max()
    b=x.astype('<f4').tobytes()
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-c:a','libmp3lame','-b:a',br,f'out/{n}.mp3'],input=b);subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-',f'out/{n}.wav'],input=b);return x
SALA=ir(2.6,5200);CORTA=ir(.5,3800,.004)
bd=lambda k:lee('bassdrum_hit_'+k)
harp={'E1':'KSHarp_E1_f1','E3':'KSHarp_E3_f1','B1':'KSHarp_B1_f1','B3':'KSHarp_B3_f1','F4':'KSHarp_F4_f1','E5':'KSHarp_E5_f1','G5':'KSHarp_G5_f1','A4':'KSHarp_A4_f1','D4':'KSHarp_D4_f1','G3':'KSHarp_G3_f1','B5':'KSHarp_B5_f1'}
H=lambda n,st=0:tono(lee(harp[n]),st) if st else lee(harp[n])
P=lambda n,st=0:tono(lee('JHPiano_Sus_Close_'+n+'_rr1'),st) if st else lee('JHPiano_Sus_Close_'+n+'_rr1')
CH=lambda n,st=0:tono(lee('sus_'+n+'_r01_main'),st) if st else lee('sus_'+n+'_r01_main')
clap=[lee(f'/tmp/s1/w/cl{i}.wav') for i in(1,2,3,4)]
def palma(n=5,ab=.012):
    y=np.zeros((int(.5*R),2))
    for i in range(n):
        c=pan(tono(clap[rg.integers(4)],rg.uniform(-1.5,1)),rg.uniform(-.7,.7));o=int(abs(rg.normal(0,ab))*R);m=min(len(c),len(y)-o);y[o:o+m]+=c[:m]*rg.uniform(.5,1)
    return y/np.abs(y).max()
# ---- LA FIRMA: CAS-TA · y · CO-RA-JE  (mi – fa – sol#: el quiebro andaluz)
T=dict(CAS=0.,TA=.30,Y=.36,CO=.98,RA=1.24,JE=1.66)
def firma():
    m=Mix(5.4)
    golpe=lambda x:apaga(filt(x,'lowpass=f=2600,equalizer=f=62:t=q:w=1.1:g=5'),.16,.17)
    b=golpe(bd('ff'));b2=golpe(tono(bd('f'),1.5));t1=apaga(tono(lee('Timpani1_Hit_v3_rr3_Sum'),0),.12,.16)
    m.pon(b,T['CAS'],1.0,.10);m.pon(b2,T['TA'],.78,.10);m.pon(t1,T['CAS'],.22,.2);m.pon(t1,T['TA'],.16,.2)
    m.pon(apaga(P('E1_vl3'),.3,.5),T['CAS'],.42,.15);m.pon(apaga(P('E1_vl2'),.3,.45),T['TA'],.28,.15)
    cj=lambda n:apaga(filt(lee('Cajon_hit1_'+n),'highpass=f=120,lowpass=f=4200'),.07,.06)
    m.pon(cj('fff_rr1'),T['CAS'],.95,.12);m.pon(cj('f_rr1'),T['TA'],.80,.12);m.pon(cj('fff_rr2'),T['JE'],.30,.2)
    # Y: el aire. Acorde de mi mayor al revés que se abre hasta CO
    ac=Mix(1.0)
    for n,st,v in(('E3',0,.7),('B3',0,.6),('E5',-12,.5),('G5',-11,.45),('B5',-12,.35)): ac.pon(H(n,st),0,v)
    r=ac.d[:int((T['CO']-T['Y'])*R)][::-1].copy();r*=(np.linspace(0,1,len(r))**1.5)[:,None];r/=np.abs(r).max();m.pon(filt(r,'lowpass=f=5200'),T['Y'],.30,.35)
    cy=lee('susCymb1_cresc_1.5s');i=int(np.abs(cy).max(1).argmax());cy=cy[max(0,i-int(.62*R)):i];cy*=(np.linspace(0,1,len(cy))**1.2)[:,None];m.pon(filt(cy,'highpass=f=1800,lowpass=f=9000'),T['CO']-len(cy)/R,.07,.4)
    # CO – RA – JE: arpa, piano y campana de mano a la vez, como un solo instrumento
    def voz(t,h,p,c,v,seg,w=.35,tau=.5):
        m.pon(apaga(h,seg,tau),t,.58*v,w,-.08);m.pon(apaga(p,seg,tau),t+.004,.42*v,w,.10);m.pon(apaga(c,seg+.1,tau*1.6),t+.002,.34*v,w*1.3)
    voz(T['CO'],H('E5'),P('E5_vl3'),CH('E4'),.72,.16,.28,.09)
    voz(T['RA'],H('E5',1),P('E5_vl3',1),CH('E4',1),.95,.30,.09,.06)
    voz(T['JE'],H('G5',1),P('Gs5_vl3'),CH('Gs4'),1.18,2.4,.45,.7);m.pon(apaga(CH('Gs3'),2.2,.8),T['JE'],.20,.5,-.3);m.pon(apaga(CH('E4'),2.2,.8),T['JE']+.03,.13,.5,.3)
    # el bajo: mi, fa y vuelta a mi
    m.pon(apaga(P('E2_vl2',1),.32,.10),T['RA'],.34,.2);m.pon(apaga(H('E3',1),.3,.12),T['RA'],.24,.3)
    # JE: rasgueo de mi mayor
    for i,(x,v) in enumerate(((H('E1'),.55),(H('B1'),.42),(H('E3'),.46),(H('G3',1),.36),(H('B3'),.38),(H('E5',-12),.36),(H('A4',-1),.30))): m.pon(apaga(x,2.2,.8),T['JE']-.012+i*.017,v*.62,.4,-.45+i*.15)
    m.pon(apaga(P('E1_vl3'),2.2,.8),T['JE'],.50,.2);m.pon(apaga(P('E2_vl3'),2.2,.8),T['JE'],.34,.3)
    m.pon(golpe(bd('ff')),T['JE'],.62,.2);m.pon(palma(3),T['RA'],.13,.5);m.pon(palma(7),T['JE'],.20,.7)
    og=tono(lee('NT5_PedalQuiet_Ds1_rr1'),1)[int(.4*R):int(4.2*R)];e=np.minimum(1,np.arange(len(og))/R/.5)*np.exp(-np.maximum(0,np.arange(len(og))/R-1.6)/.7);m.pon(filt(og*e[:,None],'lowpass=f=900'),T['JE'],.10,.3)
    return m.d+rev(m.w,SALA)*.95
x=firma();x*=np.where(np.arange(len(x))/R<3.4,1,np.exp(-(np.arange(len(x))/R-3.4)/.55))[:,None];F=fin(x,'firma',.88)
# ---- el cartucho: roce de la guía, tope y enganche
w=lambda n:lee('wood_click_'+n)
def mete():
    m=Mix(.75);ro=lee('bassdrum_rub12');ro=filt(ro[int(.3*R):int(.52*R)],'highpass=f=700,lowpass=f=3800');ro*=np.hanning(len(ro))[:,None];ro/=np.abs(ro).max();m.pon(ro,0,.16,.2)
    m.pon(apaga(filt(lee('Cajon_hit1_f_rr1'),'lowpass=f=1500,equalizer=f=110:t=q:w=1:g=6'),.05,.05),.17,.95,.25)
    m.pon(apaga(filt(tono(w('ff'),-9),'lowpass=f=3600'),.02,.03),.17,.50,.25);m.pon(apaga(filt(tono(w('f_rr1'),-3),'lowpass=f=6000'),.012,.02),.232,.34,.3)
    m.pon(apaga(filt(bd('mf1'),'lowpass=f=220'),.06,.06),.17,.5)
    return m.d+rev(m.w,CORTA)*.8
fin(mete(),'mete',.62,'96k',.2)
def saca():
    m=Mix(.6);m.pon(apaga(filt(tono(w('f_rr2'),-2),'lowpass=f=6000'),.012,.02),0,.5,.3);m.pon(apaga(filt(lee('Cajon_hit3_mp_rr1'),'lowpass=f=1800'),.03,.04),.05,.5,.3)
    ro=lee('bassdrum_rub12');ro=filt(ro[int(.5*R):int(.68*R)],'highpass=f=700,lowpass=f=3800');ro*=np.hanning(len(ro))[:,None];ro/=np.abs(ro).max();m.pon(ro,.05,.16,.2);return m.d+rev(m.w,CORTA)*.8
fin(saca(),'saca',.42,'96k',.15)
