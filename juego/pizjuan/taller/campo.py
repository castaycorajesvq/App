from mundo import *
import mundo
if 'cesped' not in MATS: MATS.append('cesped')
CX,CZ=0,-234.5;HX,HZ=34,52.5
def anillo(ns=14,nc=6):
    P=[]  # (punto base, normal hacia fuera)
    for i in range(ns): P.append(((HX,-HZ+2*HZ*i/ns),(1,0)))
    esq=[((HX,HZ),0),((-HX,HZ),90),((-HX,-HZ),180),((HX,-HZ),270)]
    lados=[((HX,-HZ),(HX,HZ),ns),((HX,HZ),(-HX,HZ),10),((-HX,HZ),(-HX,-HZ),ns),((-HX,-HZ),(HX,-HZ),10)]
    P=[]
    for k,((a,b,n),(c,g)) in enumerate(zip(lados,esq)):
        nn=(math.cos(math.radians(g)),math.sin(math.radians(g)))
        for i in range(n): t=i/n;P.append(((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t),nn))
        for i in range(nc): h=math.radians(g+90*i/nc);P.append((c,(math.cos(h),math.sin(h))))
    return P
def campo():
    D=G();R=anillo();n=len(R)
    def pt(i,r,y): (b,m)=R[i%n];return(CX+b[0]+m[0]*r,y,CZ+b[1]+m[1]*r)
    def banda(m,r0,y0,r1,y1,c=(1,1,1),e=(0,0,0),k=.35,cond=None,uv=None,inv=False):
        s=0
        for i in range(n):
            a,b=pt(i,r0,y0),pt(i+1,r0,y0);d,c_=pt(i,r1,y1),pt(i+1,r1,y1);l=math.dist(pt(i,30,0),pt(i+1,30,0))
            if cond is None or cond(((a[0]+b[0])/2,(a[2]+b[2])/2)):
                h=math.hypot(r1-r0,y1-y0);u=[(s/4,0),((s+l)/4,0),((s+l)/4,h/4),(s/4,h/4)] if uv is None else [(s*uv,.378),((s+l)*uv,.378),((s+l)*uv,.497),(s*uv,.497)]
                q=[a,b,c_,d];
                if inv: q=q[::-1];u=u[::-1]
                D.Q(m,q,u,c,e,k)
            s+=l
    norte=lambda p:p[1]>CZ+HZ+2 and abs(p[0])<=HX+.1
    D.Q('cesped',[(-HX-7,0,CZ+HZ+7),(HX+7,0,CZ+HZ+7),(HX+7,0,CZ-HZ-7),(-HX-7,0,CZ-HZ-7)],[(0,0),(1,0),(1,1),(0,1)],k=.3)
    banda('hormigon',7,0,7,1.25,(.8,.1,.12));banda('hormigon',7,1.25,24.5,8.25,(.20,.045,.045),cond=lambda p:not norte(p));banda('hormigon',24.5,8.25,24.5,11,(.55,.53,.52));banda('hormigon',23,10.7,23,12.0,(.62,.035,.06))
    banda('hormigon',23,11.9,46,28.5,(.20,.045,.045));banda('hormigon',46,28.5,46,31,(.9,.88,.85));banda('hormigon',23,10.9,24.5,10.9,(.6,.58,.56),inv=True)
    # pasillos de escaleras y bocas de salida, cada 13,2 m
    def franja(eje,s,w,r0,y0,r1,y1,h=.6,c=(.62,.58,.56),up=.05):
        f=lambda u,r,y:(s*(HX+r),y+up,CZ+u) if eje=='x' else (u,y+up,CZ+s*(HZ+r))
        q=[f(w-h,r0,y0),f(w+h,r0,y0),f(w+h,r1,y1),f(w-h,r1,y1)];nm=np.cross(np.array(q[1])-q[0],np.array(q[3])-q[0]);D.Q('hormigon',q if nm[1]>0 else q[::-1],None,c,k=.5)
    for eje,L_ in(('x',52.5),('z',34)):
        for s in(-1,1):
            for k in range(-3,4):
                w=k*13.2
                if abs(w)>L_-1: continue
                if not(eje=='z' and s>0): franja(eje,s,w,7.2,1.33,24.3,8.17)
                franja(eje,s,w,23.3,12.12,45.8,28.36)
            for k in range(-4,4):
                w=k*13.2+6.6
                if abs(w)>L_-2: continue
                # boca de salida: marco rojo y hueco oscuro
                r0=31;y0=11.9+(r0-23)*.7217;f=lambda u,r,y:(s*(HX+r),y,CZ+u) if eje=='x' else (u,y,CZ+s*(HZ+r))
                for a_,b_,y1_,y2_,rr,cc in((w-1.35,w+1.35,y0-.1,y0+2.9,r0+.0,(.42,.03,.05)),(w-.95,w+.95,y0-.05,y0+2.2,r0-.03,(.02,.015,.015))):
                    q=[f(a_,rr,y1_),f(b_,rr,y1_),f(b_,rr,y2_),f(a_,rr,y2_)];nm=np.cross(np.array(q[1])-q[0],np.array(q[3])-q[0]);d=nm[0]*s if eje=='x' else nm[2]*s;D.Q('hormigon',q if d<0 else q[::-1],None,cc,k=.5)
                q=[f(w-1.35,r0,y0+2.9),f(w+1.35,r0,y0+2.9),f(w+1.35,r0+4,y0+2.95),f(w-1.35,r0+4,y0+2.95)];nm=np.cross(np.array(q[1])-q[0],np.array(q[3])-q[0]);D.Q('hormigon',q if nm[1]>0 else q[::-1],None,(.42,.03,.05),k=.4)
    # grada norte con peldaños
    a,b=1.2,4.8
    for i in range(23):
        z=CZ+HZ+7+i*.77;y=1.2+i*.31;y2=y+.31
        for x0,x1 in(((-HX,HX),) if z+.4<-166.5+.0 or y>8 else((-HX,a-.25),(b+.25,HX))):
            D.Q('hormigon',[(x0,y,z),(x1,y,z),(x1,y,z-.0),(x0,y,z)],None,(.8,.78,.75),k=.01) if 0 else None
            D.Q('hormigon',[(x0,y,z+.77),(x1,y,z+.77),(x1,y,z),(x0,y,z)],None,(.75,.73,.70),k=.6);D.Q('hormigon',[(x1,y,z+.77),(x0,y,z+.77),(x0,y2,z+.77),(x1,y2,z+.77)],None,(.7,.68,.65),k=.5)
    for x0,x1 in((a-.25,a),(b,b+.25)): D.box('hormigon',x0,x1,3,8.9,-166.5,-158,(.85,.83,.8),'b',k=.5)
    D.box('hormigon',a-.25,b+.25,7.6,8.9,-166.5,-166.2,(.85,.83,.8),'',k=.6)
    for x in(a-.12,b+.12): D.box('liso',x-.03,x+.03,8.9,9.7,-166.5,-160,(.8,.05,.07),k=.3)
    D.Q('rotulos',[(b,7.75,-166.52),(a,7.75,-166.52),(a,8.55,-166.52),(b,8.55,-166.52)],[(.02,1-8/8+.01),(.72,1-8/8+.01),(.72,1-7/8-.01),(.02,1-7/8-.01)],(0,0,0),(1.2,1.2,1.2))
    # barandillas del pasillo de bajada
    for x in(2.2,3.8):
        for i in range(0,11,3): z=-167.5-i*.77;y=4.4-i*.31;D.cil('liso',x,z,y-.2,y+.95,.025,.025,5,(.8,.05,.07),k=.3)
    # vallas LED
    banda('rotulos',4.6,.05,4.6,1.0,(0,0,0),(2.2,2.0,1.9),k=.3,uv=1/26)
    # rótulos del anillo rojo
    x=-HX-22.93;D.Q('rotulos',[(x,10.85,CZ+26),(x,10.85,CZ-26),(x,11.85,CZ-26),(x,11.85,CZ+26)],[(.06,1-6/8+.01),(.94,1-6/8+.01),(.94,1-5/8-.01),(.06,1-5/8-.01)],(.55,.03,.05),(1.5,1.45,1.4),k=.5)
    z=CZ-HZ-22.93;D.Q('rotulos',[(-12,10.85,z),(12,10.85,z),(12,11.85,z),(-12,11.85,z)],[(.2,1-3/8+.01),(.8,1-3/8+.01),(.8,1-2/8-.01),(.2,1-2/8-.01)],(.55,.03,.05),(1.5,1.45,1.4),k=.5)
    # cubierta de Preferencia: gran visera roja con costillas, focos bajo el borde y arcos
    z0,z1=CZ-HZ-4,CZ+HZ+4;xa,ya,xb,yb=HX+12,37.0,HX+52,33.5;RV=(.26,.030,.040);F=[]
    for i in range(10):
        za,zb=z0+(z1-z0)*i/10,z0+(z1-z0)*(i+1)/10;D.Q('hormigon',[(xa,ya,za),(xb,yb,za),(xb,yb,zb),(xa,ya,zb)],None,RV,(.060,.005,.007),k=.35);D.Q('hormigon',[(xa,ya,zb),(xa,ya+.9,zb),(xa,ya+.9,za),(xa,ya,za)][::-1],None,(.75,.10,.12),k=.35);D.Q('hormigon',[(xa,ya+.9,zb),(xb,yb+1.2,zb),(xb,yb+1.2,za),(xa,ya+.9,za)],None,(.3,.05,.06),k=.2)
    for i in range(17):
        z=z0+(z1-z0)*i/16;q=[(xa+.3,ya-.55),(xb,yb-1.5),(xb,yb),(xa+.3,ya)]
        for s in(-.16,.16): p=[(a,b,z+s) for a,b in q];D.Q('hormigon',p if s>0 else p[::-1],None,(.34,.036,.048),(.10,.008,.011),k=.25)
        D.Q('hormigon',[(xa+.3,ya-.55,z-.16),(xb,yb-1.5,z-.16),(xb,yb-1.5,z+.16),(xa+.3,ya-.55,z+.16)],None,(.70,.07,.09),k=.25)
        D.box('hormigon',HX+47.2,HX+48.6,28.4,33.6,z-.7,z+.7,(.42,.04,.06),k=.3)
        if i<16:   # arco entre pilares
            zc=z+(z1-z0)/32;R1=(z1-z0)/32-.7
            for k in range(6):
                a0,a1=k/6*math.pi,(k+1)/6*math.pi;D.Q('hormigon',[(HX+47.2,31.2+R1*.8*math.sin(a0),zc-R1*math.cos(a0)),(HX+47.2,34,zc-R1*math.cos(a0)),(HX+47.2,34,zc-R1*math.cos(a1)),(HX+47.2,31.2+R1*.8*math.sin(a1),zc-R1*math.cos(a1))],None,(.42,.04,.06),k=.25)
    # celosía bajo la visera: correas a lo largo y diagonales entre costillas
    pt=lambda t,d=0:(xa+(xb-xa)*t,ya+(yb-ya)*t-d)
    for t in(.02,.18,.36,.54,.72,.9): x_,y_=pt(t,.42);D.box('hormigon',x_-.09,x_+.09,y_-.09,y_+.09,z0,z1,(.30,.032,.042),'',(.05,.004,.006),k=.12)
    for i in range(16):
        za,zb=z0+(z1-z0)*i/16,z0+(z1-z0)*(i+1)/16
        for j,(t0,t1) in enumerate(((.02,.18),(.18,.36),(.36,.54),(.54,.72))):
            (x0_,y0_),(x1_,y1_)=pt(t0,.5),pt(t1,.5);p,q=((x0_,y0_,za),(x1_,y1_,zb)) if (i+j)%2 else ((x0_,y0_,zb),(x1_,y1_,za));w=.07;D.Q('liso',[(p[0]-w,p[1],p[2]),(q[0]-w,q[1],q[2]),(q[0]+w,q[1],q[2]),(p[0]+w,p[1],p[2])],None,(.30,.032,.042),(.05,.004,.006),k=.05);D.Q('liso',[(p[0]+w,p[1],p[2]),(q[0]+w,q[1],q[2]),(q[0]-w,q[1],q[2]),(p[0]-w,p[1],p[2])],None,(.30,.032,.042),(.05,.004,.006),k=.05)
    for i in range(26):
        z=CZ-50+i*100/25
        for f in(0,1): D.box('liso',HX+18+f*1.2,HX+18.5+f*1.2,34.7+f*.55,35.2+f*.55,z-1.3,z+1.3,(1,1,1),'',(62,64,68),k=.2)
        F.append((HX+17,34.6,z))
    # Fondo: pasarela de focos sobre mástiles inclinados
    xg=-HX-47;GR=(.62,.62,.63)
    for i in range(18):
        z=CZ-52+i*104/17
        [D.Q('liso',q_ if r_ else q_[::-1],None,GR,k=.2) for r_ in(0,1) for q_ in([(xg-3.1,31,z+.09),(xg-2.9,31,z+.09),(xg+.1,38,z+.09),(xg-.1,38,z+.09)],[(xg-3.1,31,z-.09),(xg-3.1,31,z+.09),(xg-.1,38,z+.09),(xg-.1,38,z-.09)],[(xg-3.1,31,z-.09),(xg-2.9,31,z-.09),(xg+.1,38,z-.09),(xg-.1,38,z-.09)],[(xg-2.9,31,z-.09),(xg-2.9,31,z+.09),(xg+.1,38,z+.09),(xg+.1,38,z-.09)])]
        if i%2: D.box('liso',xg-3.4,xg-3.3,31,34.6,z+2.9,z+3.0,GR,k=.2)
    for y in(37.2,38.3): D.box('liso',xg-.1,xg+.1,y-.08,y+.08,CZ-54,CZ+54,GR,k=.25)
    for i in range(22): z=CZ-51+i*102/21;D.box('liso',xg-.1,xg+.25,37.3,38.2,z-1.35,z+1.35,(1,1,1),'',(66,68,72),k=.2);F.append((xg+1.2,37.4,z))
    # fondo sur: bastidores de focos y videomarcador
    zf=CZ-HZ-47
    for xc,on in((-14,1),(33,1)):
        for x in(xc-4,xc+4): D.box('liso',x-.1,x+.1,31,36.6,zf-.1,zf+.1,GR,k=.3)
        D.box('liso',xc-4,xc+4,36.4,36.6,zf-.1,zf+.1,GR,k=.3)
        if on:
            for i in range(6): x=xc-3.4+i*1.36;D.box('liso',x-.5,x+.5,35.4,36.3,zf,zf+.4,(1,1,1),'',(60,62,66),k=.2);F.append((x,35.6,zf+1.4))
    D.box('liso',2.4,15.6,31,40.2,zf-.9,zf-.1,(.05,.05,.05),k=.3)
    # marcador
    # porterías
    for z in(CZ+HZ,CZ-HZ):
        for x in(-3.66,3.66): D.cil('liso',x,z,0,2.44,.06,.06,8,k=.5)
        D.box('liso',-3.72,3.72,2.38,2.5,z-.06,z+.06,k=.5)
    for i in range(4):   # banquillos
        s=-1 if i<2 else 1;D.box('liso',HX+3.6,HX+5.6,0,2.1,CZ+s*(9+7*(i%2))-3,CZ+s*(9+7*(i%2))+3,(.7,.05,.07),'l',k=.3)
    D.box('hormigon',-1.2,.6,1.2,2.0,-176.6,-175.4,(.6,.05,.08),'b',k=.5)
    for x in(-1.15,.55): D.box('liso',x-.03,x+.03,2,3.0,-176.55,-176.5,(.75,.05,.07),k=.3)
    D.box('liso',-1.2,.6,2.95,3.0,-176.55,-176.5,(.75,.05,.07),k=.3)
    return D,F
if __name__=='__main__':
    D,F=campo();print(len(D.q),empaqueta(D,1024)[0])
