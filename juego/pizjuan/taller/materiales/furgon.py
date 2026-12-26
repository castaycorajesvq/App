# utilitario genérico (sin marca): carrocería por anillos + lámina pintada en proyección lateral/frontal/trasera/superior
import numpy as np,math,cairocffi as C,cv2,json,gzip,struct
K=215
KY=K
SW,SH=1183,508;FW,FH=452,508;TW,TH=1183,452;AW,AH=1183,SH+FH+TH
# ---------- pintura: rgb = color propio, a = parte que se tiñe con el color de la chapa
s2=2;sf=C.ImageSurface(C.FORMAT_ARGB32,AW*s2,AH*s2);g=C.Context(sf);g.scale(s2,s2)
P=(1,1,1,1) # chapa: se marca con color puro magenta y luego se separa
g.set_source_rgb(1,0,1);g.paint()
class Vista:
    def __init__(s,x0,y0,ox,oy,k=K,fx=1): s.a=(x0,y0,ox,oy,k,fx)
    def p(s,u,v): x0,y0,ox,oy,k,fx=s.a;return x0+(ox+u*fx)*k,y0+(oy-v)*k
    def pol(s,pts,c,r=.0,li=None,cierra=True):
        q=[s.p(*a) for a in pts];n=len(q);g.new_path()
        if r<=0: g.move_to(*q[0]);[g.line_to(*a) for a in q[1:]]
        else:
            for i in range(n):
                a,b,d=np.array(q[i-1]),np.array(q[i]),np.array(q[(i+1)%n]);R=min(r*K,np.linalg.norm(a-b)*.5,np.linalg.norm(d-b)*.5);e=b+(a-b)/np.linalg.norm(a-b)*R;f=b+(d-b)/np.linalg.norm(d-b)*R;(g.line_to if i else g.move_to)(*e);g.curve_to(*(e+(b-e)*.6),*(f+(b-f)*.6),*f)
        if cierra: g.close_path()
        if li: g.set_line_width(li*K);g.set_source_rgba(*c);g.stroke()
        else: g.set_source_rgba(*c);g.fill()
    def cir(s,u,v,r,c,li=None): x,y=s.p(u,v);g.new_path();g.arc(x,y,r*K,0,7);g.set_source_rgba(*c);(g.set_line_width(li*K),g.stroke()) if li else g.fill()
NE=(.018,.018,.02,1);JU=(.05,.05,.055,1);GO=(.045,.045,.05,1);CR=(.55,.56,.58,1)
L=Vista(0,0,2.75,2.36) # u=z (delante a la derecha), v=y

AZ=(.10,.17,.40,1);BL=(.76,.77,.77,1);AM=(.80,.60,.05,1);RJ=(.62,.02,.03,1)
g.set_source_rgb(*BL[:3]);g.paint()
CRI=(.03,.036,.042,1)
def txt(v,x,y,t,h,c,cen=True):
    g.select_font_face('DejaVu Sans',0,1);g.set_font_size(h*KY);w=g.text_extents(t)[2];g.set_source_rgba(*c);a=v.p(x,y);g.new_path();g.move_to(a[0]-(w/2 if cen else 0),a[1]);g.show_text(t)
def placa(v,x,y): v.pol([(x-.26,y-.055),(x+.26,y-.055),(x+.26,y+.055),(x-.26,y+.055)],(.74,.74,.72,1),.006);txt(v,x,y-.034,'DGP 0912',.085,(.03,.03,.03,1))
L.pol([(-3,.0),(3,.0),(3,.36),(-3,.36)],GO)
L.pol([(-3,.92),(3,.92),(3,1.30),(-3,1.30)],AZ);L.pol([(-3,1.30),(3,1.30),(3,1.335),(-3,1.335)],AM);L.pol([(-3,.885),(3,.885),(3,.92),(-3,.92)],RJ)
for z in(-1.72,1.75): L.cir(z,.36,.44,GO)
L.pol([(1.05,1.42),(1.05,2.02),(1.62,2.02),(2.12,1.50),(2.12,1.42)],CRI,.05);L.pol([(-.05,1.42),(-.05,2.02),(.95,2.02),(.95,1.42)],CRI,.05);L.pol([(-1.25,1.42),(-1.25,2.02),(-.15,2.02),(-.15,1.42)],CRI,.05);L.pol([(-2.35,1.42),(-2.35,2.02),(-1.35,2.02),(-1.35,1.42)],CRI,.05)
for q in([(1.0,.40),(1.0,2.14)],[(2.12,1.42),(2.05,.86)],[(-.10,.40),(-.10,2.14)],[(-1.30,.80),(-1.30,2.14)],[(-.10,.40),(1.95,.40)],[(-2.35,.84),(-.12,.84)]): L.pol(q,JU,0,.010,False)
for z in(1.10,.0): L.pol([(z,1.36),(z+.18,1.36),(z+.18,1.385),(z,1.385)],JU)
L.pol([(2.30,.86),(2.05,1.12),(2.8,1.12),(2.8,.80)],(.55,.58,.62,1),.03);L.pol([(-2.52,.95),(-2.52,1.55),(-3,1.55),(-3,.95)],(.42,.015,.02,1),.02)
F=Vista(0,SH,1.05,2.36);F.pol([(-1.05,0),(1.05,0),(1.05,.36),(-1.05,.36)],GO);F.pol([(-1.05,.92),(1.05,.92),(1.05,1.24),(-1.05,1.24)],BL)
F.pol([(-.88,1.36),(.88,1.36),(.76,2.03),(-.76,2.03)],NE,.07);F.pol([(-.83,1.39),(.83,1.39),(.72,1.99),(-.72,1.99)],CRI,.07);F.pol([(-.62,.62),(.62,.62),(.55,.86),(-.55,.86)],NE,.04)
for i in range(5): F.pol([(-.54,.645+i*.042),(.54,.645+i*.042),(.54,.655+i*.042),(-.54,.655+i*.042)],(.16,.16,.165,1))
F.pol([(-.70,.38),(.70,.38),(.66,.52),(-.66,.52)],NE,.03);txt(F,0,1.03,'POLICÍA',.19,AZ);placa(F,0,.57)
for q in(-1,1): F.pol([(q*.64,.80),(q*1.05,.78),(q*1.05,1.12),(q*.72,1.05)],(.42,.45,.48,1),.04);F.cir(q*.80,.90,.066,(.10,.11,.12,1));F.cir(q*.80,.90,.052,(.84,.88,.92,1));F.cir(q*.92,1.0,.04,(.70,.36,.05,1))
B=Vista(FW,SH,1.05,2.36);B.pol([(-1.05,0),(1.05,0),(1.05,.36),(-1.05,.36)],GO);B.pol([(-1.05,.92),(1.05,.92),(1.05,1.30),(-1.05,1.30)],AZ);txt(B,0,1.03,'POLICÍA',.19,BL);placa(B,0,.62);B.pol([(0,.42),(0,2.14)],JU,0,.012,False)
for q in(-1,1): B.pol([(q*.08,1.40),(q*.82,1.40),(q*.76,1.98),(q*.08,1.98)],CRI,.05);B.pol([(q*.90,.95),(q*1.05,.95),(q*1.05,1.55),(q*.90,1.55)],(.42,.015,.02,1),.02)
T=Vista(0,SH+FH,2.75,1.05);T.pol([(1.95,-.80),(1.95,.80),(1.45,.74),(1.45,-.74)],CRI,.05)
txt(L,-.35,1.045,'POLICÍA',.21,BL)
b=np.frombuffer(sf.get_data(),'u1').reshape(AH*s2,AW*s2,4)[...,:3].astype('f4')/255
# separa la chapa (magenta) del resto
m=np.clip(np.minimum(b[...,0],b[...,2])-b[...,1],0,1);m=np.where((abs(b[...,0]-b[...,2])<.25),m,0);m=np.clip((m-.02)/.96,0,1);c=np.where(m[...,None]<.98,(b-m[...,None]*np.array([1,0,1]))/np.maximum(1-m[...,None],.02),.03).clip(0,1)
m=m*0;c=b;o=np.dstack([c,m]);o=cv2.resize(o,(AW,AH),interpolation=cv2.INTER_AREA);o[...,3]=.4+.6*o[...,3];cv2.imwrite('/tmp/p4/tx/furgon.webp',(o*255).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,90]);o[...,3]=(o[...,3]-.4)/.6;v=o[...,:3]*(1-o[...,3:])+o[...,3:]*np.array([.25,.12,.55]);cv2.imwrite('/tmp/p5/vfu.jpg',(v**(1/1.6)*255).astype('u1'))
# ---------- malla
N=64;an=np.linspace(0,2*math.pi,N,endpoint=False)
# (y, morro, cola, ancho, exponente delante, exponente detrás)
RI=[(.26,2.50,-2.44,.86,3.4,6),(.30,2.60,-2.52,.94,3.4,6),(.42,2.66,-2.58,.975,3.5,7),(.60,2.68,-2.60,.985,3.6,8),(.80,2.66,-2.60,.99,3.8,8),(.95,2.60,-2.60,.99,4,8),(1.08,2.46,-2.60,.988,4.2,8),(1.18,2.28,-2.60,.985,4.6,8),(1.26,2.14,-2.60,.980,5,8),(1.34,2.06,-2.598,.972,6,8),(1.42,1.99,-2.595,.965,7,8),(1.60,1.84,-2.585,.948,7,8),(1.80,1.66,-2.57,.925,7,8),(2.00,1.47,-2.55,.900,7,8),(2.10,1.34,-2.53,.882,6.5,8),(2.17,1.20,-2.50,.850,6,7),(2.22,1.02,-2.45,.780,5,6),(2.245,.78,-2.36,.66,4.5,5),(2.255,.4,-2.1,.45,4,4)]
V=[];nr=len(RI)
for y,f,r,w,e1,e2 in RI:
    c=(f+r)/2 if y>1.3 else 0.0
    for a in an:
        ca,sa=math.cos(a),math.sin(a);d=ca>=0;h=(f-c) if d else (c-r);e=e1 if d else e2;k=(abs(ca)**e+abs(sa)**e)**(-1/e);# reparto: más puntos en las esquinas
        V.append((w*k*sa,y+(0*(1-min(1,abs(w*k*sa)/w)**2) if .74<y<.95 and ca*k>.86 else 0),c+h*k*ca))
V=np.array(V+[(0,2.258,-.85)]);I=[]
for j in range(nr-1):
    for i in range(N): a=j*N+i;b_=j*N+(i+1)%N;I+=[(a,b_,b_+N),(a,b_+N,a+N)]
for i in range(N): I.append(((nr-1)*N+i,(nr-1)*N+(i+1)%N,len(V)-1))
I=np.array(I);nn=np.zeros_like(V);fn=np.cross(V[I[:,1]]-V[I[:,0]],V[I[:,2]]-V[I[:,0]])
if (fn*(V[I].mean(1)-np.array([0,1.2,0]))).sum()<0: I=I[:,::-1];fn=-fn
for k in range(3): np.add.at(nn,I[:,k],fn)
nn/=np.linalg.norm(nn,axis=1,keepdims=True)
# cada cara elige proyección
P_=[];N_=[];U_=[];M_=[];J_=[]
def uv(v,p):
    x,y,z=v
    if p==0: a=((2.75+z)*K,(2.36-y)*K)
    elif p==1: a=((1.05+x)*K,SH+(2.36-y)*K)
    elif p==2: a=(FW+(1.05-x)*K,SH+(2.36-y)*K)
    else: a=((2.75+z)*K,SH+FH+(1.05-x)*K)
    return a[0]/AW,1-a[1]/AH
for t,q in enumerate(I):
    n=fn[t]/np.linalg.norm(fn[t]);cy=V[q].mean(0);w=[abs(n[0])*1.05,max(n[2],0)*.95,max(-n[2],0)*.95,max(n[1],0)*1.0]
    if 1.30<cy[1]<2.12: w[3]=0 if abs(n[0])<.6 else 0   # lunas: delante, detrás o lado
    if cy[1]>2.12: w[1]=w[2]=0
    p=int(np.argmax(w))
    es=p==0 and n[0]<0 and .94<cy[1]<1.19 and abs(cy[2]+.35)<1.35
    for k in q: P_.append(V[k]);N_.append(nn[k]);U_.append(uv(V[k] if not es else np.array([V[k][0],V[k][1],-.70-V[k][2]]),p));M_.append(0);J_.append(len(J_))
# ruedas, pasos de rueda, retrovisores
def mete(vs,ns,us,fs,m):
    b=len(P_);P_.extend(vs);N_.extend(ns);U_.extend(us);M_.extend([m]*len(vs));J_.extend([b+i for f in fs for i in f])
for z in(-1.72,1.75):
    for s in(-1,1):
        n=20;pr=[(.68,.245),(.68,.330),(.74,.352),(.78,.358),(.92,.358),(.95,.348),(.962,.322),(.955,.262),(.935,.240)];vs=[];ns=[];us=[];fs=[]  # neumático
        for x,r in pr:
            for i in range(n+1): a=i/n*2*math.pi;vs.append((s*x,.36+r*math.cos(a),z+r*math.sin(a)));q=np.array([(x-.735)*4,math.cos(a),math.sin(a)]);q[0]*=s;q/=np.linalg.norm(q);ns.append(tuple(q));us.append((0,0))
        for j in range(len(pr)-1):
            for i in range(n): a=j*(n+1)+i;t=[(a,a+1,a+n+2),(a,a+n+2,a+n+1)];fs+=t if s<0 else [f[::-1] for f in t]
        mete(vs,ns,us,fs,1)
        # llanta: disco con radios en relieve (la textura la dibuja el sombreador con uv polares)
        vs=[(s*.90,.36,z)];ns=[(s,0,0)];us=[(0,0)];fs=[]
        for r,x in((.08,.93),(.20,.94),(.244,.938)):
            for i in range(n): a=i/n*2*math.pi;vs.append((s*x,.36+r*math.cos(a),z+r*math.sin(a)));ns.append((s,0,0));us.append((r*math.cos(a),r*math.sin(a)))
        for i in range(n): fs.append((0,1+i,1+(i+1)%n)[::1 if s<0 else -1])
        for j in range(2):
            for i in range(n): a=1+j*n+i;b=1+j*n+(i+1)%n;t=[(a,a+n,b+n),(a,b+n,b)];fs+=t if s<0 else [f[::-1] for f in t]
        mete(vs,ns,us,fs,2)
        # hueco
        vs=[];ns=[];us=[];fs=[]
        for x in(.50,.915):
            for i in range(17): a=-1.75+i/16*3.5;vs.append((s*(x if x<.6 else .97),.36+.44*math.cos(a),z+.44*math.sin(a)));ns.append((0,-math.cos(a),-math.sin(a)));us.append((0,0))
        for i in range(16): t=[(i,i+17,i+18),(i,i+18,i+1)];fs+=t+[f[::-1] for f in t]
        c=len(vs);vs.append((s*.50,.36,z));ns.append((s,0,0));us.append((0,0));fs+=[(c,i,i+1) for i in range(16)]+[(c,i+1,i) for i in range(16)];mete(vs,ns,us,fs,3)
for s in(-1,1):
    vs=[];ns=[];us=[];fs=[]
    for j in range(7):
        for i in range(12): t=j/6*math.pi;p=i/12*2*math.pi;n=np.array([math.sin(t)*math.cos(p),math.cos(t),math.sin(t)*math.sin(p)]);q=np.sign(n)*abs(n)**.62;vs.append((s*1.10+q[0]*.10,1.55+q[1]*.17,1.86+q[2]*.06));ns.append(tuple(n));us.append((0,0))
    for j in range(6):
        for i in range(12): a=j*12+i;b=j*12+(i+1)%12;fs+=[(a,b,b+12),(a,b+12,a+12)]
    mete(vs,ns,us,fs,4)
P_=np.array(P_);N_=np.array(N_);U_=np.array(U_);M_=np.array(M_);J_=np.array(J_)
# suelda vértices iguales
assert len(P_)
key=np.concatenate([np.round(P_*4000),np.round(N_*100),np.round(U_*4000),M_[:,None]],1).astype('i4');_,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);J_=inv.ravel()[J_];P_,N_,U_,M_=P_[ix],N_[ix],U_[ix],M_[ix]
A=J_.reshape(-1,3);A=A[(A[:,0]!=A[:,1])&(A[:,1]!=A[:,2])&(A[:,0]!=A[:,2])]
json.dump(dict(p=np.round(P_,4).ravel().tolist(),n=np.round(N_,2).ravel().tolist(),u=np.round(U_,4).ravel().tolist(),m=M_.tolist(),i=A.ravel().tolist()),open('/home/claude/app/juego/pizjuan/furgon.json','w'),separators=(',',':'));print('vértices',len(P_),'triángulos',len(A))
