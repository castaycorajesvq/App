import bpy,numpy as np,sys,math
from mundo import *
def monta(estadio=None):
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU'
    A,B,C,ex=mundo();CJ=list(zip('ABC',(A,B,C))) if estadio is None else [('D',estadio),('C',C)];obs={};tam={'A':2048,'B':2048,'C':1024,'D':1024}
    mats=[]
    for m in MATS:
        M=bpy.data.materials.new(m);M.use_nodes=True;nt=M.node_tree;N=nt.nodes;N.clear();o=N.new('ShaderNodeOutputMaterial');p=N.new('ShaderNodeBsdfPrincipled');nt.links.new(p.outputs[0],o.inputs[0])
        c=N.new('ShaderNodeVertexColor');c.layer_name='c';e=N.new('ShaderNodeVertexColor');e.layer_name='e'
        t=N.new('ShaderNodeTexImage');uv=N.new('ShaderNodeUVMap');uv.uv_map='uv';nt.links.new(uv.outputs[0],t.inputs[0])
        f={'coche':'liso','cristal':'liso'}.get(m,m);t.image=bpy.data.images.load(f'/tmp/p3d/tx/{f}.webp')
        mu=N.new('ShaderNodeMix');mu.data_type='RGBA';mu.blend_type='MULTIPLY';mu.inputs[0].default_value=1;nt.links.new(t.outputs[0],mu.inputs[6]);nt.links.new(c.outputs[0],mu.inputs[7]);nt.links.new(mu.outputs[2],p.inputs['Base Color'])
        ec=e.outputs[0]
        if m in('ventanas','bajos','rotulos'):
            t2=N.new('ShaderNodeTexImage');t2.image=bpy.data.images.load(f"/tmp/p3d/tx/{m+'_e' if m!='rotulos' else m}.webp");nt.links.new(uv.outputs[0],t2.inputs[0]);m2=N.new('ShaderNodeMix');m2.data_type='RGBA';m2.blend_type='MULTIPLY';m2.inputs[0].default_value=1;nt.links.new(t2.outputs[0],m2.inputs[6]);nt.links.new(e.outputs[0],m2.inputs[7]);ec=m2.outputs[2]
        nt.links.new(ec,p.inputs['Emission Color']);p.inputs['Emission Strength'].default_value=1
        p.inputs['Roughness'].default_value={'coche':.25,'cristal':.05,'asfalto':.28,'acera':.33}.get(m,.8)
        im=N.new('ShaderNodeTexImage');im.name='LM';mats.append(M)
    for n,g in CJ:
        d,pos=empaqueta(g,tam[n]);S=tam[n];nq=len(g.q);V=np.concatenate([q[1] for q in g.q]).astype(np.float32)
        me=bpy.data.meshes.new(n);me.vertices.add(nq*4);b=V.copy();b[:,1]=-V[:,2];b[:,2]=V[:,1];me.vertices.foreach_set('co',b.ravel())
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
    W=bpy.data.worlds.new('w');sc.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(.020,.026,.05,1);W.node_tree.nodes['Background'].inputs[1].default_value=1.
    if estadio is not None: W.node_tree.nodes['Background'].inputs[1].default_value=1.5
    def luz(p,pot,c,r=.12,spot=None):
        l=bpy.data.lights.new('l','SPOT' if spot else 'POINT');l.energy=pot;l.color=c;l.shadow_soft_size=r;o=bpy.data.objects.new('l',l);o.location=(p[0],-p[2],p[1])
        if spot: l.spot_size=math.radians(spot);l.spot_blend=.6
        sc.collection.objects.link(o)
    if estadio is not None: return sc,obs,luz
    for f in ex['farolas']: luz(f[:3],f[3]*3.2,f[4:],.15,158)
    for i in range(9): luz((-12.5+i*3.1,6.0,-128.6),260,(1,.88,.72),.2)
    for x in(-9,-3,3,9): luz((x,3.3,-134.6),45,(.95,1,1),.2)
    for l in LAM: luz(l[:3],l[3]*2.2,l[4],.12)
    # copas de naranjo como ocultadores
    for x,y,z,s in ex['arboles']:
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1.15*s,location=(x,-z,3.1*s));o=bpy.context.object;M=bpy.data.materials.get('hoja') or bpy.data.materials.new('hoja');M.use_nodes=True;M.node_tree.nodes['Principled BSDF'].inputs[0].default_value=(.03,.07,.02,1);o.data.materials.append(M)
    return sc,obs,ex
def cam(sc,p,t,f=70):
    from mathutils import Vector
    c=bpy.data.cameras.new('c');c.angle=math.radians(f);o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);a=Vector((p[0],-p[2],p[1]));b=Vector((t[0],-t[2],t[1]));o.location=a;o.rotation_euler=(b-a).to_track_quat('-Z','Y').to_euler();sc.camera=o
if __name__=='__main__':
    sc,obs,ex=monta();sc.cycles.samples=40;sc.cycles.use_denoising=True;sc.render.resolution_x=420;sc.render.resolution_y=620;sc.view_settings.view_transform='AgX';sc.view_settings.exposure=1.0
    for i,(p,t,f) in enumerate([((1,1.7,10),(0,3.4,-40),75),((.5,1.7,-26),(9,1.9,-42),75),((0,1.7,-62),(0,8,-132),75),((0,1.7,-100),(0,9,-132),85),((3,1.7,-138),(3,1.6,-160),75),((3,3.5,-163),(3,6,-175),75)]):
        cam(sc,p,t,f);sc.render.filepath=f'/tmp/p3d/v{i}.png';bpy.ops.render.render(write_still=True)
