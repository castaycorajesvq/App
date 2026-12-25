import bpy,numpy as np,json,math
from mathutils import Matrix
exec(open('gente2.py').read().split("if not os.path.exists('clips.npz')")[0].split("import bpy")[0]+"import bpy,os,glob")
def imp(f):
    n0=set(bpy.data.objects);bpy.ops.import_scene.fbx(filepath=f);return [o for o in bpy.data.objects if o not in n0]
bpy.ops.wm.read_factory_settings(use_empty=True)
nw=imp('av/Male_Adult_06/Male_Adult_06.fbx');A=[o for o in nw if o.type=='ARMATURE'][0];M=[o for o in nw if o.type=='MESH'][0]
n2=imp('an/m_drink_idle.fbx');D=[o for o in n2 if o.type=='ARMATURE' and o.name.startswith('Bip01')][0]
B='Bip01 R ';HB=[B+x for x in('UpperArm','Forearm','Hand','Finger0','Finger01','Finger02','Finger1','Finger11','Finger12','Finger2','Finger21','Finger22','Finger3','Finger31','Finger32','Finger4','Finger41','Finger42')]
rot=lambda m:np.array(m.to_3x3().normalized());W=rot(D.matrix_world);WA=rot(A.matrix_world)
best=None
for f in range(1,943,3):
    bpy.context.scene.frame_set(f);h=(D.matrix_world@D.pose.bones[B+'Hand'].head).z
    if best is None or h>best[0]: best=(h,f)
print(best);bpy.context.scene.frame_set(best[1])
G={b:W@rot(D.pose.bones[b].matrix) for b in HB};R={b:WA@rot(A.data.bones[b].matrix_local) for b in HB};H={b:np.array(A.matrix_world@A.data.bones[b].head_local) for b in HB};X={HB[0]:np.zeros(3)}
for b in HB[1:]:
    p=A.data.bones[b].parent.name;X[b]=X[p]+G[p]@R[p].T@(H[b]-H[p])
vg={g.index:g.name for g in M.vertex_groups};me=M.data;MW=np.array(M.matrix_world);co=np.array([list(v.co)+[1] for v in me.vertices])@MW.T;mats=[m.name for m in me.materials]
W_=[];
for v in me.vertices:
    w={vg[g.group]:g.weight for g in v.groups};W_.append(w)
arm=[sum(x for n,x in w.items() if n in HB[1:])>.5 for w in W_];P=np.zeros((len(co),3))
SK={b:G[b]@R[b].T for b in HB}
for i,w in enumerate(W_):
    if not arm[i]: continue
    t=0
    for n,x in w.items():
        if n in SK: P[i]+=x*(SK[n]@(co[i,:3]-H[n])+X[n]);t+=x
    P[i]/=t
# base: eje del vaso de meñique a índice; la palma hacia +x
ix=X[B+'Finger1'];pi=X[B+'Finger4'];y=ix-pi;y/=np.linalg.norm(y);tip=np.mean([X[B+f'Finger{k}2'] for k in(1,2,3,4)],0);kn=np.mean([X[B+f'Finger{k}'] for k in(1,2,3,4)],0);th=X[B+'Finger02'];c=(tip+kn+X[B+'Finger0']+th)/4
x=kn-tip;x-=x@y*y;x/=np.linalg.norm(x);z=np.cross(x,y);E=np.array([x,y,z]);print('radio aprox',np.linalg.norm(kn-tip)/2)
P=(P-c)@E.T
me.calc_loop_triangles();uvl=me.uv_layers[0].data;V=[];I=[];K={}
for t in me.loop_triangles:
    if not all(arm[v] for v in t.vertices) or 'body' not in mats[t.material_index]: continue
    for l in t.loops:
        v=me.loops[l].vertex_index;u=uvl[l].uv;k=(v,round(u[0],4),round(u[1],4))
        if k not in K: K[k]=len(V);V.append((v,u[0]*.5,u[1]))
        I.append(K[k])
PP=np.array([P[v] for v,_,_ in V]);print(len(V),len(I)//3,PP.min(0),PP.max(0));json.dump({'p':np.round(PP,4).ravel().tolist(),'u':np.round([[a,b] for _,a,b in V],4).ravel().tolist(),'i':I},open('/home/claude/app/juego/pizjuan/mano.json','w'),separators=(',',':'))
