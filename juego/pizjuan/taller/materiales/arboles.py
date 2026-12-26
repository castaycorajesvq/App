# árboles: esqueleto de ramas + láminas de hojas. Devuelve mallas y las guarda para el navegador y para el horno de luz
import numpy as np,math,random,gzip,struct,json
def V(*a): return np.array(a,float)
def nz(v): return v/max(np.linalg.norm(v),1e-9)
ESP={ # alto de cruz, alto total, radio copa, radio tronco, ramas maestras, ramillete, nº láminas
 'pl':dict(hb=3.1,H=9.6,R=3.3,r0=.19,ma=5,card=1.22,N=350,f=0,inc=.62,forma=(1.0,1.0)),
 'ja':dict(hb=2.6,H=7.6,R=3.7,r0=.17,ma=4,card=1.12,N=380,f=1,inc=.85,forma=(1.0,.75)),
 'na':dict(hb=1.75,H=3.9,R=1.28,r0=.085,ma=4,card=.70,N=235,f=2,inc=.7,forma=(1.0,1.0))}
def arbol(esp,sem):
    E=ESP[esp];rnd=random.Random(sem);U=rnd.uniform;rs=np.random.RandomState(sem)
    hb,H,R=E['hb'],E['H'],E['R'];c=V(0,(hb*.92+H)/2,0);ry=(H-hb*.92)/2
    lob=[(nz(rs.normal(size=3)),U(.18,.52)) for _ in range(8)]
    def env(d): # radio de la copa en cada dirección: elipsoide con bultos y entrantes
        k=1.0
        for q,a in lob: k+=a*(max(0,d@q)**6)-a*.35*(max(0,-(d@q))**8)
        return max(.45,k*.80)
    def dentro(p): q=(p-c)/V(R,ry,R);l=np.linalg.norm(q);return l/env(q/max(l,1e-6))
    ram=[]
    def rama(p,d,l,r,niv,prof=0):
        n={0:7,1:7,2:5,3:3}[niv];P=[p.copy()];Rr=[r];dd=nz(d)
        for i in range(n):
            dd=nz(dd+V(U(-1,1),U(-.6,.9),U(-1,1))*{0:.07,1:.17,2:.26,3:.30}[niv]+(V(0,.10,0) if niv in(1,2) and esp!='ja' else V(0,.03,0)))
            p=p+dd*l/n;P.append(p.copy());Rr.append(r*(1-(i+1)/n*{0:.30,1:.62,2:.70,3:.7}[niv]))
            if niv and dentro(p)>((.98 if niv<3 else .93) if esp!='ja' else (.86 if niv<3 else .80)): break
        ram.append((niv,P,Rr));return P,Rr,dd
    P,Rr,d=rama(V(0,-.05,0),V(U(-.05,.05),1,U(-.05,.05)),hb+.05,E['r0'],0)
    T=[];a0=U(0,6.28)
    def hijos(P,Rr,niv,l):
        k={1:7,2:4}[niv] if esp!='na' else {1:5,2:3}[niv];i0=2 if niv==1 else 1
        for j in range(k):
            t=(i0+j*(len(P)-1-i0)/max(1,k-1));i=min(int(t),len(P)-2);p=P[i]+(P[i+1]-P[i])*(t-i);ax=nz(P[i+1]-P[i]);q=nz(np.cross(ax,rs.normal(size=3)));d=nz(ax*U(.4,.9)+q*U(.7,1.1)+V(0,.15,0));P2,R2,_=rama(p,d,l*U(.75,1.2),max(.006,Rr[i]*.55),niv+1)
            if niv<2: hijos(P2,R2,niv+1,l*.55)
            T.extend(P2[1:])
    top=P[-1]
    for m in range(E['ma']):
        a=a0+m/E['ma']*6.283+U(-.25,.25);inc=E['inc']*U(.55,1.15);d=V(math.cos(a)*math.sin(inc),math.cos(inc),math.sin(a)*math.sin(inc));l=(H-hb)*.80 if esp!='ja' else (H-hb)*1.0
        P1,R1,_=rama(P[-1]-V(0,U(0,.25),0),d,l,E['r0']*.62,1);hijos(P1,R1,1,l*.50);T.extend(P1[3:])
    if esp!='ja': P1,R1,_=rama(P[-1],V(0,1,0),(H-hb)*.85,E['r0']*.6,1);hijos(P1,R1,1,(H-hb)*.38);T.extend(P1[3:])
    T=np.array(T);T=T[[dentro(p)<1.08 for p in T]]
    # láminas: cerca de las puntas, repartidas para que no se amontonen
    N=E['N'];ca=[];K=T[rs.randint(len(T),size=N*14)]+rs.normal(size=(N*14,3))*E['card']*.20
    q=(K-c)/V(R,ry,R);l=np.linalg.norm(q,axis=1);e=np.array([env(x/max(y,1e-6)) for x,y in zip(q,l)]);f=l/e;K=K[(f<1.0)&(K[:,1]>hb*.80)];f=f[(f<1.0)&(q[:,1]*ry+c[1]>hb*.80)]
    nm=(9 if esp!='na' else 7);md=[nz(rs.normal(size=3)*V(1,.8,1)) for _ in range(60)];ce=[md[0]]
    for _ in range(nm-1): ce.append(max(md,key=lambda q:min(np.linalg.norm(q-z) for z in ce)))
    CM=np.array([c+q*V(R,ry,R)*env(q)*U(.56,.74) for q in ce]);rm=np.array([U(.40,.60) for _ in ce])*R*(1.0 if esp!='na' else 1.12)
    dc=np.linalg.norm(K[:,None]-CM[None],axis=2)/rm[None];ok=(dc.min(1)<1.0)|((f<.42)&(rs.rand(len(K))<.35));K=K[ok];f=f[ok];prof=np.clip(1-dc.min(1)[ok],0,1)
    el=[int(np.argmax(f))];dm=np.linalg.norm(K-K[el[0]],axis=1)
    pe=.45+.75*f
    for _ in range(min(N,len(K))-1): i=int(np.argmax(dm*pe));el.append(i);dm=np.minimum(dm,np.linalg.norm(K-K[i],axis=1))
    HJ=[]
    for i in el:
        p=K[i];o=nz((p-c)/V(R,ry,R));n=nz(o*.9+rs.normal(size=3)*.62+V(0,.35,0));s=E['card']*U(.80,1.2);g=U(0,6.283);t=nz(np.cross(n,V(0,1,.1)));b=np.cross(n,t);t,b=t*math.cos(g)+b*math.sin(g),b*math.cos(g)-t*math.sin(g)
        ao=min(1,max(.13,(f[i]-.15)*1.05))*(1-.55*prof[i]*(o[1]<.35))*(.62+.38*(o[1]*.5+.5));HJ.append((p,t*s/2,b*s/2,nz(o+n*.35+V(0,.15,0)),ao,rs.randint(4),U(.82,1.15)))
    # poda: ninguna ramita asoma pelada fuera de las hojas
    HC=np.array([h[0] for h in HJ]);rr=[]
    for niv,P,Rr in ram:
        if niv==0: rr.append((niv,P,Rr));continue
        d=np.array([np.linalg.norm(HC-q,axis=1).min() for q in P]);lim=E['card']*(.42 if niv>1 else .60);n=len(P)
        while n>1 and d[n-1]>lim: n-=1
        if niv>1 and n<3: continue
        n=min(len(P),max(n,3));rr.append((niv,P[:n],Rr[:n-1]+[Rr[n-1]*.35]))
    ram=rr
    if esp!='na':
        for _ in range(12):
            a=U(0,6.283);q=nz(V(math.cos(a),U(-.55,-.05),math.sin(a)));p=c+q*V(R,ry,R)*env(q)*.92
            for j in range(3): s=E['card']*U(.50,.74);o=nz(q+V(0,-.2,0));t=nz(np.cross(o,V(0,1,.1)));HJ.insert(rs.randint(len(HJ)),(p+V(q[0]*.10*j,-.30*j,q[2]*.10*j),t*s/2,nz(V(0,1,0)+o*.3)*s/2,nz(o+V(0,.2,0)),U(.55,.85),rs.randint(4),U(.8,1.05)))
    return ram,HJ,E
def malla(ram,HJ,E,lod):
    P=[];N=[];UV=[];I=[];L=[]
    for niv,pts,rr in ram:
        if lod and niv==3 or lod==2 and niv==2: continue
        ns=((10,7,4,3),(6,4,3,3),(5,3,3,3))[lod][niv];st=1 if lod==0 or niv==0 else 2;idx=list(range(0,len(pts),st))
        if idx[-1]!=len(pts)-1: idx.append(len(pts)-1)
        if niv==0 and lod==0: pass
        t=None;v=0;b0=len(P)
        for j,i in enumerate(idx):
            d=nz(pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]);t=nz(np.cross(d,V(0.3,.1,1))) if t is None else nz(t-d*(t@d));bb=np.cross(d,t)
            if j: v+=np.linalg.norm(pts[i]-pts[idx[j-1]])
            r=rr[i]*(1.35 if niv==0 and i==0 else 1)
            for k in range(ns+1): a=k/ns*6.28318;n=t*math.cos(a)+bb*math.sin(a);P.append(pts[i]+n*r);N.append(n);UV.append((k/ns*(1 if niv<2 else .3),v/1.3))
            if j:
                for k in range(ns): q=b0+(j-1)*(ns+1)+k;I+=[q,q+1,q+ns+2,q,q+ns+2,q+ns+1]
    hj=HJ if lod==0 else HJ[:int(len(HJ)*(.42 if lod==1 else .22))];es=(1,1.42,1.85)[lod]
    hp=[];hn=[];hu=[];ha=[]
    for p,t,b,n,ao,v,br in hj:
        for x,y in((-1,-1),(1,-1),(1,1),(-1,1)): hp.append(p+(t*x+b*y)*es);hn.append(n);hu.append(((v+(x*.5+.5))/4,1-(E['f']+(.5-y*.5))/3));ha.append((ao,br))
    return [np.array(x,np.float32) for x in(P,N,UV)]+[np.array(I,np.uint16)]+[np.array(x,np.float32) for x in(hp,hn,hu,ha)]
LISTA=[('pl',3),('pl',14),('pl',29),('ja',4),('ja',17),('na',8),('na',21)]
def todos(): return [(e,)+tuple([arbol(e,s)]) for e,s in LISTA]
if __name__=='__main__':
    J=[];blob=b''
    def put(a):
        global blob
        while len(blob)%4: blob+=b'\0'
        o=[len(blob),int(a.size)];blob+=a.tobytes();return o
    for e,(r,h,E) in todos():
        t={'e':e,'lod':[]}
        for l in(0,1):
            P,N,UV,I,hp,hn,hu,ha=malla(r,h,E,l);t['lod'].append(dict(p=put(np.round(P*2000).astype('<i2')),n=put(np.round(N*127).astype('i1')),u=put(np.round(UV*4096).astype('<i2')),i=put(I.astype('<u2')),hp=put(np.round(hp*2000).astype('<i2')),hn=put(np.round(hn*127).astype('i1')),hu=put(np.round(hu*65535).astype('<u2')),ha=put(np.round(ha*200).astype('u1'))));print(e,l,'tri ramas',len(I)//3,'láminas',len(hp)//4)
        J.append(t)
    j=json.dumps(J).encode();j+=b' '*((-len(j))%4);z=gzip.compress(struct.pack('<I',len(j))+j+blob,9);open('/home/claude/app/juego/pizjuan/arboles.gz','wb').write(z);print(len(z))
