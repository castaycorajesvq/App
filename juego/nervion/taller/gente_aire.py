import bpy,sys,math,os,re,glob,numpy as np,cv2
from mathutils import Matrix,Vector
from PIL import Image as PI
N3='/tmp/n3/';TI=['Male_Adult_01','Male_Adult_06','Male_Adult_09','Male_Adult_10','Male_Adult_11','Male_Adult_14','Male_Adult_16','Male_Adult_17','Male_Adult_18','Female_Adult_01','Female_Adult_08','Female_Adult_17']
MK=cv2.imread(N3+'gente2_m.png',0)
SH=['b','r','b','r','f','b','r','b','f','b','r','f']      # b blanca, r roja, f a franjas
prueba='prueba' in sys.argv;W0,H0=(240,400)
B='Bip01 '
def tex(ti,T):
    b=cv2.cvtColor(np.asarray(PI.open(glob.glob(f'{N3}av/{T}/*body_color.tga')[0]).convert('RGB')),cv2.COLOR_RGB2BGR);h=b.shape[0]
    m=cv2.resize(MK[ti*256:(ti+1)*256,:256],(b.shape[1],h),interpolation=cv2.INTER_CUBIC).astype('f4')/255;g=cv2.cvtColor(b,cv2.COLOR_BGR2GRAY).astype('f4');md=np.median(g[m>.5]) if (m>.5).any() else 128
    g=cv2.GaussianBlur(g,(0,0),1.2)
    s=np.clip(1+(g/max(md,1)-1)*(.55 if md>60 else .22),.55,1.25)[...,None];c={'b':(238,240,244),'r':(38,22,196),'f':None}[SH[ti]]
    if c is None:
        x=np.arange(b.shape[1]);st=((x//(b.shape[1]//26))%2)[None,:,None];col=np.where(st,np.array((238,240,244.)),np.array((40,24,200.)))*np.ones((h,1,1))
    else: col=np.ones(b.shape)*np.array(c)
    o=b*(1-m[...,None])+np.clip(col*s,0,255)*m[...,None];f=f'/tmp/lnv/t_{T}.png';cv2.imwrite(f,o.astype('u1'));return f
def buf_tex():
    from PIL import ImageDraw,ImageFont
    fo='/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf';R=(200,16,34);K=(248,246,242)
    L=[]
    for k,(t,c0,c1) in enumerate((('SEVILLA FC',R,K),('CASTA Y CORAJE',K,R),(None,R,K),('NERVIÓN',R,K))):
        im=PI.new('RGB',(1024,160),c0);d=ImageDraw.Draw(im)
        if t is None:
            for i in range(0,16,2): d.rectangle([i*64,0,i*64+63,160],fill=c1)
        else:
            for x in(40,1024-90): d.rectangle([x,0,x+50,160],fill=c1)
            s=118
            while ImageFont.truetype(fo,s).getlength(t)>610: s-=2
            f=ImageFont.truetype(fo,s);d.text((512,78),t,font=f,fill=c1,anchor='mm')
        a=np.asarray(im).astype(float)*(0.94+.06*(np.arange(160)//3%2)[:,None,None]);PI.fromarray(a.astype('u1')).save(f'/tmp/lnv/buf{k}.png')
buf_tex()
def mat(n,img=None,col=(1,1,1),rough=.8):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=rough;b.inputs['Specular IOR Level'].default_value=.2
    if img: t=m.node_tree.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(img);m.node_tree.links.new(t.outputs[0],b.inputs['Base Color'])
    else: b.inputs['Base Color'].default_value=(*col,1)
    return m
Rn=lambda m:m.to_3x3().normalized()
def carga(ti):
    T=TI[ti];bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.fbx(filepath=f'{N3}av/{T}/{T}.fbx')
    A=[o for o in bpy.data.objects if o.type=='ARMATURE'][0];ms=[o for o in bpy.data.objects if o.type=='MESH'];M=max(ms,key=lambda o:len(o.data.polygons))
    for o in ms:
        if o!=M: bpy.data.objects.remove(o)
    for b in A.data.bones: b.name=re.sub(r'^Bip\d+','Bip01',b.name)
    for g in M.vertex_groups: g.name=re.sub(r'^Bip\d+','Bip01',g.name)
    bt=tex(ti,T);hd=glob.glob(f'{N3}av/{T}/*head_color.tga')[0]
    op=glob.glob(f'{N3}av/{T}/*opacity_color.tga')
    for i,mm in enumerate(M.data.materials):
        n=mm.name.lower()
        if 'opacity' in n and op:
            m=mat('op',op[0]);t=[x for x in m.node_tree.nodes if x.type=='TEX_IMAGE'][0];m.node_tree.links.new(t.outputs[1],m.node_tree.nodes['Principled BSDF'].inputs['Alpha']);M.data.materials[i]=m
        else: M.data.materials[i]=mat(n+'x',hd if 'head' in n else bt)
    A.animation_data_clear();return A,M
_an={}
Z=np.load(N3+'clips.npz')
import importlib
HU=[B+x for x in('Pelvis','Spine','Spine1','Spine2','Neck','Head')]
for l in 'LR': HU+=[B+l+' '+x for x in('Clavicle','UpperArm','Forearm','Hand','Finger0','Finger1','Finger11','Thigh','Calf','Foot','Toe0')]
def pon(A,G,dz=0):              # orientaciones de mundo por hueso
    W=A.matrix_world;Wi=Rn(W).inverted();dg=bpy.context.view_layer
    for b in A.pose.bones: b.matrix_basis=Matrix()
    dg.update()
    for i,h in enumerate(HU):
        pb=A.pose.bones.get(h)
        if pb is None: continue
        R=(Wi@Matrix(G[i].tolist())).to_4x4();p=pb.matrix.translation.copy();pb.matrix=Matrix.Translation(p)@R;dg.update()
def dirige(A,h,hijo,d):         # apunta un hueso hacia d (mundo)
    pb=A.pose.bones[h];c=A.pose.bones[hijo];W=A.matrix_world;a=(W@c.head-W@pb.head).normalized();q=a.rotation_difference(Vector(d).normalized()).to_matrix();R=Rn(W).inverted()@q@Rn(W)@Rn(pb.matrix);pb.matrix=Matrix.Translation(pb.matrix.translation)@R.to_4x4();bpy.context.view_layer.update()
def clip(n,a,b,f,F):
    G=Z[n];k=len(G);b=min(b if b else k-1,k-1);t=a+(b-a)*f/F;i=int(t);u=t-i;j=min(i+1,k-1);r=G[i]*(1-u)+G[j]*u;U,_,V=np.linalg.svd(r);return U@V
ACT=['bufanda','anima','palmas','anda']
def pose(A,ti,ac,f,F):
    mu='Female' in TI[ti];ph=2*math.pi*f/F
    if ac=='bufanda':
        pon(A,clip('m_idle_neutral_02',60,240,0,F));s=math.sin(ph+ti);
        for l,k in(('L',1),('R',-1)):
            dirige(A,B+l+' UpperArm',B+l+' Forearm',(k*.62+s*.22,-.30,.80));dirige(A,B+l+' Forearm',B+l+' Hand',(k*.10+s*.30,-.12,1))
    elif ac=='anima':
        pon(A,clip('m_idle_neutral_02',60,240,f,F));s=abs(math.sin(ph));k=1 if ti%2 else -1;l,o=('L','R') if k>0 else ('R','L')
        dirige(A,B+l+' UpperArm',B+l+' Forearm',(k*(.55-.25*s),-.35,.55+.45*s));dirige(A,B+l+' Forearm',B+l+' Hand',(-k*(.35-.25*s),-.25,1))
        dirige(A,B+o+' UpperArm',B+o+' Forearm',(-k*.75,-.35,-.25+.7*s));dirige(A,B+o+' Forearm',B+o+' Hand',(-k*.05,-.45,.95))
    elif ac=='palmas':
        n='f_claphands_01' if mu else 'm_claphands_01';pon(A,clip(n,20,44,f,F))
        for l,k in(('L',1),('R',-1)): dirige(A,B+l+' UpperArm',B+l+' Forearm',(k*.72,-.55,.42));ab=abs(math.cos(ph/2*2));dirige(A,B+l+' Forearm',B+l+' Hand',(-k*(.75-.5*ab),-.35,.95))
    else: pon(A,clip('f_walk_neutral_01' if mu else 'm_walk_neutral_01',0,None,f,F))
def banda(P,Q,w,sag,ph,k,name,desde=(0,-.03,0)):   # bufanda tensa entre dos puntos, con caída y puntas
    n=26;v=[];uv=[];fa=[];P,Q=Vector(P),Vector(Q);d=(Q-P);L=d.length;ex=.30
    for i in range(n+1):
        u=-ex/L+(1+2*ex/L)*i/n;p=P+d*u;uu=min(1,max(0,u));z=-sag*4*uu*(1-uu)
        if u<0 or u>1: o=(-u if u<0 else u-1)*L;p=(P if u<0 else Q)+d.normalized()*(math.copysign(1,u-.5)*o*.45);z=-o*.9
        for j in(0,1): v.append((p.x+desde[0],p.y+desde[1]+.025*math.sin(i*.9+ph*1),p.z+z+(j-.5)*w));uv.append((i/n,j))
    fa=[(2*i,2*i+2,2*i+3,2*i+1) for i in range(n)]
    me=bpy.data.meshes.new(name);me.from_pydata(v,[],fa);ul=me.uv_layers.new()
    for l in me.loops: ul.data[l.index].uv=uv[l.vertex_index]
    me.materials.append(mat(name,f'/tmp/lnv/buf{k}.png',rough=.95));o=bpy.data.objects.new(name,me);bpy.context.scene.collection.objects.link(o);return o
def cuello(A,M,k):
    from mathutils.bvhtree import BVHTree
    dg=bpy.context.evaluated_depsgraph_get();ev=M.evaluated_get(dg);me=ev.to_mesh();V=[M.matrix_world@v.co for v in me.vertices];tr=BVHTree.FromPolygons(V,[tuple(p.vertices) for p in me.polygons]);W=A.matrix_world;nk=W@A.pose.bones[B+'Neck'].head;v=[];uv=[];fa=[];ns=20;nr=8
    for i in range(ns+1):
        a=i/ns*2*math.pi;d=Vector((math.sin(a),-math.cos(a),0));o=Vector((nk.x,nk.y,nk.z+.035-.02*math.cos(a)));h=tr.ray_cast(o+d*.5,-d,.5);r=max(.055,min(.115,(h[0]-o).length if h[0] else .08))+.012
        for j in range(nr+1): b=j/nr*2*math.pi;rr=r+.026*math.cos(b);v.append((o.x+d.x*rr,o.y+d.y*rr,o.z+.046*math.sin(b)));uv.append((i/ns*.9,j/nr))
    for i in range(ns):
        for j in range(nr): q=i*(nr+1)+j;fa.append((q,q+nr+1,q+nr+2,q+1))
    for s in(-1,1):
        b0=len(v)
        for i in range(10):
            z=nk.z+.02-i/9*(.46 if s<0 else .38)
            for j in range(3):
                x=nk.x+s*.055+(j-1)*.045+s*.018*i/9;h=tr.ray_cast(Vector((x,nk.y-.7,z)),Vector((0,1,0)),1.);y=(h[0].y if h[0] else nk.y-.1)-.016;v.append((x,y,z));uv.append((.05+.4*i/9,j/2))
                if i<9 and j<2: q=b0+i*3+j;fa.append((q,q+3,q+4,q+1))
    me2=bpy.data.meshes.new('cu');me2.from_pydata([tuple(x) for x in v],[],fa);ul=me2.uv_layers.new()
    for l in me2.loops: ul.data[l.index].uv=uv[l.vertex_index]
    me2.materials.append(mat('cu',f'/tmp/lnv/buf{k}.png',rough=.95));o=bpy.data.objects.new('cu',me2);bpy.context.scene.collection.objects.link(o)
    for p in me2.polygons: p.use_smooth=True
    return o
def luces(sc):
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.40,.46,.62,1);w.node_tree.nodes['Background'].inputs[1].default_value=.55
    def sol(e,rx,rz,c): l=bpy.data.lights.new('s','SUN');l.energy=e;l.color=c;l.angle=.25;o=bpy.data.objects.new('s',l);o.rotation_euler=(math.radians(rx),0,math.radians(rz));sc.collection.objects.link(o)
    sol(3.1,48,-28,(1,.95,.86));sol(1.5,40,55,(1,.97,.92));sol(1.6,-55,10,(1,.9,.8))
def camara(sc,w,h):
    c=bpy.data.cameras.new('c');c.type='ORTHO';o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);sc.camera=o;el=math.radians(44);c.ortho_scale=2.2;hd=math.radians(HD);o.location=(8*math.cos(el)*math.sin(hd),-8*math.cos(el)*math.cos(hd),1.05+8*math.sin(el));o.rotation_euler=(math.pi/2-el,0,hd);sc.render.resolution_x=w;sc.render.resolution_y=h
    sc.render.engine='CYCLES';sc.cycles.samples=20;sc.cycles.use_denoising=True;sc.render.film_transparent=True;sc.view_settings.view_transform='Standard';sc.render.image_settings.color_mode='RGBA';sc.cycles.max_bounces=3;sc.render.threads_mode='AUTO';sc.render.use_persistent_data=True
if __name__=='__main__':
    F=6;W0,H0=96,160;os.makedirs('sa',exist_ok=True);HD=45
    for ti in ([1,9] if prueba else range(int(sys.argv[1]),12,2)):
        A,M=carga(ti);sc=bpy.context.scene;luces(sc);sc.cycles.samples=16
        for ac in ACT[:3]:
            for f in ([0,2] if prueba else range(F)):
                pose(A,ti,ac,f,F);ex=[];W=A.matrix_world;z0=min((W@A.pose.bones[B+l+' Toe0'].head).z for l in 'LR');A.location.z-=z0-.03;A.location.x-=(W@A.pose.bones[B+'Pelvis'].head).x;bpy.context.view_layer.update();W=A.matrix_world
                if ac=='bufanda': P=[W@A.pose.bones[B+l+' Finger1'].head for l in 'RL'];ex.append(banda(P[0],P[1],.26,.09,f/F*6.28,ti%4 if ti%4!=2 else 0,'bf'))
                else: ex.append(cuello(A,M,2))
                for h,HD in enumerate((45,135)):
                    for o in [o for o in bpy.data.objects if o.type=='CAMERA']: bpy.data.objects.remove(o)
                    camara(sc,W0,H0);sc.cycles.samples=16;sc.render.filepath=f'/tmp/lnv/sa/{ti:02d}_{ac}_{f}_{h}.png';bpy.ops.render.render(write_still=True)
                for o in ex: bpy.data.objects.remove(o)
        print('hecho',ti,flush=True)
