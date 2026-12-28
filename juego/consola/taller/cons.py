import bpy,bmesh,math,sys,json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as wv
MODO,CALC,ESC=sys.argv[1],int(sys.argv[2]),float(sys.argv[3])
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
sc.render.engine='CYCLES';sc.cycles.samples=CALC;sc.cycles.use_denoising=True;sc.cycles.max_bounces=6;sc.render.film_transparent=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast'
sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
def mat(n,c,r=.42,coat=.0,met=0,bump=.0,emi=None):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=met;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.12
    if emi: b.inputs['Emission Color'].default_value=(*emi,1);b.inputs['Emission Strength'].default_value=1
    if bump:
        N=m.node_tree.nodes;L=m.node_tree.links;t=N.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=140;t.inputs['Detail'].default_value=3;co=N.new('ShaderNodeTexCoord');L.new(co.outputs['Object'],t.inputs['Vector']);u=N.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=.004;L.new(t.outputs['Fac'],u.inputs['Height']);L.new(u.outputs['Normal'],b.inputs['Normal'])
    return m
def lin(h): h=h.lstrip('#');return tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 if int(h[i:i+2],16)>10 else int(h[i:i+2],16)/255/12.92 for i in(0,2,4))
def placa(pts,z0,z1,m,bev=.03,seg=5,eje='z',nom='p'):
    """polígono extruido; eje z (planta) o y (alzado)"""
    bm=bmesh.new();P=(lambda x,y,z:(x,y,z)) if eje=='z' else (lambda x,y,z:(x,z,y))
    a=[bm.verts.new(P(x,y,z0)) for x,y in pts];b=[bm.verts.new(P(x,y,z1)) for x,y in pts];n=len(pts);bm.faces.new(a[::-1]);bm.faces.new(b)
    for i in range(n): bm.faces.new((a[i],a[(i+1)%n],b[(i+1)%n],b[i]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces);me=bpy.data.meshes.new(nom);bm.to_mesh(me);o=bpy.data.objects.new(nom,me);sc.collection.objects.link(o);o.data.materials.append(m)
    for f in me.polygons: f.use_smooth=True
    if bev:
        d=o.modifiers.new('b','BEVEL');d.width=bev;d.segments=seg;d.limit_method='ANGLE';d.angle_limit=math.radians(40);d.harden_normals=True
    return o
def rr(w,h,r,n=10,cx=0,cy=0):
    o=[]
    for sx,sy,a in((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for i in range(n+1): t=math.radians(a+90*i/n);o.append((cx+sx*(w/2-r)+r*math.cos(t),cy+sy*(h/2-r)+r*math.sin(t)))
    return o
def corta(o,c):
    m=o.modifiers.new('c','BOOLEAN');m.object=c;m.operation='DIFFERENCE';m.solver='EXACT';m.material_mode='TRANSFER';o.modifiers.move(len(o.modifiers)-1,0);c.hide_render=True
def luz(loc,look,sz,p,c=(1,1,1),sy=None):
    l=bpy.data.lights.new('l','AREA');l.energy=p;l.size=sz;l.color=c
    if sy: l.shape='RECTANGLE';l.size_y=sy
    o=bpy.data.objects.new('l',l);o.location=loc;o.rotation_euler=(Vector(look)-Vector(loc)).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.05,.045,.05,1);w.node_tree.nodes['Background'].inputs[1].default_value=.6
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(cam);sc.camera=cam
def texto(t,h,m,loc,rot,ex=.01):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.font=bpy.data.fonts.load('/tmp/cyc/fed.ttf');c.size=h;c.extrude=ex;c.bevel_depth=.002;c.align_x='CENTER';c.align_y='CENTER';o=bpy.data.objects.new('t',c);o.location=loc;o.rotation_euler=rot;o.data.materials.append(m);sc.collection.objects.link(o);return o
CRE=mat('crema',lin('#e9e2d3'),.38,.25,bump=.25);NEG=mat('negro',lin('#17110f'),.34,.3,bump=.2);HUE=mat('hueco',(.004,.003,.003),.6);ROJ=mat('rojo',lin('#c4101c'),.3,.6);GRI=mat('gris',lin('#b8ad99'),.5)
if MODO=='consola':
    W,D=3.5,1.95
    base=placa(rr(W-.10,D-.10,.30),0,.17,NEG,.035)
    alma=placa(rr(W-.13,D-.13,.29),.15,.235,HUE,0)
    casco=placa(rr(W,D,.34),.225,.84,CRE,.075,7)
    # hueco de la ranura, con labio
    corta(casco,placa(rr(2.32,.52,.10,cy=.18),.45,1.2,HUE,0,nom='k'))
    labio=placa(rr(2.36,.56,.11,cy=.18),.80,.862,NEG,.018);corta(labio,placa(rr(2.14,.36,.05,cy=.18),.3,1.2,HUE,0,nom='k2'))
    fondo=placa(rr(2.4,.6,.1,cy=.18),.42,.46,HUE,0)
    # tecla a la derecha y marca a la izquierda, en el frente
    yF=-D/2
    corta(casco,placa(rr(1.10,.40,.20,cx=1.00,cy=.545),yF-.2,yF+.05,HUE,0,'y',nom='y') if False else placa(rr(1.14,.42,.21,cx=.98,cy=.545),yF-.2,yF+.06,HUE,0,eje='y',nom='k3'))
    placa(rr(1.08,.36,.18,cx=.98,cy=.545),yF-.035,yF+.1,ROJ,.035,6,eje='y')
    texto('CyC',.40,NEG,(-1.18,yF-.001,.56),(math.pi/2,0,0),.004)
    # rejilla de aire en la tapa, detrás
    for i in range(9): corta(casco,placa(rr(.035,.22,.017,cx=-.36+i*.09,cy=.74),.7,1.2,HUE,0,nom='r')) if i<9 else None
    EL=24;dist=14;cam.data.lens=110;t=Vector((0,0,.42));cam.location=t+Vector((0,-math.cos(math.radians(EL))*dist,math.sin(math.radians(EL))*dist));cam.rotation_euler=(t-cam.location).to_track_quat('-Z','Y').to_euler()
    sc.render.resolution_x=int(1200*ESC);sc.render.resolution_y=int(600*ESC)
    luz((-2.5,-3.5,5),(0,0,.5),3,230,(1,.95,.88));luz((3.8,-1,3),(0,0,.4),2,95,(1,.45,.38));luz((0,4,3.2),(0,0,.6),4,190,(1,.93,.85),.8);luz((0,-6,1.1),(0,0,.5),5,60,(1,.96,.92),1.2)
    bpy.context.view_layer.update()
    q=lambda x,y,z:[round(v,4) for v in (lambda c:(c.x,1-c.y))(wv(sc,cam,Vector((x,y,z))))]
    json.dump(dict(ranura_d=q(0,-.08+.0,.862),ranura_t=q(0,.36,.862),ran_i=q(-1.07,-.0,.862),ran_r=q(1.07,0,.862),linea_i=q(-W/2+.06,yF+.36,.2),linea_r=q(W/2-.06,yF+.36,.2),linea=q(0,yF+.05,.2),tec_a=q(.44,yF,.725),tec_b=q(1.52,yF,.365),izq=q(-W/2,0,.5),der=q(W/2,0,.5),suelo=q(0,yF,0),techo=q(0,D/2,.84)),open('consola.json','w'))
    O=rr(W-.02,D-.02,.33,16);fr=[p for p in O if p[1]<-.12];fr.sort(key=lambda p:p[0]);json.dump([q(x,y,.205) for x,y in fr],open('linea.json','w'))
    sc.render.filepath='/tmp/cyc/consola.png'
else:
    # cartucho: 2.2 de ancho, 2.7 de alto; la cresta es la del escudo
    col=dict(rojo='#b5121d',crema='#ddd5c4',negro='#2b2421',oro='#c1902f',granate='#8c1220')[MODO.split('-')[1]]
    M=mat('c',lin(col),.36,.25,bump=.25);O=mat('o',tuple(v*.45 for v in lin(col)),.45)
    if MODO.endswith('negro'): O=mat('o',lin('#6e645b'),.5)
    if MODO.endswith('granate'): O=mat('o',lin('#4a070e'),.45)
    k=1.1/97.37;bz=lambda p,t:tuple((1-t)**3*p[0][i]+3*(1-t)**2*t*p[1][i]+3*(1-t)*t*t*p[2][i]+t**3*p[3][i] for i in(0,1))
    c=[(0,1.44),(17.74,19.79),(60.09,31.93),(97.37,-1.06)];A=[bz(c,i/28) for i in range(29)]
    cr=[(x*k,1.40-y*k*.62) for x,y in A]
    pts=cr[::-1]+[(-x,y) for x,y in cr[1:]]+[(-1.1,-1.02),(-1.07,-1.08),(-1.0,-1.10),(-1.0,-1.32),(1.0,-1.32),(1.0,-1.10),(1.07,-1.08),(1.1,-1.02)]
    cu=placa(pts,-.17,.17,M,.075,8,eje='y')
    corta(cu,placa(rr(1.94,1.98,.07,cy=-.035),-.4,-.135,O,0,eje='y',nom='k'))
    for s in(-1,1):
        for i in range(3): corta(cu,placa(rr(.05,.155,.024,cx=s*(.62+i*.10),cy=1.085),-.4,-.13,O,0,eje='y',nom='g'))
    texto('CyC',.21,O,(0,-.171,1.10),(math.pi/2,0,0),.003)
    cam.data.type='ORTHO';cam.data.ortho_scale=2.8;cam.location=(0,-10,.04);cam.rotation_euler=(math.pi/2,0,0)
    sc.render.resolution_x=int(660*ESC);sc.render.resolution_y=int(792*ESC)
    cam.data.ortho_scale=2.8
    luz((-2.4,-2.4,4.2),(0,0,.6),1.6,190,(1,.96,.9));luz((3.6,-1.4,.4),(.4,0,0),1.4,90,(1,.7,.6));luz((0,-1.4,4),(0,0,1.2),3,120,(1,.95,.9),.4);luz((0,-7,0),(0,0,0),6,34,(1,.97,.94))
    bpy.context.view_layer.update();q=lambda x,z:[round(v,4) for v in (lambda c:(c.x,1-c.y))(wv(sc,cam,Vector((x,-.17,z))))]
    json.dump(dict(eti_a=q(-.97,.955),eti_b=q(.97,-1.025),izq=q(-1.1,0),der=q(1.1,0),pie=q(0,-1.32),alto=q(0,1.40)),open('cart.json','w'))
    sc.render.filepath=f'/tmp/cyc/{MODO}.png'
bpy.ops.render.render(write_still=True)
