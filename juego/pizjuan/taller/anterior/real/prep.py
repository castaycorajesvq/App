import cv2,numpy as np,json
O='o/'
S=dict(esq='656ac83b',gente='795f88af',puerta='94f92455',band='af693ca4',lona1='0e7cf4e2',lona2='2695c275')
gb=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
def poly(h,w,P,s=6):
    m=np.zeros((h,w),np.float32);cv2.fillPoly(m,[np.array([(int(x*w),int(y*h)) for x,y in P])],1);return gb(m,s)
for n,f in S.items():
    a=cv2.imread(f+'.jpg');h,w=a.shape[:2];d0=np.load(f+'_d.npy');d=cv2.resize(d0,(w,h),interpolation=cv2.INTER_CUBIC).clip(0,1).astype(np.float32)
    # bordes de profundidad pegados a los de la foto
    d=cv2.ximgproc.guidedFilter(a,d,6,30) if hasattr(cv2,'ximgproc') else cv2.medianBlur(d,5)
    hs=cv2.cvtColor(a,cv2.COLOR_BGR2HSV);V=hs[...,2]/255.;Sa=hs[...,1]/255.;yy,xx=np.mgrid[0:h,0:w].astype(np.float32);u,v=xx/w,yy/h
    if n=='gente':   # personas ajenas: el gentío del fondo queda fuera de foco, como con un objetivo
        m=((v>.405)&(d<.62)).astype(np.float32);m=np.maximum(m,poly(h,w,[(.31,.36),(.47,.36),(.47,.47),(.31,.47)],4));m=gb(m,5)[...,None]*np.clip((v-.40)/.03,0,1)[...,None]
        fino=(d>.62).astype(np.float32);k=(gb((1-fino)+1e-4,11)[...,None]);bl=gb(a.astype(np.float32)*(1-fino)[...,None],11)/np.maximum(k,1e-3);a=(a*(1-m)+bl*m).clip(0,255).astype('u1')
    # capas
    k=int(w*.045)|1;dm=cv2.erode(cv2.resize(d,(w//2,h//2)),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)));dm=cv2.resize(gb(dm,k*.25),(w,h));dif=d-dm;fg=((dif>.085)).astype('u1')
    fg=cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((3,3),'u1'));al=gb(fg.astype(np.float32),1.4)
    # fondo: rellenar el borde tras lo cercano
    sm=(w//2,h//2);mk=cv2.dilate(cv2.resize(fg,sm,interpolation=cv2.INTER_NEAREST),np.ones((9,9),'u1'));bg=cv2.inpaint(cv2.resize(a,sm,interpolation=cv2.INTER_AREA),mk*255,7,cv2.INPAINT_TELEA);bg=cv2.resize(bg,(w,h),interpolation=cv2.INTER_CUBIC);M=gb(cv2.resize(mk,(w,h)).astype(np.float32),2)[...,None];bg=(a*(1-M)+bg*M).clip(0,255).astype('u1')
    db=np.where(cv2.resize(mk,(w,h))>0,dm,d).astype(np.float32);db=gb(db,3)
    # qué se mueve: R gente, G tela, B cielo ; luces aparte
    R=np.zeros((h,w),np.float32);G=R.copy();B=R.copy();L=R.copy()
    if n=='esq': B=(gb(((d<.02)&(V>.4)&(v<.45)).astype(np.float32),5));G=poly(h,w,[(0,.39),(.22,.39),(.26,.62),(.52,.71),(.3,.86),(0,.86)],14)*.5+poly(h,w,[(.72,.62),(1,.5),(1,.8),(.74,.78)],14)*.5
    if n=='gente': R=np.clip(gb((v>.40).astype(np.float32),20),0,1);G=poly(h,w,[(.28,0),(1,0),(1,.36),(.6,.36),(.42,.22),(.28,.12)],18)*.5+poly(h,w,[(0,.02),(.1,.02),(.1,.24),(0,.25)],12)*.5
    if n=='puerta': B=gb(((d<.015)&(hs[...,0]>85)&(hs[...,0]<130)|((d<.012)&(V>.75))).astype(np.float32),5)*(v<.6)
    if n=='band':
        fl=((v>.70)&(((V>.72)&(Sa<.28))|((Sa>.75)&(V>.55)&((hs[...,0]<8)|(hs[...,0]>168))))).astype('u1');fl=cv2.morphologyEx(fl,cv2.MORPH_CLOSE,np.ones((25,25),'u1'));G=gb(cv2.dilate(fl,np.ones((13,13),'u1')).astype(np.float32),9)*np.clip((v-.68)/.04,0,1)*poly(h,w,[(.07,.70),(.30,.68),(.62,.80),(.76,.93),(.84,1),(0,1),(0,.76)],10)
        c=poly(h,w,[(0,.17),(.4,.2),(.47,.36),(0,.68)])+poly(h,w,[(.4,.18),(.75,.18),(.74,.37),(.47,.36)])+poly(h,w,[(.78,.2),(1,.12),(1,.98),(.72,.38)])+poly(h,w,[(0,.74),(.2,.74),(1,.94),(1,1),(0,1)]);R=np.clip(c,0,1);B=gb(((v<.17)&(V>.75)&(Sa<.35)).astype(np.float32),6)
    if n.startswith('lona'):
        ln=[(0,.565),(.3,.63),(.62,.71),(.72,.735),(1,.815),(1,1),(0,1)] if n=='lona1' else [(0,.77),(.2,.79),(.5,.865),(.75,.94),(1,1),(0,1)]
        G=poly(h,w,ln,16);B=gb(((d<.03)&(v<.36)&(hs[...,0]>8)).astype(np.float32),6)*(1-np.clip((V-.8)*5,0,1))
        c=[[(0,.40),(.45,.34),(.52,.41),(.28,.62),(0,.57)],[(.45,.33),(1,.23),(1,.78),(.77,.41),(.52,.41)]] if n=='lona1' else [[(0,.505),(.38,.505),(.46,.59),(.13,.77),(0,.77)],[(.4,.5),(1,.45),(1,.97),(.67,.58),(.46,.59)]]
        R=np.clip(sum(poly(h,w,p) for p in c),0,1)*(1-G)
    L=gb(((V>.96)&(Sa<.25)&(v<(.38 if n=='lona1' else .47))).astype(np.float32),2)*(0 if n in('gente','esq','puerta','band') else 1)
    mv=np.stack([B,G,R],2)   # BGR -> R=gente
    esc=2048/max(h,w);wh=(round(w*esc),round(h*esc)) if esc<1 else (w,h);q=lambda x,s=1:cv2.resize(x,(round(wh[0]*s),round(wh[1]*s)),interpolation=cv2.INTER_AREA)
    W=lambda k,x,c:cv2.imwrite(O+f'{n}_{k}.webp',x,[cv2.IMWRITE_WEBP_QUALITY,c])
    W('c',q(a),84);W('f',q(bg),74)
    W('d',np.stack([(q(al,.5)*255).clip(0,255),(q(db,.5)*255).clip(0,255),(q(d,.5)*255).clip(0,255)],2).astype('u1'),92)  # R=prof, G=prof fondo, B=recorte
    W('m',(q(mv,.25)*255).clip(0,255).astype('u1'),88);W('l',(q(L,.5)*255).clip(0,255).astype('u1'),80)
    print(n,wh,round(float(fg.mean()),3))
    cv2.imwrite(f'dbg_{n}.jpg',cv2.resize(np.hstack([a,bg,np.repeat((al*255).astype('u1')[...,None],3,2),(mv*255).clip(0,255).astype('u1')]),None,fx=.3,fy=.3))
