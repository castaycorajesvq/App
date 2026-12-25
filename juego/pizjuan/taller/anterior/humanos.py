import numpy as np, json, bpy, bmesh, sys, math
D='mh/'
V0=[];F=[];G=[];g=''
for l in open(D+'base.obj'):
    if l[:2]=='v ': V0.append([float(x) for x in l.split()[1:4]])
    elif l[:2]=='g ': g=l.split()[1]
    elif l[:2]=='f ': F.append([int(q.split('/')[0])-1 for q in l.split()[1:]]);G.append(g)
V0=np.array(V0);G=np.array(G);BF=[f for f,q in zip(F,G) if q=='body']
SK=json.load(open(D+'default.mhskel'));WG=json.load(open(D+'default_weights.mhw'))['weights']
B=['root','spine','chest','neck','head','clavL','armL','foreL','handL','clavR','armR','foreR','handR','thighL','shinL','footL','toeL','thighR','shinR','footR','toeR']
PAR={'root':None,'spine':'root','chest':'spine','neck':'chest','head':'neck'}
for s in 'LR': PAR.update({'clav'+s:'chest','arm'+s:'clav'+s,'fore'+s:'arm'+s,'hand'+s:'fore'+s,'thigh'+s:'root','shin'+s:'thigh'+s,'foot'+s:'shin'+s,'toe'+s:'foot'+s})
def base(b):
    while b:
        s=b[-1] if b[-2:] in('.L','.R') else ''; n=b[:-2] if s else b
        m={'root':'root','pelvis':'root','spine05':'root','spine04':'spine','spine03':'spine','spine02':'chest','spine01':'chest','breast':'chest','neck01':'neck','neck02':'neck','neck03':'neck','head':'head','clavicle':'clav','shoulder01':'clav','upperarm01':'arm','upperarm02':'arm','lowerarm01':'fore','lowerarm02':'fore','wrist':'hand','upperleg01':'thigh','upperleg02':'thigh','lowerleg01':'shin','lowerleg02':'shin','foot':'foot'}
        if n in m: return m[n]+(s if m[n] in('clav','arm','fore','hand','thigh','shin','foot') else '')
        if n.startswith('toe'): return 'toe'+s
        b=SK['bones'][b]['parent'] if b in SK['bones'] else None
    return 'root'
W=np.zeros((len(V0),len(B)))
for b,l in WG.items():
    i=B.index(base(b))
    for v,w in l: W[v,i]+=w
W/=np.maximum(W.sum(1,keepdims=True),1e-6)
HEAD={'root':'spine05.','spine':'spine04.','chest':'spine02.','neck':'neck01.','head':'head.'}
for s in 'LR': HEAD.update({'clav'+s:'clavicle.'+s,'arm'+s:'upperarm01.'+s,'fore'+s:'lowerarm01.'+s,'hand'+s:'wrist.'+s,'thigh'+s:'upperleg01.'+s,'shin'+s:'lowerleg01.'+s,'foot'+s:'foot.'+s,'toe'+s:'toe1-1.'+s})
def target(V,n,k):
    for l in open(D+n+'.target'):
        if l[0]=='#' or not l.strip(): continue
        a=l.split();V[int(a[0])]+=k*np.array([float(x) for x in a[1:4]])
def normales(V,F4):
    n=np.zeros_like(V);a=V[F4[:,1]]-V[F4[:,0]];b=V[F4[:,2]]-V[F4[:,0]];c=np.cross(a,b)
    for i in range(F4.shape[1]): np.add.at(n,F4[:,i],c)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
F4=np.array([f if len(f)==4 else f+[f[-1]] for f in BF])
E=np.unique(np.sort(np.concatenate([F4[:,[0,1]],F4[:,[1,2]],F4[:,[2,3]],F4[:,[3,0]]]),1),axis=0);E=E[E[:,0]!=E[:,1]]
deg=np.maximum(np.bincount(E.ravel(),minlength=len(V0)),1)[:,None]
def suave(V,k,n):
    for _ in range(n):
        s=np.zeros_like(V);np.add.at(s,E[:,0],V[E[:,1]]);np.add.at(s,E[:,1],V[E[:,0]]);V=V+(s/deg-V)*k[:,None]*.6
    return V
MAT=['piel','pelo','abrigo','pantalon','zapato','bufanda','suela']
def persona(nom,tg,esc,pelo,abr,tris,capucha=False):
    V=V0.copy()
    for n,k in tg: target(V,n,k)
    J={b:V[SK['joints'][SK['bones'][HEAD[b].rstrip('.')]['head']]].mean(0) for b in B}
    dom=W.argmax(1);bn=np.array(B)[dom];y=V[:,1];z=V[:,2];x=V[:,0]
    used=np.zeros(len(V),bool);used[F4.ravel()]=1
    cad=J['thighL'][1];cue=J['neck'][1];ojo=J['head'][1]
    altc=y[used].max();hh=altc-ojo
    esman=np.isin(bn,['handL','handR']);espie=np.isin(bn,['footL','footR','toeL','toeR'])|(np.isin(bn,['shinL','shinR'])&(y<J['footL'][1]+.35))
    escab=np.isin(bn,['head'])|(np.isin(bn,['neck'])&(y>cue+.35))
    espant=~esman&~espie&~escab&(np.isin(bn,['thighL','thighR','shinL','shinR'])|(np.isin(bn,['root'])&(y<cad+.1)))&(y<cad+.1)
    esabr=used&~esman&~espie&~escab&~espant
    N=normales(V,F4)
    # suaviza la anatomía bajo la ropa y le da cuerpo
    V=suave(V,esabr*1.,14);V=suave(V,espant*1.,7);V=suave(V,espie*1.,26);V[espie,1]=np.maximum(V[espie,1],y[used].min()-.0)
    N=normales(V,F4);inf=np.zeros(len(V));inf[esabr]=abr;inf[espant]=.17;inf[espie]=.17
    ant=np.isin(bn,['foreL','foreR','armL','armR']);inf[esabr&ant]=abr*.8
    baj=esabr&(y<cad+1.1);inf[baj]+=.18*np.clip((cad+1.1-y[baj])/1.1,0,1)
    r=np.random.RandomState(3);arr=.05*np.sin(y*7+x*3)*np.sin(z*5-y*3)+.04*np.sin(x*9+y*5);V=V+N*(inf+np.where(esabr|espant,arr,0))[:,None]
    # pelo: casco de cuero cabelludo
    th=np.arctan2(z-J['head'][2],np.abs(x)+1e-3);lim=ojo+hh*(.62 if pelo!='corto' else .60)
    espelo=escab&((y>lim+np.clip(z-J['head'][2],-9,9)*.42)&(y>ojo-(.1 if pelo=='corto' else .5)));N=normales(V,F4)
    V[espelo]+=N[espelo]*(.10 if pelo=='corto' else .2)+0
    fc=lambda m:m[F4].sum(1)>=3
    cl=np.where(espant,3,np.where(espie,4,np.where(escab|esman,0,2)));fm=np.array([np.bincount(q,minlength=5).argmax() for q in cl[F4]]);fm[(espie[F4].sum(1)>=1)&(espant[F4].sum(1)>=1)]=3;fm[(espelo[F4].sum(1)>=3)]=1
    pu=[];pf=[];pm=[];pw=[]
    for m in range(5):
        sel=F4[fm==m]
        if len(sel)==0: continue
        idx,inv=np.unique(sel,return_inverse=True);pu.append(V[idx]);pf.append(inv.reshape(-1,4));pm.append(m);pw.append(W[idx])
    # melena
    if pelo in('melena','coleta'):
        c=J['head']+np.array([0,hh*.5,-.15]);nu=14;nv=12;vs=[]
        L=2.6 if pelo=='melena' else 2.9
        for j in range(nv):
            t=j/(nv-1)
            for i in range(nu):
                a=math.pi*(1.0+.0)+(i/(nu-1)-.5)*(3.7 if pelo=='melena' else 1.0*(1-.2*t));r0=(.86+.1*math.sin(i*2.3))*(1-.18*t) if pelo=='melena' else .28*(1-.4*t)
                bx=math.sin(a)*r0;bz=math.cos(a)*(r0 if pelo=='melena' else .3)
                vs.append(c+np.array([bx,-t*L+.25,bz*1.0-(.12+.25*t if pelo=='melena' else 1.0+.05*math.sin(t*3))]))
        vs=np.array(vs);fs=[[j*nu+i,j*nu+i+1,(j+1)*nu+i+1,(j+1)*nu+i] for j in range(nv-1) for i in range(nu-1)]
        w=np.zeros((len(vs),len(B)))
        for q in range(len(vs)): t=(q//nu)/(nv-1);w[q,4]=1-.6*max(0,t-.4);w[q,2]=.6*max(0,t-.4)
        pu.append(vs);pf.append(np.array(fs));pm.append(1);pw.append(w)
    # bufanda: vuelta al cuello y dos caídas
    c=(J['neck']+J['head'])/2+np.array([0,-.12,.02]);vs=[];fs=[];nu,nv=26,8
    rad=np.linalg.norm((V[used&(np.abs(y-c[1])<.3)&~ant]-c)[:,[0,2]],axis=1);R=np.percentile(rad,70) if len(rad) else .7;R=min(max(R,.62),.95)
    for i in range(nu):
        a=i/nu*2*math.pi
        for j in range(nv):
            b=j/nv*2*math.pi;rr=R+.16+.17*math.cos(b)+.03*math.sin(a*5);vs.append(c+np.array([math.sin(a)*rr,.34*math.sin(b)-.10*math.cos(a)+.05*math.sin(a*3),math.cos(a)*rr*1.02]))
    fs=[[i*nv+j,i*nv+(j+1)%nv,((i+1)%nu)*nv+(j+1)%nv,((i+1)%nu)*nv+j] for i in range(nu) for j in range(nv)]
    w=np.zeros((len(vs),len(B)));w[:,3]=.5;w[:,2]=.5;pu.append(np.array(vs));pf.append(np.array(fs));pm.append(5);pw.append(w)
    for sx,L in((.34,4.4),(-.30,3.6)):
        vs=[];n=14
        fr=V[esabr&(np.abs(x-sx)<.35)&(z>c[2])&~ant]
        for j in range(n):
            yy=c[1]-.1-L*j/(n-1);q=fr[np.abs(fr[:,1]-yy)<.45];zz=(q[:,2].max() if len(q) else vs[-1][2])+.09
            for i in range(4): u=(i/3-.5);vs.append([sx+u*.78,yy,zz+.03*math.cos(u*6)+(.0 if j else -.1)])
        vs=np.array(vs);fs=[[j*4+i,(j+1)*4+i,(j+1)*4+i+1,j*4+i+1] for j in range(n-1) for i in range(3)]
        w=np.zeros((len(vs),len(B)));w[:,2]=np.clip(1-(c[1]-vs[:,1])/6,.3,1);w[:,1]=1-w[:,2];pu.append(vs);pf.append(np.array(fs));pm.append(5);pw.append(w)
    piso=min(p[:,1].min() for p in pu);k=esc/(max(p[:,1].max() for p in pu)-piso)
    tot=[];tg0=dict(zip(range(7),[.34,1.0,.7,.6,.5,1,1]))
    outs=[]
    for lod,obj in enumerate((tris,tris*.24)):
        VV=[];II=[];MM=[];WW=[];o=0;AA=sum(len(f) for f in pf)*2
        for p,f,m,w in zip(pu,pf,pm,pw):
            me=bpy.data.meshes.new('m');me.from_pydata(p.tolist(),[],f.tolist());me.update();ob=bpy.data.objects.new('m',me);bpy.context.collection.objects.link(ob)
            nt=len(f)*2;quota={0:.24,1:.10,2:.32,3:.16,4:.07,5:.11}[m]*obj*(.5 if m==5 and len(f)<60 else 1);ra=min(1,quota/nt)
            if m==5 and lod==0: ra=1
            bm=bmesh.new();bm.from_mesh(me);bmesh.ops.triangulate(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
            md=ob.modifiers.new('d','DECIMATE');md.ratio=max(ra,.02);dg=bpy.context.evaluated_depsgraph_get();e=ob.evaluated_get(dg).to_mesh()
            pv=np.array([v.co[:] for v in e.vertices]);pt=np.array([t.vertices[:] for t in e.polygons]).reshape(-1,3)
            # pesos del vértice original más cercano
            d=((pv[:,None,:]-p[None,:,:])**2).sum(2) if len(p)*len(pv)<3e7 else None
            ne=d.argmin(1);VV.append(pv);II.append(pt+o);MM.append(np.full(len(pv),m));WW.append(w[ne]);o+=len(pv);bpy.data.objects.remove(ob)
        VV=np.concatenate(VV);II=np.concatenate(II);MM=np.concatenate(MM);WW=np.concatenate(WW);NN=normales(VV,II)
        # tronco: normales a partir de vértices coincidentes
        key={};
        for i,v in enumerate(np.round(VV,2)): key.setdefault(tuple(v),[]).append(i)
        for q in key.values():
            if len(q)>1: n=NN[q].sum(0);NN[q]=n/max(np.linalg.norm(n),1e-6)
        o4=np.argsort(-WW,1)[:,:4];w4=np.take_along_axis(WW,o4,1);w4/=np.maximum(w4.sum(1,keepdims=True),1e-6)
        P=(VV-[0,piso,0])*k;outs.append((P,NN,II,MM,o4,w4))
    JJ={b:(J[b]-[0,piso,0])*k for b in B}
    return outs,JJ
def rot(ax,g):
    a=np.radians(g);c,s=math.cos(a),math.sin(a);x,y,z=ax;return np.array([[c+x*x*(1-c),x*y*(1-c)-z*s,x*z*(1-c)+y*s],[y*x*(1-c)+z*s,c+y*y*(1-c),y*z*(1-c)-x*s],[z*x*(1-c)-y*s,z*y*(1-c)+x*s,c+z*z*(1-c)]])
X,Y,Z=(1,0,0),(0,1,0),(0,0,1)
gs=lambda p,c,s:math.exp(-(((p-c+.5)%1-.5)/s)**2)
NF=32
def poses(J):
    dl=J['foreL']-J['armL'];bajar=math.degrees(math.atan2(dl[0],-dl[1]))   # apertura del brazo en reposo
    A={}
    def pierna(L,s,p,amp=1):
        hip=7+21*amp*math.cos(2*math.pi*(p+.03));kn=6+11*gs(p,.13,.08)+56*amp*gs(p,.73,.115);an=-(hip-kn)*.0+ (-4+10*gs(p,.45,.12)-22*gs(p,.62,.07))
        L['thigh'+s]=rot(X,-hip);L['shin'+s]=rot(X,kn);L['foot'+s]=rot(X,-an);L['toe'+s]=rot(X,-24*gs(p,.57,.07))
    def brazo(L,s,ade,cod,abr=6,gx=0,gy=12):
        q=1 if s=='L' else -1;L['arm'+s]=rot(X,-ade)@rot(Z,-q*(bajar-abr));g=math.radians(bajar);d=np.array([q*math.sin(g),-math.cos(g),0]);ej=np.cross(d,[0,0,1]);L['fore'+s]=rot(d,q*gy)@rot(ej,cod)
    def ciclo(f):
        O=[]
        for i in range(NF): O.append(f(i/NF))
        return O
    def andar(p,bol=0):
        L={};pierna(L,'L',p);pierna(L,'R',(p+.5)%1);c=math.cos(2*math.pi*p)
        L['root']=rot(Y,-5*c)@rot(Z,2.4*math.sin(2*math.pi*p));L['spine']=rot(Y,5*c)@rot(X,3);L['chest']=rot(Y,5*c)@rot(Z,-2*math.sin(2*math.pi*p));L['head']=rot(X,-2)@rot(Y,-3*c)
        if bol: brazo(L,'L',-10,58,16,gy=48);brazo(L,'R',-10,58,16,gy=48)
        else: brazo(L,'L',-20*c-2,20-9*c,8);brazo(L,'R',20*c-2,20+9*c,8)
        return L,1
    def quieto(p,beb=0):
        s=math.sin(2*math.pi*p);L={'root':rot(Z,1.5*s),'spine':rot(Z,-1.5*s)@rot(X,1.5),'chest':rot(X,1.2*math.sin(4*math.pi*p)),'head':rot(Y,16*s)@rot(X,4*math.sin(4*math.pi*p))}
        for q in 'LR': L['thigh'+q]=rot(Z,(2 if q=='L' else -2)*1-1.5*s)
        brazo(L,'L',-8,62,14,gy=42)
        if beb: e=gs(p,.5,.13);brazo(L,'R',12+34*e,84+38*e,10,gy=16);L['head']=L['head']@rot(X,-12*e)
        else: brazo(L,'R',4+3*s,18,7)
        return L,1
    def anima(p,duo=0):
        b=abs(math.sin(2*math.pi*p));L={'root':np.eye(3),'spine':rot(X,-3),'chest':rot(X,-5),'head':rot(X,-10)}
        for q in 'LR':
            L['thigh'+q]=rot(X,-14*(1-b));L['shin'+q]=rot(X,24*(1-b));L['foot'+q]=rot(X,-10*(1-b))
        if duo: w=6*math.sin(2*math.pi*p);brazo(L,'L',164,18,16+w);brazo(L,'R',164,18,16-w)
        else: brazo(L,'L',150+14*b,30-20*b,14);brazo(L,'R',150+14*b,30-20*b,14)
        return L,b*.12
    sets=[ciclo(andar),ciclo(lambda p:andar(p,1)),ciclo(quieto),ciclo(lambda p:quieto(p,1)),ciclo(anima),ciclo(lambda p:anima(p,1))]
    M=np.zeros((len(sets)*NF,len(B),3,4))
    fk=0
    for L,sal in (q for s in sets for q in s):
        R={};P={}
        for b in B:
            l=L.get(b,np.eye(3));pa=PAR[b]
            if pa is None: R[b]=l;P[b]=J[b].copy()
            else: R[b]=R[pa]@l;P[b]=P[pa]+R[pa]@(J[b]-J[pa])
        # pie en el suelo
        lo=min(P[q][1]+(R[q]@np.array([0,-J['foot'+q[-1]][1] if q[:3]=='foo' else -J[q][1],0]))[1] for q in['footL','footR','toeL','toeR'])
        dy=-lo+(sal if sal!=1 else 0)
        for i,b in enumerate(B): M[fk,i,:,:3]=R[b];M[fk,i,:,3]=P[b]+[0,dy,0]-R[b]@J[b]
        fk+=1
    return M
GENTE={'hombre':([('caucasian-male-young',1),('universal-male-young-averagemuscle-averageweight',1)],1.77,'corto',.26,2600),
 'mayor':([('caucasian-male-old',1),('universal-male-old-averagemuscle-maxweight',.62)],1.71,'corto',.27,2600),
 'mujer':([('caucasian-female-young',1),('universal-female-young-averagemuscle-averageweight',1)],1.65,'melena',.22,2600),
 'chico':([('caucasian-male-child',1),('universal-male-child-averagemuscle-averageweight',1)],1.28,'corto',.2,2000)}
if __name__=='__main__':
    bpy.ops.wm.read_factory_settings(use_empty=True);meta={};blob=b''
    def add(a):
        global blob
        o=len(blob);blob+=a.tobytes();blob+=b'\0'*((4-len(blob)%4)%4);return[o,a.size]
    np.save('gente.npy',0);S={}
    for n,a in GENTE.items():
        outs,J=persona(n,*a);M=poses(J);S[n]=(outs,J,M);m={'lod':[]}
        for P,N,I,mt,o4,w4 in outs:
            w=np.round(w4*255).astype(int);w[:,0]+=255-w.sum(1)
            m['lod'].append({'p':add((P*10000).round().astype('<i2')),'n':add((N*127).round().astype('i1')),'i':add(I.astype('<u2').ravel()),'m':add(mt.astype('u1')),'j':add(o4.astype('u1')),'w':add(w.astype('u1'))})
        m['b']=add(M.astype('<f4').reshape(-1));m['h']=a[1];m['mano']=[J['handL'].tolist(),J['handR'].tolist()];meta[n]=m;print(n,[(len(o[0]),len(o[2])) for o in outs])
    h=json.dumps(meta).encode();h+=b' '*((4-len(h)%4)%4);open('gente.bin','wb').write(np.uint32(len(h)).tobytes()+h+blob);print(len(blob))
    import pickle;pickle.dump(S,open('gente.pkl','wb'))
    # vista previa
    sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=24;sc.render.resolution_x=1500;sc.render.resolution_y=640
    cols=[(.55,.33,.24),(.05,.03,.02),(.75,.75,.72),(.05,.07,.14),(.03,.03,.03),(.6,.02,.03),(0,0,0)];mats=[]
    for c in cols: q=bpy.data.materials.new('a');q.use_nodes=True;q.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*c,1);q.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.8;mats.append(q)
    x=0
    for n,fr,ry in [('hombre',2,180),('hombre',10,150),('mayor',34,180),('mujer',18,20),('mujer',5,170),('chico',9,180),('hombre',96+16,0),('mayor',70,30),('hombre',128+8,180),('mujer',160,160)]:
        (P,N,I,mt,o4,w4)=S[n][0][0];M=S[n][2][fr];Q=np.einsum('vk,vkab,vb->va',w4,M[o4],np.c_[P,np.ones(len(P))]);Q=Q@rot(Y,ry).T
        me=bpy.data.meshes.new('p');me.from_pydata([(a+x,-c,b) for a,b,c in Q],[],I.tolist());[me.materials.append(q) for q in mats]
        for i,p in enumerate(me.polygons): p.material_index=int(mt[I[i][0]]);p.use_smooth=True
        ob=bpy.data.objects.new('p',me);sc.collection.objects.link(ob);x+=.95
    bpy.ops.mesh.primitive_plane_add(size=60);w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.5,.55,.65,1)
    l=bpy.data.lights.new('s','SUN');l.energy=3;l.angle=.2;lo=bpy.data.objects.new('s',l);lo.rotation_euler=(.9,.2,.6);sc.collection.objects.link(lo)
    c=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',c);co.location=(4.3,-9.5,1.35);co.rotation_euler=(1.5,0,0);c.lens=34;sc.collection.objects.link(co);sc.camera=co;sc.render.filepath='/tmp/p3d/g.png';bpy.ops.render.render(write_still=True)
