# hace los ramilletes de hojas (con hojas fotografiadas) que luego forman las copas
import bpy,numpy as np,math,random,sys
from mathutils import Vector,Matrix,Euler
S='/tmp/n4/src/'
random.seed(5)
def img(p,cs='sRGB'): i=bpy.data.images.load(p);i.colorspace_settings.name=cs;return i
def mat(n,col,alf=None,tinte=(1,1,1),negro=False):
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;N=nt.nodes;N.clear();o=N.new('ShaderNodeOutputMaterial');d=N.new('ShaderNodeBsdfDiffuse');t=N.new('ShaderNodeTexImage');t.image=img(col)
    tr=N.new('ShaderNodeBsdfTransparent');mx=N.new('ShaderNodeMixShader')
    vc=N.new('ShaderNodeVertexColor');vc.layer_name='c';mu=N.new('ShaderNodeMix');mu.data_type='RGBA';mu.blend_type='MULTIPLY';mu.inputs[0].default_value=1;nt.links.new(t.outputs[0],mu.inputs[6]);nt.links.new(vc.outputs[0],mu.inputs[7]);nt.links.new(mu.outputs[2],d.inputs[0])
    if alf: a=N.new('ShaderNodeTexImage');a.image=img(alf,'Non-Color');s=a.outputs[0]
    elif negro: # el fondo es negro: la silueta sale del brillo
        b=N.new('ShaderNodeSeparateColor');b.mode='HSV';nt.links.new(t.outputs[0],b.inputs[0]);s=b.outputs[2]
    else: s=None
    if s is not None:
        g=N.new('ShaderNodeMath');g.operation='GREATER_THAN';g.inputs[1].default_value=.5 if alf else .035;nt.links.new(s,g.inputs[0]);nt.links.new(g.outputs[0],mx.inputs[0]);nt.links.new(tr.outputs[0],mx.inputs[1]);nt.links.new(d.outputs[0],mx.inputs[2]);nt.links.new(mx.outputs[0],o.inputs[0])
    else: nt.links.new(d.outputs[0],o.inputs[0])
    return m
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=64;sc.cycles.use_denoising=False;sc.render.film_transparent=True;sc.view_settings.view_transform='Standard';sc.cycles.transparent_max_bounces=32
W=bpy.data.worlds.new('w');sc.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1);W.node_tree.nodes['Background'].inputs[1].default_value=1.0
B=[]
class M:
    def __init__(s,m): s.m=m;s.v=[];s.u=[];s.c=[]
    def hoja(s,p,R,l,uv,c,curva=.25):   # lámina curvada de 3 tramos; uv=(x0,y0 base, x1,y1 punta) en caja
        x0,x1,y0,y1=uv;an=l*(x1-x0)/(y1-y0)
        for k in range(3):
            a,b=k/3,(k+1)/3;f=lambda t,q:(p+R@Vector(((q-.5)*an,t*l,-curva*l*t*t+.10*l*abs(q-.5)*2)))
            for q0,q1 in((0,.5),(.5,1)):
                s.v+=[f(a,q0),f(a,q1),f(b,q1),f(b,q0)];s.u+=[(x0+(x1-x0)*q0,y0+(y1-y0)*a),(x0+(x1-x0)*q1,y0+(y1-y0)*a),(x0+(x1-x0)*q1,y0+(y1-y0)*b),(x0+(x1-x0)*q0,y0+(y1-y0)*b)];s.c+=[c]*4
    def pon(s):
        me=bpy.data.meshes.new('h');n=len(s.v)//4;me.from_pydata(s.v,[],[(i*4,i*4+1,i*4+2,i*4+3) for i in range(n)]);u=me.uv_layers.new();u.data.foreach_set('uv',np.array(s.u,'f4').ravel());a=me.color_attributes.new('c','FLOAT_COLOR','CORNER');a.data.foreach_set('color',np.concatenate([np.array(s.c,'f4'),np.ones((len(s.c),1),'f4')],1).ravel());me.materials.append(s.m);o=bpy.data.objects.new('h',me);sc.collection.objects.link(o)
def tallo(P,r,c=(.09,.07,.045)):
    cu=bpy.data.curves.new('t','CURVE');cu.dimensions='3D';cu.bevel_depth=r;sp=cu.splines.new('POLY');sp.points.add(len(P)-1)
    for q,p in zip(sp.points,P): q.co=(*p,1)
    m=bpy.data.materials.get('tallo')
    if not m: m=bpy.data.materials.new('tallo');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs[0].default_value=(*c,1);m.node_tree.nodes['Principled BSDF'].inputs[2].default_value=1
    cu.materials.append(m);o=bpy.data.objects.new('t',cu);sc.collection.objects.link(o)
def rot(az,inc,gi): return (Euler((0,0,az)).to_matrix()@Euler((inc,0,0)).to_matrix()@Euler((0,gi,0)).to_matrix())
L10=S+'LeafSet010/LeafSet010_1K-JPG_';L21=S+'LeafSet021/LeafSet021_1K-JPG_';L22=S+'LeafSet022/LeafSet022_1K-JPG_';J=S+'jacaranda_tree/textures/jacaranda_tree_leaves_diff_1k.jpg'
mpl=mat('pl',L10+'Color.jpg',L10+'Opacity.jpg');mam=mat('am',L21+'Color.jpg',L21+'Opacity.jpg');mna=mat('na',L22+'Color.jpg',L22+'Opacity.jpg');mja=mat('ja',J,None,negro=True)
# cajas de cada hoja: x0,x1,y0(pecíolo),y1(punta), con v hacia arriba
PL=[(.06,.48,.545,.98),(.55,.92,.55,.98),(.08,.46,.02,.49),(.58,.90,.02,.50)];AM=[(.02,.17,.50,.98),(.27,.41,.50,.98),(.51,.67,.52,.98),(.76,.96,.52,.98),(.02,.17,.02,.48),(.22,.40,.02,.48),(.50,.66,.02,.48),(.74,.93,.02,.48)]
NA=[(.08,.30,.54,.98),(.40,.60,.54,.98),(.72,.93,.54,.98),(.08,.30,.03,.49),(.40,.60,.04,.49),(.72,.93,.04,.49)]
def rama(o,esp,var):
    ES={'pl':.80,'ja':.66,'na':.80}[esp]
    ox,oy=o;R=random.random;g={}
    def G(m): return g.setdefault(m.name,M(m))
    n={'pl':8,'ja':6,'na':10}[esp];ejes=[]
    for k in range(n):
        az=k/n*6.283+R()*.8;l=(.36+.12*R())*(1 if k%2 else .72);P=[Vector((ox,oy,0))]
        for i in range(5): t=(i+1)/5;P.append(Vector((ox+math.cos(az+t*.35*(R()-.5))*l*t,oy+math.sin(az+t*.35*(R()-.5))*l*t,.05*t+.05*(R()-.5))))
        tallo([Vector((ox+(q[0]-ox)*ES,oy+(q[1]-oy)*ES,q[2])) for q in P],.0035 if esp!='na' else .004);ejes.append((az,P))
    for az,P in ejes:
        if esp=='pl':
            for i in range(1,6):
                for s in(-1,1):
                    if R()<.12: continue
                    am=R()<(.07,.20,.04,.11)[var];b=random.choice(AM if am else PL);l=(.17 if am else .165)*(.75+.5*R());br=.55+.5*R()
                    c=(br*1.05,br*.78,br*.40) if am else (br*.62,br*.60,br*.55);G(mam if am else mpl).hoja(P[i]+Vector((0,0,.02*R())),rot(az-1.5708+s*(.5+.9*R()),-.25+.5*R()-.2,(R()-.5)*1.0),l,b,c)
        elif esp=='na':
            for i in range(1,6):
                for q in range(4):
                    b=random.choice(NA);l=.105*(.8+.5*R());br=.30+.35*R();G(mna).hoja(P[i]+Vector((0,0,.05*R())),rot(az-1.5708+(R()-.5)*3.2,-.3+.9*R(),(R()-.5)*1.2),l,b,(br*.62,br*ES,br*.60),.15)
        else:
            for i in(1,2,3,4,5):
                for s in(-1,1):
                    if R()<.25: continue
                    v=R();l=.25*(.75+.5*R());br=.65+.5*R();an=az-1.5708+s*(.35+.7*R())
                    # fronda grande de la lámina: va tumbada; se gira la caja
                    G(mja).v+=[];p=P[i];R3=rot(an,-.25+.5*R()-.15,(R()-.5)*.9)
                    x0,x1,y0,y1=(.17,.98,.52,.98) if v<.6 else(.98,.24,.03,.42)
                    for k in range(3):
                        a,b_=k/3,(k+1)/3;an_=l*.55;f=lambda t,q:p+R3@Vector(((q-.5)*an_,t*l,-.22*l*t*t));m=G(mja)
                        m.v+=[f(a,0),f(a,1),f(b_,1),f(b_,0)];m.u+=[(x0+(x1-x0)*a,y0),(x0+(x1-x0)*a,y1),(x0+(x1-x0)*b_,y1),(x0+(x1-x0)*b_,y0)];m.c+=[(br*.95,br*.95,br*.72)]*4
    for m in g.values():
        m.v=[Vector((ox+(q[0]-ox)*ES,oy+(q[1]-oy)*ES,q[2])) for q in m.v];m.pon()
    if esp=='na' and var in(0,2,3):
        for k in range((3,0,2,4)[var]):
            a=R()*6.28;r=.08+.20*R();bpy.ops.mesh.primitive_uv_sphere_add(radius=.040,location=(ox+math.cos(a)*r,oy+math.sin(a)*r,.09));q=bpy.context.object;m=bpy.data.materials.get('nj') or bpy.data.materials.new('nj');m.use_nodes=True;m.node_tree.nodes['Principled BSDF'].inputs[0].default_value=(.75,.20,.012,1);q.data.materials.append(m);bpy.ops.object.shade_smooth()
for f,e in enumerate(('pl','ja','na')):
    for v in range(4): rama((v+.5,2.5-f),e,v)
c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=4;o=bpy.data.objects.new('c',c);o.location=(2,1.5,5);sc.collection.objects.link(o);sc.camera=o;sc.render.resolution_x=2048;sc.render.resolution_y=1536;sc.render.image_settings.color_mode='RGBA';sc.render.filepath='/tmp/p5/hojas.png';bpy.ops.render.render(write_still=True)
