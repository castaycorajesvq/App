import numpy as np, math, random, json, sys, time
random.seed(11)
MATS=['ladrillo','revoco','acera','asfalto','hormigon','liso','ventanas','bajos','rotulos','mosaico','coche','cristal','cesped','malla','fachada','crema','losa','albero','calca']
BAL=[]
class G:
    def __init__(s): s.q=[]
    def Q(s,m,p,uv=None,c=(1,1,1),e=(0,0,0),k=1.0,lm=True):
        p=np.array(p,float)
        if uv is None:
            a=np.linalg.norm(p[1]-p[0]);b=np.linalg.norm(p[3]-p[0]);esc={'ladrillo':1.55,'crema':1.7,'revoco':3.2,'acera':2.2,'asfalto':5.2,'malla':1,'hormigon':3,'losa':4.8,'albero':3.2,'liso':1,'coche':1,'cristal':1}.get(m,1)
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
def cv(i): return celda(i,8,4,.002)
def cual(luces,puerta): return (random.choice([q for q in range(16) if q%4]) if random.random()<luces else random.choice([0,4,8,12]))+(16 if puerta else 0)
def hueco(L,m,c,U0,U1,V0,V1,u0,u1,v0,v1,cel,atlas='ventanas',pr=.2,emi=1.0,o=0,cr=(.92,.90,.86)):
    r=L.r;r(m,U0,U1,V0,v0,o,c=c);r(m,U0,U1,v1,V1,o,c=c);r(m,U0,u0,v0,v1,o,c=c);r(m,u1,U1,v0,v1,o,c=c)
    P=L.P;g=L.g;a,b=o,o-pr
    g.Q('revoco',[P(u0,v0,a),P(u0,v0,b),P(u0,v1,b),P(u0,v1,a)],None,cr,k=.6);g.Q('revoco',[P(u1,v0,b),P(u1,v0,a),P(u1,v1,a),P(u1,v1,b)],None,cr,k=.6);g.Q('revoco',[P(u0,v1,b),P(u1,v1,b),P(u1,v1,a),P(u0,v1,a)],None,cr,k=.6);g.Q('revoco',[P(u0,v0,a),P(u1,v0,a),P(u1,v0,b),P(u0,v0,b)],None,cr,k=.6)
    if atlas=='ventanas': q=random.choice([5,8,12,16,21])*random.uniform(.8,1.2)*emi if cel%4 else 0;tq=random.choice([(1,1,1),(1,.93,.82),(1.02,.88,.70),(.92,1,1.08)]);r('ventanas',u0,u1,v0,v1,b,cv(cel),(1,1,1),tuple(q*t for t in tq),.5)
    else: q=4.6*{2:1.0,3:.62,5:.85,6:.75,7:.80,1:.0}.get(cel,0);r('bajos',u0,u1,v0,v1,b,celda(cel,4,2,.001),(1,1,1),(q,q,q),.6)
TOL=[(.05,.20,.10),(.30,.035,.05),(.52,.40,.24),(.08,.12,.22),(.38,.36,.33)]
def toldo(L,a,b,v,sal,caida,c,ray=False):
    P=L.P;g=L.g;n=max(1,int((b-a)/.28)) if ray else 1
    for i in range(n):
        x0,x1=a+(b-a)*i/n,a+(b-a)*(i+1)/n;cc=c if not ray or i%2 else (.80,.78,.72);q=[P(x0,v-caida,sal),P(x1,v-caida,sal),P(x1,v,.04),P(x0,v,.04)];g.Q('liso',q,None,cc,k=.6);g.Q('liso',[q[1],q[0],q[3],q[2]],None,cc,k=.6)
        for w in(0,1): L.r('liso',x0+(x1-x0)*w/2,x0+(x1-x0)*(w+1)/2,v-caida-.17-.03*w,v-caida,sal,c=cc,k=.5)
def aire(L,u,v,o0=.03):
    P=L.P;c=(.74,.74,.71);L.caja('liso',u-.40,u+.40,v,v+.55,o0,o0+.29,c=c,k=.5);cx,cy=u-.10,v+.275
    for i in range(12): a0,a1=i/12*6.283,(i+1)/12*6.283;L.g.Q('liso',[P(cx,cy,o0+.293),P(cx+.21*math.cos(a0),cy+.21*math.sin(a0),o0+.293),P(cx+.21*math.cos(a1),cy+.21*math.sin(a1),o0+.293),P(cx,cy,o0+.293)],None,(.07,.07,.075),k=.3)
    for i in range(5): y=cy-.17+i*.085;L.r('liso',cx-.21,cx+.21,y-.007,y+.007,o0+.296,c=(.62,.62,.60),k=.2)
    for s in(-.3,.3): L.caja('liso',u+s-.015,u+s+.015,v-.16,v,0,o0+.28,c=(.5,.5,.5),k=.2,sin='t')
def contenedor(g,x,z,s,tapa,cu=(.10,.105,.11)):
    # s: lado de la calle al que da la espalda; cuerpo troncopiramidal con nervios, tapa curva, asas y ruedas
    a0,a1,b0,b1=.52,.60,.58,.68;y0,y1=.16+.14,1.16+.14
    C0=[(x-a0,z-b0),(x+a0,z-b0),(x+a0,z+b0),(x-a0,z+b0)];C1=[(x-a1,z-b1),(x+a1,z-b1),(x+a1,z+b1),(x-a1,z+b1)]
    for i in range(4): j=(i+1)%4;g.Q('liso',[(C0[j][0],y0,C0[j][1]),(C0[i][0],y0,C0[i][1]),(C1[i][0],y1,C1[i][1]),(C1[j][0],y1,C1[j][1])],None,cu,k=.6)
    for i in range(5):
        zz=z-.42+i*.21
        for q in(-1,1): xx=x+q*a0;g.Q('liso',[(xx+q*.03,y0+.1,zz-.03*q*-1),(xx+q*.03,y0+.1,zz+.03*q*-1),(xx+q*.10,y1-.08,zz+.03*q*-1),(xx+q*.10,y1-.08,zz-.03*q*-1)],None,tuple(v*1.5 for v in cu),k=.3)
    g.box('liso',x-a1-.05,x+a1+.05,y1-.05,y1+.03,z-b1-.05,z+b1+.05,cu,'',k=.4)
    n=8
    for i in range(n):
        t0,t1=i/n*math.pi,(i+1)/n*math.pi;f=lambda t:(x-(a1+.05)*math.cos(t),y1+.03+.30*math.sin(t)**.8);p,q=f(t0),f(t1);g.Q('liso',[(p[0],p[1],z+b1+.05),(q[0],q[1],z+b1+.05),(q[0],q[1],z-b1-.05),(p[0],p[1],z-b1-.05)],None,tapa,k=.6)
        for w,r in((z+b1+.05,0),(z-b1-.05,1)): tr=[(x,y1+.03,w),(q[0],q[1],w),(p[0],p[1],w),(x,y1+.03,w)];g.Q('liso',tr if not r else tr[::-1],None,tapa,k=.4)
    for dx in(-.42,.42):
        for dz in(-.42,.42):
            for i in range(8): t0,t1=i/8*6.283,(i+1)/8*6.283;q=[(x+dx-.03,.14+.09,z+dz),(x+dx-.03,.23+.09*math.sin(t0),z+dz+.09*math.cos(t0)),(x+dx-.03,.23+.09*math.sin(t1),z+dz+.09*math.cos(t1)),(x+dx-.03,.14+.09,z+dz)];g.Q('liso',q,None,(.03,.03,.03),k=.2);g.Q('liso',[(a+.06,b,c) for a,b,c in q[::-1]],None,(.03,.03,.03),k=.2)
    for i in range(12): t0,t1=i/12*6.283,(i+1)/12*6.283;xx=x-s*(a0+.075);r=.16;q=[(xx,.86,z),(xx,.86+r*math.cos(t0),z+r*math.sin(t0)),(xx,.86+r*math.cos(t1),z+r*math.sin(t1)),(xx,.86,z)];g.Q('liso',q if s>0 else q[::-1],None,(.72,.72,.70),k=.4)
def azotea(L,w,H,det=True):
    g=L.g;L.r('hormigon',0,w,H+.9,H+.901,0)
    for i in range(max(1,int(w/11))):
        u=random.uniform(2.5,w-4);o=-random.uniform(3.5,6.5);h=random.uniform(2.3,2.9);L.caja('revoco',u,u+random.uniform(2.6,4.2),H,H+h,o-3,o,c=(.86,.83,.78),k=.35,sin='b');L.caja('hormigon',u-.12,u+3.9,H+h,H+h+.14,o-3.1,o+.12,c=(.7,.68,.65),k=.2)
    for i in range(int(w/7)+1):
        u=random.uniform(1,w-1);o=-random.uniform(1.5,5);h=random.uniform(2.4,4.6);L.caja('liso',u-.02,u+.02,H,H+h,o-.02,o+.02,c=(.42,.42,.43),k=.1)
        for q in range(7): L.caja('liso',u-.34+q*.03,u+.34-q*.03,H+h-.12-q*.11-.008,H+h-.12-q*.11+.008,o-.008,o+.008,c=(.55,.55,.56),k=.05)
    for i in range(int(w/9)): u=random.uniform(1,w-2);o=-random.uniform(1,3);L.caja('liso',u,u+.85,H+.1,H+.95,o-.35,o,c=(.72,.72,.70),k=.2)
def lados(L,m,col,w,H,fondo=13,lad=(0,1)):
    P=L.P
    for u,s in((0,0),(w,1)):
        if s not in lad: continue
        q=[P(u,0,-fondo),P(u,0,0),P(u,H+.9,0),P(u,H+.9,-fondo)];L.g.Q(m,q if not s else [q[1],q[0],q[3],q[2]],None,col,k=.35)
def edificio(g,O,n,w,pl,est,bajos=None,luces=.40,emi=1.0,det=True,lad=(0,1)):
    L=Loc(g,O,n);m,col=est;hb=4.0;hp=3.05;nb=max(2,int(round(w/3.3)));bw=w/nb;H=hb+pl*hp
    zoc=(.62,.58,.54)
    if bajos is not None:
        ub=np.linspace(0,w,len(bajos)+1)
        for i,b in enumerate(bajos):
            a,z=ub[i],ub[i+1]
            if b is None: continue
            hueco(L,'hormigon' if m=='ladrillo' else 'revoco',zoc,a,z,0,hb,a+.35,z-.35,.05,3.45,b,'bajos',.32)
    else: L.r('hormigon',0,w,0,hb,c=zoc)
    lados(L,m,col,w,H,lad=lad)
    L.caja('hormigon',0,w,hb-.12,hb+.16,0,.14,c=(.8,.78,.75),k=.6)
    tipo=[random.choice(['v','b','b','v']) for _ in range(nb)];tc=random.choice(TOL);ray=random.random()<.35
    for f in range(pl):
        v=hb+f*hp
        for b in range(nb):
            a=b*bw;bal=tipo[b]=='b' and det;c=cual(luces,bal)
            if bal: hueco(L,m,col,a,a+bw,v,v+hp,a+.5,a+bw-.5,v+.12,v+2.35,c,emi=emi)
            else: hueco(L,m,col,a,a+bw,v,v+hp,a+bw/2-.75,a+bw/2+.75,v+1.0,v+2.35,c,emi=emi,pr=.2 if det else .12)
            if bal:
                BAL.append([round(float(q),2) for q in L.P(a+bw/2,v+.1,.5)]+[int(L.n[0])])
                L.caja('hormigon',a+.18,a+bw-.18,v-.10,v+.10,0,1.0,c=(.85,.83,.80),k=.7)
                cr=(.11,.11,.115) if m=='ladrillo' or m=='crema' else(.17,.165,.155)
                L.caja('liso',a+.2,a+bw-.2,v+1.02,v+1.08,.93,.99,c=cr,k=.4)
                nn=int((bw-.4)/.15)
                for i in range(nn+1): u=a+.2+(bw-.4)*i/nn;L.r('liso',u-.012,u+.012,v+.1,v+1.03,.96,c=cr,k=.25)
                for u,s in((a+.2,1),(a+bw-.2,-1)):
                    for i in range(6): o=.08+.88*i/6;q=[L.P(u,v+.1,o),L.P(u,v+.1,o+.024),L.P(u,v+1.03,o+.024),L.P(u,v+1.03,o)];g.Q('liso',q,None,cr,k=.2);g.Q('liso',q[::-1],None,cr,k=.2)
                if random.random()<.45:
                    for i in range(random.randint(1,3)):
                        q=L.P(a+.45+random.random()*(bw-.9),0,.80);g.cil('liso',q[0],q[2],v+.10,v+.32,.075,.105,8,(.36,.13,.06),k=.3)
                        for w_ in range(7): t_=random.random()*6.28;rr_=random.uniform(.10,.24);yy=v+.32+random.uniform(.10,.38);cc=random.choice([(.06,.13,.04),(.09,.17,.05),(.05,.10,.045)]);ta=(math.cos(t_),math.sin(t_));pp=[(q[0],v+.30,q[2]),(q[0]+ta[0]*rr_-ta[1]*.05,(v+.32+yy)/2,q[2]+ta[1]*rr_*.6+ta[0]*.05),(q[0]+ta[0]*rr_,yy,q[2]+ta[1]*rr_),(q[0]+ta[0]*rr_+ta[1]*.05,(v+.32+yy)/2,q[2]+ta[1]*rr_*.6-ta[0]*.05)];g.Q('liso',pp,None,cc,k=.15);g.Q('liso',pp[::-1],None,cc,k=.15)
                x=random.random()
                if x<.42: toldo(L,a+.3,a+bw-.3,v+2.58,random.choice([1.0,1.15,.55]),random.choice([.75,1.0,.35]),tc,ray)
                elif x<.60: # bandera o bufanda colgada
                    u0=a+bw*random.uniform(.25,.4);
                    for i in range(5): L.r('liso',u0+i*.2,u0+(i+1)*.2,v+.12,v+1.1,1.0+.012*(i%2),c=(.78,.04,.07) if i%2==0 else(.92,.90,.87),k=.8)
                elif x<.74: aire(L,a+.75,v+.14,.12)
            else:
                L.caja('hormigon',a+bw/2-.85,a+bw/2+.85,v+.92,v+1.0,0,.12,c=(.8,.78,.75),k=.5)
                if det and random.random()<.24: aire(L,a+bw/2+random.uniform(-.42,.42),v+random.choice([.20,.26,.30]))
    L.caja('hormigon',-.05,w+.05,H,H+.9,-.3,.12,c=(.72,.68,.64),k=.7);azotea(L,w,H,det)
    if det: # bajante
        L.caja('liso',.08,.18,.2,H,.01,.11,c=(.5,.5,.5),k=.3)
    return H
def bloque(g,O,n,w,pl,est,bajos,luces=.38,emi=1.0,det=True,lad=(0,1)):
    '''bloque de 1987: ladrillo visto, terrazas corridas metidas en la fachada, cantos de forjado claros'''
    L=Loc(g,O,n);m,col=est;hb=4.0;hp=3.0;nb=max(3,int(round(w/3.6)));bw=w/nb;H=hb+pl*hp;P=L.P;zoc=(.62,.58,.54);lados(L,m,col,w,H,lad=lad);pr=1.35
    ub=np.linspace(0,w,len(bajos)+1)
    for i,b in enumerate(bajos): hueco(L,m,col,ub[i],ub[i+1],0,hb,ub[i]+.4,ub[i+1]-.4,.05,3.45,b,'bajos',.4)
    pat=[('t' if (b%4) in(1,2) else 'v') for b in range(nb)];tc=random.choice(TOL);ray=random.random()<.5;cl=(1.18,1.14,1.06)
    for f in range(pl):
        v=hb+f*hp;L.caja('revoco',-.0,w,v-.16,v+.12,0,.07,c=cl,k=.6)
        for b in range(nb):
            a=b*bw
            if pat[b]=='v': c=cual(luces,False);hueco(L,m,col,a,a+bw,v+.12,v+hp-.16,a+bw/2-.75,a+bw/2+.75,v+1.0,v+2.35,c,emi=emi,pr=.22);L.caja('hormigon',a+bw/2-.82,a+bw/2+.82,v+.93,v+1.0,0,.10,c=(1.3,1.25,1.2),k=.4)
            else:
                u0=a+(.28 if b==0 or pat[b-1]=='v' else .0);u1=a+bw-(.28 if b==nb-1 or pat[b+1]=='v' else .0);top=v+hp-.16;y0=v+.12
                if u0>a: L.r(m,a,u0,y0,top,c=col)
                if u1<a+bw: L.r(m,u1,a+bw,y0,top,c=col)
                cerrada=random.random()<.16;an=1.12
                # antepecho de ladrillo con pasamanos
                L.r(m,u0,u1,y0,v+.86,c=col)
                if det: L.caja('hormigon',u0,u1,v+.86,v+.93,-.16,.03,c=(1.3,1.25,1.2),k=.5);[L.caja('liso',u0,u1,v+an-.022,v+an+.022,-.08,-.035,c=(.12,.12,.125),k=.2)];[L.caja('liso',u-.012,u+.012,v+.93,v+an,-.07,-.045,c=(.12,.12,.125),k=.1,sin='tb') for u in np.arange(u0+.1,u1,.9)]
                if cerrada: # terraza acristalada: dos ventanas sobre el antepecho
                    um=(u0+u1)/2
                    for q0,q1 in((u0,um),(um,u1)): c=cual(luces*.5,False);qq=13*emi if c%4 else 0;L.r('ventanas',q0+.02,q1-.02,v+.93,top,-.10,cv(c),(1,1,1),(qq,)*3,.5)
                    L.r('hormigon',um-.03,um+.03,v+.93,top,-.08,c=(1.6,1.6,1.6),k=.2);continue
                if u0>a or b==0: g.Q(m,[P(u0,y0,0),P(u0,y0,-pr),P(u0,top,-pr),P(u0,top,0)],None,col,k=.6)
                if u1<a+bw or b==nb-1: g.Q(m,[P(u1,y0,-pr),P(u1,y0,0),P(u1,top,0),P(u1,top,-pr)],None,col,k=.6)
                g.Q('revoco',[P(u0,top,-pr),P(u1,top,-pr),P(u1,top,0),P(u0,top,0)],None,(1.1,1.08,1.02),k=.5);g.Q('acera',[P(u0,y0,0),P(u1,y0,0),P(u1,y0,-pr),P(u0,y0,-pr)],None,(1.1,.8,.6),k=.4);g.Q(m,[P(u1,y0,-.14),P(u0,y0,-.14),P(u0,v+.86,-.14),P(u1,v+.86,-.14)],None,col,k=.3)
                c=cual(luces,True);dm=(u0+u1)/2+random.choice([-.3,.0,.3]);hueco(L,'revoco',(1.15,1.12,1.05),u0,u1,y0,top,dm-1.15,dm+1.15,y0+.02,y0+2.25,c,emi=emi,pr=.12,o=-pr)
                if c%4 and random.random()<.5: g.Q('liso',[P(dm-.12,top-.02,-.7),P(dm+.12,top-.02,-.7),P(dm+.12,top-.02,-.46),P(dm-.12,top-.02,-.46)],None,(1,1,1),(3.2,2.3,1.4),k=.2)
                x=random.random()
                if det: BAL.append([round(float(q),2) for q in P((u0+u1)/2,y0,-.42)]+[int(L.n[0]) if abs(L.n[0])>.5 else (2 if L.n[2]>0 else 3)])
                if x<.40: toldo(L,u0+.05,u1-.05,top-.05,random.choice([.75,1.05,.35]),random.choice([.6,1.0,1.35]),tc,ray)
                elif x<.52:
                    q0=u0+.4+random.random()*.8
                    for i in range(5): L.r('liso',q0+i*.2,q0+(i+1)*.2,v+.10,v+.98,.015+.012*(i%2),c=(.62,.03,.05) if i%2==0 else(.80,.78,.75),k=.8)
                elif x<.66 and det: aire(L,u0+.55,y0+.02,-pr+.05)
    L.caja('revoco',0,w,H-.16,H+.14,0,.09,c=cl,k=.6);L.r(m,0,w,H+.14,H+.80,c=col);L.caja('hormigon',-.02,w+.02,H+.80,H+.9,-.28,.06,c=(1.2,1.15,1.1),k=.5);azotea(L,w,H,det)
    for b in range(1,nb):
        if det and pat[b]=='v' and pat[b-1]=='v': L.caja('liso',b*bw-.05,b*bw+.05,.2,H,.01,.11,c=(.42,.40,.38),k=.25,sin='tb')
    return H
LADR=('ladrillo',(1,1,1));LAD2=('crema',(1,1,1));LAD3=('ladrillo',(.80,.72,.66));CRE=('revoco',(1.12,.95,.70));BLA=('revoco',(1.2,1.17,1.12));ALB=('revoco',(.98,.62,.30));GRI=('revoco',(.80,.80,.82))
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
    zf=-94;z0=16
    A.Q('asfalto',[(-5,0,z0),(5,0,z0),(5,0,zf),(-5,0,zf)],k=1.25)
    for s in(-1,1):
        a,b=(5,8.6) if s>0 else(-8.6,-5);A.Q('acera',[(a,.14,z0),(b,.14,z0),(b,.14,zf),(a,.14,zf)],k=1.25)
        q=[(s*5,0,z0),(s*5,0,zf),(s*5,.14,zf),(s*5,.14,z0)];A.Q('hormigon',q if s>0 else q[::-1],None,(.8,.8,.8),k=.7)
    X=8.2
    edificio(A,(22,0,33),(0,0,-1),22,6,LADR,[2,6,0,5],.5,det=False);bloque(A,(0,0,33),(0,0,-1),24,7,LAD2,[6,1,3,0],.5,det=False);A.Q('asfalto',[(-24,0,29),(24,0,29),(24,0,16),(-24,0,16)],k=.4);A.Q('acera',[(-24,.14,33),(24,.14,33),(24,.14,29),(-24,.14,29)],k=.4);q=[(24,0,29),(-24,0,29),(-24,.14,29),(24,.14,29)];A.Q('hormigon',q,None,(1.2,1.2,1.2),k=.4)
    for sg in(-1,1): edificio(A,(sg*24,0,33 if sg<0 else 16),(-sg,0,0),17,5,CRE,[0,6],.5,det=False)
    iz=[(15,6,LADR,[0,6,2]),(18,5,CRE,[1,6,3,0]),(16,6,LAD2,[5,6,4]),(19,6,LADR,[7,6,0,2]),(20,5,BLA,[4,6,5,1]),(22,7,LAD3,[0,6,2,3])]
    z=z0
    for w,p,e,b in iz: (bloque if e in(LAD3,LAD2) else edificio)(A,(-X,0,z),(1,0,0),w,p,e,b,lad=(0,) if z-w<-93 else (0,1));z-=w
    de=[(17,5,ALB,[4,6,0]),(18,6,LAD2,[3,6,1,7]),(19,6,LADR,[0,6,5]),(17,5,CRE,[None,None,None]),(18,6,LADR,[2,6,4,0]),(21,7,LAD3,[1,6,7,5])]
    z=z0
    for w,p,e,b in de:
        z-=w;(bloque if e in(LAD3,LAD2) else edificio)(A,(X,0,z),(-1,0,0),w,p,e,b,lad=(1,) if z<-93 else (0,1))
        if b[0] is None: zb=z;wb=w
    # bar "El Voladizo": local abierto
    L=Loc(A,(X,0,zb),(-1,0,0));w=wb;cz=(.93,.90,.82)
    for a,b in((0,.4),(5.5,5.8),(11.2,11.5),(w-.4,w)): L.caja('hormigon',a,b,0,4,-.3,.02,c=(.5,.42,.36),k=.7)
    L.r('liso',0,w,3.15,4,.03,c=(.10,.045,.03));L.caja('liso',.0,w,3.02,3.80,1.47,1.53,c=(.05,.02,.018),k=.4);L.caja('liso',.0,w,3.0,3.05,1.45,1.56,c=(.35,.05,.06),k=.3);L.r('rotulos',3.2,w-3.2,3.12,3.72,1.545,[(.0,1-2/8),(1,1-2/8),(1,1-1/8),(.0,1-1/8)],(0,0,0),(1.6,1.0,.45));L.caja('liso',0,w,3.1,3.16,0,1.5,c=(.35,.05,.06));L.caja('liso',0,w,0,.02,-.3,0,c=(.4,.36,.32))
    pr=-6;P=L.P
    A.Q('acera',[P(0,.03,-.3),P(w,.03,-.3),P(w,.03,pr),P(0,.03,pr)],None,(1.2,1.0,.8));[L.r('liso',i*.2+.004,i*.2+.196,j*.2+.004,j*.2+.196,pr+.004,c=((.10,.20,.40) if (i+j)%2 else (.66,.64,.58)),k=.12) for i in range(int(w/.2)) for j in range(1,7)];L.r('liso',0,w,0,1.3,pr,c=(.42,.40,.36));L.r('revoco',0,w,1.3,3.2,pr,c=cz);L.caja('liso',0,w,1.28,1.36,pr,pr+.04,c=(.8,.6,.2))
    A.Q('revoco',[P(0,3.2,pr),P(w,3.2,pr),P(w,3.2,0),P(0,3.2,0)],None,(.9,.86,.8));e_=.06;[A.Q('revoco',q[::-1],None,cz) for q in([P(e_,0,pr),P(e_,0,0),P(e_,3.2,0),P(e_,3.2,pr)],[P(w-e_,0,0),P(w-e_,0,pr),P(w-e_,3.2,pr),P(w-e_,3.2,0)])]
    L.caja('liso',1.5,w-3,0,1.08,pr+1.6,pr+2.2,c=(.30,.15,.07));L.caja('liso',1.4,w-2.9,1.08,1.14,pr+1.5,pr+2.35,c=(.65,.63,.6))
    for y in(1.65,2.1,2.55):
        L.caja('liso',2,w-3.5,y-.03,y,pr,pr+.28,c=(.28,.14,.07),k=.4)
        for i in range(46):
            u=2.1+i*(w-5.8)/46;h=random.uniform(.2,.32);c=random.choice([(.16,.06,.02),(.03,.09,.035),(.30,.20,.05),(.12,.015,.015),(.34,.33,.30),(.05,.05,.055)]);u+=random.uniform(-.012,.012);q=P(u+.037,0,pr+.12);r_=random.uniform(.030,.042);A.cil('liso',q[0],q[2],y,y+h*.62,r_,r_,8,c,k=.2);A.cil('liso',q[0],q[2],y+h*.62,y+h*.74,r_,.013,8,c,k=.1);A.cil('liso',q[0],q[2],y+h*.74,y+h,.013,.014,6,random.choice([c,(.5,.38,.12),(.4,.03,.03)]),True,k=.1);A.cil('liso',q[0],q[2],y+h*.16,y+h*.44,r_+.002,r_+.002,8,random.choice([(.62,.58,.48),(.5,.42,.2),(.42,.06,.06)]),k=.1)
    for i in range(9): u=2.6+i*1.25;q=P(u,2.9,pr+1.7);[A.cil('liso',q[0],q[2],2.24+a_,2.24+b_,r0_,r1_,12,(.15,.045,.022),k=.35) for a_,b_,r0_,r1_ in((0,.05,.03,.075),(.05,.16,.075,.105),(.16,.28,.105,.10),(.28,.42,.10,.055),(.42,.62,.055,.028))];A.cil('liso',q[0],q[2],2.86,3.2,.004,.004,4,(.1,.1,.1),k=.1)
    for u in(2.5,6,9.5,13,15.5):
        for o in(-1.2,-3.4): q=P(u,3.05,o);A.cil('liso',q[0],q[2],2.95,3.2,.14,.03,8,(.1,.1,.1),k=.3);A.Q('liso',[P(u-.12,2.94,o-.12),P(u+.12,2.94,o-.12),P(u+.12,2.94,o+.12),P(u-.12,2.94,o+.12)],None,(1,1,1),(34,24,13),k=.4);LAM.append((*P(u,2.8,o),30,(1,.74,.42)))
    L.caja('liso',6.5,8.3,1.86,2.92,pr+.30,pr+.36,c=(.02,.02,.02));L.r('liso',6.55,8.25,1.91,2.87,pr+.365,c=(.02,.02,.02),e=(.10,.34,.09))
    for i in range(6): L.r('liso',6.55+i*.283,6.55+i*.283+.142,1.91,2.45,pr+.367,c=(.02,.02,.02),e=(.13,.42,.12),k=.2)
    L.r('liso',6.55,8.25,2.45,2.87,pr+.368,c=(.02,.02,.02),e=(.30,.10,.10),k=.3);L.r('liso',6.62,7.25,2.76,2.83,pr+.37,c=(.02,.02,.02),e=(1.4,1.3,1.2),k=.2);L.r('liso',7.38,7.40,1.91,2.45,pr+.37,c=(.02,.02,.02),e=(.8,.9,.8),k=.2)
    L.caja('liso',9.4,10.7,1.7,2.75,pr,pr+.04,c=(.28,.15,.07));L.r('liso',9.46,10.64,1.76,2.69,pr+.045,c=(.025,.03,.028))
    for i in range(8): L.r('liso',9.56,9.56+random.uniform(.45,.75),2.56-i*.10,2.585-i*.10,pr+.05,c=(.75,.74,.70),e=(.25,.25,.24),k=.2);L.r('liso',10.38,10.54,2.56-i*.10,2.585-i*.10,pr+.05,c=(.85,.75,.30),e=(.25,.22,.1),k=.2)
    for u in(5.2,9.6): q=P(u,0,pr+2.0);A.cil('liso',q[0],q[2],1.14,1.56,.035,.030,10,(.62,.50,.20),k=.4);L.caja('liso',u-.18,u+.18,1.50,1.58,pr+1.96,pr+2.05,c=(.62,.50,.20),k=.4);[L.caja('liso',u+d_-.012,u+d_+.012,1.56,1.72,pr+2.03,pr+2.06,c=(.5,.03,.04),k=.2) for d_ in(-.12,0,.12)]
    BAR=[]
    for u,o in((2.4,1.5),(5.2,2.6),(8.2,1.4),(10.8,3.0),(13.6,1.7),(15.6,3.2),(4,4.6),(8.6,5.0)):
        q=P(u,0,o);y=.14 if q[0]>5 else 0;A.cil('liso',q[0],q[2],y,y+.50,.255,.315,18,(.20,.095,.04),k=.8);A.cil('liso',q[0],q[2],y+.50,y+1.02,.315,.265,18,(.20,.095,.04),k=.8);[A.cil('liso',q[0],q[2],y+w,y+w+.05,.30+.012*(w>.2 and w<.8),.30+.012*(w>.2 and w<.8),18,(.10,.10,.10),k=.3) for w in(.12,.36,.64,.88)];A.cil('liso',q[0],q[2],y+1.02,y+1.065,.38,.38,24,(.30,.15,.06),True,k=1.5);BAR.append([float(q[0]),y+1.07,float(q[2])])
    # coches, farolas y naranjos
    cc=[(.55,.56,.58),(.05,.05,.06),(.62,.60,.56),(.30,.02,.03),(.08,.12,.25),(.75,.74,.72),(.2,.2,.21)]
    for i,zz in enumerate((9.5,3.6,-2.2,-13.5,-19.3,-36.5,-58.8,-70.5)): coche(A,-4.0,zz,cc[i%7],-1)
    for i,zz in enumerate((8,1.8,-9.5,-21.4,-62,-67.6,-79)): coche(A,4.0,zz,cc[(i*3+2)%7],1)
    for i,zz in enumerate((6,-12,-30,-48,-66,-84)): farola(A,-5.35,zz,1);farola(A,5.35,zz-8 if i!=2 else zz-1.2,-1)
    for x,zs in((-5.9,(-6,-23,-31.5,-45,-53,-64,-76,-88)),(5.9,(-3.5,-14.5,-27,-58,-72,-84.5))):
        for zz in zs: ARB.append([x,.14,zz,random.uniform(.92,1.12),random.choice([5,6]),random.random()*6.28]);A.Q('albero',[(x-.45,.15,zz+.45),(x+.45,.15,zz+.45),(x+.45,.15,zz-.45),(x-.45,.15,zz-.45)],None,(.55,.5,.45),k=.6)
    CAL=lambda g,i,x0,x1,z0,z1,y=.004,c=(1,1,1): g.Q('calca',[(x0,y,z1),(x1,y,z1),(x1,y,z0),(x0,y,z0)],celda(i,4,4,.004),c,k=.03)
    for zz in np.arange(14,-93,-3.4):
        for s in(-1,1):
            if random.random()<.8: x=s*(4.55+random.uniform(-.1,.1));w=random.uniform(.45,.6);CAL(A,0 if random.random()<.6 else 1,x-w,x+w,zz-1.6,zz+1.6)
            if random.random()<.35: CAL(A,1,s*6.6-.9,s*6.6+.9,zz-1.2,zz+1.2,.144)
    for i in range(12): x=random.uniform(-3,3);z=random.uniform(-90,12);w=random.uniform(.6,1.5);CAL(A,random.choice([2,3]),x-w,x+w,z-w*1.3,z+w*1.3)
    for x,z in((1.6,2),(-1.4,-17),(2.2,-34),(-1.9,-52),(1.2,-71),(-2.1,-86)): CAL(A,4,x-.36,x+.36,z-.36,z+.36)
    for z in(-8,-40,-69): CAL(A,5,4.35,4.95,z-.45,z+.45)
    for x,z in((6.4,-11),(-6.7,-27),(6.8,-66),(-6.5,-80)): CAL(A,6,x-.3,x+.3,z-.3,z+.3,.144)
    for s,zz in((1,-6.5),(-1,-33),(1,-68)): # contenedores
        for q,t in((0,(.16,.165,.17)),(1.55,(.62,.44,.03)),(3.1,(.03,.10,.28))): contenedor(A,s*5.95,zz-q,s,t)
    # ---------- B · avenida, explanada y fachada (d de 74 a 132)
    W=88;ZV=-94;ZA=-97.8;ZB=-106.0;ZT=-115.2   # viviendas · bordillo norte · bordillo sur · fin del anillo de árboles
    for a,b in((-W,-5),(5,W)): B.Q('acera',[(a,.14,ZV),(b,.14,ZV),(b,.14,ZA),(a,.14,ZA)],k=.9)
    B.Q('asfalto',[(-5,0,ZV-.0),(5,0,ZV-.0),(5,0,ZA),(-5,0,ZA)],k=.9)
    B.Q('asfalto',[(-W,0,ZA),(W,0,ZA),(W,0,ZB),(-W,0,ZB)],k=.9)
    px0,px1=-6.2,9.4
    B.Q('losa',[(px0,.14,ZB),(px1,.14,ZB),(px1,.14,ZT),(px0,.14,ZT)],None,(1,1,1),k=.95)
    for a,b in((-W,px0),(px1,W)):
        B.Q('losa',[(a,.14,ZB),(b,.14,ZB),(b,.14,ZB-1.0),(a,.14,ZB-1.0)],None,(1,1,1),k=.8);B.Q('albero',[(a,.13,ZB-1.0),(b,.13,ZB-1.0),(b,.13,ZT),(a,.13,ZT)],None,(1,1,1),k=.9)
        B.box('hormigon',a,b,.10,.155,ZT-.12,ZT,(1.3,1.3,1.3),'b',k=.5)
        for i in range(int((b-a)/3.0)): x=a+1.5+i*3.0+random.uniform(-.8,.8);z=random.uniform(ZT+1.2,ZB-2);w=random.uniform(.9,1.7);B.Q('calca',[(x-w,.134,z+w),(x+w,.134,z+w),(x+w,.134,z-w),(x-w,.134,z-w)],celda(1,4,4,.004),(1,1,1),k=.03)
    B.Q('losa',[(-W,.14,ZT),(W,.14,ZT),(W,.14,-132),(-W,.14,-132)],None,(1,1,1),k=.95)
    for z,n,wa,wb in((ZA,-1,-W,-5),(ZA,-1,5,W),(ZB,1,-W,W)): q=[(wa,0,z),(wb,0,z),(wb,.14,z),(wa,.14,z)];B.Q('hormigon',q if n>0 else [q[1],q[0],q[3],q[2]],None,(1.2,1.2,1.2),k=.5);B.Q('hormigon',[(wa,.142,z+(0 if n<0 else -.0)),(wb,.142,z),(wb,.142,z-.15*n),(wa,.142,z-.15*n)] if n<0 else [(wa,.142,z),(wb,.142,z),(wb,.142,z-.15),(wa,.142,z-.15)],None,(1.35,1.35,1.35),k=.5)
    for q_ in(-1,1): q=[(q_*5,0,ZV),(q_*5,0,ZA),(q_*5,.14,ZA),(q_*5,.14,ZV)];B.Q('hormigon',q if q_>0 else q[::-1],None,(1.2,1.2,1.2),k=.7);a,b=sorted((q_*5,q_*5.15));B.Q('hormigon',[(a,.142,ZV),(b,.142,ZV),(b,.142,ZA),(a,.142,ZA)],None,(1.35,1.35,1.35),k=.5)
    rl=random.Random(5)
    def vaso_(g,x,y,z):
        t=rl.random()*6.28;c=rl.choice([(.72,.70,.66),(.72,.70,.66),(.55,.05,.06),(.45,.42,.20)]);n=8;dx,dz=math.cos(t),math.sin(t)
        for i in range(n):
            a0,a1=i/n*6.283,(i+1)/n*6.283;P_=lambda a,r,u:(x+dx*u-dz*r*math.cos(a),y+.036+r*math.sin(a),z+dz*u+dx*r*math.cos(a));q=[P_(a0,.026,0),P_(a1,.026,0),P_(a1,.036,.105),P_(a0,.036,.105)];g.Q('liso',q,None,c,k=.1);g.Q('liso',q[::-1],None,c,k=.1)
    for i in range(60):
        sg=rl.choice([-1,1]);e_=rl.random()<.6;x_=sg*(rl.uniform(4.35,4.9) if e_ else rl.uniform(5.3,7.7));vaso_(A,x_,0 if e_ else .14,rl.uniform(-92,10))
    for i in range(90): x_=rl.uniform(-34,34);z_=rl.uniform(-130,-107.3);vaso_(B,x_,.14 if (z_<-115.2 or -6.2<x_<9.4) else .13,z_)
    for i in range(44): sg=rl.choice([-1,1]);x_=sg*rl.uniform(3.2,4.7);z_=rl.uniform(-92,12);w_=rl.uniform(.35,.7);CAL(A,7,x_-w_,x_+w_,z_-w_,z_+w_)
    for i in range(26): sg=rl.choice([-1,1]);x_=sg*rl.uniform(5.7,7.4);z_=rl.uniform(-92,10);w_=rl.uniform(.35,.7);CAL(A,7,x_-w_,x_+w_,z_-w_,z_+w_,.144)
    for i in range(60): x_=rl.uniform(-30,30);z_=rl.uniform(-130,-116);w_=rl.uniform(.4,.9);B.Q('calca',[(x_-w_,.144,z_+w_),(x_+w_,.144,z_+w_),(x_+w_,.144,z_-w_),(x_-w_,.144,z_-w_)],celda(7,4,4,.004),(1,1,1),k=.03)
    B_=lambda i,x0,x1,z0,z1,y=.004,c=(1,1,1): B.Q('calca',[(x0,y,z1),(x1,y,z1),(x1,y,z0),(x0,y,z0)],celda(i,4,4,.004),c,k=.03)
    for i in range(26):
        x=-W+3+i*7.2
        if abs(x+1.5)>8: B_(8,x,x+3,-101.95,-101.85)
    for i in range(8): x=-3.8+i*1.0;B_(8+i%4,x,x+.5,-105.6,-98.2)
    for i in range(30):
        x=random.uniform(-W+3,W-3);B_(0 if i%3 else 1,x-1.8,x+1.8,ZB+.05,ZB+1.0)
        x=random.uniform(-60,60)
        if abs(x)>7: B_(0,x-1.7,x+1.7,ZA-.95,ZA)
    for i in range(16): x=random.uniform(-55,55);z=random.uniform(-105,-98.8);w=random.uniform(.7,1.6);B_(random.choice([2,3]),x-w*1.4,x+w*1.4,z-w*.6,z+w*.6)
    for x,z in((-9,-100.4),(12,-103.4),(-30,-101),(33,-103)): B_(4,x-.36,x+.36,z-.36,z+.36)
    for x,z in((-2.2,-117.5),(8.5,-121),(-12,-119.5),(15.5,-123),(1.2,-109.3)): B_(6,x-.35,x+.35,z-.35,z+.35,.144)
    # viviendas de 1987 a lo largo de toda la acera norte
    for s in(-1,1):
        x=s*X
        for q,(w,p,e,b) in enumerate(((24,7,LAD3,[2,6,5,3]) if s>0 else (24,7,LADR,[7,6,2,0]),(25,7,LAD2,[1,6,4,7]),(24,7,LADR,[5,6,3,2]))):
            if s>0: bloque(B,(x+w,0,ZV),(0,0,-1),w,p,e,b,.38,det=q==0,lad=(0,) if q==0 else (0,1));x+=w
            else: bloque(B,(x-0,0,ZV),(0,0,-1),w,p,e,b,.38,det=q==0,lad=(1,) if q==0 else (0,1));x-=w
        # cierre de los extremos: manzanas al otro lado de las calles laterales, con su arbolado
        zz=0
        for q,(w,p,e,t) in enumerate(((22,7,LAD2,1),(26,8,BLA,0),(24,7,LADR,1),(26,9,LAD3,1),(24,7,CRE,0))):
            f=bloque if t else edificio;D=W+14
            if s<0: f(B,(-D,0,-80-zz),(1,0,0),w,p,e,[2,6,5],.36,det=False)
            else: f(B,(D,0,-80-zz-w),(-1,0,0),w,p,e,[3,6,7],.36,det=False)
            zz+=w
        a,b=sorted((s*W,s*(W+9)));B.Q('asfalto',[(a,0,-70),(b,0,-70),(b,0,-204),(a,0,-204)],k=.3);a,b=sorted((s*(W+9),s*(W+14)));B.Q('acera',[(a,.14,-70),(b,.14,-70),(b,.14,-204),(a,.14,-204)],k=.3)
        a,b=sorted((s*62,s*W));B.Q('losa',[(a,.139,-132),(b,.139,-132),(b,.139,-204),(a,.139,-204)],k=.3)
    for x in(-62,-44,-26,-12,14,26,44,62): farola(B,x,ZB-.7,0,9.0,430,.01,(1,.78,.54))
    for x in(-52,-34,-17,20,36,54): farola(B,x,ZA+.6,0,9.0,330,.01,(1,.78,.54))
    for x in(-24,-10.5,14.5,27): farola(B,x,ZT-1.2,0,6,300,.01,(1,.84,.64))
    rs=random.Random(77)
    def ar(x,z,s0,s1,tipos,y=.13): ARB.append([x,y,z,rs.uniform(s0,s1),rs.choice(tipos),rs.random()*6.28])
    for x in(-66,-57.5,-50,-41,-33.5,-25,-17.8,-10.4,13.0,21.6,29.4,38,45.6,54,61.5): ar(x+rs.uniform(-.8,.8),-108.4+rs.uniform(-.3,.3),.88,1.12,(0,1,2,0,1,2,3))
    for x in(-61,-46,-37.5,-29.6,-21.4,-14.2,17.6,25.6,34,42,50,58): ar(x+rs.uniform(-.8,.8),-113.2+rs.uniform(-.4,.4),.80,1.05,(0,1,2,3,4))
    for x in(-60,-51,-42,-33,-24.5,-13.5,12.5,23.5,31,40,49,58): ar(x,ZA+1.0,.95,1.2,(5,6),.14)
    for s in(-1,1):
        for z in(-122,-131,-141,-151,-162,-173): ar(s*(74+rs.uniform(-3,3)),z,.95,1.25,(0,1,2,4))
        for z in(-84,-93,-116,-126,-137,-149,-160,-172): ar(s*(W+10.6),z,.8,1.0,(0,2,3))
    for x,y,z,e,t,g in [q for q in ARB if q[2]<ZB and abs(q[0])<62 and q[1]<.135]: pass
    for x in(-19.6,-38,23.6,47): # bancos del anillo
        for z,h in((-110.6,.45),): B.box('hormigon',x-.9,x+.9,.13,.13+h,z-.22,z+.22,(1.1,1.1,1.1),'b',k=.6)
    for x,z in((-3.4,-114.6),(6.6,-114.6),(-8.9,-96.9),(27.5,-107.4)): B.cil('liso',x,z,.14,.98,.20,.24,10,(.07,.11,.08),True,k=.5)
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
            l=math.dist(p0,p1);dd=((p1[0]-p0[0])/l,(p1[1]-p0[1])/l);LL=Loc(B,(p0[0],0,p0[1]),(-dd[1],0,dd[0]));inv=(i%2==0);ua,ub=(24.2,29.8) if inv else (29.8,24.2);lamas(LL,-.052,l+.052,ua,ub)
            modulo(LL,0,l,('se',24,'m','pk')[i%4])
    # medallones en relieve
    izq=[(-11.7,14.8,0),(-8.9,14.8,1),(-11.7,12.95,2),(-8.9,12.95,3),(-11.7,11.1,4),(-8.9,11.1,5),(-11.7,9.2,6),(-8.9,9.2,7)];der=[(9.2,14.6,9),(9.2,12.75,11),(9.2,10.85,13),(9.2,9.0,15),(9.2,7.1,8),(12.0,14.65,10),(12.0,12.8,12),(12.0,10.9,14),(12.0,9.0,16)]
    for u,y,i in izq+der:
        x=u+9.5;y+=Y0;cu,cv=i%8/8+1/16,1-(1024+i//8*256+128)/2048;rr=.80
        for k in range(32):
            a0,a1,am=[(k+q)/32*6.28318 for q in(0,1,.5)];p=lambda a,r=rr,o=.98:(x+r*math.cos(a),y+r*math.sin(a),-132+o);t=lambda a,r=.0515:(cu+r*math.cos(a),cv+r*math.sin(a))
            B.Q('mosaico',[(x,y,-131.02),p(a0),p(am),p(a1)],[(cu,cv),t(a0),t(am),t(a1)],k=.8);B.Q('liso',[p(a0),p(a0,rr,.45),p(a1,rr,.45),p(a1)],None,(.50,.035,.045),k=.3)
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
    for x in(-34,-31,-28,-22,-19,-16,-13,-8,-5.6,8.8,11,16,19,22,28,31): B.box('hormigon',x-.13,x+.13,.14,.88,-106.75,-106.5,(1.5,1.46,1.36),'b',k=.6);B.box('hormigon',x-.10,x+.10,.88,.93,-106.72,-106.53,(1.5,1.46,1.36),'b',k=.4)
    for x,z in((-15.2,-107.6),(12.2,-107.9)):
        for q in([(x-1.1,.14,z+.35),(x+1.1,.14,z+.35),(x+.95,1.05,z+.12),(x-.95,1.05,z+.12)],[(x+1.1,.14,z-.35),(x-1.1,.14,z-.35),(x-.95,1.05,z-.12),(x+.95,1.05,z-.12)],[(x-.95,1.05,z+.12),(x+.95,1.05,z+.12),(x+.95,1.05,z-.12),(x-.95,1.05,z-.12)],[(x-1.1,.14,z-.35),(x-1.1,.14,z+.35),(x-.95,1.05,z+.12),(x-.95,1.05,z-.12)],[(x+1.1,.14,z+.35),(x+1.1,.14,z-.35),(x+.95,1.05,z-.12),(x+.95,1.05,z+.12)]): B.Q('hormigon',q,None,(.9,.88,.84),k=.8)
    for x,z,c in((6.1,-97.3,(.7,.03,.04)),(10.2,-106.9,(.04,.12,.5))):
        B.cil('liso',x,z,.14,3.0,.035,.035,6,(.55,.55,.55),k=.3)
        for i in range(16): a0,a1=i/16*6.283,(i+1)/16*6.283;B.Q('liso',[(x,2.75,z+.05),(x+.32*math.cos(a0),2.75+.32*math.sin(a0),z+.05),(x+.32*math.cos(a1),2.75+.32*math.sin(a1),z+.05),(x,2.75,z+.05)],None,c,k=.4)
        B.box('liso',x-.21,x+.21,2.70,2.80,z+.05,z+.06,(.95,.95,.95),k=.4)
    B.Q('rotulos',[(-8.55,3.55,-94.16),(-9.75,3.55,-94.16),(-9.75,3.80,-94.16),(-8.55,3.80,-94.16)],[(.2,1-7/8),(.8,1-7/8),(.8,1-6/8),(.2,1-6/8)],(.02,.05,.16),(.9,.9,.95))
    # puestos de bufandas
    PU=[]
    for x,z in((-7.6,-116.8),(9.4,-119.4)):
        for dx in(-1.8,1.8):
            for dz in(-1,1): B.box('liso',x+dx-.03,x+dx+.03,.14,2.6,z+dz-.03,z+dz+.03,(.7,.7,.7),'tb',k=.3)
        W4=[(x-2.1,z+1.4),(x+2.1,z+1.4),(x+2.1,z-1.4),(x-2.1,z-1.4)]
        for q in range(4):
            (ax,az),(bx,bz)=W4[q],W4[(q+1)%4];pk=(x,3.7,z);B.Q('liso',[(ax,2.45,az),(bx,2.45,bz),((bx+pk[0]*3)/4,3.45,(bz+z*3)/4),((ax+pk[0]*3)/4,3.45,(az+z*3)/4)],None,(.86,.86,.88));B.Q('liso',[((ax+x*3)/4,3.44,(az+z*3)/4),((bx+x*3)/4,3.44,(bz+z*3)/4),(bx,2.44,bz),(ax,2.44,az)],None,(.86,.86,.88));B.Q('liso',[((ax+x*3)/4,3.45,(az+z*3)/4),((bx+x*3)/4,3.45,(bz+z*3)/4),pk,pk],None,(.86,.86,.88),k=.5);B.Q('liso',[(ax,2.15,az),(bx,2.15,bz),(bx,2.45,bz),(ax,2.45,az)],None,(.86,.86,.88),k=.5)
        B.box('liso',x-1.8,x+1.8,.14,.95,z-.5,z+.6,(.65,.06,.08),'b');B.Q('rotulos',[(x-1.7,.3,z+.62),(x+1.7,.3,z+.62),(x+1.7,.72,z+.62),(x-1.7,.72,z+.62)],[(.1,1-4/8),(.9,1-4/8),(.9,1-3/8),(.1,1-3/8)],(0,0,0),(1.2,1.0,.7))
        RB=[((1.25,.045,.075),(1.45,1.40,1.32)),((1.45,1.40,1.32),(1.25,.045,.075)),((1.25,.045,.075),(.06,.055,.06)),((1.25,.045,.075),(1.25,.045,.075)),((1.45,1.40,1.32),(1.25,.045,.075))]
        for i in range(15):
            u=x-1.68+i*.225;p,q=RB[(i*3+int(x>0))%5];lz=z+.93+.02*(i%3);n=13;h=random.uniform(.080,.092)
            for j in range(n):
                c=(p if j%2 else q) if j<4 or j>8 else p;yy=2.36-j*h;B.Q('revoco',[(u,yy-h,lz+.012*math.sin(j*.9+i)),(u+.165,yy-h,lz-.010*math.sin(j*.9+i)),(u+.165,yy,lz-.010*math.sin(j*.9-.9+i)),(u,yy,lz+.012*math.sin(j*.9-.9+i))],None,c,k=.02)
            for f in range(6): B.Q('revoco',[(u+f*.028,2.36-n*h-.085,lz),(u+f*.028+.012,2.36-n*h-.085,lz),(u+f*.028+.016,2.36-n*h,lz),(u+f*.028,2.36-n*h,lz)],None,q,k=.2)
        for i in range(11):
            p,q=RB[(i*2+1)%5];u=x-1.62+i*.30;nn=random.randint(2,5)
            for t in range(nn): B.box('revoco',u,u+.25,.95+t*.035,.982+t*.035,z-.25+.01*(t%2),z+.42,p if t%2 else q,'b',k=.08)
            for w_ in range(3): B.Q('revoco',[(u,.984+(nn-1)*.035,z+.30-w_*.2),(u+.25,.984+(nn-1)*.035,z+.30-w_*.2),(u+.25,.984+(nn-1)*.035,z+.20-w_*.2),(u,.984+(nn-1)*.035,z+.20-w_*.2)],None,q if (nn-1)%2 else p,k=.05)
        B.Q('liso',[(x-1.2,2.4,z-.15),(x+1.2,2.4,z-.15),(x+1.2,2.4,z+.15),(x-1.2,2.4,z+.15)],None,(1,1,1),(22,18,13),k=.5);LAM.append((x,2.3,z+.2,70,(1,.85,.62)));PU.append([x,z])
    # ---------- C · tornos, pasillo y escalera (d de 132 a 166)
    gris=(.95,.93,.9);x0,x1=-11,11;gx=[-5.6,3]
    C.Q('acera',[(x0,.14,-132),(x1,.14,-132),(x1,.14,-140),(x0,.14,-140)],None,(1.1,1.05,1));C.Q('hormigon',[(x0,3.6,-140),(x1,3.6,-140),(x1,3.6,-132),(x0,3.6,-132)],None,gris)
    C.Q('hormigon',[(x0,0,-132),(x0,0,-140),(x0,3.6,-140),(x0,3.6,-132)],None,gris);C.Q('hormigon',[(x1,0,-140),(x1,0,-132),(x1,3.6,-132),(x1,3.6,-140)],None,gris)
    P1=(1.2,4.8);
    for a,b in((x0,P1[0]),(P1[1],x1)): C.Q('hormigon',[(a,1.2,-140),(b,1.2,-140),(b,3.6,-140),(a,3.6,-140)],None,gris);C.Q('hormigon',[(a,0,-140),(b,0,-140),(b,1.2,-140),(a,1.2,-140)],None,(.72,.06,.08))
    C.Q('hormigon',[(P1[0],3.0,-140),(P1[1],3.0,-140),(P1[1],3.6,-140),(P1[0],3.6,-140)],None,gris);C.Q('rotulos',[(P1[0]-1,3.05,-139.95),(P1[1]+1,3.05,-139.95),(P1[1]+1,3.55,-139.95),(P1[0]-1,3.55,-139.95)],[(.06,1-8/8),(.94,1-8/8),(.94,1-7/8),(.06,1-7/8)],(0,0,0),(1.4,1.4,1.4))
    for x in gx:
        for s in(-1,1): C.box('liso',x+s*.62-.13,x+s*.62+.13,.14,1.12,-134.9,-133.5,(.30,.31,.33),'b',k=.7);C.box('liso',x+s*.62-.10,x+s*.62+.10,1.12,1.30,-133.62,-133.50,(.05,.05,.055),'b',k=.4);C.Q('liso',[(x+s*.62-.07,1.15,-133.495),(x+s*.62+.07,1.15,-133.495),(x+s*.62+.07,1.27,-133.495),(x+s*.62-.07,1.27,-133.495)],None,(1,1,1),(.15,1.7,.40) if s>0 else (.10,.35,1.5),k=.4);[C.box('liso',x+s*.62-s*(.13+.0),x+s*.62-s*.55,y_-.016,y_+.016,-134.25+d_-.016,-134.25+d_+.016,(.55,.56,.58),k=.3) if s<0 else C.box('liso',x+.62-.55,x+.62-.13,y_-.016,y_+.016,-134.25+d_-.016,-134.25+d_+.016,(.55,.56,.58),k=.3) for y_,d_ in((.98,0),(.72,.12),(.72,-.12))];C.Q('liso',[(x+s*.62-.09,1.125,-133.7),(x+s*.62+.09,1.125,-133.7),(x+s*.62+.09,1.125,-133.9),(x+s*.62-.09,1.125,-133.9)],None,(1,1,1),(.2,2.2,.5) if s>0 else(2.2,.2,.2),k=.4)
        C.Q('liso',[(x-1.2,3.58,-135.6),(x+1.2,3.58,-135.6),(x+1.2,3.58,-135.4),(x-1.2,3.58,-135.4)],None,(1,1,1),(20,22,24),k=.6)
    a,b=P1;h=3.0;zz=-160
    C.Q('hormigon',[(a,.14,-140),(b,.14,-140),(b,.14,zz),(a,.14,zz)],None,(.7,.68,.66));C.Q('hormigon',[(a,h,zz),(b,h,zz),(b,h,-140),(a,h,-140)],None,(.8,.78,.76))
    for s,x in((0,a),(1,b)):
        for y0_,y1_,c in((.0,1.2,(.72,.06,.08)),(1.2,1.32,(.95,.93,.9)),(1.32,h,(.72,.70,.67))): q=[(x,y0_,-140),(x,y0_,zz),(x,y1_,zz),(x,y1_,-140)];C.Q('hormigon',q if s==0 else q[::-1],None,c)
    for i,zl in enumerate((-143,-149,-155.5)): e=(13,15,16) if i!=1 else(2,2.4,2.6);C.box('liso',2.30,3.70,h-.05,h,zl-.13,zl+.13,(.55,.55,.56),'t',k=.4);C.box('liso',2.4,3.6,h-.10,h-.05,zl-.045,zl+.045,(1,1,1),'t',tuple(v*1.5 for v in e),k=.5)
    for y,r in((2.8,.05),(2.62,.035)): C.box('liso',b-.16-r,b-.16+r,y-r,y+r,zz,-140,(.45,.44,.42),k=.4)
    for zc,cl_ in((-144.5,(.75,.10,.12)),(-147.2,(.80,.78,.72)),(-152.4,(.78,.60,.12))):
        for w_,(c_,o_) in enumerate(((cl_,.012),((.12,.11,.11),.016))): y0_,y1p=(1.55,2.35) if w_==0 else (1.62,1.86);q=[(a+o_,y0_,zc),(a+o_,y0_,zc-.6+.08*w_),(a+o_,y1p,zc-.6+.08*w_),(a+o_,y1p,zc-.08*w_*0)];C.Q('liso',q,None,c_,k=.5)
    C.cil('liso',b-.16,-141.4,.95,1.42,.075,.075,12,(.62,.02,.03),True,k=.6);C.cil('liso',b-.16,-141.4,1.42,1.52,.03,.02,8,(.05,.05,.05),True,k=.4);C.Q('liso',[(b-.012,1.65,-141.55),(b-.012,1.65,-141.25),(b-.012,1.90,-141.25),(b-.012,1.90,-141.55)],None,(.75,.03,.04),k=.4)
    N=26;ze=-166.5;y1_=4.6
    for i in range(N):
        za=zz+(ze-zz)*i/N;zb_=zz+(ze-zz)*(i+1)/N;ya=.14+(y1_-.14)*i/N;yb=.14+(y1_-.14)*(i+1)/N
        C.Q('hormigon',[(a,ya,za),(b,ya,za),(b,yb,za),(a,yb,za)],None,(.75,.73,.70),k=.7);C.Q('hormigon',[(a,yb,za),(b,yb,za),(b,yb,zb_),(a,yb,zb_)],None,(.66,.64,.62),k=.7);C.Q('liso',[(a,yb+.006,za+.004),(b,yb+.006,za+.004),(b,yb+.006,za-.045),(a,yb+.006,za-.045)],None,(.42,.32,.05),(.05,.038,.004),k=.3);C.Q('liso',[(a,yb-.035,za+.004),(b,yb-.035,za+.004),(b,yb+.006,za+.004),(a,yb+.006,za+.004)],None,(.42,.32,.05),(.04,.03,.003),k=.3)
    for s,x in((0,a),(1,b)):
        q=[(x,0,zz),(x,y1_,ze),(x,8.2,ze),(x,h,zz)];C.Q('hormigon',q if s==0 else q[::-1],None,(.7,.68,.65));xx=x+(.08 if s==0 else -.08);PA=[(xx-.022,1.04,zz),(xx+.022,1.04,zz),(xx+.022,1.085,zz),(xx-.022,1.085,zz)];dy_=y1_-.14;PB=[(p_[0],p_[1]+dy_,ze) for p_ in PA];[C.Q('liso',[PA[u_],PA[(u_+1)%4],PB[(u_+1)%4],PB[u_]] if v_ else [PA[(u_+1)%4],PA[u_],PB[u_],PB[(u_+1)%4]],None,(.40,.40,.41),k=.3) for u_ in range(4) for v_ in(1,)];[C.box('liso',xx-.012-(.05 if s==0 else 0),xx+.012+(.05 if s else 0),1.0+dy_*t_,1.03+dy_*t_,zz+(ze-zz)*t_-.015,zz+(ze-zz)*t_+.015,(.40,.40,.41),k=.2) for t_ in(.04,.28,.52,.76,.97)]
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
