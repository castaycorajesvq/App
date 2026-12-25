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
    banda('hormigon',7,0,7,1.25,(.8,.1,.12));banda('hormigon',7,1.25,24.5,8.25,(.8,.25,.25),cond=lambda p:not norte(p));banda('hormigon',24.5,8.25,24.5,11,(.55,.53,.52));banda('hormigon',23,10.9,23,11.9,(.85,.06,.08))
    banda('hormigon',23,11.9,46,28.5,(.8,.25,.25));banda('hormigon',46,28.5,46,31,(.9,.88,.85));banda('hormigon',23,10.9,24.5,10.9,(.6,.58,.56),inv=True)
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
    D.Q('rotulos',[(b,7.75,-166.52),(a,7.75,-166.52),(a,8.55,-166.52),(b,8.55,-166.52)],[(.35,1-6/8),(.65,1-6/8),(.65,1-5/8),(.35,1-5/8)],(0,0,0),(1.2,1.2,1.2))
    # barandillas del pasillo de bajada
    for x in(2.2,3.8):
        for i in range(0,11,3): z=-167.5-i*.77;y=4.4-i*.31;D.cil('liso',x,z,y-.2,y+.95,.025,.025,5,(.8,.05,.07),k=.3)
    # vallas LED
    banda('rotulos',4.6,.05,4.6,1.0,(0,0,0),(2.2,2.0,1.9),k=.3,uv=-1/26)
    # cubierta de Preferencia (derecha) y focos
    for z0,z1 in((CZ-HZ-8,CZ+HZ+8),):
        for i in range(8): za,zb=z0+(z1-z0)*i/8,z0+(z1-z0)*(i+1)/8;D.Q('hormigon',[(HX+15,34.5,za),(HX+50,31.5,za),(HX+50,31.5,zb),(HX+15,34.5,zb)],None,(.9,.88,.86),k=.3);D.Q('hormigon',[(HX+15,34.5,zb),(HX+15,34.5,za),(HX+15,36.3,za),(HX+15,36.3,zb)][::-1],None,(.9,.88,.86),k=.3)
        for i in range(15): x=HX+48;z=z0+(z1-z0)*i/14;D.cil('hormigon',x,z,28,31.7,.35,.35,6,k=.3)
    F=[]
    for i in range(24): z=CZ-50+i*100/23;D.box('liso',HX+14.4,HX+15,34.8,35.9,z-1.3,z+1.3,(1,1,1),'',(70,72,76),k=.2);F.append((HX+14,35,z))
    for i in range(20): z=CZ-50+i*100/19;D.box('liso',-HX-46.6,-HX-46,31.2,32.4,z-1.6,z+1.6,(1,1,1),'',(70,72,76),k=.2);F.append((-HX-45.5,32,z))
    for s,z in((1,CZ-HZ-47),):
        for i in range(14): x=-32+i*64/13;D.box('liso',x-1.5,x+1.5,31.2,32.4,z,z+.6,(1,1,1),'',(60,62,66),k=.2);F.append((x,32,z+1))
    # marcador
    D.box('liso',-11,11,30.8,38,CZ-HZ-47.2,CZ-HZ-46.4,(.05,.05,.05),k=.3)
    # porterías
    for z in(CZ+HZ,CZ-HZ):
        for x in(-3.66,3.66): D.cil('liso',x,z,0,2.44,.06,.06,8,k=.5)
        D.box('liso',-3.72,3.72,2.38,2.5,z-.06,z+.06,k=.5)
    for i in range(4):   # banquillos
        s=-1 if i<2 else 1;D.box('liso',HX+3.2,HX+4.6,0,2,CZ+s*(9+7*(i%2))-3,CZ+s*(9+7*(i%2))+3,(.7,.05,.07),'l',k=.3)
    return D,F
if __name__=='__main__':
    D,F=campo();print(len(D.q),empaqueta(D,1024)[0])
