# ventanas, puertas de balcón y escaparates: modelados y calculados con Cycles. python3 huecos.py v|b
import bpy,math,random,sys,numpy as np
from mathutils import Vector
S='/tmp/n4/src/';F='/tmp/p4/tx/';modo=sys.argv[1]
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';cy=sc.cycles;cy.use_denoising=True;cy.max_bounces=6;sc.view_settings.view_transform='Raw'
MA={}
def mat(c,e=0,r=.7,t=None,esc=1,met=0,alf=0):
    k=(tuple(c),e,r,t,esc,met,alf)
    if k in MA: return MA[k]
    m=bpy.data.materials.new('m');m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=met
    if e: b.inputs['Emission Color'].default_value=(*c,1);b.inputs['Emission Strength'].default_value=e
    if alf: b.inputs['Transmission Weight'].default_value=alf
    if t:
        i=nt.nodes.new('ShaderNodeTexImage');i.image=bpy.data.images.load(t,check_existing=True);i.projection='BOX';co=nt.nodes.new('ShaderNodeTexCoord');mp=nt.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(esc,)*3;nt.links.new(co.outputs['Object'],mp.inputs[0]);nt.links.new(mp.outputs[0],i.inputs[0]);mu=nt.nodes.new('ShaderNodeMix');mu.data_type='RGBA';mu.blend_type='MULTIPLY';mu.inputs[0].default_value=1;mu.inputs[7].default_value=(*c,1);nt.links.new(i.outputs[0],mu.inputs[6]);nt.links.new(mu.outputs[2],b.inputs['Base Color'])
    MA[k]=m;return m
def obj(v,f,m,s=False):
    me=bpy.data.meshes.new('o');me.from_pydata(v,[],f);me.materials.append(m);o=bpy.data.objects.new('o',me);sc.collection.objects.link(o)
    if s: me.shade_smooth()
    return o
def caja(x0,x1,y0,y1,z0,z1,m): return obj([(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)],[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
def texto(t,x,y,z,s,m,fu='barlow-condensed-latin-700-normal.ttf',ex=.02):
    c=bpy.data.curves.new('t','FONT');c.body=t;c.font=bpy.data.fonts.load(F+fu,check_existing=True);c.size=s;c.align_x='CENTER';c.align_y='CENTER';c.extrude=ex;c.materials.append(m);o=bpy.data.objects.new('t',c);o.location=(x,y,z);o.rotation_euler=(math.pi/2,0,0);sc.collection.objects.link(o);return o
def luz(x,y,z,w,h,p,c=(1,.8,.58),rx=0):
    l=bpy.data.lights.new('l','AREA');l.shape='RECTANGLE';l.size=w;l.size_y=h;l.energy=p;l.color=c;o=bpy.data.objects.new('l',l);o.location=(x,y,z);o.rotation_euler=(rx,0,0);sc.collection.objects.link(o);L_.append(o)
L_=[];R=random.random;U=random.uniform
def cortina(x0,x1,z0,z1,y,c,transl=.0,am=.035,n=60,lam=.16):
    v=[];f=[]
    for i in range(n+1):
        x=x0+(x1-x0)*i/n;o=am*math.sin(x/lam*6.283+math.sin(x*3)*1.3);v+=[(x,y+o,z0),(x,y+o*.55,z1)]
        if i: f.append((i*2-2,i*2,i*2+1,i*2-1))
    m=bpy.data.materials.new('c');m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();o=nt.nodes.new('ShaderNodeOutputMaterial');d=nt.nodes.new('ShaderNodeBsdfDiffuse');t=nt.nodes.new('ShaderNodeBsdfTranslucent');tr=nt.nodes.new('ShaderNodeBsdfTransparent');a=nt.nodes.new('ShaderNodeMixShader');b=nt.nodes.new('ShaderNodeMixShader')
    for q in(d,t): q.inputs[0].default_value=(*c,1)
    a.inputs[0].default_value=.6;b.inputs[0].default_value=transl;nt.links.new(d.outputs[0],a.inputs[1]);nt.links.new(t.outputs[0],a.inputs[2]);nt.links.new(a.outputs[0],b.inputs[1]);nt.links.new(tr.outputs[0],b.inputs[2]);nt.links.new(b.outputs[0],o.inputs[0]);obj(v,f,m,True)
def persiana(x0,x1,z0,z1,y,c,paso=.045):
    m=mat(c,r=.5);n=int((z1-z0)/paso)
    for i in range(n): z=z1-(i+1)*paso;o=caja(x0,x1,y-.012,y,z+.004,z+paso-.002,m);q=o.modifiers.new('b','BEVEL');q.width=.006;q.segments=2
    caja(x0,x1,y-.018,y+.005,z1-n*paso-.03,z1-n*paso,m)
oz_=0
def cuarto(ox,w,h,luzon,puerta):
    pc=random.choice([(.80,.74,.62),(.74,.78,.80),(.82,.80,.76),(.78,.66,.52),(.62,.70,.64)]);W=max(w,3.6);z0=0 if puerta else -.95;H=z0+2.6;x0,x1=ox+w/2-W/2-U(0,.8),ox+w/2+W/2+U(0,.8);p=mat(pc,r=.9);y1=3.8
    caja(x0,x1,y1,y1+.05,z0,H,p);caja(x0-.05,x0,.06,y1,z0,H,p);caja(x1,x1+.05,.06,y1,z0,H,p);caja(x0,x1,.06,y1,H,H+.05,mat((.85,.85,.83),r=.9));caja(x0,x1,.06,y1,z0-.05,z0,mat((.42,.27,.16),r=.5))
    k=random.choice('salon salon cocina dormitorio'.split());c=ox+w/2
    for i in range(random.choice([1,2,3])): a=c+U(-1.2,1.2);b=z0+U(1.35,1.7);s=U(.18,.4);caja(a-s,a+s,y1-.04,y1,b-s*.7,b+s*.7,mat((.06,.04,.03)));caja(a-s+.04,a+s-.04,y1-.05,y1-.03,b-s*.7+.04,b+s*.7-.04,mat(random.choice([(.35,.30,.24),(.24,.30,.34),(.45,.36,.26),(.30,.18,.14)])))
    if k=='salon':
        caja(c-1.3,c+.7,y1-.5,y1-.04,z0,z0+2.05,mat((.25,.14,.08),r=.5))
        for i in range(4):
            for j in range(9): a=c-1.22+j*.2;b=z0+.25+i*.46;q=U(.12,.34);caja(a,a+U(.05,.16),y1-.56,y1-.4,b,b+q,mat(random.choice([(.22,.10,.06),(.34,.26,.18),(.12,.14,.18),(.45,.40,.32),(.28,.07,.06),(.14,.20,.15),(.55,.50,.42)])))
        caja(c-.2,c+1.6,1.6,2.4,z0,z0+.45,mat((.20,.24,.34)));caja(c-.2,c+1.6,2.2,2.45,z0+.45,z0+.85,mat((.20,.24,.34)))
    elif k=='cocina':
        caja(x0,x1,y1-.6,y1,z0,z0+.9,mat((.75,.74,.70)));caja(x0,x1,y1-.35,y1,z0+1.5,z0+2.2,mat((.70,.62,.50)));caja(c-1.7,c-1.05,y1-.7,y1,z0,z0+1.9,mat((.82,.83,.84),r=.3))
        for i in range(6): a=c+U(-.9,1.4);caja(a,a+.12,y1-.4,y1-.28,z0+.9,z0+U(1.05,1.3),mat(random.choice([(.5,.45,.38),(.4,.12,.08),(.2,.25,.2),(.7,.68,.62)])))
    else: caja(c+.2,c+1.8,y1-.7,y1-.05,z0,z0+2.2,mat((.45,.30,.18)));caja(c-1.8,c,1.8,y1-.1,z0,z0+.55,mat((.72,.70,.72)))
    if luzon:
        t=[(1,.70,.42),(1,.80,.58),(1,.58,.28),(.80,.90,1),(.45,.62,1)][(sum(ord(q) for q in k)+int(ox/12)+int(oz_*3))%5];lx=c+U(-.9,.9);luz(lx,2.0,H-.35,.5,.5,40*(.35 if t[2]>.99 and t[0]<.6 else U(.6,1.1)),t);bpy.ops.mesh.primitive_uv_sphere_add(radius=.16,location=(lx,2.2,H-.42));bpy.context.object.data.materials.append(mat(t,5.0));caja(c-.005,c+.005,2.19,2.2,H-.3,H,mat((.1,.1,.1)))
def marco(x0,w,h,al,hojas=2,g=.055,zoc=0):
    m=mat(al,r=.35,met=.0);caja(x0,x0+w,.0,.07,h-g,h,m);caja(x0,x0+w,.0,.07,0,g,m);caja(x0,x0+g,.0,.07,0,h,m);caja(x0+w-g,x0+w,.0,.07,0,h,m)
    for i in range(hojas):
        a=x0+g+(w-2*g)*i/hojas-(.02 if i else 0);b=x0+g+(w-2*g)*(i+1)/hojas+.02;y=.015 if i%2 else .04;k=.045
        caja(a,a+k,y,y+.03,g,h-g,m);caja(b-k,b,y,y+.03,g,h-g,m);caja(a,b,y,y+.03,g,g+k,m);caja(a,b,y,y+.03,h-g-k,h-g,m)
        if zoc: caja(a,b,y,y+.03,g+zoc,g+zoc+.05,m)
        if i==hojas-1: caja(a+.012,a+.03,y-.02,y,h*.46,h*.54,mat((.05,.05,.05)))
ALU=[(.72,.72,.70),(.80,.80,.79),(.10,.075,.055),(.78,.78,.77)]
def ventana(ox,oz,w,h,sem,puerta,luzon):
    global oz_;oz_=oz/9;random.seed(sem);n0=len(sc.collection.objects);al=random.choice(ALU);marco(ox,w,h,al,2 if w<2 else random.choice([2,3]))
    cuarto(ox,w,h,luzon,puerta);t=random.choice(['v','c','vc','n']) if luzon else random.choice(['v','c','vc']);cu=random.choice([(.86,.84,.79),(.80,.74,.62),(.60,.20,.16),(.72,.76,.80)])
    if 'v' in t: cortina(ox+.03,ox+w-.03,.02 if puerta else -.1,h-.06,.16,(.88,.87,.83),.42,.02,90,.09)
    if 'c' in t: q=w*U(.16,.34);cortina(ox,ox+q,.02,h-.04,.24,cu,0,.045);cortina(ox+w-q*U(.6,1),ox+w,.02,h-.04,.24,cu,0,.045)
    b=random.choice([.08,.12,.2,.35,.5,.62]) if luzon else random.choice([.12,.3,.5,.75,.97,.97,1]);pc=random.choice([(.72,.69,.62),(.80,.79,.76),(.42,.30,.20),(.66,.66,.65)]);persiana(ox+.02,ox+w-.02,h-(h-.03)*b,h,-.03,pc)
    for o in list(sc.collection.objects)[n0:]: o.location.z+=oz
def escap(ox,oz,w,h,k):
    random.seed(100+k);n0=len(sc.collection.objects);p=mat((.62,.58,.52),r=.8,t=S+'Plaster002/Plaster002_1K-JPG_Color.jpg',esc=.5);gr=mat((.20,.20,.21),r=.45)
    def local(piso=(.55,.52,.48),par=(.86,.85,.82),pl=30,c=(1,.90,.74)):
        y1=5.5;caja(ox-.5,ox+w+.5,y1,y1+.05,0,3.2,mat(par,r=.9));caja(ox-.05,ox,.05,y1,0,3.2,mat(par,r=.9));caja(ox+w,ox+w+.05,.05,y1,0,3.2,mat(par,r=.9));caja(ox,ox+w,.05,y1,2.85,2.9,mat((.8,.8,.8)));caja(ox,ox+w,.0,y1,-.05,0,mat(piso,r=.35))
        for i in range(3):
            for j in(0,1): x=ox+w*(i+.5)/3;y=1.3+j*2.4;caja(x-.55,x+.55,y-.14,y+.14,2.80,2.849,mat(c,9));luz(x,y,2.78,1.1,.28,pl,c)
        return y1
    def cristalera(al,puerta,zoc=.35):
        m=mat(al,r=.35);H=2.62;caja(ox,ox+w,-.02,.08,H,H+.08,m);xs=[ox,puerta,puerta+.95,ox+w]
        mid=[ox+(puerta-ox)*.5] if puerta-ox>2.4 else [];mid+=[puerta+.95+(ox+w-puerta-.95)*.5] if ox+w-puerta-.95>2.4 else []
        for x in xs+mid: caja(x-.035,x+.035,-.02,.08,0,H,m)
        for a,b in((ox,puerta),(puerta+.95,ox+w)): caja(a,b,-.02,.08,0,zoc,mat((.30,.29,.28),r=.3));caja(a,b,-.03,.09,zoc,zoc+.06,m)
        caja(puerta,puerta+.95,-.01,.06,0,.12,m);caja(puerta,puerta+.95,-.01,.06,2.1,2.16,m);caja(puerta+.80,puerta+.83,-.07,-.03,.9,1.5,m)
    def rotulo(t,cf,ct,fu='barlow-condensed-latin-700-normal.ttf',s=.46,e=2.2): caja(ox+.02,ox+w-.02,-.12,.02,2.78,h-.04,mat(cf,r=.5));L_.append(texto(t,ox+w/2,-.135,2.78+(h-.04-2.78)/2-.0,s,mat(ct,e),fu))
    def estante(x0,x1,y,z0,z1,paso,cols,mm=(.75,.74,.72)):
        caja(x0,x1,y-.02,y,z0,z1,mat(mm))
        for x in(x0,x1): caja(x-.02,x+.02,y-.34,y,z0,z1,mat(mm))
        z=z0+.05
        while z<z1-.15:
            caja(x0,x1,y-.34,y,z-.025,z,mat(mm));x=x0+.03
            while x<x1-.12:
                c=random.choice(cols);wd=U(.06,.16);hh=min(paso-.07,U(.10,.30));q=random.randint(2,5)
                for i in range(q):
                    if x+wd>x1-.02: break
                    if R()>.07: caja(x,x+wd*.92,y-.30,y-.08,z,z+hh,mat(c,r=.4));caja(x+wd*.1,x+wd*.82,y-.304,y-.30,z+hh*.35,z+hh*.7,mat((.9,.88,.82),r=.4))
                    x+=wd
                x+=U(0,.03)
            z+=paso
    COL=[(.75,.08,.06),(.85,.55,.05),(.08,.25,.55),(.10,.42,.16),(.88,.86,.80),(.45,.22,.10),(.80,.30,.05),(.30,.08,.30)]
    fr=(.60,.58,.55)
    if k in(0,1,4):
        caja(ox,ox+w,.05,.1,0,h,mat((.3,.3,.3)));col=[(.62,.63,.64),(.40,.05,.06),(.55,.52,.46)][(0,1,4).index(k)];z=.12;m=mat(col,r=.45,met=.25)
        if k==4: # cochera
            for i in range(5): o=caja(ox+.1,ox+w-.1,-.02,.05,.05+i*.56,.05+i*.56+.545,mat((.52,.50,.46),r=.5));b=o.modifiers.new('b','BEVEL');b.width=.012
            caja(ox+w/2-.35,ox+w/2+.35,-.03,-.02,1.55,1.95,mat((.85,.85,.85)));texto('VADO',ox+w/2,-.035,1.81,.16,mat((.7,.02,.02)));texto('PERMANENTE',ox+w/2,-.035,1.66,.09,mat((.02,.05,.3)))
            caja(ox,ox+w,-.1,.05,2.9,h,p)
        else:
            while z<2.72: v=[];n=7;[v.extend([(ox+.12,-.035*math.sin(i/n*math.pi)**.7,z+i/n*.085),(ox+w-.12,-.035*math.sin(i/n*math.pi)**.7,z+i/n*.085)]) for i in range(n+1)];obj(v,[(i*2,i*2+1,i*2+3,i*2+2) for i in range(n)],m,True);z+=.085
            caja(ox+.12,ox+w-.12,-.05,.03,0,.12,m);caja(ox+.04,ox+.13,-.06,.05,0,2.75,gr);caja(ox+w-.13,ox+w-.04,-.06,.05,0,2.75,gr);caja(ox,ox+w,-.13,.05,2.74,h,mat((.50,.49,.47),r=.5) if k==0 else mat((.09,.09,.10),r=.4))
            if k==1: texto('1890',ox+w/2,-.045,1.35,1.35,mat((.88,.86,.80)),'jacquard24.ttf',.004);texto('BAR LOS PALCOS',ox+w/2,-.15,3.08,.36,mat((.85,.82,.75)))
            else:
                g=mat((1,1,1));m2=bpy.data.materials.new('g');m2.use_nodes=True;nt=m2.node_tree;b=nt.nodes['Principled BSDF'];a=nt.nodes.new('ShaderNodeTexImage');a.image=bpy.data.images.load(S+'GraffitiSet001/GraffitiSet001_1K-JPG_Color.jpg');d=nt.nodes.new('ShaderNodeTexImage');d.image=bpy.data.images.load(S+'GraffitiSet001/GraffitiSet001_1K-JPG_Opacity.jpg');nt.links.new(a.outputs[0],b.inputs[0]);nt.links.new(d.outputs[0],b.inputs['Alpha'])
                for(x,zz,s,u0,v0) in((ox+.7,.7,1.9,.0,.72),(ox+3.0,.5,1.6,.5,.0)): o=obj([(x,-.045,zz),(x+s,-.045,zz),(x+s,-.045,zz+s),(x,-.045,zz+s)],[(0,1,2,3)],m2);uu=o.data.uv_layers.new();[setattr(uu.data[i],'uv',q) for i,q in enumerate([(u0,v0),(u0+.25,v0),(u0+.25,v0+.25),(u0,v0+.25)])]
                caja(ox+2.35,ox+2.65,-.05,-.046,1.35,1.78,mat((.9,.9,.88)));texto('CERRADO',ox+2.5,-.052,1.66,.075,mat((.7,.02,.03)));texto('POR DERBI',ox+2.5,-.052,1.52,.066,mat((.05,.05,.05)))
    elif k==2:
        local();cristalera(fr,ox+w*.62);rotulo('ULTRAMARINOS EL ALTOZANO',(.30,.03,.04),(1,.92,.75),s=.40)
        estante(ox+.2,ox+w-.2,5.4,0,2.4,.38,COL);estante(ox+w*.62+1.2,ox+w-.15,2.6,0,1.5,.36,COL)
        for i in range(4): # cajas de fruta en el escaparate
            x=ox+.12+i*.78;caja(x,x+.70,.25,.8,.42,.60,mat((.50,.33,.18)));c=[(.85,.35,.02),(.55,.03,.03),(.75,.62,.05),(.18,.40,.06)][i]
            for a in range(6):
                for b in range(4): bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=8,radius=.062,location=(x+.07+a*.112,.30+b*.13,.62+.05*R()+b*.03));o=bpy.context.object;o.data.shade_smooth();o.data.materials.append(mat(c,r=.4))
        for i in range(7): x=ox+.5+i*.42;bpy.ops.mesh.primitive_uv_sphere_add(radius=.1,location=(x,1.0,2.15));o=bpy.context.object;o.scale=(.55,.55,2.4);o.data.materials.append(mat((.28,.06,.035),r=.5))
    elif k==3:
        local((.75,.74,.72),(.70,.50,.52),26,(1,.90,.80));cristalera((.10,.10,.11),ox+w*.10);rotulo('PELUQUERÍA CONCHI',(.07,.06,.08),(1,.78,.80),s=.44)
        for i in range(3):
            x=ox+w*.36+i*1.05;caja(x-.38,x+.38,5.4,5.45,.95,2.2,mat((.80,.84,.86),r=.05,met=1));caja(x-.42,x+.42,5.36,5.46,.9,.95,mat((.1,.1,.1)));caja(x-.45,x+.45,5.0,5.45,.72,.78,mat((.85,.85,.85)));caja(x-.27,x+.27,3.7,4.3,.42,.58,mat((.05,.05,.055)));caja(x-.27,x+.27,3.62,3.74,.5,1.15,mat((.05,.05,.055)));caja(x-.05,x+.05,3.95,4.05,0,.42,mat((.7,.7,.7),r=.2,met=1))
        for i in (0,): x=ox+w*.215;caja(x,x+.62,.12,.14,.75,1.95,mat([(.72,.55,.48),(.30,.22,.24),(.80,.70,.60)][i]));bpy.ops.mesh.primitive_uv_sphere_add(radius=.21,location=(x+.31,.11,1.5));o=bpy.context.object;o.scale=(.9,.08,1.25);o.data.materials.append(mat([(.10,.05,.03),(.62,.40,.16),(.30,.10,.05)][i]))
    elif k==5:
        local((.6,.6,.62),(.72,.74,.80),30,(.92,.97,1));cristalera((.68,.68,.68),ox+w*.70);rotulo('LOTERÍAS · QUINIELAS',(.03,.08,.36),(1,1,1),s=.46)
        caja(ox+.4,ox+w-.4,3.6,3.9,0,1.05,mat((.10,.16,.40)));caja(ox+.4,ox+w-.4,3.55,3.95,1.05,1.1,mat((.8,.8,.8)));caja(ox+.4,ox+w-.4,3.7,3.72,1.1,2.1,mat((.75,.82,.85),r=.1))
        for i in range(9):
            for j in range(4):
                if R()>.12: x=ox+.18+i*.37;z=.85+j*.42;caja(x,x+.30,.10,.105,z,z+.34,mat(random.choice([(.85,.80,.55),(.70,.82,.86),(.88,.62,.55),(.80,.84,.62)])));caja(x+.03,x+.27,.098,.1,z+.14,z+.20,mat((.12,.12,.15)))
    elif k==6:
        H=2.85;caja(ox,ox+w,-.0,.12,0,h,mat((.55,.50,.45),r=.35,t=S+'Concrete034/Concrete034_1K-JPG_Color.jpg',esc=.6));bpy.data.objects.remove(sc.collection.objects[-1]);mm=mat((.42,.36,.31),r=.3,t=S+'Concrete034/Concrete034_1K-JPG_Color.jpg',esc=.7)
        a,b=ox+w*.24,ox+w*.76;caja(ox,a,0,.15,0,h,mm);caja(b,ox+w,0,.15,0,h,mm);caja(a,b,0,.15,H,h,mm)
        y1=5;caja(a-.6,b+.6,y1,y1+.05,0,H,mat((.80,.74,.64)));caja(a-.65,a-.6,.15,y1,0,H,mat((.82,.78,.70)));caja(b+.6,b+.65,.15,y1,0,H,mat((.45,.30,.20),r=.3));caja(a-.6,b+.6,.15,y1,2.7,2.75,mat((.85,.84,.8)));caja(a-.6,b+.6,.0,y1,-.05,0,mat((.70,.66,.60),r=.15));luz((a+b)/2,2.6,2.68,1,.6,120,(1,.80,.56));bpy.ops.mesh.primitive_cylinder_add(radius=.18,depth=.08,location=((a+b)/2,2.6,2.66));bpy.context.object.data.materials.append(mat((1,.84,.62),8))
        for i in range(5):
            for j in range(3): x=b+.3-.0;caja(b+.52,b+.6,1.2+i*.36,1.52+i*.36,1.0+j*.28,1.24+j*.28,mat((.62,.52,.32),r=.3,met=.6))
        for i in range(6): caja(a+.3,a+1.2,3.4+i*.28,3.7+i*.28,0,.17*(i+1),mat((.72,.68,.62)))
        caja(b-.85,b-.05,4.94,5,0,2.1,mat((.35,.35,.36),r=.3,met=.7));m=mat((.075,.06,.05),r=.35)
        for x in(a,a+(b-a)*.30,a+(b-a)*.98-.04): caja(x,x+.055,.03,.09,0,H,m)
        for z in(0,2.15,H-.06): caja(a,b,.03,.09,z,z+.07,m)
        n=13
        for i in range(n): x=a+.05+(b-a-.1)*i/(n-1);caja(x-.008,x+.008,.05,.066,.05,2.15,m)
        caja(a+(b-a)*.34,a+(b-a)*.36,-.05,-.02,.8,1.5,mat((.75,.62,.30),r=.2,met=1));caja(b+.12,b+.38,-.02,.0,1.15,1.65,mat((.68,.68,.68),r=.3,met=.8))
        for i in range(5):
            for j in(0,1): caja(b+.17+j*.09,b+.21+j*.09,-.026,-.02,1.22+i*.065,1.25+i*.065,mat((.12,.12,.12)))
        texto('14',(a+b)/2,-.01,3.1,.36,mat((.80,.70,.40),r=.3,met=.6))
    else:
        local((.8,.8,.8),(.78,.82,.82),32,(.95,1,.98));cristalera((.78,.78,.78),ox+w*.42);rotulo('FARMACIA',(.80,.81,.80),(.02,.42,.14),s=.50,e=.8)
        estante(ox+.2,ox+w-.2,5.4,0,2.5,.30,[(.88,.88,.88),(.80,.86,.90),(.70,.82,.72),(.90,.85,.70),(.55,.70,.85)],(.86,.86,.86));caja(ox+.6,ox+w-.6,3.4,3.9,0,1.0,mat((.85,.88,.87)));caja(ox+w*.55,ox+w*.55+.4,3.5,3.55,1.0,1.35,mat((.05,.05,.05)))
        for x in(ox+.3,ox+w*.66): caja(x,x+.95,.12,.14,.7,2.1,mat((.25,.55,.45)));caja(x+.12,x+.83,.11,.12,1.5,1.9,mat((.85,.90,.85)));caja(x+.3,x+.6,.1,.12,.85,1.4,mat((.90,.90,.90)))
        mc=mat((.02,.9,.25),6);x=ox+w-.42;L_.append(caja(x-.09,x+.09,-.16,-.13,2.83,3.30,mc));L_.append(caja(x-.235,x+.235,-.16,-.13,2.975,3.155,mc))
    for o in list(sc.collection.objects)[n0:]: o.location.z+=oz
def negro(x0,x1,z0,z1,prof=6): pass
if modo=='v':
    CW,CH=2.6,2.6;NX,NY=8,4;px=384;RX,RY=NX*px,NY*px
    # cada celda ocupa su sitio; el hueco real se estira a la celda en el render de cámara (cámaras por celda)
    casos=[(i,(1.5,1.35),False) for i in range(16)]+[(i+16,(2.3,2.23),True) for i in range(16)];cam=[]
    LZ=[i%4!=0 for i in range(32)]
    for i,(w,h),p in casos: ventana((i%8)*12,(i//8)*-9,w,h,i*7+3,p,LZ[i]);cam.append(((i%8)*12,(i//8)*-9,w,h,i%8,i//8))
    out='ventanas'
else:
    NX,NY=4,2;RX,RY=4096,1280;cam=[]
    for i in range(8): w,h=5.5,3.4;escap((i%4)*16,(i//4)*-9,w,h,i);cam.append(((i%4)*16,(i//4)*-9,w,h,i%4,i//4))
    out='bajos'
W=bpy.data.worlds.new('w');sc.world=W;W.use_nodes=True;bg=W.node_tree.nodes['Background']
c=bpy.data.cameras.new('c');c.type='ORTHO';co=bpy.data.objects.new('c',c);co.rotation_euler=(math.pi/2,0,0);sc.collection.objects.link(co);sc.camera=co
def haz(emi):
    cw,ch=RX//NX,RY//NY;A=np.zeros((RY,RX,3),np.float32);sc.render.resolution_x=cw;sc.render.resolution_y=ch;sc.render.image_settings.file_format='OPEN_EXR';sc.render.image_settings.color_mode='RGB'
    for x,z,w,h,i,j in cam:
        # cámara en leve perspectiva no: ortográfica, para que el interior no se deforme al repetir
        c.ortho_scale=max(w,h*cw/ch);sc.render.pixel_aspect_x=1;sc.render.pixel_aspect_y=(h/w)*(cw/ch) if (h/w)*(cw/ch)>=1 else 1;sc.render.pixel_aspect_x=1 if (h/w)*(cw/ch)>=1 else (w/h)*(ch/cw)
        c.sensor_fit='HORIZONTAL';c.ortho_scale=w;co.location=(x+w/2,-4,z+h/2);sc.render.filepath='/tmp/p5/_h.exr';bpy.ops.render.render(write_still=True);im=bpy.data.images.load('/tmp/p5/_h.exr');a=np.empty(cw*ch*4,np.float32);im.pixels.foreach_get(a);bpy.data.images.remove(im);A[j*ch:(j+1)*ch,i*cw:(i+1)*cw]=a.reshape(ch,cw,4)[::-1,:,:3]
    return A
cy.samples=int(sys.argv[2]) if len(sys.argv)>2 else 48
bg.inputs[1].default_value=0;E=haz(1);np.save(f'/tmp/p5/{out}_e.npy',E)
for m in bpy.data.materials:
    b=m.node_tree and m.node_tree.nodes.get('Principled BSDF')
    if b: b.inputs['Emission Strength'].default_value=0
for l in bpy.data.lights: l.energy=0
bg.inputs[0].default_value=(1,1,1,1);bg.inputs[1].default_value=1;cy.samples=24;cy.max_bounces=3;A=haz(0);np.save(f'/tmp/p5/{out}_a.npy',A)
