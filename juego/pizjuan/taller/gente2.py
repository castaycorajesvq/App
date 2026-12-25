import bpy,sys,glob,math,os,json,struct,gzip,numpy as np,cv2
from mathutils import Matrix,Vector,Quaternion,bvhtree
TI=['Male_Adult_01','Male_Adult_06','Male_Adult_09','Male_Adult_10','Male_Adult_11','Male_Adult_14','Male_Adult_16','Male_Adult_17','Male_Adult_18','Female_Adult_01','Female_Adult_08','Female_Adult_17','Male_Child_01','Police_Male_04','Sports_Male_02']
B='Bip01 ';HU=[B+x for x in('Pelvis','Spine','Spine1','Spine2','Neck','Head')]
for l in 'LR': HU+=[B+l+' '+x for x in('Clavicle','UpperArm','Forearm','Hand','Finger0','Finger1','Finger11','Thigh','Calf','Foot','Toe0')]
NB=len(HU);IX={n:i for i,n in enumerate(HU)}
# gesto: (hombre, mujer, desde, hasta) en fotogramas; se cierra el bucle mezclando el final con el principio
CL=[('m_walk_neutral_01','f_walk_neutral_01',1,None),('m_walk_stroll_01','f_walk_stroll_01',1,None),('m_idle_neutral_02','f_idle_neutral_03',60,240),('m_drink_idle','m_drink_idle',0,0),('m_cheer_05','m_cheer_05',36,112),('m_wave_01','m_wave_01',0,0),('m_gestic_talk_excited_01','f_gestic_talk_excited_01',120,330),('m_claphands_01','f_claphands_01',40,115),('m_cheer_01','f_cheer_01',300,420),('m_run_slow_01','m_run_slow_01',1,None),('m_idle_look_around_01','m_idle_look_around_01',4,134)]
FR=32;R2=math.radians(-90)
from PIL import Image as PI
def lee(f): return cv2.cvtColor(np.asarray(PI.open(f).convert('RGB')),cv2.COLOR_RGB2BGR)
def limpia(): bpy.ops.wm.read_factory_settings(use_empty=True)
def importa(f):
    n0=set(bpy.data.objects);bpy.ops.import_scene.fbx(filepath=f);return [o for o in bpy.data.objects if o not in n0]
def rot(m): return np.array(m.to_3x3().normalized())
if not os.path.exists('clips.npz') or 'clips' in sys.argv:
    out={}
    for nm in sorted({c[0] for c in CL}|{c[1] for c in CL}):
        limpia();nw=importa(f'an/{nm}.fbx');a=[o for o in nw if o.type=='ARMATURE' and o.name.startswith('Bip01')][0];ac=a.animation_data.action;f0,f1=[int(x) for x in ac.frame_range];W=rot(a.matrix_world);G=[];P=[]
        for f in range(f0,f1+1):
            bpy.context.scene.frame_set(f);G.append([W@rot(a.pose.bones[b].matrix) for b in HU]);P.append(list(a.matrix_world@a.pose.bones[HU[0]].head))
        out[nm]=np.array(G,'f4');out[nm+'_p']=np.array(P,'f4');print(nm,len(G),out[nm+'_p'][0],flush=True)
    np.savez('clips.npz',**out)
Z=np.load('clips.npz')
def q_de(R):
    q=np.empty(R.shape[:-2]+(4,))
    for i in np.ndindex(R.shape[:-2]): x=Matrix(R[i].tolist()).to_quaternion();q[i]=(x.x,x.y,x.z,x.w)
    return q
def eje(R,ax,g): return np.array(Matrix.Rotation(math.radians(g),3,Vector(ax)))@R
def clip(c,mujer):
    nm=c[1] if mujer else c[0];G=Z[nm];P=Z[nm+'_p'];a,b=c[2],c[3];n=len(G)
    if nm=='m_drink_idle': # busca el momento con la mano derecha más alta (trago)
        pass
    if b is None: a,b=0,n-1
    if a==0 and b==0:
        h=alturas(G);k=int(np.argmax(h));a,b=max(0,k-(40 if 'drink' in nm else 14)),min(n-1,k+(50 if 'drink' in nm else 14))
    t=a+(b-a)*np.arange(FR)/FR;mz=0 if 'walk' in nm or 'run' in nm else 7
    def en(t):
        i=int(t);k=t-i;i=min(i,n-1);j=min(i+1,n-1);return G[i]*(1-k)+G[j]*k,P[i]*(1-k)+P[j]*k
    Rs=[];Ps=[]
    for f in range(FR):
        r,p=en(t[f])
        if mz and f>=FR-mz: k=(f-(FR-mz)+1)/(mz+1);k=k*k*(3-2*k);r2,p2=en(max(0,t[f]-(b-a)));r=r*(1-k)+r2*k;p=p*(1-k)+p2*k
        u,_,v=np.linalg.svd(r);Rs.append(u@v);Ps.append(p)
    return np.array(Rs),np.array(Ps)
def alturas(G):
    # altura aproximada de la mano derecha: suma de direcciones de brazo y antebrazo
    ua,fa=IX[B+'R UpperArm'],IX[B+'R Forearm'];return G[:,ua,2,0]+G[:,fa,2,0]
YUP=np.array([[1,0,0],[0,0,1],[0,-1,0]],float)
blob=b'';J={'tipos':[],'nb':NB,'fr':FR,'na':len(CL)}
def put(a):
    global blob
    while len(blob)%4: blob+=b'\0'
    o=[len(blob),int(a.size)];blob+=a.tobytes();return o
AT=np.zeros((512*len(TI),1024,3),'u1');MK=np.zeros((256*len(TI),512),'u1');QT=[]
for ti,T in enumerate(TI):
    limpia();nw=importa(f'av/{T}/{T}.fbx');A=[o for o in nw if o.type=='ARMATURE'][0];ms=[o for o in nw if o.type=='MESH'];M=max(ms,key=lambda o:len(o.data.polygons));print(T,[(m.name,len(m.data.polygons),[x.name for x in m.data.materials]) for m in ms])
    import re
    for b in A.data.bones: b.name=re.sub(r'^Bip\d+','Bip01',b.name)
    for g in M.vertex_groups: g.name=re.sub(r'^Bip\d+','Bip01',g.name)
    W=rot(A.matrix_world);RR=np.array([W@rot(A.data.bones[b].matrix_local) for b in HU]);RH=np.array([list(A.matrix_world@A.data.bones[b].head_local) for b in HU]);par=[]
    for b in HU:
        p=A.data.bones[b].parent
        while p is not None and p.name not in IX: p=p.parent
        par.append(IX[p.name] if p else -1)
    # hueso de cada vértice, reducido a los que uso
    vg={g.index:g.name for g in M.vertex_groups}
    def red(n):
        if n in IX: return IX[n]
        if 'Finger' in n:
            s=n[:8];f=n.split('Finger')[1]
            if f[0]=='0': return IX[s+'Finger0']
            return IX[s+('Finger11' if len(f)>1 else 'Finger1')]
        b=A.data.bones.get(n);
        while b is not None and b.name not in IX: b=b.parent
        return IX[b.name] if b else 0
    muj='Female' in T
    # texturas
    mats=[m.name for m in M.data.materials];tex={}
    fs={os.path.basename(f):f for f in glob.glob(f'av/{T}/*_color.tga')};pre=lambda t:[f for n,f in fs.items() if t in n]
    body=lee(pre('body')[0]);head=lee(pre('head')[0]);op=pre('opacity');opa=None
    if opa is not None: print('  opacidad',opa.shape,mats)
    AT[ti*512:(ti+1)*512,:512]=cv2.resize(body,(512,512),interpolation=cv2.INTER_AREA);AT[ti*512:(ti+1)*512,512:]=cv2.resize(head,(512,512),interpolation=cv2.INTER_AREA)
    def saca(o):
        me=o.data;me.calc_loop_triangles();uvl=me.uv_layers[0].data;MW=np.array(o.matrix_world);D={};V=[];I=[];MI=[]
        try: cn=[c.vector for c in me.corner_normals]
        except Exception: cn=None
        for t in me.loop_triangles:
            mn=mats[t.material_index]
            if 'opacity' in mn or 'pistol' in mn or 'equip' in mn: continue
            for l in t.loops:
                v=me.loops[l].vertex_index;u=uvl[l].uv;h='head' in mn;uu=((u[0]%1.0001)*.5+(.5 if h else 0),u[1]%1.0001);n=cn[l];k=(v,round(uu[0],4),round(uu[1],4),round(n[0],1),round(n[1],1),round(n[2],1))
                if k not in D: D[k]=len(V);V.append((v,uu,n,h))
                I.append(D[k])
        P=np.array([list(me.vertices[v].co)+[1] for v,_,_,_ in V])@MW.T;N=np.array([list(n) for _,_,n,_ in V])@np.linalg.inv(MW[:3,:3]);N=np.nan_to_num(N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9));N[np.linalg.norm(N,axis=1)<.5]=[0,-.3,.95]
        JO=np.zeros((len(V),4),'u1');WE=np.zeros((len(V),4))
        for i,(v,_,_,_) in enumerate(V):
            w={}
            for g in me.vertices[v].groups: b=red(vg[g.group]);w[b]=w.get(b,0)+g.weight
            s=sorted(w.items(),key=lambda q:-q[1])[:4];su=sum(q[1] for q in s) or 1
            for j,(b,x) in enumerate(s): JO[i,j]=b;WE[i,j]=x/su
        return P[:,:3]@YUP.T,N@YUP.T,np.array([u for _,u,_,_ in V]),JO,WE,np.array(I),np.array([1 if h else 0 for _,_,_,h in V])
    base=saca(M);P,N,UV,JO,WE,I,MT=base;y0=P[:,1].min();H=P[:,1].max()-y0;P[:,1]-=y0
    # máscara de camiseta en el espacio de la textura
    reg=np.zeros((512,512),'u1');tor={IX[B+x] for x in('Spine','Spine1','Spine2','Neck','Pelvis','L Clavicle','R Clavicle','L UpperArm','R UpperArm','L Forearm','R Forearm')};dom=JO[np.arange(len(JO)),WE.argmax(1)]
    for t in I.reshape(-1,3):
        if MT[t].any(): continue
        if all(dom[q] in tor for q in t) and P[t,1].mean()>.50*H: cv2.fillPoly(reg,[np.round(np.c_[UV[t,0]*2*512,(1-UV[t,1])*512]).astype('i4')],255)
    reg=cv2.dilate(reg,np.ones((5,5),'u1'));b=AT[ti*512:(ti+1)*512,:512];hsv=cv2.cvtColor(b,cv2.COLOR_BGR2HSV).astype(int);lab=cv2.cvtColor(b,cv2.COLOR_BGR2LAB).astype(float)
    # tono de camiseta: mediana en el pecho
    pe=[i for i in range(len(P)) if not MT[i] and dom[i] in(IX[B+'Spine2'],IX[B+'Spine1']) and .62*H<P[i,1]<.78*H];pc=np.array([lab[min(511,int((1-UV[i,1])*511)),min(511,int(UV[i,0]*2*511))] for i in pe]);c0=np.median(pc,0)
    # piel: mano
    ma=[i for i in range(len(P)) if not MT[i] and dom[i] in(IX[B+'L Hand'],IX[B+'R Hand'])];c1=np.median(np.array([lab[min(511,int((1-UV[i,1])*511)),min(511,int(UV[i,0]*2*511))] for i in ma]),0) if ma else np.array([170,145,150])
    d0=np.linalg.norm((lab-c0)*[.35,1,1],axis=2);d1=np.linalg.norm((lab-c1)*[.35,1,1],axis=2);m=((reg>0)&(d0<d1)).astype('u1')*255
    if T in('Male_Adult_10','Police_Male_04','Male_Adult_14') : m[:]=0
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((3,3),'u1'));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5),'u1'));lum=float(np.median(cv2.cvtColor(b,cv2.COLOR_BGR2GRAY)[m>0])) if (m>0).any() else 128
    MK[ti*256:(ti+1)*256]=0;MK[ti*256:(ti+1)*256,:256]=cv2.resize(m,(256,256),interpolation=cv2.INTER_AREA)
    # bufanda: vuelta al cuello pegada al cuerpo y dos caídas por el pecho
    from mathutils.bvhtree import BVHTree
    tr=BVHTree.FromPolygons([Vector(p) for p in P.tolist()],I.reshape(-1,3).tolist());nk=(RH[IX[B+'Neck']]@YUP.T)-[0,y0,0];hk=H/1.8;sP=[];sN=[];sU=[];sI=[];sJ=[]
    ns=14;nr=6
    for i in range(ns+1):
        a=i/ns*6.28318;d=Vector((math.sin(a),0,math.cos(a)));yy=nk[1]+.030*hk-.022*hk*math.cos(a);o=Vector((nk[0],yy,nk[2]));h=tr.ray_cast(o+d*.5,-d,.5);r=max(.055,min(.115,(h[0]-o).length if h[0] else .08))*1.0+.012*hk
        for j in range(nr+1):
            b_=j/nr*6.28318;rr=r+.022*hk*math.cos(b_);q=(o.x+d.x*rr,yy+.040*hk*math.sin(b_),o.z+d.z*rr);sP.append(q);n=(d.x*math.cos(b_),math.sin(b_),d.z*math.cos(b_));sN.append(n);sU.append((i/ns*3,j/nr));sJ.append(IX[B+'Neck'] if False else IX[B+'Spine2'])
            if i<ns and j<nr: k=i*(nr+1)+j;sI+=[k,k+nr+1,k+1,k+1,k+nr+1,k+nr+2]
    for s in(-1,1):
        b0=len(sP);x0=s*.052*hk;nn=9
        for i in range(nn+1):
            yy=nk[1]+.02*hk-i/nn*(.44 if s<0 else .36)*hk
            for j in range(3):
                x=nk[0]+x0+(j-1)*.043*hk+s*.018*hk*i/nn;h=tr.ray_cast(Vector((x,yy,.6)),Vector((0,0,-1)),1.0);z=(h[0].z if h[0] else nk[2]+.1)+.014*hk+(.006 if j==1 else 0);sP.append((x,yy,z));sN.append((0.25*(j-1),.1,1));sU.append((i/nn*2.4+.3,j/2));sJ.append(IX[B+'Spine2'] if i<4 else IX[B+'Spine1'])
                if i<nn and j<2: k=b0+i*3+j;sI+=[k,k+3,k+1,k+1,k+3,k+4]
    sP=np.array(sP);sN=np.array(sN,float);sN/=np.linalg.norm(sN,axis=1,keepdims=True)
    # suaviza la caída para que no copie cada arruga
    LO=[]
    for rat in(.52 if T!='Male_Child_01' else .5,.13):
        o2=M.copy();o2.data=M.data.copy();bpy.context.scene.collection.objects.link(o2)
        for md in list(o2.modifiers): o2.modifiers.remove(md)
        d=o2.modifiers.new('d','DECIMATE');d.ratio=rat;dg=bpy.context.evaluated_depsgraph_get();ev=o2.evaluated_get(dg);me=bpy.data.meshes.new_from_object(ev,preserve_all_data_layers=True,depsgraph=dg);o3=bpy.data.objects.new('x',me);bpy.context.scene.collection.objects.link(o3);o3.matrix_world=M.matrix_world.copy()
        p,n,uv,jo,we,ix,mt=saca(o3);p[:,1]-=y0;k=len(p);p=np.r_[p,sP];n=np.r_[n,sN];uv=np.r_[uv,np.array(sU)];jo=np.r_[jo,np.c_[np.array(sJ),np.zeros((len(sJ),3))]].astype('u1');we=np.r_[we,np.tile([1,0,0,0],(len(sJ),1))];ix=np.r_[ix,np.array(sI)+k];mt=np.r_[mt,np.full(len(sJ),2)]
        w8=np.round(we*255);w8[:,0]+=255-w8.sum(1)
        LO.append({'p':put(np.round(p*1e4).clip(-32767,32767).astype('<i2')),'n':put(np.round(n*127).astype('i1')),'u':put(np.round(uv*(8192)).clip(0,65535).astype('<u2')),'i':put(ix.astype('<u2')),'m':put(mt.astype('u1')),'j':put(jo),'w':put(w8.astype('u1'))});print('  lod',len(p),len(ix)//3)
    # gestos
    leg=abs(RH[0][2]-y0);filas=[]
    for ci,c in enumerate(CL):
        Rs,Ps=clip(c,muj);zp=Z[(c[1] if muj else c[0])+'_p'];alt=np.median(Z['m_idle_neutral_02_p'][:,2])
        for f in range(FR):
            G=Rs[f].copy();X=np.zeros((NB,3));X[0]=[RH[0][0],RH[0][1],leg*Ps[f][2]/alt]
            if ci in(2,4,5,7,8,10): X[0][:2]+=(Ps[f][:2]-Ps.mean(0)[:2])*.8
            for b_ in range(1,NB): p_=par[b_];X[b_]=X[p_]+G[p_]@RR[p_].T@(RH[b_]-RH[p_])
            S=np.array([YUP@G[b_]@RR[b_].T@YUP.T for b_ in range(NB)]);rh=(RH@YUP.T);xh=(X@YUP.T);tr_=np.array([xh[b_]-S[b_]@(rh[b_]-[0,y0,0]) for b_ in range(NB)]);filas.append((S,tr_))
    S=np.array([f[0] for f in filas]);tr_=np.array([f[1] for f in filas]);
    # el pie más bajo toca el suelo
    pts=P[::7];jj=JO[::7,0]
    for c in range(len(CL)):
        ys=[]
        for f in range(FR): k=c*FR+f;ys.append((np.einsum('nij,nj->ni',S[k][jj],pts)+tr_[k][jj])[:,1].min())
        tr_[c*FR:(c+1)*FR,:,1]-=np.percentile(ys,20)
    q=q_de(S).reshape(len(CL),FR,NB,4)
    for c in range(len(CL)):
        for f in range(1,FR): s=(q[c,f]*q[c,f-1]).sum(1)<0;q[c,f][s]*=-1
    QT.append(np.concatenate([q.reshape(-1,NB,4),np.concatenate([tr_/4,np.zeros((len(tr_),NB,1))],2)],2))
    J['tipos'].append({'n':T,'h':float(H),'lum':lum,'lod':LO})
Q=np.array(QT);print(Q.shape,np.abs(Q[...,4:7]).max());J['q']=put(np.round(Q.clip(-1,1)*32767).astype('<i2'))
j=json.dumps(J,separators=(',',':')).encode();j+=b' '*((-len(j))%4);z=gzip.compress(struct.pack('<I',len(j))+j+blob,9);open('gente2.gz','wb').write(z);print('gz',len(z))
cv2.imwrite('gente2.png',AT);cv2.imwrite('gente2_m.png',MK)
