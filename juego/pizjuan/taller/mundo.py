import numpy as np, math, random, json, sys, time
random.seed(11)
MATS=['ladrillo','revoco','acera','asfalto','hormigon','liso','ventanas','bajos','rotulos','mosaico','coche','cristal','cesped','malla','fachada']
BAL=[]
class G:
    def __init__(s): s.q=[]
    def Q(s,m,p,uv=None,c=(1,1,1),e=(0,0,0),k=1.0,lm=True):
        p=np.array(p,float)
        if uv is None:
            a=np.linalg.norm(p[1]-p[0]);b=np.linalg.norm(p[3]-p[0]);esc={'ladrillo':2,'revoco':2.4,'acera':1.6,'asfalto':3.2,'malla':1,'hormigon':4,'liso':1,'coche':1,'cristal':1}.get(m,1)
            n=np.cross(p[1]-p[0],p[3]-p[0]);n=np.abs(n/max(np.linalg.norm(n),1e-9))
            if n[1]>.7: uv=[(q[0]/esc,q[2]/esc) for q in p]
            elif n[0]>.7: uv=[(q[2]/esc,q[1]/esc) for q in p]
            else: uv=[(q[0]/esc,q[1]/esc) for q in p]
        s.q.append((MATS.index(m),p,np.array(uv,float),c,e,k,lm))
    def box(s,m,x0,x1,y0,y1,z0,z1,c=(1,1,1),sin='',e=(0,0,0),k=1.0):
        F={'t':[(x0,y1,z1),(x1,y1,z1),(x1,y1,z0),(x0,y1,z0)],'b':[(x0,y0,z0),(x1,y0,z0),(x1,y0,z1),(x0,y0,z1)],'f':[(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)],'k':[(x1,y0,z0),(x0,y0,z0),(x0,y1,z0),(x1,y1,z0)],'l':[(x0,y0,z0),(x0,y0,z1),(x0,y1,z1),(x0,y1,z0)],'r':[(x1,y0,z1),(x1,y0,z0),(x1,y1,z0),(x1,y1,z1)]}
        for n,p in F.items():
            if n not in sin: s.Q(m,p,None,c,e,k)
    def cil(s,m,x,z,y0,y1,r0,r1,n=8,c=(1,1,1),tapa=False,k=1.0):
        for i in range(n):
            a,b=i/n*2*math.pi,(i+1)/n*2*math.pi;s.Q(m,[(x+r0*math.sin(a),y0,z+r0*math.cos(a)),(x+r0*math.sin(b),y0,z+r0*math.cos(b)),(x+r1*math.sin(b),y1,z+r1*math.cos(b)),(x+r1*math.sin(a),y1,z+r1*math.cos(a))],None,c,k=k)
            if tapa: s.Q(m,[(x,y1,z),(x+r1*math.sin(a),y1,z+r1*math.cos(a)),(x+r1*math.sin(b),y1,z+r1*math.cos(b)),(x,y1,z)],None,c,k=k)
CAL=[(1,.62,.30),(1,.72,.45),(1,.55,.24),(.75,.85,1),(1,.80,.58)]
class Loc:
    """plano de fachada: u a lo largo, v arriba, o hacia fuera"""
    def __init__(s,g,O,n): s.g=g;s.O=np.array(O,float);s.n=np.array(n,float);s.d=np.array([n[2],0,-n[0]],float)
    def P(s,u,v,o): return s.O+u*s.d+np.array([0,v,0])+o*s.n
    def r(s,m,u0,u1,v0,v1,o=0,uv=None,c=(1,1,1),e=(0,0,0),k=1.0): 
        if u1-u0>1e-3 and v1-v0>1e-3: s.g.Q(m,[s.P(u0,v0,o),s.P(u1,v0,o),s.P(u1,v1,o),s.P(u0,v1,o)],uv,c,e,k)
    def caja(s,m,u0,u1,v0,v1,o0,o1,c=(1,1,1),e=(0,0,0),k=1.0,sin=''):
        P=s.P
        for n,q in {'f':[P(u0,v0,o1),P(u1,v0,o1),P(u1,v1,o1),P(u0,v1,o1)],'t':[P(u0,v1,o1),P(u1,v1,o1),P(u1,v1,o0),P(u0,v1,o0)],'b':[P(u0,v0,o0),P(u1,v0,o0),P(u1,v0,o1),P(u0,v0,o1)],'l':[P(u0,v0,o0),P(u0,v0,o1),P(u0,v1,o1),P(u0,v1,o0)],'r':[P(u1,v0,o1),P(u1,v0,o0),P(u1,v1,o0),P(u1,v1,o1)]}.items():
            if n not in sin: s.g.Q(m,q,None,c,e,k)
def celda(i,c=4,f=4,mg=.004): x,y=i%c,i//c; return[(x/c+mg,1-(y+1)/f+mg),((x+1)/c-mg,1-(y+1)/f+mg),((x+1)/c-mg,1-y/f-mg),(x/c+mg,1-y/f-mg)]
LUZ=[i for i in range(16) if i%4!=0 and i not in(5,10,15)];BRI={i:[.9,.9,.8,.35,.3,1,.7,.7,.9,.5,.6,.4,.5,.4,.3,.2][i] for i in range(16)}
def hueco(L,m,c,U0,U1,V0,V1,u0,u1,v0,v1,cel,atlas='ventanas',pr=.2,emi=1.0):
    r=L.r;r(m,U0,U1,V0,v0,c=c);r(m,U0,U1,v1,V1,c=c);r(m,U0,u0,v0,v1,c=c);r(m,u1,U1,v0,v1,c=c)
    P=L.P;cr=(.75,.74,.72);g=L.g
    g.Q('revoco',[P(u0,v0,0),P(u0,v0,-pr),P(u0,v1,-pr),P(u0,v1,0)],None,cr,k=.6);g.Q('revoco',[P(u1,v0,-pr),P(u1,v0,0),P(u1,v1,0),P(u1,v1,-pr)],None,cr,k=.6);g.Q('revoco',[P(u0,v1,-pr),P(u1,v1,-pr),P(u1,v1,0),P(u0,v1,0)],None,cr,k=.6);g.Q('revoco',[P(u0,v0,0),P(u1,v0,0),P(u1,v0,-pr),P(u0,v0,-pr)],None,cr,k=.6)
    if atlas=='ventanas': e=tuple(np.array(CAL[cel%5])*BRI[cel]*2.2*emi) if cel in LUZ else(0,0,0);r('ventanas',u0,u1,v0,v1,-pr,celda(cel),(1,1,1),e,.5)
    else: e={2:(1.9,1.5,1.1),3:(1.6,1.6,1.9),5:(1.9,1.7,1.4),6:(.7,.5,.32),7:(1.5,1.7,1.9)}.get(cel,(0,0,0));r('bajos',u0,u1,v0,v1,-pr,celda(cel,4,2),(1,1,1),e,.6)
def edificio(g,O,n,w,pl,est,bajos=None,luces=.55,emi=1.0,det=True):
    L=Loc(g,O,n);m,col=est;hb=4.0;hp=3.05;nb=max(2,int(round(w/3.3)));bw=w/nb;H=hb+pl*hp
    zoc=(.62,.58,.54)
    if bajos is not None:
        ub=np.linspace(0,w,len(bajos)+1)
        for i,b in enumerate(bajos):
            a,z=ub[i],ub[i+1]
            if b is None: continue
            hueco(L,'hormigon' if m=='ladrillo' else 'revoco',zoc,a,z,0,hb,a+.35,z-.35,.05,3.45,b,'bajos',.32)
    else: L.r('hormigon',0,w,0,hb,c=zoc)
    L.caja('hormigon',0,w,hb-.12,hb+.16,0,.14,c=(.8,.78,.75),k=.6)
    tipo=[random.choice(['v','b','b','v']) for _ in range(nb)];tc=random.choice([(.45,.07,.09),(.62,.50,.33),(.30,.32,.36),(.55,.24,.10)])
    for f in range(pl):
        v=hb+f*hp
        for b in range(nb):
            a=b*bw;c=random.choice(LUZ) if random.random()<luces else random.choice([0,4,8,12,5,10,15]);bal=tipo[b]=='b' and det
            if bal: hueco(L,m,col,a,a+bw,v,v+hp,a+.5,a+bw-.5,v+.12,v+2.35,c,emi=emi)
            else: hueco(L,m,col,a,a+bw,v,v+hp,a+bw/2-.75,a+bw/2+.75,v+1.0,v+2.35,c,emi=emi)
            if bal:
                BAL.append([round(float(q),2) for q in L.P(a+bw/2,v+.1,.5)]+[int(L.n[0])])
                L.caja('hormigon',a+.18,a+bw-.18,v-.10,v+.10,0,1.0,c=(.85,.83,.80),k=.7)
                cr=(.10,.10,.11) if m=='ladrillo' else(.75,.74,.72)
                L.caja('liso',a+.2,a+bw-.2,v+1.02,v+1.08,.93,.99,c=cr,k=.4)
                nn=int((bw-.4)/.15)
                for i in range(nn+1): u=a+.2+(bw-.4)*i/nn;L.r('liso',u-.012,u+.012,v+.1,v+1.03,.96,c=cr,k=.25)
                for u,s in((a+.2,1),(a+bw-.2,-1)):
                    for i in range(6): o=.08+.88*i/6;q=[L.P(u,v+.1,o),L.P(u,v+.1,o+.024),L.P(u,v+1.03,o+.024),L.P(u,v+1.03,o)];g.Q('liso',q,None,cr,k=.2);g.Q('liso',q[::-1],None,cr,k=.2)
                x=random.random()
                if x<.30:   # toldo
                    q=[L.P(a+.3,v+1.75,1.05),L.P(a+bw-.3,v+1.75,1.05),L.P(a+bw-.3,v+2.55,.03),L.P(a+.3,v+2.55,.03)];g.Q('liso',q,None,tc);g.Q('liso',[q[1],q[0],q[3],q[2]],None,tc);L.r('liso',a+.3,a+bw-.3,v+1.55,v+1.75,1.05,c=tc)
                elif x<.52: # bandera o bufanda colgada
                    u0=a+bw*random.uniform(.25,.4);
                    for i in range(5): L.r('liso',u0+i*.2,u0+(i+1)*.2,v+.12,v+1.1,1.0+.012*(i%2),c=(.78,.04,.07) if i%2==0 else(.92,.90,.87),k=.8)
                elif x<.7: L.caja('liso',a+.25,a+1.0,v+.1,v+.66,.12,.45,c=(.78,.78,.76),k=.5)
            else:
                L.caja('hormigon',a+bw/2-.85,a+bw/2+.85,v+.92,v+1.0,0,.12,c=(.8,.78,.75),k=.5)
                if det and random.random()<.35: L.caja('liso',a+bw/2-.4,a+bw/2+.4,v+.22,v+.78,.02,.34,c=(.76,.76,.74),k=.5)
    L.caja('hormigon',-.05,w+.05,H,H+.9,-.3,.12,c=(.72,.68,.64),k=.7);L.r('hormigon',0,w,H+.9,H+.901,0)
    if det: # bajante
        L.caja('liso',.08,.18,.2,H,.01,.11,c=(.5,.5,.5),k=.3)
    return H
LADR=('ladrillo',(1,1,1));LAD2=('ladrillo',(.82,.72,.62));CRE=('revoco',(1.0,.86,.62));BLA=('revoco',(1,.97,.92));ALB=('revoco',(.86,.50,.24));GRI=('revoco',(.80,.80,.82))
COC=[];CQ=[]
def coche(g,x,z,col,sent=1,luces=False):
    a=len(g.q);_coche(g,x,z,col,sent,luces);CQ.append((a,len(g.q)));COC.append([x,z,sent]+list(col))
def _coche(g,x,z,col,sent=1,luces=False):
    pf=[(-2.05,.35),(-2.1,.62),(-2.0,.82),(-1.15,.96),(-.55,1.42),(.75,1.47),(1.55,1.02),(2.0,.92),(2.08,.6),(2.02,.35)]
    def P(i,s): zz,y=pf[i];w=.86 if y<.98 else .66; w=w if .5<y else .82; return(x+s*w,y,z+zz*sent)
    n=len(pf);nc=[3,5]
    for i in range(n-1):
        a,b=P(i,-1),P(i+1,-1);c,d=P(i+1,1),P(i,1);q=[a,d,c,b] if sent<0 else [d,a,b,c]
        g.Q('cristal' if i in nc else 'coche',q,None,(.03,.035,.04) if i in nc else col,k=.8)
    for s in(-1,1):
        base=[P(i,s) for i in range(n)]
        for i in range(1,n-2):
            y0=.35;A=(base[i][0],y0,base[i][2]);B_=(base[i+1][0],y0,base[i+1][2])
            if i in(3,4,5):
                m0=(x+s*.86,.97,base[i][2]);m1=(x+s*.86,.97,base[i+1][2]);tr=[A,B_,m1,m0];t2=[m0,m1,base[i+1],base[i]]
            else: tr=[A,B_,base[i+1],base[i]];t2=None
            inv=(s>0)==(sent>0)
            g.Q('coche',tr[::-1] if inv else tr,None,col,k=.7)
            if t2: g.Q('cristal',t2[::-1] if inv else t2,None,(.03,.035,.04),k=.5)
        for wz in(-1.3,1.28):
            for i in range(12):
                a,b=i/12*6.283,(i+1)/12*6.283;c=(x+s*.875,.32,z+wz*sent);p=lambda t,r:(c[0],c[1]+r*math.cos(t),c[2]+r*math.sin(t))
                for r0,r1,cc in((0,.19,(.55,.55,.57)),(.19,.32,(.03,.03,.03))): q=[p(a,r0),p(a,r1),p(b,r1),p(b,r0)];g.Q('liso',q if s<0 else q[::-1],None,cc,k=.3)
    for s in(-1,1):
        for zz,c,o in((-2.08,(1,.03,.02),-1),(2.07,(1,.95,.85),1)):
            q=[(x+s*.72-.16,.60,z+zz*sent+o*sent*.02),(x+s*.72+.16,.60,z+zz*sent+o*sent*.02),(x+s*.72+.16,.76,z+zz*sent+o*sent*.02),(x+s*.72-.16,.76,z+zz*sent+o*sent*.02)]
            g.Q('liso',q if o*sent>0 else [q[1],q[0],q[3],q[2]],None,tuple(v*.5 for v in c),tuple(v*(6 if luces else .02) for v in c),k=.4)
FAR=[];ARB=[];LAM=[]
def farola(g,x,z,s,h=7.2,p=260,brazo=1.3,c=(1,.70,.40)):
    g.cil('liso',x,z,0,.9,.11,.08,8,(.10,.12,.11),k=.5);g.cil('liso',x,z,.9,h,.065,.045,6,(.10,.12,.11),k=.5)
    x2=x+s*brazo;g.box('liso',min(x,x2),max(x,x2),h-.06,h,z-.03,z+.03,(.10,.12,.11),k=.4);g.box('liso',x2-.28,x2+.28,h-.12,h-.02,z-.13,z+.13,(.12,.13,.13),'b',k=.4)
    g.Q('liso',[(x2-.24,h-.125,z-.1),(x2+.24,h-.125,z-.1),(x2+.24,h-.125,z+.1),(x2-.24,h-.125,z+.1)],None,(1,1,1),tuple(v*26 for v in c),k=.4);FAR.append((x2,h-.2,z,p,c))
def mundo():
    A=G();B=G();C=G()
    # ---------- A · calle (d de -16 a 74)
    zf=-74;z0=16
    A.Q('asfalto',[(-5,0,z0),(5,0,z0),(5,0,zf-4),(-5,0,zf-4)],k=1.25)
    for s in(-1,1):
        a,b=(5,8.6) if s>0 else(-8.6,-5);A.Q('acera',[(a,.14,z0),(b,.14,z0),(b,.14,zf),(a,.14,zf)],k=1.25)
        q=[(s*5,0,z0),(s*5,0,zf),(s*5,.14,zf),(s*5,.14,z0)];A.Q('hormigon',q if s>0 else q[::-1],None,(.8,.8,.8),k=.7)
    X=8.2
    iz=[(15,6,LADR,[0,6,2]),(18,5,CRE,[1,6,3,0]),(16,6,LAD2,[5,6,4]),(19,6,LADR,[7,6,0,2]),(22,7,BLA,[4,6,5,1])]
    z=z0
    for w,p,e,b in iz: edificio(A,(-X,0,z),(1,0,0),w,p,e,b);z-=w
    de=[(17,5,ALB,[4,6,0]),(18,6,LAD2,[3,6,1,7]),(19,6,LADR,[0,6,5]),(17,5,CRE,[None,None,None]),(19,7,LADR,[2,6,4,0])]
    z=z0
    for w,p,e,b in de:
        z-=w;edificio(A,(X,0,z),(-1,0,0),w,p,e,b)
        if b[0] is None: zb=z;wb=w
    # bar "El Voladizo": local abierto
    L=Loc(A,(X,0,zb),(-1,0,0));w=wb;cz=(.93,.90,.82)
    for a,b in((0,.4),(5.5,5.8),(11.2,11.5),(w-.4,w)): L.caja('hormigon',a,b,0,4,-.3,.02,c=(.5,.42,.36),k=.7)
    L.r('liso',0,w,3.15,4,.03,c=(.10,.045,.03));L.r('rotulos',2.2,w-2.2,3.22,3.92,.06,[(.0,1-2/8),(1,1-2/8),(1,1-1/8),(.0,1-1/8)],(0,0,0),(1.6,1.0,.45));L.caja('liso',0,w,3.1,3.16,0,1.5,c=(.35,.05,.06));L.caja('liso',0,w,0,.02,-.3,0,c=(.4,.36,.32))
    pr=-6;P=L.P
    A.Q('acera',[P(0,.03,-.3),P(w,.03,-.3),P(w,.03,pr),P(0,.03,pr)],None,(1.2,1.0,.8));L.r('liso',0,w,0,1.3,pr,c=(.10,.22,.42));L.r('revoco',0,w,1.3,3.2,pr,c=cz);L.caja('liso',0,w,1.28,1.36,pr,pr+.04,c=(.8,.6,.2))
    A.Q('revoco',[P(0,3.2,pr),P(w,3.2,pr),P(w,3.2,0),P(0,3.2,0)],None,(.9,.86,.8));A.Q('revoco',[P(0,0,pr),P(0,0,0),P(0,3.2,0),P(0,3.2,pr)][::-1],None,cz);A.Q('revoco',[P(w,0,0),P(w,0,pr),P(w,3.2,pr),P(w,3.2,0)][::-1],None,cz)
    L.caja('liso',1.5,w-3,0,1.08,pr+1.6,pr+2.2,c=(.30,.15,.07));L.caja('liso',1.4,w-2.9,1.08,1.14,pr+1.5,pr+2.35,c=(.65,.63,.6))
    for y in(1.65,2.1,2.55):
        L.caja('liso',2,w-3.5,y-.03,y,pr,pr+.28,c=(.28,.14,.07),k=.4)
        for i in range(46):
            u=2.1+i*(w-5.8)/46;h=random.uniform(.2,.32);c=random.choice([(.5,.2,.05),(.1,.25,.08),(.6,.5,.15),(.35,.04,.04),(.7,.68,.6)]);L.caja('liso',u,u+.075,y,y+h,pr+.08,pr+.16,c=c,e=tuple(v*.35 for v in c),k=.22,sin='bt')
    for i in range(9): u=2.6+i*1.25;q=P(u,2.9,pr+1.7);A.cil('liso',q[0],q[2],2.28,2.62,.10,.13,6,(.22,.07,.04),k=.3);A.cil('liso',q[0],q[2],2.62,2.9,.13,.05,6,(.24,.09,.05),k=.3)
    for u in(2.5,6,9.5,13,15.5):
        for o in(-1.2,-3.4): q=P(u,3.05,o);A.cil('liso',q[0],q[2],2.95,3.2,.14,.03,8,(.1,.1,.1),k=.3);A.Q('liso',[P(u-.12,2.94,o-.12),P(u+.12,2.94,o-.12),P(u+.12,2.94,o+.12),P(u-.12,2.94,o+.12)],None,(1,1,1),(34,24,13),k=.4);LAM.append((*P(u,2.8,o),30,(1,.74,.42)))
    L.r('liso',6.4,8.6,1.75,2.95,pr+.05,c=(.02,.02,.02),e=(.25,.75,.3)) # tele
    BAR=[]
    for u,o in((2.4,1.5),(5.2,2.6),(8.2,1.4),(10.8,3.0),(13.6,1.7),(15.6,3.2),(4,4.6),(8.6,5.0)):
        q=P(u,0,o);y=.14 if q[0]>5 else 0;A.cil('liso',q[0],q[2],y,y+1.02,.26,.30,10,(.24,.12,.05),k=.6);A.cil('liso',q[0],q[2],y+1.02,y+1.07,.40,.40,12,(.36,.19,.08),True,k=.7);BAR.append([float(q[0]),y+1.07,float(q[2])])
    # coches, farolas y naranjos
    cc=[(.55,.56,.58),(.05,.05,.06),(.62,.60,.56),(.30,.02,.03),(.08,.12,.25),(.75,.74,.72),(.2,.2,.21)]
    for i,zz in enumerate((9.5,3.6,-2.2,-13.5,-19.3,-25.4,-36.5,-42.2,-53,-58.8)): coche(A,-4.0,zz,cc[i%7],-1)
    for i,zz in enumerate((8,1.8,-9.5,-15.4,-21.4,-62,-67.6)): coche(A,4.0,zz,cc[(i*3+2)%7],1)
    for i,zz in enumerate((6,-12,-30,-48,-66)): farola(A,-5.35,zz,1);farola(A,5.35,zz-8 if i!=2 else zz-1.2,-1)
    for x,zs in((-5.9,(-3,-20.5,-39,-57)),(5.9,(3,-7,-24,-58))):
        for zz in zs: ARB.append([x,.14,zz,random.uniform(.92,1.15)]);A.cil('liso',x,zz,.14,2.2,.11,.07,7,(.16,.12,.09),k=.6);A.box('asfalto',x-.45,x+.45,.13,.15,zz-.45,zz+.45,(.5,.36,.26),'b',k=.6)
    for s,zz in((1,-2),(-1,-33),(1,-60)): # contenedores
        c=(.24,.25,.26);A.box('liso',min(s*5.4,s*6.5),max(s*5.4,s*6.5),.2,1.35,zz-1,zz+.4,c,'b',k=.6);A.box('liso',min(s*5.3,s*6.6),max(s*5.3,s*6.6),1.35,1.5,zz-1.06,zz+.46,(.55,.08,.09),'b',k=.5)
    # ---------- B · avenida, explanada y fachada (d de 74 a 132)
    W=78
    [B.Q('acera',[(a,.14,-74),(b,.14,-74),(b,.14,-78),(a,.14,-78)],k=.9) for a,b in((-W,-5),(5,W))];B.Q('asfalto',[(-W,0,-78),(W,0,-78),(W,0,-98),(-W,0,-98)],k=.9)
    for i in range(22):
        x=-W+3+i*7.2;B.Q('liso',[(x,.012,-87.9),(x+3,.012,-87.9),(x+3,.012,-88.1),(x,.012,-88.1)],None,(.8,.8,.78),k=.5)
    for i in range(8): x=-3.8+i*1.0;B.Q('liso',[(x,.012,-79),(x+.5,.012,-79),(x+.5,.012,-97),(x,.012,-97)],None,(.78,.77,.74),k=.7)
    B.Q('acera',[(-W,.14,-98),(W,.14,-98),(W,.14,-132),(-W,.14,-132)],None,(1.18,1.20,1.22),k=.95)
    for z,n,wa,wb in((-78,-1,-W,-5),(-78,-1,5,W),(-98,1,-W,W)): q=[(wa,0,z),(wb,0,z),(wb,.14,z),(wa,.14,z)];B.Q('hormigon',q if n>0 else [q[1],q[0],q[3],q[2]],k=.5)
    for s in(-1,1):
        x=s*X
        for w,p,e,b in((20,7,LADR,[2,6,5,3]),(22,6,CRE,[7,6,2,4]),(26,8,LAD2,[5,6,3,7])):
            if s>0: edificio(B,(x+w,0,-74),(0,0,-1),w,p,e,b,.5,det=False);x+=w
            else: edificio(B,(x,0,-74),(0,0,-1),w,p,e,b,.5,det=False);x-=w
        O=(-W,0,-66) if s<0 else (W,0,-66-74)
        zz=0
        for w,p,e in((24,8,LADR),(26,7,BLA),(24,9,ALB)):
            if s<0: edificio(B,(-W,0,-66-zz),(1,0,0),w,p,e,[2,6,5],.5,det=False)
            else: edificio(B,(W,0,-66-zz-w),(-1,0,0),w,p,e,[3,6,7],.5,det=False)
            zz+=w
    for x in(-62,-44,-26,26,44,62): farola(B,x,-99.2,0,9.5,520,.01,(1,.80,.58));farola(B,x+9,-76.8,0,9.5,420,.01,(1,.80,.58))
    for x in(-20,20,-34,34): farola(B,x,-117,0,6,330,.01,(1,.84,.64))
    for x,z in((-30,-104),(-18,-104),(18,-104),(30,-104),(-42,-104),(42,-104),(-26,-124),(26,-124),(-40,-124),(40,-124),(-16,-75.8),(16,-75.8),(-30,-75.8),(30,-75.8)): ARB.append([x,.14,z,random.uniform(1.1,1.45)]);B.cil('liso',x,z,.14,2.6,.14,.09,7,(.16,.12,.09),k=.6)
    # estadio: fachada de Gol Norte. Medidas y texturas sacadas de las fotos de Alejandro (módulo 4,30 m · bajos 4,00 m · lamas 1,87 m)
    ROJ=(.62,.62,.62);AC=(.55,.55,.56);Y0=.14;EJ=[4.0,6.05,7.97,9.87,11.73,13.6,15.45,17.25]
    def cel(c,f,n=4): return[(c/n+.002,1-(f+1)/n+.002),((c+1)/n-.002,1-(f+1)/n+.002),((c+1)/n-.002,1-f/n-.002),(c/n+.002,1-f/n-.002)]
    def sub(uv,a,b,c,d):   # trozo de celda: a,b en horizontal y c,d en vertical, de 0 a 1
        x0,y0=uv[0];x1,y1=uv[2];return[(x0+(x1-x0)*p,y0+(y1-y0)*q) for p,q in((a,c),(b,c),(b,d),(a,d))]
    tu=lambda x:(x+30)/60;tv=lambda v:(v-4.0)/13.35
    def lamas(L,a,b,ua,ub,al=1):
        lisa=al==0
        for k in range(7):
            v,v1=EJ[k],EJ[k+1];P=L.P;oa,ob,s3=(.60,.36,.03) if not lisa else (.56,.56,0);q=[P(a,v+Y0,oa),P(b,v+Y0,oa),P(b,v1+Y0+s3,ob),P(a,v1+Y0+s3,ob)]
            B.Q('fachada',q,[(tu(ua),tv(v)+.004),(tu(ub),tv(v)+.004),(tu(ub),tv(v1)-.002),(tu(ua),tv(v1)-.002)],k=.9)
            if not lisa or k==0: B.Q('liso',[P(a,v+Y0,.28 if k else 0),P(b,v+Y0,.28 if k else 0),P(b,v+Y0,.60),P(a,v+Y0,.60)],None,(.08,.08,.08),k=.4)
        L.caja('hormigon',a,b,17.39,17.75,.0,.72,c=(.20,.20,.21),k=.5)
        for y in(18.2,18.65): L.caja('liso',a,b,y-.025,y+.025,.52,.57,c=AC,k=.25)
        n=max(1,int((b-a)/2.0))
        for i in range(n+1): u=a+(b-a)*i/n;L.caja('liso',u-.025,u+.025,17.75,18.67,.52,.57,c=AC,k=.2)
    L=Loc(B,(0,0,-132),(0,0,1))
    CO=[-30,-25,-20,-15,-10,-5,0,3.4,15.9,20,25,30]
    for p,q in zip(CO,CO[1:]): lamas(L,p,q,p,q,0 if p==3.4 else 1)
    # módulos de 4,30 m; el 0 es la puerta 23, centrada en x=3
    TI={-8:'m',-7:'m',-6:'se',-5:22,-4:'se',-3:'m',-2:22,-1:'se',0:23,1:'p23',2:'pk',3:'p24',4:24,5:'se',6:'m'}
    UVC={22:(0,0),23:(1,0),24:(2,0),'se':(3,0),'p23':(0,1),'p24':(1,1),'pk':(2,1),'m':(3,1)}
    def modulo(L,a,b,t,det=True):
        uv=cel(*UVC[t]);r=L.r;la=b-a
        if t in(22,23): # hueco abierto entre las hojas
            m=(a+b)/2;h=2.02;r('mosaico',a,b,h+Y0,4+Y0,0,sub(uv,0,1,h/4,1),k=1.4)
            for p,q in((a,m-1.25),(m+1.25,b)): r('mosaico',p,q,Y0,h+Y0,0,sub(uv,(p-a)/la,(q-a)/la,0,h/4),k=1.3)
            for s in(-1,1): L.caja('liso',m+s*1.25-.04,m+s*1.25+.04,Y0,h+Y0,-.22,.05,c=(.30,.03,.05),k=.5)
            for s in(-1,1):  # hoja abatida hacia fuera
                P=L.P;x=m+s*1.27;q=[P(x,Y0+.03,.02),P(x+s*.05,Y0+.03,1.15),P(x+s*.05,h+Y0,1.15),P(x,h+Y0,.02)];w=sub(uv,.30,.55,.01,h/4);B.Q('mosaico',q if s<0 else [q[1],q[0],q[3],q[2]],w,k=1);q=[q[1],q[0],q[3],q[2]];B.Q('mosaico',q if s<0 else [q[1],q[0],q[3],q[2]],w,k=1)
        elif t=='m': r('mosaico',a,b,Y0,4+Y0,0,uv,k=1.1)
        else: r('mosaico',a,b,Y0,4+Y0,0,uv,k=1.3)
        if t in(22,23,24,'se','pk'):   # marquesina de chapa con su luz
            P=L.P;x0,x1=a+.12,b-.12;v0,v1=2.80+Y0,3.02+Y0;o=1.05;c=(.66,.69,.73);L.caja('hormigon',x0,x1,v0,v1,0,o,c=c,k=.8)
            B.Q('liso',[P(a+.8,v0-.01,.35),P(b-.8,v0-.01,.35),P(b-.8,v0-.01,.47),P(a+.8,v0-.01,.47)],None,(1,1,1),(13,11.4,9.2),k=.5)
        pilar(L,a)
    def pilar(L,a):   # almohadillado rojo, con la textura del muro
        uv=cel(3,1)
        for k in range(9):
            v=k*.45+Y0;P=L.P;w=.32;o=.34;g=sub(uv,.1+.08*(k%4),.22+.08*(k%4),k/9,(k+.95)/9)
            for q in([P(a-w,v,o),P(a+w,v,o),P(a+w,v+.42,o),P(a-w,v+.42,o)],[P(a-w,v,0),P(a-w,v,o),P(a-w,v+.42,o),P(a-w,v+.42,0)],[P(a+w,v,o),P(a+w,v,0),P(a+w,v+.42,0),P(a+w,v+.42,o)]): B.Q('mosaico',q,g,k=.7)
            L.caja('liso',a-.30,a+.30,v+.42,v+.45,0,.31,c=(.10,.015,.02),k=.3,sin='tb')
    for i,t in TI.items():
        a=3-2.15+i*4.3;b=a+4.3
        if b<=-30 or a>=30: continue
        modulo(L,max(a,-30),min(b,30),t)
    for s in(-1,1):       # extremos curvos
        cx,cz,R0=s*30,-166,34
        for i in range(8):
            h0,h1=[math.radians(q*9.5) for q in(i,i+1)];p0=(cx+s*R0*math.sin(h0),cz+R0*math.cos(h0));p1=(cx+s*R0*math.sin(h1),cz+R0*math.cos(h1))
            if s<0: p0,p1=p1,p0
            l=math.dist(p0,p1);dd=((p1[0]-p0[0])/l,(p1[1]-p0[1])/l);LL=Loc(B,(p0[0],0,p0[1]),(-dd[1],0,dd[0]));inv=(i%2==0);ua,ub=(24.2,29.8) if inv else (29.8,24.2);lamas(LL,0,l,ua,ub)
            modulo(LL,0,l,('se',24,'m','pk')[i%4])
    # medallones en relieve
    izq=[(-11.7,14.8,0),(-8.9,14.8,1),(-11.7,12.95,2),(-8.9,12.95,3),(-11.7,11.1,4),(-8.9,11.1,5),(-11.7,9.2,6),(-8.9,9.2,7)];der=[(9.2,14.6,9),(9.2,12.75,11),(9.2,10.85,13),(9.2,9.0,15),(9.2,7.1,8),(12.0,14.65,10),(12.0,12.8,12),(12.0,10.9,14),(12.0,9.0,16)]
    for u,y,i in izq+der:
        x=u+9.5;y+=Y0;cu,cv=i%8/8+1/16,1-(1024+i//8*256+128)/2048;rr=.80
        for k in range(20):
            a0,a1,am=[(k+q)/20*6.28318 for q in(0,1,.5)];p=lambda a,r=rr,o=.98:(x+r*math.cos(a),y+r*math.sin(a),-132+o);t=lambda a,r=.0515:(cu+r*math.cos(a),cv+r*math.sin(a))
            B.Q('mosaico',[(x,y,-131.02),p(a0),p(am),p(a1)],[(cu,cv),t(a0),t(am),t(a1)],k=.8);q=cel(3,1);B.Q('mosaico',[p(a0),p(a0,rr,.45),p(a1,rr,.45),p(a1)],sub(q,.2,.4,.5,.6),(1.15,1,1),k=.4)
    # torres de cubierta (celosía con tirantes) sobre la fachada
    def torre(x0,x1,y1,n=5):
        G1=(.40,.40,.41)
        for z in(-134,-137):
            for x in np.linspace(x0,x1,n): B.box('liso',x-.10,x+.10,17.7,y1,z-.10,z+.10,G1,k=.3)
            for y in np.arange(20,y1+.1,2.1): B.box('liso',x0,x1,y-.07,y+.07,z-.07,z+.07,G1,k=.25)
            xs=np.linspace(x0,x1,n)
            for i in range(n-1):
                for j,y in enumerate(np.arange(17.9,y1-2,2.1)):
                    p,q=((xs[i],y),(xs[i+1],y+2.1)) if (i+j)%2 else ((xs[i+1],y),(xs[i],y+2.1));w=.055;B.Q('liso',[(p[0]-w,p[1],z+.1),(p[0]+w,p[1],z+.1),(q[0]+w,q[1],z+.1),(q[0]-w,q[1],z+.1)],None,G1,k=.2)
        for x in np.linspace(x0,x1,n):
            for y in(20,24.2,y1): B.box('liso',x-.06,x+.06,y-.06,y+.06,-137,-134,G1,k=.2)
        B.box('hormigon',x0-.3,x1+.3,y1,y1+.25,-137.3,-133.6,(.30,.30,.31),k=.3)
    torre(12,23,26.5);torre(-23,-15,25)
    # vallas rojas de acceso: tubo curvado, en grupos junto a las puertas
    def valla(x,z0=-126.6,z1=-130.2):
        T=(.80,.045,.06);r=.045;pts=[(Y0,z0),(.86,z0),(.97,z0-.05),(1.02,z0-.16),(1.02,z1+.16),(.97,z1+.05),(.86,z1),(Y0,z1)]
        def tubo(p,q):
            d=(q[0]-p[0],q[1]-p[1]);l=math.hypot(*d);n=(-d[1]/l,d[0]/l)
            for i in range(6):
                a0,a1=i/6*6.2832,(i+1)/6*6.2832;f=lambda e,a:(x+r*math.cos(a),e[0]+n[0]*r*math.sin(a),e[1]+n[1]*r*math.sin(a));qq=[f(p,a0),f(p,a1),f(q,a1),f(q,a0)];nn=np.cross(np.array(qq[1])-qq[0],np.array(qq[3])-qq[0]);am=(a0+a1)/2;ou=(math.cos(am),n[0]*math.sin(am),n[1]*math.sin(am));B.Q('liso',qq if np.dot(nn,ou)>0 else qq[::-1],None,T,k=.6)
        for p,q in zip(pts,pts[1:]): tubo(p,q)
        for z in(z0-1.2,z0-2.4): tubo((Y0,z),(1.02,z))
    for m in(-5.6,3,20.2):
        for d in(-2.9,-2.2,-1.5,1.5,2.2,2.9): valla(m+d)
    # bolardos, bloque de hormigón con pintadas y señales
    for x in(-24,-20,-16,-12,-8,8,12,16,20,24): B.box('hormigon',x-.14,x+.14,.14,.95,-99.1,-98.8,(.9,.88,.82),'b',k=.6)
    for x,z in((-13.5,-103),(13,-101.5)):
        for q in([(x-1.1,.14,z+.35),(x+1.1,.14,z+.35),(x+.95,1.05,z+.12),(x-.95,1.05,z+.12)],[(x+1.1,.14,z-.35),(x-1.1,.14,z-.35),(x-.95,1.05,z-.12),(x+.95,1.05,z-.12)],[(x-.95,1.05,z+.12),(x+.95,1.05,z+.12),(x+.95,1.05,z-.12),(x-.95,1.05,z-.12)],[(x-1.1,.14,z-.35),(x-1.1,.14,z+.35),(x-.95,1.05,z+.12),(x-.95,1.05,z-.12)],[(x+1.1,.14,z+.35),(x+1.1,.14,z-.35),(x+.95,1.05,z-.12),(x+.95,1.05,z+.12)]): B.Q('hormigon',q,None,(.9,.88,.84),k=.8)
    for x,z,c in((-6.4,-77.2,(.7,.03,.04)),(6.6,-98.9,(.04,.12,.5))):
        B.cil('liso',x,z,.14,3.0,.035,.035,6,(.55,.55,.55),k=.3)
        for i in range(16): a0,a1=i/16*6.283,(i+1)/16*6.283;B.Q('liso',[(x,2.75,z+.05),(x+.32*math.cos(a0),2.75+.32*math.sin(a0),z+.05),(x+.32*math.cos(a1),2.75+.32*math.sin(a1),z+.05),(x,2.75,z+.05)],None,c,k=.4)
        B.box('liso',x-.21,x+.21,2.70,2.80,z+.05,z+.06,(.95,.95,.95),k=.4)
    B.Q('rotulos',[(-8.15,3.1,-73.98+.0),(-11.4,3.1,-73.98),(-11.4,3.6,-73.98),(-8.15,3.6,-73.98)],[(.2,1-7/8),(.8,1-7/8),(.8,1-6/8),(.2,1-6/8)],(.02,.05,.16),(.9,.9,.95))
    # puestos de bufandas
    PU=[]
    for x,z in((-7.5,-106.5),(8.2,-109)):
        for dx in(-1.8,1.8):
            for dz in(-1,1): B.box('liso',x+dx-.03,x+dx+.03,.14,2.6,z+dz-.03,z+dz+.03,(.7,.7,.7),'tb',k=.3)
        W4=[(x-2.1,z+1.4),(x+2.1,z+1.4),(x+2.1,z-1.4),(x-2.1,z-1.4)]
        for q in range(4):
            (ax,az),(bx,bz)=W4[q],W4[(q+1)%4];pk=(x,3.7,z);B.Q('liso',[(ax,2.45,az),(bx,2.45,bz),((bx+pk[0]*3)/4,3.45,(bz+z*3)/4),((ax+pk[0]*3)/4,3.45,(az+z*3)/4)],None,(.86,.86,.88));B.Q('liso',[((ax+x*3)/4,3.44,(az+z*3)/4),((bx+x*3)/4,3.44,(bz+z*3)/4),(bx,2.44,bz),(ax,2.44,az)],None,(.86,.86,.88));B.Q('liso',[((ax+x*3)/4,3.45,(az+z*3)/4),((bx+x*3)/4,3.45,(bz+z*3)/4),pk,pk],None,(.86,.86,.88),k=.5);B.Q('liso',[(ax,2.15,az),(bx,2.15,bz),(bx,2.45,bz),(ax,2.45,az)],None,(.86,.86,.88),k=.5)
        B.box('liso',x-1.8,x+1.8,.14,.95,z-.5,z+.6,(.65,.06,.08),'b');B.Q('rotulos',[(x-1.7,.3,z+.62),(x+1.7,.3,z+.62),(x+1.7,.72,z+.62),(x-1.7,.72,z+.62)],[(.1,1-4/8),(.9,1-4/8),(.9,1-3/8),(.1,1-3/8)],(0,0,0),(1.2,1.0,.7))
        for i in range(17):
            u=x-1.7+i*.21;c=[(.80,.04,.07),(.93,.91,.88)][i%2]
            for j in range(6): B.Q('liso',[(u,2.35-(j+1)*.19,z+.95),(u+.17,2.35-(j+1)*.19,z+.95),(u+.17,2.35-j*.19,z+.95),(u,2.35-j*.19,z+.95)],None,c if j%2==0 else[(.93,.91,.88),(.80,.04,.07),(.08,.07,.07)][(i+j)%3],k=.4)
        for i in range(14): B.box('liso',x-1.6+i*.23,x-1.44+i*.23,.95,1.02+.05*(i%3),z-.3,z+.4,[(.8,.05,.07),(.9,.88,.85),(.1,.09,.09)][i%3],'b',k=.4)
        B.Q('liso',[(x-1.2,2.4,z-.15),(x+1.2,2.4,z-.15),(x+1.2,2.4,z+.15),(x-1.2,2.4,z+.15)],None,(1,1,1),(22,18,13),k=.5);LAM.append((x,2.3,z+.2,70,(1,.85,.62)));PU.append([x,z])
    # ---------- C · tornos, pasillo y escalera (d de 132 a 166)
    gris=(.95,.93,.9);x0,x1=-11,11;gx=[-5.6,3]
    C.Q('acera',[(x0,.14,-132),(x1,.14,-132),(x1,.14,-140),(x0,.14,-140)],None,(1.1,1.05,1));C.Q('hormigon',[(x0,3.6,-140),(x1,3.6,-140),(x1,3.6,-132),(x0,3.6,-132)],None,gris)
    C.Q('hormigon',[(x0,0,-132),(x0,0,-140),(x0,3.6,-140),(x0,3.6,-132)],None,gris);C.Q('hormigon',[(x1,0,-140),(x1,0,-132),(x1,3.6,-132),(x1,3.6,-140)],None,gris)
    P1=(1.2,4.8);
    for a,b in((x0,P1[0]),(P1[1],x1)): C.Q('hormigon',[(a,1.2,-140),(b,1.2,-140),(b,3.6,-140),(a,3.6,-140)],None,gris);C.Q('hormigon',[(a,0,-140),(b,0,-140),(b,1.2,-140),(a,1.2,-140)],None,(.72,.06,.08))
    C.Q('hormigon',[(P1[0],3.0,-140),(P1[1],3.0,-140),(P1[1],3.6,-140),(P1[0],3.6,-140)],None,gris);C.Q('rotulos',[(P1[0]-1,3.05,-139.95),(P1[1]+1,3.05,-139.95),(P1[1]+1,3.55,-139.95),(P1[0]-1,3.55,-139.95)],[(.2,1-8/8),(.8,1-8/8),(.8,1-7/8),(.2,1-7/8)],(0,0,0),(1.4,1.4,1.4))
    for x in gx:
        for s in(-1,1): C.box('liso',x+s*.62-.13,x+s*.62+.13,.14,1.12,-134.9,-133.5,(.62,.63,.65),'b',k=.7);C.Q('liso',[(x+s*.62-.09,1.125,-133.7),(x+s*.62+.09,1.125,-133.7),(x+s*.62+.09,1.125,-133.9),(x+s*.62-.09,1.125,-133.9)],None,(1,1,1),(.2,2.2,.5) if s>0 else(2.2,.2,.2),k=.4)
        C.Q('liso',[(x-1.2,3.58,-135.6),(x+1.2,3.58,-135.6),(x+1.2,3.58,-135.4),(x-1.2,3.58,-135.4)],None,(1,1,1),(20,22,24),k=.6)
    a,b=P1;h=3.0;zz=-160
    C.Q('hormigon',[(a,.14,-140),(b,.14,-140),(b,.14,zz),(a,.14,zz)],None,(.7,.68,.66));C.Q('hormigon',[(a,h,zz),(b,h,zz),(b,h,-140),(a,h,-140)],None,(.8,.78,.76))
    for s,x in((0,a),(1,b)):
        for y0_,y1_,c in((.0,1.2,(.72,.06,.08)),(1.2,1.32,(.95,.93,.9)),(1.32,h,(.72,.70,.67))): q=[(x,y0_,-140),(x,y0_,zz),(x,y1_,zz),(x,y1_,-140)];C.Q('hormigon',q if s==0 else q[::-1],None,c)
    for i,zl in enumerate((-143,-149,-155.5)): e=(13,15,16) if i!=1 else(2,2.4,2.6);C.box('liso',2.4,3.6,h-.09,h,zl-.08,zl+.08,(1,1,1),'t',e,k=.5)
    for y,r in((2.8,.05),(2.62,.035)): C.box('liso',b-.16-r,b-.16+r,y-r,y+r,zz,-140,(.45,.44,.42),k=.4)
    N=26;ze=-166.5;y1_=4.6
    for i in range(N):
        za=zz+(ze-zz)*i/N;zb_=zz+(ze-zz)*(i+1)/N;ya=.14+(y1_-.14)*i/N;yb=.14+(y1_-.14)*(i+1)/N
        C.Q('hormigon',[(a,ya,za),(b,ya,za),(b,yb,za),(a,yb,za)],None,(.75,.73,.70),k=.7);C.Q('hormigon',[(a,yb,za),(b,yb,za),(b,yb,zb_),(a,yb,zb_)],None,(.66,.64,.62),k=.7);C.Q('liso',[(a,yb+.003,za),(b,yb+.003,za),(b,yb+.003,za-.04),(a,yb+.003,za-.04)],None,(.26,.21,.05),k=.3)
    for s,x in((0,a),(1,b)):
        q=[(x,0,zz),(x,y1_,ze),(x,8.2,ze),(x,h,zz)];C.Q('hormigon',q if s==0 else q[::-1],None,(.7,.68,.65));xx=x+(.08 if s==0 else -.08);C.box('liso',xx-.02,xx+.02,1.0,1.05,zz-.02,zz,(.6,.6,.6),k=.2)
    C.Q('hormigon',[(a,7.6,ze),(b,7.6,ze),(b,h,zz),(a,h,zz)],None,(.6,.58,.56))
    return A,B,C,{'mesas':BAR,'arboles':ARB,'farolas':[[round(float(q),2) for q in f[:4]]+list(f[4]) for f in FAR],'puestos':PU,'bar':[zb,wb]}
def empaqueta(g,S,mx=60):
    q=g.q;D=[]
    for m,p,uv,c,e,k,lm in q: D.append((max(np.linalg.norm(p[1]-p[0]),np.linalg.norm(p[2]-p[3])),max(np.linalg.norm(p[3]-p[0]),np.linalg.norm(p[2]-p[1])),k))
    def intento(d):
        R=[];
        for w,h,k in D: R.append((min(S-4,max(1,int(math.ceil(w*d*k))))+3,min(S-4,max(1,int(math.ceil(h*d*k))))+3))
        od=sorted(range(len(R)),key=lambda i:(-R[i][1],-R[i][0]));x=y=al=0;pos=[None]*len(R)
        for i in od:
            w,h=R[i]
            if x+w>S: x=0;y+=al;al=0
            if al==0: al=h
            if y+h>S: return None
            pos[i]=(x,y,w,h);x+=w
        return pos
    lo,hi=1,mx;best=None
    for _ in range(16):
        d=(lo+hi)/2;r=intento(d)
        if r: best=(d,r);lo=d
        else: hi=d
    return best
if __name__=='__main__':
    A,B,C,ex=mundo();print({n:len(g.q) for n,g in zip('ABC',(A,B,C))})
    for n,g,S in(('A',A,2048),('B',B,2048),('C',C,1024)): d,r=empaqueta(g,S);print(n,S,'densidad',round(d,1))
