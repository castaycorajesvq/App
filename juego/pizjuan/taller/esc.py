import bpy,numpy as np,sys,math
from mundo import *
def cielo(W):   # cielo real de atardecer (Poly Haven, CC0), ya girado: el resplandor queda detrás del estadio, a la derecha
    nt=W.node_tree;t=nt.nodes.new('ShaderNodeTexEnvironment');t.image=bpy.data.images.load('/tmp/p5/cielo.hdr');nt.links.new(t.outputs[0],nt.nodes['Background'].inputs[0]);nt.nodes['Background'].inputs[1].default_value=CIE
CIE=1.9
TAM={'A':3072,'B':3072,'C':1024,'D':1024}
def monta(estadio=None):
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU'
    A,B,C,ex=mundo();CJ=list(zip('ABC',(A,B,C))) if estadio is None else [('D',estadio),('C',C)];obs={};tam=TAM
    mats=[]
    for m in MATS:
        M=bpy.data.materials.new(m);M.use_nodes=True;nt=M.node_tree;N=nt.nodes;N.clear();o=N.new('ShaderNodeOutputMaterial');p=N.new('ShaderNodeBsdfPrincipled');nt.links.new(p.outputs[0],o.inputs[0])
        c=N.new('ShaderNodeVertexColor');c.layer_name='c';e=N.new('ShaderNodeVertexColor');e.layer_name='e'
        t=N.new('ShaderNodeTexImage');uv=N.new('ShaderNodeUVMap');uv.uv_map='uv';nt.links.new(uv.outputs[0],t.inputs[0])
        f={'coche':'liso','cristal':'liso'}.get(m,m);t.image=bpy.data.images.load(f'/tmp/p4/tx/{f}.webp')
        mu=N.new('ShaderNodeMix');mu.data_type='RGBA';mu.blend_type='MULTIPLY';mu.inputs[0].default_value=1;nt.links.new(t.outputs[0],mu.inputs[6]);nt.links.new(c.outputs[0],mu.inputs[7]);nt.links.new(mu.outputs[2],p.inputs['Base Color'])
        ec=e.outputs[0]
        if m=='calca': pass
        if m in('ventanas','bajos','rotulos'):
            t2=N.new('ShaderNodeTexImage');t2.image=bpy.data.images.load(f"/tmp/p4/tx/{m+'_e' if m!='rotulos' else m}.webp");nt.links.new(uv.outputs[0],t2.inputs[0]);m2=N.new('ShaderNodeMix');m2.data_type='RGBA';m2.blend_type='MULTIPLY';m2.inputs[0].default_value=1;nt.links.new(t2.outputs[0],m2.inputs[6]);nt.links.new(e.outputs[0],m2.inputs[7]);ec=m2.outputs[2]
        nt.links.new(ec,p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=1
        p.inputs['Roughness'].default_value={'coche':.25,'cristal':.05,'asfalto':.28,'acera':.6}.get(m,.8)
        im=N.new('ShaderNodeTexImage');im.name='LM';mats.append(M)
    for n,g in CJ:
        cal=MATS.index('calca')
        d,pos=empaqueta(g,tam[n]);S=tam[n];nq=len(g.q);V=np.concatenate([q[1] for q in g.q]).astype(np.float32)
        me=bpy.data.meshes.new(n);me.vertices.add(nq*4);b=V.copy();b[:,1]=-V[:,2];b[:,2]=V[:,1];es=np.repeat(np.array([q[0]==cal for q in g.q]),4);b[es]=(0,0,-60);me.vertices.foreach_set('co',b.ravel())
        me.loops.add(nq*4);me.loops.foreach_set('vertex_index',np.arange(nq*4,dtype='i4'));me.polygons.add(nq);me.polygons.foreach_set('loop_start',np.arange(nq,dtype='i4')*4)
        me.polygons.foreach_set('material_index',np.array([q[0] for q in g.q],dtype='i4'))
        u=me.uv_layers.new(name='uv');u.data.foreach_set('uv',np.concatenate([q[2] for q in g.q]).astype('f4').ravel())
        lm=np.zeros((nq,4,2),np.float32)
        for i,(x,y,w,h) in enumerate(pos):
            x0,y0,x1,y1=x+1,y+1,x+w-2,y+h-2;x0+=.0;lm[i]=[(x0+.5,y0+.5),(x1-.0+.5-.0,y0+.5),(x1+.5,y1+.5),(x0+.5,y1+.5)]
        lm/=S;u=me.uv_layers.new(name='lm');u.data.foreach_set('uv',lm.ravel())
        for nm,k in(('c',3),('e',4)):
            a=me.color_attributes.new(nm,'FLOAT_COLOR','CORNER');cc=np.repeat(np.array([tuple(q[k])+(1,) for q in g.q],np.float32),4,0);a.data.foreach_set('color',cc.ravel())
        for M in mats: me.materials.append(M)
        me.update(calc_edges=True);me.validate();o=bpy.data.objects.new(n,me);sc.collection.objects.link(o);obs[n]=(o,g,lm,S)
    W=bpy.data.worlds.new('w');sc.world=W;W.use_nodes=True;cielo(W)
    if estadio is not None: W.node_tree.nodes['Background'].inputs[1].default_value=4.5
    def luz(p,pot,c,r=.12,spot=None):
        l=bpy.data.lights.new('l','SPOT' if spot else 'POINT');l.energy=pot;l.color=c;l.shadow_soft_size=r;o=bpy.data.objects.new('l',l);o.location=(p[0],-p[2],p[1])
        if spot: l.spot_size=math.radians(spot);l.spot_blend=.6
        sc.collection.objects.link(o)
    if estadio is not None: return sc,obs,luz
    for f in ex['farolas']: luz(f[:3],f[3]*3.2,f[4:],.15,158)
    for i in range(11): luz((-30+i*6,7.0,-124.5),420,(1,.90,.76),.2)
    for x in(-8,3): luz((x,3.3,-134.6),45,(.95,1,1),.2)
    for l in LAM: luz(l[:3],l[3]*2.2,l[4],.12)
    # los mismos árboles del juego, para que den sombra de verdad
    sys.path.insert(0,'/tmp/p5');import arboles as AR
    mh=bpy.data.materials.new('hoja');mh.use_nodes=True;mh.node_tree.nodes['Principled BSDF'].inputs[0].default_value=(.06,.09,.03,1);mb=bpy.data.materials.new('tronco');mb.use_nodes=True;mb.node_tree.nodes['Principled BSDF'].inputs[0].default_value=(.2,.18,.14,1);ME=[]
    for e,(r,h,E) in AR.todos():
        P,N_,UV,I,hp,hn,hu,ha=AR.malla(r,h,E,1);q=hp.reshape(-1,4,3);c=q.mean(1,keepdims=True);q=(c+(q-c)*.50);V=np.concatenate([P,q.reshape(-1,3)]);F=I.reshape(-1,3).tolist()+(np.arange(len(q)*4).reshape(-1,4)+len(P)).tolist();me=bpy.data.meshes.new('ar');me.from_pydata(np.stack([V[:,0],-V[:,2],V[:,1]],1).tolist(),[],F);me.materials.append(mb);me.materials.append(mh);me.polygons.foreach_set('material_index',np.array([0]*(len(I)//3)+[1]*len(q),'i4'));ME.append(me)
    for x,y,z,s,t,g in ex['arboles']: o=bpy.data.objects.new('ar',ME[t]);o.location=(x,-z,y);o.scale=(s,s,s);o.rotation_euler=(0,0,g);sc.collection.objects.link(o)
    return sc,obs,ex
def cam(sc,p,t,f=70):
    from mathutils import Vector
    c=bpy.data.cameras.new('c');c.angle=math.radians(f);o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);a=Vector((p[0],-p[2],p[1]));b=Vector((t[0],-t[2],t[1]));o.location=a;o.rotation_euler=(b-a).to_track_quat('-Z','Y').to_euler();sc.camera=o
