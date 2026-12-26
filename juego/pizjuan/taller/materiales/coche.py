# utilitario genérico (sin marca): carrocería por anillos + lámina pintada en proyección lateral/frontal/trasera/superior
import numpy as np,math,cairocffi as C,cv2,json,gzip,struct
K=305 # px por metro
SW,SH=1290,460;FW,FH=560,460;TW,TH=1290,560;AW,AH=1290,SH+FH+TH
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
L=Vista(0,0,2.115,1.49) # u=z (delante a la derecha), v=y
# lateral
L.pol([(-2.2,.0),(2.2,.0),(2.2,.255),(-2.2,.255)],GO)
for z in(-1.29,1.31): L.cir(z,.335,.402,GO)
vid=[(.80,1.005),(.17,1.385),(-.35,1.43),(-1.05,1.415),(-1.48,1.33),(-1.70,1.045),(-1.50,1.005)];L.pol(vid,NE,.035)
CRI=(.03,.036,.042,1)
L.pol([(.655,1.03),(.155,1.355),(-.255,1.395),(-.255,1.03)],CRI,.025);L.pol([(-.345,1.03),(-.345,1.397),(-1.0,1.385),(-1.13,1.03)],CRI,.025);L.pol([(-1.20,1.045),(-1.09,1.37),(-1.42,1.30),(-1.61,1.075)],CRI,.03)
for q in([(.93,.33),(.95,.62),(.86,.99)],[(-.30,.30),(-.30,1.0)],[(-1.17,1.0),(-1.10,.78),(-.93,.62),(-.87,.30)],[(.93,.33),(-.87,.30)],[(1.60,.68),(1.52,.87)],[(-1.78,.63),(-1.70,.66)],[(1.74,.30),(1.70,.60)],[(-1.70,.30),(-1.74,.62)]): L.pol(q,JU,0,.008,False)
for z in(-.20,-1.0): L.pol([(z,.815),(z+.17,.82),(z+.17,.855),(z,.85)],(1,0,1,1),.01);L.pol([(z,.810),(z+.17,.815),(z+.17,.822),(z,.817)],(.02,.02,.022,1),.0)
L.cir(-1.36,.80,.072,JU,.005);L.pol([(1.33,.66),(1.44,.67),(1.44,.70),(1.33,.69)],(.75,.32,.03,1),.01)
# faro y piloto que doblan la esquina
L.pol([(1.78,.735),(1.66,.80),(1.98,.775),(2.2,.72),(2.2,.62),(2.02,.63)],(.42,.45,.48,1),.02);L.pol([(1.80,.738),(1.75,.775),(1.98,.758),(2.2,.70),(2.2,.64),(2.02,.65)],(.70,.74,.78,1),.02)
L.pol([(-1.83,.80),(-1.76,.955),(-2.2,.96),(-2.2,.74),(-2.0,.76)],(.20,.006,.010,1),.02);L.pol([(-1.86,.82),(-1.81,.93),(-2.2,.94),(-2.2,.86)],(.42,.015,.02,1),.02)
def placa(v,x,y):
    v.pol([(x-.26,y-.055),(x+.26,y-.055),(x+.26,y+.055),(x-.26,y+.055)],(.74,.74,.72,1),.008);v.pol([(x-.26,y-.055),(x-.218,y-.055),(x-.218,y+.055),(x-.26,y+.055)],(.02,.08,.42,1));g.select_font_face('Barlow Condensed' if 0 else 'DejaVu Sans',0,1);g.set_font_size(.098*K);g.set_source_rgba(.03,.03,.03,1);a=v.p(x-.185,y-.036);g.save();g.translate(*a);g.scale(.80,1);g.move_to(0,0);g.show_text('0000 CYC' if 0 else '1890 SVQ');g.restore()
# frontal
F=Vista(0,SH,.918,1.49);F.pol([(-1,.0),(1,.0),(1,.25),(-1,.25)],GO)
F.pol([(-.62,1.03),(.62,1.03),(.52,1.40),(-.52,1.40)],NE,.05);F.pol([(-.58,1.05),(.58,1.05),(.49,1.375),(-.49,1.375)],CRI,.05)
F.pol([(-.66,.30),(.66,.30),(.58,.50),(-.58,.50)],NE,.04)
for i in range(5): F.pol([(-.56,.325+i*.034),(.56,.325+i*.034),(.56,.333+i*.034),(-.56,.333+i*.034)],(.10,.10,.105,1))
F.pol([(-.50,.625),(.50,.625),(.46,.70),(-.46,.70)],NE,.02);F.pol([(-.49,.655),(.49,.655),(.49,.667),(-.49,.667)],CR)
for q in(-1,1):
    F.pol([(q*.50,.625),(q*.94,.60),(q*.94,.775),(q*.62,.735)],(.10,.11,.12,1),.03);F.pol([(q*.53,.64),(q*.94,.62),(q*.94,.755),(q*.63,.72)],(.42,.45,.48,1),.025);F.cir(q*.665,.675,.047,(.07,.075,.08,1));F.cir(q*.665,.675,.036,(.80,.84,.88,1));F.cir(q*.785,.682,.040,(.12,.12,.13,1));F.cir(q*.785,.682,.028,(.66,.70,.74,1));F.pol([(q*.56,.647),(q*.88,.632),(q*.88,.643),(q*.57,.657)],(.88,.90,.94,1));F.cir(q*.73,.375,.045,NE);F.cir(q*.73,.375,.033,(.55,.57,.60,1))
F.pol([(-.60,.735),(-.55,.775),(.55,.775),(.60,.735)],JU,0,.010,False);placa(F,0,.555)
# trasera
B=Vista(FW,SH,.918,1.49);B.pol([(-1,.0),(1,.0),(1,.27),(-1,.27)],GO);B.pol([(-.55,.27),(.55,.27),(.60,.40),(-.60,.40)],NE,.03)
B.pol([(-.60,1.03),(.60,1.03),(.50,1.345),(-.50,1.345)],NE,.06);B.pol([(-.565,1.055),(.565,1.055),(.475,1.32),(-.475,1.32)],CRI,.06);B.pol([(-.02,1.07),(.36,1.10),(.36,1.112),(-.02,1.085)],NE)
for q in(-1,1):
    B.pol([(q*.56,.80),(q*.95,.77),(q*.95,.965),(q*.60,.945)],(.16,.006,.010,1),.03);B.pol([(q*.59,.865),(q*.95,.845),(q*.95,.945),(q*.62,.93)],(.42,.015,.020,1),.02);B.pol([(q*.60,.815),(q*.76,.805),(q*.76,.848),(q*.60,.855)],(.62,.62,.62,1),.01);B.pol([(q*.78,.803),(q*.95,.79),(q*.95,.835),(q*.78,.846)],(.60,.24,.03,1),.01);B.pol([(q*.58,.46),(q*.76,.46),(q*.76,.49),(q*.58,.49)],(.35,.01,.015,1),.01)
B.pol([(-.62,.62),(-.66,.99),(.66,.99),(.62,.62)],JU,0,.011,False);B.pol([(-.62,.62),(.62,.62)],JU,0,.011,False);placa(B,0,.765);B.pol([(-.29,.832),(.29,.832),(.29,.845),(-.29,.845)],JU)
# superior: u=z, v=x
T=Vista(0,SH+FH,2.115,.918);Tv=lambda pts:[(a,b) for a,b in pts]
T.pol([(.97,-.70),(.97,.70),(.03,.60),(.03,-.60)],NE,.05);T.pol([(.90,-.665),(.90,.665),(.05,.565),(.05,-.565)],CRI,.05);T.pol([(-1.55,-.52),(-1.55,.52),(-2.0,.64),(-2.0,-.64)],NE,.05);T.pol([(-1.58,-.49),(-1.58,.49),(-1.93,.60),(-1.93,-.60)],CRI,.05)
for q in(-1,1): T.pol([(.95,q*.735),(1.55,q*.735),(1.86,q*.60)],JU,0,.011,False);T.pol([(.02,q*.60),(-1.5,q*.575)],JU,0,.014,False);T.pol([(1.02,q*.12),(.96,q*.62),(.985,q*.62),(1.04,q*.12)],NE);T.pol([(1.72,q*.60),(1.60,q*.80),(1.86,q*.95),(2.2,q*.9),(2.05,q*.52)],(.42,.45,.48,1),.02);T.pol([(-1.80,q*.62),(-1.76,q*.95),(-2.2,q*.95),(-2.2,q*.56)],(.42,.015,.02,1),.02)
T.pol([(1.86,-.60),(1.86,.60)],JU,0,.011,False)
b=np.frombuffer(sf.get_data(),'u1').reshape(AH*s2,AW*s2,4)[...,:3].astype('f4')/255
# separa la chapa (magenta) del resto
m=np.clip(np.minimum(b[...,0],b[...,2])-b[...,1],0,1);m=np.where((abs(b[...,0]-b[...,2])<.25),m,0);m=np.clip((m-.02)/.96,0,1);c=np.where(m[...,None]<.98,(b-m[...,None]*np.array([1,0,1]))/np.maximum(1-m[...,None],.02),.03).clip(0,1)
o=np.dstack([c,m]);o=cv2.resize(o,(AW,AH),interpolation=cv2.INTER_AREA);o[...,3]=.4+.6*o[...,3];cv2.imwrite('/tmp/p4/tx/coche.webp',(o*255).astype('u1'),[cv2.IMWRITE_WEBP_QUALITY,90]);o[...,3]=(o[...,3]-.4)/.6;v=o[...,:3]*(1-o[...,3:])+o[...,3:]*np.array([.25,.12,.55]);cv2.imwrite('/tmp/p5/vco.jpg',(v**(1/1.6)*255).astype('u1'))
# ---------- malla
N=64;an=np.linspace(0,2*math.pi,N,endpoint=False)
# (y, morro, cola, ancho, exponente delante, exponente detrás)
RI=[(.20,1.93,-1.90,.79,3.2,4),(.235,2.02,-1.98,.845,3.2,4),(.30,2.068,-2.03,.872,3.2,4.2),(.42,2.095,-2.055,.890,3.3,4.4),(.52,2.098,-2.062,.898,3.4,4.6),(.60,2.090,-2.060,.905,3.5,4.8),(.66,2.072,-2.050,.908,3.5,5),(.71,2.04,-2.046,.905,3.5,5),(.745,1.985,-2.044,.900,3.6,5),(.78,1.88,-2.042,.893,3.8,5),(.82,1.70,-2.040,.886,4.2,5),(.86,1.50,-2.036,.880,5,5),(.90,1.27,-2.028,.874,6,5),(.94,1.04,-2.015,.866,7,5),(.965,.93,-2.00,.855,8,5),(.985,.885,-1.985,.838,8,5),
 (1.005,.845,-1.965,.822,7,5),(1.06,.735,-1.925,.803,7,5),(1.14,.590,-1.87,.775,7,5),(1.22,.442,-1.81,.744,7,5),(1.30,.292,-1.745,.710,7,5),(1.36,.165,-1.695,.678,6.5,5),(1.40,.055,-1.66,.645,6,5),(1.43,-.065,-1.625,.600,5.5,5),(1.450,-.20,-1.56,.530,5,4.5),(1.463,-.36,-1.42,.43,4,4),(1.470,-.55,-1.20,.27,3,3)]
V=[];nr=len(RI)
for y,f,r,w,e1,e2 in RI:
    c=(f+r)/2 if y>.98 else 0.0
    for a in an:
        ca,sa=math.cos(a),math.sin(a);d=ca>=0;h=(f-c) if d else (c-r);e=e1 if d else e2;k=(abs(ca)**e+abs(sa)**e)**(-1/e);# reparto: más puntos en las esquinas
        V.append((w*k*sa,y+(.022*(1-min(1,abs(w*k*sa)/w)**2) if .74<y<.95 and ca*k>.86 else 0),c+h*k*ca))
V=np.array(V+[(0,1.4735,-.88)]);I=[]
for j in range(nr-1):
    for i in range(N): a=j*N+i;b_=j*N+(i+1)%N;I+=[(a,b_,b_+N),(a,b_+N,a+N)]
for i in range(N): I.append(((nr-1)*N+i,(nr-1)*N+(i+1)%N,len(V)-1))
I=np.array(I);nn=np.zeros_like(V);fn=np.cross(V[I[:,1]]-V[I[:,0]],V[I[:,2]]-V[I[:,0]])
if (fn*(V[I].mean(1)-np.array([0,.7,0]))).sum()<0: I=I[:,::-1];fn=-fn
for k in range(3): np.add.at(nn,I[:,k],fn)
nn/=np.linalg.norm(nn,axis=1,keepdims=True)
# cada cara elige proyección
P_=[];N_=[];U_=[];M_=[];J_=[]
def uv(v,p):
    x,y,z=v
    if p==0: a=((2.115+z)*K,(1.49-y)*K)
    elif p==1: a=((.918+x)*K,SH+(1.49-y)*K)
    elif p==2: a=(FW+(.918-x)*K,SH+(1.49-y)*K)
    else: a=((2.115+z)*K,SH+FH+(.918-x)*K)
    return a[0]/AW,1-a[1]/AH
for t,q in enumerate(I):
    n=fn[t]/np.linalg.norm(fn[t]);cy=V[q].mean(0);w=[abs(n[0])*1.05,max(n[2],0)*.95,max(-n[2],0)*.95,max(n[1],0)*(1.15 if cy[1]<1.0 else 1.0)]
    if 1.0<cy[1]<1.40: w[3]=0 if abs(n[0])<.6 else 0   # lunas: delante, detrás o lado
    if cy[1]>1.405: w[1]=w[2]=0
    p=int(np.argmax(w))
    for k in q: P_.append(V[k]);N_.append(nn[k]);U_.append(uv(V[k],p));M_.append(0);J_.append(len(J_))
# ruedas, pasos de rueda, retrovisores
def mete(vs,ns,us,fs,m):
    b=len(P_);P_.extend(vs);N_.extend(ns);U_.extend(us);M_.extend([m]*len(vs));J_.extend([b+i for f in fs for i in f])
for z in(-1.29,1.31):
    for s in(-1,1):
        n=20;pr=[(.60,.245),(.60,.300),(.655,.318),(.70,.324),(.83,.324),(.862,.314),(.876,.292),(.872,.245),(.850,.232)];vs=[];ns=[];us=[];fs=[]  # neumático
        for x,r in pr:
            for i in range(n+1): a=i/n*2*math.pi;vs.append((s*x,.324+r*math.cos(a),z+r*math.sin(a)));q=np.array([(x-.735)*4,math.cos(a),math.sin(a)]);q[0]*=s;q/=np.linalg.norm(q);ns.append(tuple(q));us.append((0,0))
        for j in range(len(pr)-1):
            for i in range(n): a=j*(n+1)+i;t=[(a,a+1,a+n+2),(a,a+n+2,a+n+1)];fs+=t if s<0 else [f[::-1] for f in t]
        mete(vs,ns,us,fs,1)
        # llanta: disco con radios en relieve (la textura la dibuja el sombreador con uv polares)
        vs=[(s*.845,.324,z)];ns=[(s,0,0)];us=[(0,0)];fs=[]
        for r,x in((.08,.868),(.20,.856),(.236,.852)):
            for i in range(n): a=i/n*2*math.pi;vs.append((s*x,.324+r*math.cos(a),z+r*math.sin(a)));ns.append((s,0,0));us.append((r*math.cos(a),r*math.sin(a)))
        for i in range(n): fs.append((0,1+i,1+(i+1)%n)[::1 if s<0 else -1])
        for j in range(2):
            for i in range(n): a=1+j*n+i;b=1+j*n+(i+1)%n;t=[(a,a+n,b+n),(a,b+n,b)];fs+=t if s<0 else [f[::-1] for f in t]
        mete(vs,ns,us,fs,2)
        # hueco
        vs=[];ns=[];us=[];fs=[]
        for x in(.50,.915):
            for i in range(17): a=-1.75+i/16*3.5;vs.append((s*(x if x<.6 else .89),.335+.402*math.cos(a),z+.402*math.sin(a)));ns.append((0,-math.cos(a),-math.sin(a)));us.append((0,0))
        for i in range(16): t=[(i,i+17,i+18),(i,i+18,i+1)];fs+=t+[f[::-1] for f in t]
        c=len(vs);vs.append((s*.50,.335,z));ns.append((s,0,0));us.append((0,0));fs+=[(c,i,i+1) for i in range(16)]+[(c,i+1,i) for i in range(16)];mete(vs,ns,us,fs,3)
for s in(-1,1):
    vs=[];ns=[];us=[];fs=[]
    for j in range(7):
        for i in range(12): t=j/6*math.pi;p=i/12*2*math.pi;n=np.array([math.sin(t)*math.cos(p),math.cos(t),math.sin(t)*math.sin(p)]);q=np.sign(n)*abs(n)**.62;vs.append((s*.965+q[0]*.105,1.03+q[1]*.068,.60+q[2]*.055));ns.append(tuple(n));us.append((0,0))
    for j in range(6):
        for i in range(12): a=j*12+i;b=j*12+(i+1)%12;fs+=[(a,b,b+12),(a,b+12,a+12)]
    mete(vs,ns,us,fs,4)
P_=np.array(P_);N_=np.array(N_);U_=np.array(U_);M_=np.array(M_);J_=np.array(J_)
# suelda vértices iguales
key=np.concatenate([np.round(P_*4000),np.round(N_*100),np.round(U_*4000),M_[:,None]],1).astype('i4');_,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);J_=inv.ravel()[J_];P_,N_,U_,M_=P_[ix],N_[ix],U_[ix],M_[ix]
A=J_.reshape(-1,3);A=A[(A[:,0]!=A[:,1])&(A[:,1]!=A[:,2])&(A[:,0]!=A[:,2])]
json.dump(dict(p=np.round(P_,4).ravel().tolist(),n=np.round(N_,2).ravel().tolist(),u=np.round(U_,4).ravel().tolist(),m=M_.tolist(),i=A.ravel().tolist()),open('/home/claude/app/juego/pizjuan/coche.json','w'),separators=(',',':'));print('vértices',len(P_),'triángulos',len(A))
