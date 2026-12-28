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
import re
bz=lambda p,t:tuple((1-t)**3*p[0][i]+3*(1-t)**2*t*p[1][i]+3*(1-t)*t*t*p[2][i]+t**3*p[3][i] for i in(0,1))
def lados(d):
    out=[];cur=[];
    for cmd,nums in re.findall(r'([MLCQZ])([^MLCQZ]*)',d):
        v=[float(q) for q in re.findall(r'-?\d*\.?\d+',nums)]
        if cmd=='M': cur=[(v[0],v[1])];out.append(cur);v=v[2:];cmd='L'
        if cmd=='L':
            for i in range(0,len(v),2): cur.append((v[i],v[i+1]))
        if cmd=='C':
            for i in range(0,len(v),6):
                p=[cur[-1],(v[i],v[i+1]),(v[i+2],v[i+3]),(v[i+4],v[i+5])];cur+= [bz(p,t/14) for t in range(1,15)]
        if cmd=='Q':
            for i in range(0,len(v),4):
                p0=cur[-1];cur+=[tuple((1-t/8)**2*p0[j]+2*(1-t/8)*t/8*v[i+j]+(t/8)**2*v[i+2+j] for j in(0,1)) for t in range(1,9)]
    return out

if MODO=='consola':
    import re
    W,D=3.5,2.0;yF=-D/2;E=json.load(open('/tmp/cyc/escudo.json'))
    CRE=mat('crema',lin('#ece5d8'),.36,.3,bump=.2);ASI=mat('asiento',lin('#b3101b'),.42,.15);ESM=mat('esmalte',lin('#d0101a'),.25,.7,emi=(.10,.002,.004));MAR=mat('marfil',lin('#f6efe2'),.35,.3,emi=(.30,.27,.23));PIA=mat('piano',lin('#0c0908'),.12,1.)
    def corta2(o,c,op='DIFFERENCE'): corta(o,c);o.modifiers[0].operation=op
    k=(W/2)/97.37;bz=lambda p,t:tuple((1-t)**3*p[0][i]+3*(1-t)**2*t*p[1][i]+3*(1-t)*t*t*p[2][i]+t**3*p[3][i] for i in(0,1))
    c=[(0,1.44),(17.74,19.79),(60.09,31.93),(97.37,-1.06)];A=[bz(c,i/30) for i in range(31)];ZT=1.06
    cr=[(x*k,ZT-(y-1.44)*.0050) for x,y in A]
    MA2=mat('marfil2',lin('#f6efe2'),.35,.3,emi=(.30,.27,.23))
    base=placa(rr(W-.12,D-.12,.30),0,.16,NEG,.035);alma=placa(rr(W-.15,D-.15,.29),.14,.26,HUE,0);TIR=mat('tira',lin('#3d0a08'),.3,.4);tira=placa(rr(W-.035,D-.035,.325,14),.168,.212,TIR,.008,3)
    casco=placa(cr[::-1]+[(-x,y) for x,y in cr[1:]]+[(-W/2,.222),(W/2,.222)],-2,2,CRE,.042,6,eje='y')
    corta2(casco,placa(rr(W,D,.34,14),-.2,1.6,CRE,0,nom='pl'),'INTERSECT')
    # la grada: tres escalones que bajan a la ranura
    CY=.17;corta(casco,placa(rr(2.84,.98,.20,cy=CY),.6,1.8,NEG,0,nom='g0'))
    gr=placa(rr(2.80,.94,.185,cy=CY),.60,1.115,ASI,.02,4)
    for (w,d,r),z in(((2.64,.79,.14),1.045),((2.49,.65,.10),.975),((2.34,.51,.07),.905)): corta(gr,placa(rr(w,d,r,cy=CY),z,1.8,ASI,0,nom='e'))
    corta(gr,placa(rr(2.14,.33,.04,cy=CY),.4,1.8,HUE,0,nom='ra'));placa(rr(2.3,.5,.05,cy=CY),.56,.61,HUE,0)
    # tecla y altavoz
    cz=.60
    corta(casco,placa(rr(1.06,.44,.22,cx=1.04,cy=cz),yF-.2,yF+.06,HUE,0,eje='y',nom='k3'));placa(rr(1.0,.38,.19,cx=1.04,cy=cz),yF-.04,yF+.1,ROJ,.035,6,eje='y')
    for f in range(4):
        for q in range(8):
            x=-1.04+(q-3.5)*.092+(f%2)*.046-.023;corta(casco,placa([(x+.022*math.cos(t*math.pi/6),cz+(f-1.5)*.08+.022*math.sin(t*math.pi/6)) for t in range(12)],yF-.2,yF+.05,HUE,0,eje='y',nom='h'))
    # el escudo, en relieve
    def lados(d):
        out=[];cur=[];
        for cmd,nums in re.findall(r'([MLCQZ])([^MLCQZ]*)',d):
            v=[float(q) for q in re.findall(r'-?\d*\.?\d+',nums)]
            if cmd=='M': cur=[(v[0],v[1])];out.append(cur);v=v[2:];cmd='L'
            if cmd=='L':
                for i in range(0,len(v),2): cur.append((v[i],v[i+1]))
            if cmd=='C':
                for i in range(0,len(v),6):
                    p=[cur[-1],(v[i],v[i+1]),(v[i+2],v[i+3]),(v[i+4],v[i+5])];cur+= [bz(p,t/14) for t in range(1,15)]
            if cmd=='Q':
                for i in range(0,len(v),4):
                    p0=cur[-1];cur+=[tuple((1-t/8)**2*p0[j]+2*(1-t/8)*t/8*v[i+j]+(t/8)**2*v[i+2+j] for j in(0,1)) for t in range(1,9)]
        return out
    ES=.00290;Z0=.936
    P=lambda x,y:(x*ES,Z0-y*ES)
    def pieza(d,m,y,e,bev=.004):
        c=bpy.data.curves.new('p','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=e;c.bevel_depth=bev;c.bevel_resolution=2
        for l in lados(d):
            q=[P(*p) for p in l]
            if (q[0][0]-q[-1][0])**2+(q[0][1]-q[-1][1])**2<1e-8: q=q[:-1]
            sp=c.splines.new('POLY');sp.points.add(len(q)-1);sp.use_cyclic_u=True
            for i,(x,z) in enumerate(q): sp.points[i].co=(x,z,0,1)
        o=bpy.data.objects.new('p',c);o.rotation_euler=(math.pi/2,0,0);o.location=(0,y,0);c.materials.append(m);sc.collection.objects.link(o)
    der=lados(E['der'])[0];cont=[p for p in der]+[(-x,y) for x,y in der[::-1][1:-1]]
    gord=lambda f,g:[P(x*f,118+(y-118)*g) for x,y in cont]
    corta(casco,placa(gord(1.10,1.075),yF-.2,yF+.02,HUE,0,eje='y',nom='es'));placa(gord(1.075,1.058),yF-.010,yF+.2,PIA,.006,3,eje='y')
    d='M'+' '.join(f'{x:.2f} {y:.2f}' for x,y in cont)+'Z';d2='M'+' '.join(f'{x*.968:.2f} {118+(y-118)*.970:.2f}' for x,y in cont)+'Z'
    pieza(d+d2,MA2,yF-.012,.004,.001);pieza(E['Y'],ESM,yF-.012,.003,.001)
    for n in('CAS','TA','CO','RA','JE'): pieza(E[n],MAR,yF-.013,.006,.001)
    EL=25;dist=14;cam.data.lens=110;t=Vector((0,0,.52));cam.location=t+Vector((0,-math.cos(math.radians(EL))*dist,math.sin(math.radians(EL))*dist));cam.rotation_euler=(t-cam.location).to_track_quat('-Z','Y').to_euler()
    sc.render.resolution_x=int(1200*ESC);sc.render.resolution_y=int(680*ESC)
    luz((-2.5,-3.5,5),(0,0,.5),3,215,(1,.95,.88));luz((3.8,-1,3),(0,0,.4),2,90,(1,.45,.38));luz((0,4,3.2),(0,0,.6),4,190,(1,.93,.85),.8);luz((0,-6,1.3),(0,0,.5),5,75,(1,.96,.92),1.2)
    bpy.context.view_layer.update()
    q=lambda x,y,z:[round(v,5) for v in (lambda c:(c.x,1-c.y))(wv(sc,cam,Vector((x,y,z))))]
    json.dump(dict(boca=q(0,CY-.395,1.112),ran_i=q(-1.07,CY-.16,.905),ran_r=q(1.07,CY-.16,.905),tec_a=q(.54,yF,cz+.19),tec_b=q(1.54,yF,cz-.19),linea=q(0,yF+.06,.185),esc=q(0,yF-.05,.5)),open('consola.json','w'))
    O=rr(W-.03,D-.03,.33,16);fr=[p for p in O if p[1]<-.12];fr.sort(key=lambda p:p[0]);zl=.185;yy=(Z0-zl)/ES
    iz=[q(x,y,zl) for x,y in fr]
    G=gord(1.04,1.032);n=len(der);json.dump(dict(base=iz,ed=[q(x,yF,z) for x,z in G[:n]],ei=[q(-x,yF,z) for x,z in G[:n]]),open('linea.json','w'))
    sc.render.filepath='/tmp/cyc/consola.png'
    if len(sys.argv)>4:   # solo la luz: tira de la base o contorno del escudo, con su reflejo real sobre la carcasa
        for o in sc.objects:
            if o.type=='LIGHT': o.hide_render=True
        sc.world.node_tree.nodes['Background'].inputs[1].default_value=0
        for m in bpy.data.materials:
            n=m.node_tree and m.node_tree.nodes.get('Principled BSDF')
            if n: n.inputs['Emission Strength'].default_value=0
        n=(TIR if sys.argv[4]=='base' else MA2).node_tree.nodes['Principled BSDF'];n.inputs['Emission Color'].default_value=(1,.035,.018,1);n.inputs['Emission Strength'].default_value=3.4 if sys.argv[4]=='base' else 3.0
        sc.render.filepath='/tmp/cyc/luz-'+sys.argv[4]+'.png'
else:
    # cartucho: 2.2 de ancho, 2.7 de alto; la cresta es la del escudo
    col=dict(rojo='#b5121d',crema='#ddd5c4',negro='#3a322e',oro='#c1902f',granate='#8c1220')[MODO.split('-')[1]]
    M=mat('c',lin(col),.36,.25,bump=.25);O=mat('o',tuple(v*.22 for v in lin(col)),.45)
    if MODO.endswith('negro'): O=mat('o',lin('#9a8d80'),.5)
    if MODO.endswith('granate'): O=mat('o',lin('#2c0307'),.45)
    k=1.1/97.37;bz=lambda p,t:tuple((1-t)**3*p[0][i]+3*(1-t)**2*t*p[1][i]+3*(1-t)*t*t*p[2][i]+t**3*p[3][i] for i in(0,1))
    c=[(0,1.44),(17.74,19.79),(60.09,31.93),(97.37,-1.06)];A=[bz(c,i/28) for i in range(29)]
    cr=[(x*k,1.56-y*k*.62) for x,y in A]
    pts=cr[::-1]+[(-x,y) for x,y in cr[1:]]+[(-1.1,-1.02),(-1.07,-1.08),(-1.0,-1.10),(-1.0,-1.32),(1.0,-1.32),(1.0,-1.10),(1.07,-1.08),(1.1,-1.02)]
    cu=placa(pts,-.17,.17,M,.075,8,eje='y')
    corta(cu,placa(rr(1.94,1.98,.07,cy=-.035),-.4,-.135,O,0,eje='y',nom='k'))
    for s in(-1,1):
        for i in range(3): corta(cu,placa(rr(.05,.155,.024,cx=s*(.62+i*.10),cy=1.15),-.4,-.13,O,0,eje='y',nom='g'))
    E=json.load(open('/tmp/cyc/escudo.json'));ES=.00194;Z0=1.455;P=lambda x,y:(x*ES,Z0-y*ES)
    der=lados(E['der'])[0];cont=der+[(-x,y) for x,y in der[::-1][1:-1]]
    corta(cu,placa([P(x*1.05,118+(y-118)*1.04) for x,y in cont],-.4,-.128,M,0,eje='y',nom='se'))
    for d,ex,yo in((E['Y'],.007,-.134),*((E[n],.019,-.152) for n in('CAS','TA','CO','RA','JE'))):
        c=bpy.data.curves.new('p','CURVE');c.dimensions='2D';c.fill_mode='BOTH';c.extrude=ex;c.bevel_depth=.004;c.bevel_resolution=2;c.materials.append(M)
        for l in lados(d):
            q=[P(*p) for p in l]
            if (q[0][0]-q[-1][0])**2+(q[0][1]-q[-1][1])**2<1e-9: q=q[:-1]
            sp=c.splines.new('POLY');sp.points.add(len(q)-1);sp.use_cyclic_u=True
            for i,(x,z) in enumerate(q): sp.points[i].co=(x,z,0,1)
        o=bpy.data.objects.new('p',c);o.rotation_euler=(math.pi/2,0,0);o.location=(0,yo,0);sc.collection.objects.link(o)
    cam.data.type='ORTHO';cam.location=(0,-10,.12);cam.rotation_euler=(math.pi/2,0,0)
    sc.render.resolution_x=int(660*ESC);sc.render.resolution_y=int(845*ESC)
    cam.data.ortho_scale=3.0
    luz((-2.4,-2.4,4.2),(0,0,.6),1.6,190,(1,.96,.9));luz((3.6,-1.4,.4),(.4,0,0),1.4,90,(1,.7,.6));luz((0,-1.4,4),(0,0,1.2),3,120,(1,.95,.9),.4);luz((0,-7,0),(0,0,0),6,34,(1,.97,.94))
    bpy.context.view_layer.update();q=lambda x,z:[round(v,4) for v in (lambda c:(c.x,1-c.y))(wv(sc,cam,Vector((x,-.17,z))))]
    json.dump(dict(eti_a=q(-.97,.955),eti_b=q(.97,-1.025),izq=q(-1.1,0),der=q(1.1,0),pie=q(0,-1.32),alto=q(0,1.56)),open('cart.json','w'))
    sc.render.filepath=f'/tmp/cyc/{MODO}.png'
bpy.ops.render.render(write_still=True)
