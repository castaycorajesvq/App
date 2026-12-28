# Una grada de frente, a escala de maqueta: 66 butacas de ancho y dos anillos. python3 grada.py <cual> [borrador]
import bpy,sys,math,json,numpy as np,cv2,random
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from PIL import Image,ImageDraw,ImageFont
Q=sys.argv[1];BO='b' in sys.argv[2:];random.seed(1890)
FO='/usr/share/fonts/truetype/google-fonts/ofl/archivoblack/ArchivoBlack-Regular.ttf';AN='/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf'
lin=lambda h:tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 if int(h[i:i+2],16)>10 else int(h[i:i+2],16)/255/12.92 for i in(1,3,5))
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;COL=sc.collection
def mat(n,c='#ffffff',r=.7,emi=None,fe=1,img=None,sp=.3,ruido=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*lin(c),1);b.inputs['Roughness'].default_value=r;b.inputs['Specular IOR Level'].default_value=sp
    if ruido:
        t=nt.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=.6;t.inputs['Detail'].default_value=8;k=nt.nodes.new('ShaderNodeMix');k.data_type='RGBA';k.inputs[6].default_value=(*[x*(1-ruido) for x in lin(c)],1);k.inputs[7].default_value=(*[min(1,x*(1+ruido)) for x in lin(c)],1);g=nt.nodes.new('ShaderNodeNewGeometry');nt.links.new(g.outputs['Position'],t.inputs['Vector']);nt.links.new(t.outputs[0],k.inputs[0]);nt.links.new(k.outputs[2],b.inputs['Base Color'])
    if img is not None:
        t=nt.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(img);nt.links.new(t.outputs[0],b.inputs['Base Color'])
        if emi: nt.links.new(t.outputs[0],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=fe
    elif emi: b.inputs['Emission Color'].default_value=(*lin(emi),1);b.inputs['Emission Strength'].default_value=fe
    return m
class G:
    def __init__(s,n,m,sm=False): s.v=[];s.f=[];s.uv=[];s.n=n;s.m=m;s.sm=sm
    def q(s,a,b,c,d,uv=((0,0),(1,0),(1,1),(0,1))): k=len(s.v);s.v+=[a,b,c,d];s.f.append((k,k+1,k+2,k+3));s.uv+=uv
    def caja(s,x0,x1,y0,y1,z0,z1):
        p=lambda i,j,k:((x0,x1)[i],(y0,y1)[j],(z0,z1)[k])
        for f in(((0,0,0),(1,0,0),(1,0,1),(0,0,1)),((1,1,0),(0,1,0),(0,1,1),(1,1,1)),((0,1,0),(0,0,0),(0,0,1),(0,1,1)),((1,0,0),(1,1,0),(1,1,1),(1,0,1)),((0,0,1),(1,0,1),(1,1,1),(0,1,1))): s.q(*[p(*t) for t in f])
    def fin(s):
        if not s.v: return
        me=bpy.data.meshes.new(s.n);me.from_pydata(s.v,[],s.f);u=me.uv_layers.new()
        for l in me.loops: u.data[l.index].uv=s.uv[l.vertex_index]
        me.materials.append(s.m);o=bpy.data.objects.new(s.n,me);COL.objects.link(o)
        if s.sm:
            for p in me.polygons: p.use_smooth=True
        return o
# ---- trazado: recto de -HX a HX y dos esquinas que se cierran hacia el campo
HX=33.;RC=9.;AR=[];
F3={'S':'111100111001111','E':'111100111100111','V':'101101101101010','I':'1'*5,'L':'100100100100111','A':'111101111101101','F':'111100111100100','C':'111100100100111'}
F4={'C':'0110100110001000100010010110','A':'0110100110011111100110011001','S':'0111100010000110000100011110','T':'1111010001000100010001000100','Y':'1001100110010110001000100010','O':'0110100110011001100110010110','R':'1110100110011110101010011001','J':'0011000100010001000110010110','E':'1111100010001110100010001111'}
F4['T']='1110010001000100010001000100'
F4['Y']='1010101010100100010001000100'
def letras(t,F,al,ek,sx,sy,hueco):          # -> lista de (col0, máscara[fila de arriba abajo][col])
    x=0;o=[]
    for c in t:
        if c==' ': x+=ek;continue
        an=len(F[c])//al;m=np.array([int(k) for k in F[c]]).reshape(al,an)
        if F is F4 and c in 'TY': m=m[:,:3]
        m=np.kron(m,np.ones((sy,sx),int));o.append((x,m));x+=m.shape[1]+hueco
    return o,x-hueco
FA,FB=13,11      # filas anillo alto y bajo
MASC=np.zeros((FA,66),int);CORTES=[]
if Q=='fondo':
    L,w=letras('SEVILLA FC',F3,5,2,2,2,1);x0=(66-w)//2
    for x,m in L: MASC[1:11,x0+x:x0+x+m.shape[1]]|=m;CORTES.append(x0+x)
elif Q=='pref':
    L,w=letras('CASTA Y CORAJE',F4,7,2,1,1,1);x0=(66-w)//2;print('ancho',w)
    for x,m in L: MASC[2:9,x0+x:x0+x+m.shape[1]]|=m;CORTES.append(x0+x)
else:
    for r in range(FA):
        for c in range(66):
            d=math.hypot((c-32.5)/1.32,(r-6)/.93)
            if 5.62<=d<=6.75: MASC[r,c]=1
    L,w=letras('SFC',F3,5,2,1,1,0);
    for i,ch in enumerate('SFC'): m=np.array([int(k) for k in F3[ch]]).reshape(5,3);MASC[4:9,28+i*4-1:28+i*4+2]|=m if True else 0
    MASC[4:9,27:39]=0
    for i,ch in enumerate('SFC'): m=np.array([int(k) for k in F3[ch]]).reshape(5,3);MASC[4:9,27+i*4+(i>0)*0:27+i*4+3]|=m
    CORTES=[]
# pasillos: columnas (en butacas) donde se abre escalera
if Q in('fondo','pref'):
    ob=[11,22,33,44,55];PA=sorted({min(CORTES,key=lambda c:abs(c-o)) for o in ob});PA=[p for p in PA]
else: PA=[7,16,25,41,50,59]
PW=1.35
def xcol(c): return (c-33+.5)*(66-len(PA)*PW)/66*1.0+sum(PW for p in PA if p<=c)-len(PA)*PW/2
CW=(66-len(PA)*PW)/66
xpas=[xcol(p)-CW/2-PW/2 for p in PA]
def pt(x,r):      # x recorrido a lo largo; r profundidad hacia fuera -> mundo (x,y), giro
    if abs(x)<=HX: return x,r,0.
    s=1 if x>0 else -1;a=(abs(x)-HX)/(RC+8);return s*(HX+(RC+r)*math.sin(a)),-RC+(RC+r)*math.cos(a),-s*a
XM=HX+(RC+8)*1.35
filaB=lambda i:(i*1.0,1.5+i*.62);filaA=lambda i:(10.2+i*1.0,11.7+i*.74)
M=dict(con=mat('con','#7d1a24',.85,ruido=.18),cla=mat('cla','#c9c2ba',.8,ruido=.12),rojo=mat('rojo','#b5101f',.5,ruido=.05),bla=mat('bla','#f1ede6',.5),osc=mat('osc','#120709',.9),luz=mat('luz','#5a4020',.5,emi='#ffb765',fe=1.25),met=mat('met','#d8d8dc',.35),foc=mat('foc','#ffffff',.5,emi='#fff4dc',fe=60),cub=mat('cub','#8c0f1b',.55,ruido=.08),cos=mat('cos','#c31a2a',.45))
g={k:G(k,m) for k,m in M.items()}
N=[-XM+2*XM*i/260 for i in range(261)]
def tira(k,r0,z0,r1,z1,u=None,X=N,gg=None):
    q=gg or g[k];s=0
    for a,b in zip(X,X[1:]):
        A,B,C,D=[(*pt(x,r)[:2],z) for x,r,z in((a,r0,z0),(b,r0,z0),(b,r1,z1),(a,r1,z1))]
        q.q(A,B,C,D,((a/u,0),(b/u,0),(b/u,1),(a/u,1)) if u else ((0,0),(1,0),(1,1),(0,1)))
def peldanos(fila,n,puertas,k0):
    for i in range(n):
        r,z=fila(i);r2,z2=fila(i+1);tira('con',r-.5,z,r+.5,z);tira('con',r+.5,z,r+.5,z2)
    for x in xpas+[-HX-1.2,HX+1.2,-HX-9,HX+9]:         # escaleras claras con medio peldaño
        for i in range(n):
            r,z=fila(i);dz=fila(i+1)[1]-z
            for h in(0,.5):
                a,b=x-PW/2+.08,x+PW/2-.08;P=lambda xx,rr,zz:(*pt(xx,rr-.06)[:2],zz);zz=z+h*dz+.03
                g['cla'].q(P(a,r-.5+h,zz),P(b,r-.5+h,zz),P(b,r+h,zz),P(a,r+h,zz));g['cla'].q(P(a,r+h,zz),P(b,r+h,zz),P(b,r+h,zz+.5*dz),P(a,r+h,zz+.5*dz))
peldanos(filaB,FB,0,0);peldanos(filaA,FA,0,0)
tira('rojo',-.6,0,-.6,2.2);tira('bla',-.62,2.2,-.45,2.25);tira('con',-.6,1.45,-.5,1.5)
rB,zB=filaB(FB);tira('osc',rB+.5,zB-.5,rB+.5,12);tira('osc',9.6,11.4,rB+1,11.4)
# frente rojo del anillo alto con letrero luminoso
def letrero(t,f,al=96,an=4096,c0=(176,12,28),c1=(255,250,242),fo=AN,sep=0,vez=1):
    im=Image.new('RGB',(an,al),c0);d=ImageDraw.Draw(im);F=ImageFont.truetype(fo,int(al*.86))
    for i in range(vez): d.text((an*(i+.5)/vez,al*.5),t,font=F,fill=c1,anchor='mm')
    im.save(f);return f
LEMA={'fondo':'BIENVENIDOS AL RAMÓN SÁNCHEZ-PIZJUÁN','pref':'SEVILLA FÚTBOL CLUB  ·  1890','norte':'NERVIÓN NO REGALA PUNTOS','sur':'DICEN QUE NUNCA SE RINDE'}[Q]
def rot(gm,x0,x1,r,z0,z1,n=60):
    for i in range(n):
        a,b=x0+(x1-x0)*i/n,x0+(x1-x0)*(i+1)/n;gm.q((*pt(a,r)[:2],z0),(*pt(b,r)[:2],z0),(*pt(b,r)[:2],z1),(*pt(a,r)[:2],z1),((i/n,0),((i+1)/n,0),((i+1)/n,1),(i/n,1)))
im=letrero(LEMA,f'/tmp/lnv/le_{Q}.png',al=128,an=int(128*66/2.2));gl=G('le',mat('le',img=im,emi='1',fe=.75,r=.5));tira('rojo',9.58,9.55,9.58,11.75);rot(gl,-33,33,9.55,9.6,11.7);tira('bla',9.5,11.75,9.75,11.85)
# vallas del campo
im=letrero('CASTA Y CORAJE      @castaycorajesvq',f'/tmp/lnv/va.png',al=100,an=3300,c0=(14,8,10),c1=(255,255,255),vez=2);gv=G('va',mat('va',img=im,emi='1',fe=1.1,r=.4));rot(gv,-33,33,-3.4,0.05,1.35);g['osc'].caja(-33,33,-3.38,-3.1,0,1.36)
# bocas de salida iluminadas
PU=[]
def boca(x,fila,i0,alto,cual):
    r,z=fila(i0);a,b=x-1.55,x+1.55;y=pt(x,r-.5)[1];z1=z+alto
    g['rojo'].caja(a-.28,a,y-.12,y+1.6,z-.2,z1);g['rojo'].caja(b,b+.28,y-.12,y+1.6,z-.2,z1);g['rojo'].caja(a-.28,b+.28,y-.12,y+1.6,z1,z1+.34);g['bla'].caja(a-.28,b+.28,y-.16,y-.1,z1+.10,z1+.24)
    g['osc'].q((a,y+.44,z),(b,y+.44,z),(b,y+.44,z1),(a,y+.44,z1));g['luz'].q((a+.22,y+.42,z+.0),(b-.22,y+.42,z+.0),(b-.22,y+.42,z1-.35),(a+.22,y+.42,z1-.35));g['cla'].q((a,y,z+.02),(b,y,z+.02),(b,y+3.9,z+.02),(a,y+3.9,z+.02))
    PU.append((cual,x,y,z,i0))
LI=set()
def puerta(xs,fila,i0,k,alto,filas):
    for x in xs:
        boca(x,fila,i0,alto,k)
        for f in range(i0,i0+filas): LI.add((k,f,round(x,3)))
puerta(xpas,filaA,0,1,2.5,3);puerta(xpas,filaB,FB-4,0,2.4,4)
# barandillas en las bocas y a los lados
def tubo(p,q,r=.045,k='met'):
    p,q=Vector(p),Vector(q);d=(q-p).normalized();u=d.cross(Vector((0,0,1)) if abs(d.z)<.9 else Vector((1,0,0))).normalized();w=d.cross(u);R=[u*math.cos(a)*r+w*math.sin(a)*r for a in(0,2.09,4.19)]
    for i in range(3): j=(i+1)%3;g[k].q(tuple(p+R[i]),tuple(q+R[i]),tuple(q+R[j]),tuple(p+R[j]))
for a,b in zip(N[::4],N[4::4]):
    for h in(.45,.9): tubo((*pt(a,9.75)[:2],11.8+h),(*pt(b,9.75)[:2],11.8+h),.05,'bla')
    tubo((*pt(a,9.75)[:2],11.8),(*pt(a,9.75)[:2],12.7),.05,'bla')
# butacas
def butaca(n,c):
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=.38;b.inputs['Specular IOR Level'].default_value=.45;oi=nt.nodes.new('ShaderNodeObjectInfo');k=nt.nodes.new('ShaderNodeMix');k.data_type='RGBA';k.inputs[6].default_value=(*[x*.80 for x in lin(c)],1);k.inputs[7].default_value=(*[min(1,x*1.12) for x in lin(c)],1);nt.links.new(oi.outputs['Random'],k.inputs[0]);nt.links.new(k.outputs[2],b.inputs['Base Color'])
    P=[(.10,0),(.34,.0),(.40,.05),(.42,.16),(.46,.50),(.49,.56)];v=[];f=[];w=CW*.43    # perfil: asiento y respaldo
    for (y,z) in P:
        for j,x in enumerate((-w,-w*.55,w*.55,w)): v.append((x,-y*0+(y-.62)*1.0+.2,z+.30+(.05 if j in(0,3) and y<.41 else 0)+(-.05 if j in(0,3) and z>.5 else 0)))
    for i in range(len(P)-1):
        for j in range(3): k0=i*4+j;f.append((k0,k0+1,k0+5,k0+4))
    # reverso y canto
    me=bpy.data.meshes.new(n);me.from_pydata(v,[],f);me.materials.append(m)
    for p in me.polygons: p.use_smooth=True
    o=bpy.data.objects.new(n,me);COL.objects.link(o);s=o.modifiers.new('s','SOLIDIFY');s.thickness=.05;dg=bpy.context.evaluated_depsgraph_get();me2=bpy.data.meshes.new_from_object(o.evaluated_get(dg));bpy.data.objects.remove(o);return me2
BR,BB=butaca('br','#d3121f'),butaca('bb','#f7f4ee');SI=[]
def sienta(k,i,x,bl):
    fila=(filaB,filaA)[k];r,z=fila(i);px,py,a=pt(x,r)
    for (kk,ff,xx) in LI:
        if kk==k and ff==i and abs(x-xx)<1.85+CW*.4: return
    o=bpy.data.objects.new('b',BB if bl else BR);o.location=(px,py,z);o.rotation_euler=(0,0,a);COL.objects.link(o);SI.append((k,i,x,px,py,z,bl))
for i in range(FA):
    for c in range(66): sienta(1,i,xcol(c),MASC[FA-1-i,c])
for i in range(FB):
    for c in range(66): sienta(0,i,xcol(c),0)
for k,n in((0,FB),(1,FA)):
    for i in range(n):
        for s in(-1,1):
            x=HX+2.3
            while x<XM-.4:
                if abs(x-(HX+9))>PW*.9: sienta(k,i,s*x,0)
                x+=CW*(RC+8)/(RC+(filaB,filaA)[k](i)[0])
# remate y focos
rT,zT=filaA(FA);tira('bla',rT-.5,zT-.7,rT-.5,zT+1.0);tira('rojo',rT-.52,zT+.55,rT-.52,zT+.95);tira('bla',rT-.5,zT+1.,rT+.5,zT+1.)
FOC=[]
if Q=='pref':       # gran visera roja con costillas y focos en el borde
    y0,z0,y1,z1=5.5,30.5,27,26.5;x0,x1=-47,47;g['cub'].q((x1,y0,z0),(x0,y0,z0),(x0,y1,z1),(x1,y1,z1));g['cub'].caja(x0,x1,y0-.4,y0,z0-.3,z0+1.5)
    for i in range(25):
        x=x0+(x1-x0)*i/24;a=.16
        for s in(-a,a): g['cos'].q((x+s,y0,z0-.9),(x+s,y1,z1-2.4),(x+s,y1,z1),(x+s,y0,z0))
        g['cos'].q((x-a,y0,z0-.9),(x+a,y0,z0-.9),(x+a,y1,z1-2.4),(x-a,y1,z1-2.4))
    for i in range(24): x=x0+(x1-x0)*(i+.5)/24;g['foc'].caja(x-1.05,x+1.05,y0-.75,y0-.42,z0-.2,z0+.7);FOC.append((x,y0-.8,z0+.2))
    for i in range(9): x=-44+11*i;tubo((x,rT+1,zT-1),(x,y1,z1),.22,'cos')
    im=letrero('SEVILLA FC',f'/tmp/lnv/cu.png',al=100,an=700,c0=(150,10,24));
else:
    n=22 if Q=='fondo' else 14;L=36 if Q=='fondo' else 24
    for i in range(n):
        x=-L+2*L*(i+.5)/n;y,z=rT+1.2,zT+6.2;w=L/n*.78;g['foc'].caja(x-w,x+w,y-.2,y,z-.55,z+.55);FOC.append((x,y-.3,z));g['met'].caja(x-w-.05,x+w+.05,y,y+.3,z-.65,z+.65)
        if i%2==0:
            for s in(-.7,.7): tubo((x+s,y+.4,zT),(x+s*.3,y+.4,z),.09)
    tubo((-L,rT+1.6,zT+5.4),(L,rT+1.6,zT+5.4),.10);tubo((-L,rT+1.6,zT+4.2),(L,rT+1.6,zT+4.2),.08)
if Q in('norte','sur'):  # portería y red
    W,H,y=6.2,4.3,-8.6
    for a,b in(((-W,y,0),(-W,y,H)),((W,y,0),(W,y,H)),((-W,y,H),(W,y,H))): tubo(a,b,.13,'bla')
    for s in(-1,1): tubo((s*W,y,H),(s*W,y+1.7,H),.05,'bla');tubo((s*W,y+1.7,H),(s*W,y+3.6,0),.05,'bla')
    red=G('red',mat('red','#ffffff',.9));
    def hilo(a,b):
        a,b=Vector(a),Vector(b);e=.022;d=(b-a).normalized();u=d.cross(Vector((0,-1,.3))).normalized()*e;red.q(tuple(a-u),tuple(b-u),tuple(b+u),tuple(a+u))
    for i in range(37): x=-W+2*W*i/36;hilo((x,y+1.7,H),(x,y+3.6,0));hilo((x,y,H),(x,y+1.7,H))
    for i in range(14): t=i/13;hilo((-W,y+1.7+1.9*t,H*(1-t)),(W,y+1.7+1.9*t,H*(1-t)))
    red.fin()
else:                     # banquillos o línea de banda
    if Q=='pref':
        for s in(-1,1):
            for i in range(7): x=s*(9+i*1.5);g['rojo'].caja(x-.6,x+.6,-3.0,-2.3,.3,1.6)
            vid=mat('vid','#cfe4ee',.1);
# césped
def cesped():
    m=bpy.data.materials.new('ces');m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=.95;b.inputs['Specular IOR Level'].default_value=.12;ge=nt.nodes.new('ShaderNodeNewGeometry');se=nt.nodes.new('ShaderNodeSeparateXYZ');nt.links.new(ge.outputs['Position'],se.inputs[0])
    ma=lambda op,a,b_:(lambda n:(setattr(n,'operation',op),[nt.links.new(v,n.inputs[i]) if hasattr(v,'node') else setattr(n.inputs[i],'default_value',v) for i,v in enumerate((a,b_)) if v is not None],n.outputs[0])[2])(nt.nodes.new('ShaderNodeMath'))
    eje=se.outputs[0] if Q in('fondo','pref') else se.outputs[1];f=ma('MULTIPLY',eje,1/9. if Q in('fondo','pref') else 1/6.);f=ma('FLOORED_MODULO',f,2.);f=ma('GREATER_THAN',f,1.)
    k=nt.nodes.new('ShaderNodeMix');k.data_type='RGBA';k.inputs[6].default_value=(*lin('#3c9a3d'),1);k.inputs[7].default_value=(*lin('#2b7f33'),1);nt.links.new(f,k.inputs[0])
    n1=nt.nodes.new('ShaderNodeTexNoise');n1.inputs['Scale'].default_value=26;n1.inputs['Detail'].default_value=6;n2=nt.nodes.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=.35;n2.inputs['Detail'].default_value=5
    for n in(n1,n2): nt.links.new(ge.outputs['Position'],n.inputs['Vector'])
    h=nt.nodes.new('ShaderNodeHueSaturation');v=ma('ADD',ma('MULTIPLY',n1.outputs[0],1.1),ma('MULTIPLY',n2.outputs[0],.5));v=ma('ADD',v,.22);nt.links.new(v,h.inputs['Value']);nt.links.new(k.outputs[2],h.inputs['Color']);nt.links.new(h.outputs[0],b.inputs['Base Color']);bu=nt.nodes.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.55;bu.inputs['Distance'].default_value=.12;nt.links.new(n1.outputs[0],bu.inputs['Height']);nt.links.new(bu.outputs[0],b.inputs['Normal']);return m
gc=G('ces',cesped());gc.q((-120,-140,0),(120,-140,0),(120,30,0),(-120,30,0))
cal=G('cal',mat('cal','#ffffff',.9));raya=lambda x0,y0,x1,y1:cal.q((x0,y0,.02),(x1,y0,.02),(x1,y1,.02),(x0,y1,.02));e=.16
if Q in('fondo','pref'):
    raya(-120,-6-e,120,-6+e);raya(-e,-120,e,-6)
    for i in range(48):
        a,b=[-math.pi*t/48 for t in(i,i+1)];R=15;cal.q(*[(math.cos(t)*r,-40+math.sin(-t)*r,.02) for t,r in((a,R-e),(b,R-e),(b,R+e),(a,R+e))])
else:
    y=-8.6;raya(-120,y-e,120,y+e)
    for w,d in((10.5,8),(24,24)): raya(-w,y-d-e,w,y-d+e);raya(-w-e,y-d,-w+e,y);raya(w-e,y-d,w+e,y)
gc.fin();cal.fin();gl.fin();gv.fin()
for x in g.values(): x.fin()
# cielo de noche recién caída
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.16,.20,.34,1);w.node_tree.nodes['Background'].inputs[1].default_value=.9
def area(x,y,z,tx,ty,tz,e,sx,sy,c=(1,.95,.86)):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=e;l.color=c;o=bpy.data.objects.new('a',l);o.location=(x,y,z);o.rotation_euler=(Vector((tx,ty,tz))-o.location).to_track_quat('-Z','Y').to_euler();COL.objects.link(o)
area(-30,-78,46,-4,8,9,62000,36,8);area(38,-74,46,6,8,9,40000,36,8);area(0,18,44 if Q!='pref' else 29,0,-22,0,17000,60,4);area(0,-10,60,0,8,12,7000,60,20,(.8,.88,1))
if Q=='pref': area(0,4,29.5,0,16,14,5200,80,2)
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);COL.objects.link(co);sc.camera=co;co.location=(0,-104,31);ob=Vector((0,6,11.5));co.rotation_euler=(ob-co.location).to_track_quat('-Z','Y').to_euler()
AW,AH=(1800,1584) if not BO else (800,704);sc.render.resolution_x=AW;sc.render.resolution_y=AH;cam.sensor_fit='HORIZONTAL';cam.angle=2*math.atan(38.2/104)
sc.render.engine='CYCLES';sc.cycles.samples=16 if BO else 34;sc.cycles.use_denoising=True;sc.cycles.max_bounces=5;sc.render.film_transparent=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.3;sc.render.image_settings.color_mode='RGBA';sc.cycles.sample_clamp_indirect=4
bpy.context.view_layer.update()
pv=lambda x,y,z:(lambda c:(c.x,1-c.y,c.z))(world_to_camera_view(sc,co,Vector((x,y,z))))
J={'s':[],'p':[],'b':[],'foc':[[round(v,4) for v in pv(*f)[:2]] for f in FOC]}
esc=lambda x,y,z:abs(pv(x+.5,y,z)[0]-pv(x-.5,y,z)[0])
for (k,i,x,px,py,z,bl) in SI:
    u=pv(px,py-.25,z)
    if -.02<u[0]<1.02: J['s'].append([round(u[0],4),round(u[1],4),k,i,round(esc(px,py,z),5),round(x,2)])
for (k,x,y,z,i0) in PU:
    a=pv(x,y+3.2,z);b=pv(x,y-.3,z);J['p'].append([k,round(x,2),i0,*[round(v,4) for v in(a[0],a[1],b[0],b[1])]])
for k,fila,n in((0,filaB,FB),(1,filaA,FA)):
    for i in range(n): r,z=fila(i);J['b'].append([k,i,*[round(v,5) for v in(pv(0,r-.25,z)[1],pv(10,r-.25,z)[0]-pv(0,r-.25,z)[0])]])
json.dump(J,open(f'/tmp/lnv/g_{Q}.json','w'),separators=(',',':'));print('butacas',len(J['s']),'puertas',len(J['p']))
sc.render.filepath=f'/tmp/lnv/g_{Q}_0.png';bpy.ops.render.render(write_still=True)
# revelado: cielo, resplandor de focos y viñeta
im=cv2.imread(f'/tmp/lnv/g_{Q}_0.png',-1).astype('f4')/255;h,w_=im.shape[:2];a=im[...,3:];yy=np.linspace(0,1,h)[:,None,None];hz=pv(0,24,21)[1]
sk=np.array([[.215,.10,.055]])*(1-np.clip(yy/hz,0,1))**.8+np.array([[.60,.36,.27]])*np.clip(yy/hz,0,1)**1.6;sk=np.repeat(sk,w_,1).astype('f4')
rng=np.random.default_rng(4);nb=np.zeros((h//4,w_//4),'f4')
for k in range(6): s=2**k;nb+=cv2.resize(rng.random((max(2,h//4//(90//s+1)//2),max(2,w_//4//(220//s+1)//2))).astype('f4'),(w_//4,h//4),interpolation=cv2.INTER_CUBIC)/s
nb=cv2.resize((nb-nb.min())/(nb.max()-nb.min()),(w_,h));sk*=(.86+.34*nb[...,None])
o=im[...,:3]*a+sk*(1-a);lu=np.zeros((h,w_,3),'f4')
for f in FOC: u=pv(*f);cv2.circle(lu,(int(u[0]*w_),int(u[1]*h)),max(2,int(w_*.0042)),(.82,.93,1.),-1)
for s,k in((.006,1.2),(.02,1.5),(.07,2.4)): o+=cv2.GaussianBlur(lu,(0,0),w_*s)*k
br=np.clip(o-.92,0,1);o+=cv2.GaussianBlur(br,(0,0),w_*.006)*.6
o=np.clip(o,0,1);cv2.imwrite(f'/tmp/lnv/g_{Q}.png',(o*255).astype('u1'))
