# El estadio entero. python3 aereo.py <aire|hero> <vacio|lleno> [borrador]
import sys,math,json,random,re
V,LL=sys.argv[1],sys.argv[2];BO='b' in sys.argv[3:]
src=open('/tmp/lnv/grada.py').read();sys.argv=['x','fondo']+(['b'] if BO else []);exec(src[:src.index('# ---- trazado')]);i=src.index('F3={');j=src.index('FA,FB=');exec(src[i:j])
HX,HY=34,52.5
def aro(r,n=None,paso=None):     # puntos del anillo (x,y,giro hacia fuera), empezando en el centro de Gol Sur y en contra del reloj visto desde arriba
    seg=[('l',(-HX,-HY),(HX,-HY),-90),('a',(HX,-HY),-90),('l',(HX,-HY),(HX,HY),0),('a',(HX,HY),0),('l',(HX,HY),(-HX,HY),90),('a',(-HX,HY),90),('l',(-HX,HY),(-HX,-HY),180),('a',(-HX,-HY),180)]
    P=[]
    for s in seg:
        if s[0]=='l':
            a,b,g=s[1:];L=math.dist(a,b);k=max(1,round(L/paso));c,d=math.cos(math.radians(g)),math.sin(math.radians(g));P+=[(a[0]+(b[0]-a[0])*(t+.5)/k+c*r,a[1]+(b[1]-a[1])*(t+.5)/k+d*r,math.radians(g),1) for t in range(k)]
        else:
            c,g=s[1:];L=math.pi/2*r;k=max(1,round(L/paso));P+=[(c[0]+math.cos(h)*r,c[1]+math.sin(h)*r,h,0) for h in(math.radians(g+90*(t+.5)/k) for t in range(k))]
    return P
M=dict(con=mat('con','#6d1620',.85,ruido=.15),cla=mat('cla','#c4bdb5',.8),rojo=mat('rojo','#b5101f',.5),bla=mat('bla','#efeae2',.55,ruido=.05),osc=mat('osc','#120709',.9),foc=mat('foc','#ffffff',.5,emi='#fff4dc',fe=42),cub=mat('cub','#a01220',.55,ruido=.06),cos=mat('cos','#c31a2a',.45),luz=mat('luz','#5a4020',.5,emi='#ffb765',fe=1.6),met=mat('met','#d8d8dc',.4),pla=mat('pla','#2b2a30',.9,ruido=.2),cal=mat('cal','#ffffff',.9),far=mat('far','#ffffff',.5,emi='#ffbf73',fe=9),ed=mat('ed','#33303a',.9,ruido=.15))
g={k:G(k,m) for k,m in M.items()}
def tira(k,r0,z0,r1,z1,cond=None):
    A=aro(r0,paso=2);n=len(A);
    def P(r): 
        o=[]
        for (x,y,a,_) in A: o.append((x+math.cos(a)*(r-r0),y+math.sin(a)*(r-r0)))
        return o
    p,q=P(r0),P(r1)
    for i in range(n):
        j=(i+1)%n
        if cond and not(cond(A[i]) and cond(A[j])): continue
        g[k].q((*p[i],z0),(*p[j],z0),(*q[j],z1),(*q[i],z1))
B_,A_=14,18;fB=lambda i:(7.4+i*1.22,1.5+i*.56);fA=lambda i:(24.4+i*1.25,12.4+i*.92);PASO=1.16
tira('rojo',6.6,0,6.6,1.7);tira('bla',6.6,1.7,6.8,1.75)
for f,n in((fB,B_),(fA,A_)):
    for i in range(n): r,z=f(i);dr=f(1)[0]-f(0)[0];tira('con',r-dr/2,z,r+dr/2,z);tira('con',r+dr/2,z,r+dr/2,f(i+1)[1])
rB,zB=fB(B_);tira('osc',rB+.5,zB-1,rB+.5,12);tira('osc',23.6,12,rB+1.5,12);tira('rojo',23.6,10,23.6,12.5);tira('bla',23.5,12.5,23.8,12.55)
rT,zT=fA(A_);tira('bla',rT,zT-1,rT,zT+1.4);tira('rojo',rT-.05,zT+.9,rT-.05,zT+1.4);tira('bla',rT,zT+1.4,rT+2.5,zT+1.4);tira('bla',rT+2.5,zT+1.4,rT+2.5,6);tira('rojo',rT+2.5,6,rT+2.5,0)
for h in(12,18,24): tira('met',rT+2.6,h,rT+2.6,h+.25)
# letras en las butacas: matriz[fila desde abajo][columna], leída desde el campo
def tabla(L,w,sy0,F): return L
def masc(q):
    m=np.zeros((A_,140),int)
    if q=='fondo': L,w=letras('SEVILLA FC',F3,5,3,2,3,2);a0=1
    elif q=='pref': L,w=letras('CASTA Y CORAJE',F4,7,3,1,2,1);a0=2
    else:
        for r in range(A_):
            for c in range(140):
                d=math.hypot((c-69.5)/1.35,(r-8.5)/1.0)
                if 6.9<=d<=8.3: m[r,c]=1
        for i,ch in enumerate('SFC'): k=np.kron(np.array([int(t) for t in F3[ch]]).reshape(5,3),np.ones((1,1),int));m[7:12,64+i*4:67+i*4]|=k[::-1]
        return m
    x0=(140-w)//2
    for x,k in L: h=k.shape[0];m[a0:a0+h,x0+x:x0+x+k.shape[1]]|=k[::-1]
    return m
MS={k:masc(k) for k in('fondo','pref','gol')};SE=[];
Z=lambda x,y:4 if False else (('sur' if y<-HY else 'norte') if abs(x)<=HX+.01 and abs(y)>HY else ('fondo' if x>0 else 'pref') if abs(y)<=HY+.01 else ('norte' if y>0 else 'sur'))
DO=[]
for k,(f,n) in enumerate(((fB,B_),(fA,A_))):
    for i in range(n):
        r,z=f(i)
        for (x,y,a,rec) in aro(r,paso=PASO):
            q=Z(x,y);u=(y if q in('fondo','pref') else x)     # recorrido a lo largo
            if rec:
                e=(u+200)%13.2
                if min(e,13.2-e)<.75: continue
                if k==1 and 1<=i<=3 and abs(((u+206.6)%13.2)-6.6)<0: continue
                if k==1 and i<=2:
                    e=(u+206.6)%13.2
                    if min(e,13.2-e)<1.7: 
                        if i==0: DO.append((x,y,a,z))
                        continue
            else:
                e=math.degrees(a)%90
                if abs(e-45)<45*.9/r*1.3 : continue
            b=0
            if k==1 and rec:
                s={'fondo':-u,'pref':u,'norte':u,'sur':-u}[q];c=int(round(s/PASO+69.5))
                if 0<=c<140: b=MS['gol' if q in('norte','sur') else q][i,c]
            SE.append((x,y,z,a,b,q,k,i))
# escaleras claras
for k,(f,n) in enumerate(((fB,B_),(fA,A_))):
    r0,z0=f(0);r1,z1=f(n)
    for (ax,lim) in(('y',HY),('x',HX)):
        for s in(-1,1):
            for t in range(-4,5):
                u=t*13.2
                if abs(u)>lim: continue
                h=.62;P=(lambda r,v,z:(s*(HX+r),v,z)) if ax=='y' else (lambda r,v,z:(v,s*(HY+r),z));g['cla'].q(P(r0-.6,u-h,z0+.1),P(r0-.6,u+h,z0+.1),P(r1-.6,u+h,z1+.1),P(r1-.6,u-h,z1+.1))
vis=set()
for (x,y,a,z) in DO:
    c,s=math.cos(a),math.sin(a);k=(round(x/3),round(y/3))
    if k in vis: continue
    vis.add(k);P=lambda r,t,zz:(x+c*r-s*t,y+s*r+c*t,zz)
    g['luz'].q(P(-.2,-1.3,z),P(-.2,1.3,z),P(-.2,1.3,z+2.3),P(-.2,-1.3,z+2.3));g['rojo'].q(P(-.4,-1.7,z+2.3),P(-.4,1.7,z+2.3),P(3,1.7,z+2.5),P(3,-1.7,z+2.5));g['rojo'].q(P(-.4,-1.7,z+2.),P(-.4,1.7,z+2.),P(-.4,1.7,z+2.6),P(-.4,-1.7,z+2.6))
# letreros del frente
def rot(t,f,ax,s,r,z0,z1,an,c0=(176,12,28),c1=(255,250,242),fe=.7,vez=1):
    im=Image.new('RGB',(int(an/(z1-z0)*90),90),c0);d=ImageDraw.Draw(im)
    for i in range(vez): d.text((im.width*(i+.5)/vez,45),t,font=ImageFont.truetype(AN,74),fill=c1,anchor='mm')
    im.save(f);m=G('r',mat('r',img=f,emi='1',fe=fe));h=an/2;P=(lambda u,z:(s*(HX+r),-s*u,z)) if ax=='y' else (lambda u,z:(s*u,s*(HY+r),z));m.q(P(-h,z0),P(h,z0),P(h,z1),P(-h,z1));m.fin()
rot('BIENVENIDOS AL RAMÓN SÁNCHEZ-PIZJUÁN','/tmp/lnv/a1.png','y',1,23.5,10.1,12.4,100);rot('SEVILLA FÚTBOL CLUB  ·  1890','/tmp/lnv/a2.png','y',-1,23.5,10.1,12.4,100);rot('NERVIÓN NO REGALA PUNTOS','/tmp/lnv/a3.png','x',1,23.5,10.1,12.4,64);rot('DICEN QUE NUNCA SE RINDE','/tmp/lnv/a4.png','x',-1,23.5,10.1,12.4,64)
for ax,s in(('y',1),('y',-1),('x',1),('x',-1)): rot('CASTA Y CORAJE     @castaycorajesvq',f'/tmp/lnv/b{ax}{s}.png',ax,s,4.4,.05,1.15,100 if ax=='y' else 64,(12,7,9),(255,255,255),1.1,3 if ax=='y' else 2)
# visera de Preferencia (corta, para que se vean las letras)
y0,y1=-HY-6,HY+6;xa,za,xb,zb=-(HX+rT-9),zT+10.5,-(HX+rT+7),zT+8.5
if V!='aire': g['cub'].q((xa,y0,za),(xa,y1,za),(xb,y1,zb),(xb,y0,zb));g['bla'].q((xa+.1,y0,za-.2),(xa+.1,y1,za-.2),(xa+.1,y1,za+1),(xa+.1,y0,za+1))
for i in range(27): y=y0+(y1-y0)*i/26;g['cos'].q((xa,y-.2,za+.4),(xa,y+.2,za+.4),(xb,y+.2,zb+.4),(xb,y-.2,zb+.4));g['cos'].q((xb,y-.25,zb),(xb,y+.25,zb),(xb-.5,y+.25,0),(xb-.5,y-.25,0))
FOC=[]
for i in range(22): y=y0+(y1-y0)*(i+.5)/22;g['foc'].caja(xa+.2,xa+.7,y-1.5,y+1.5,za-.6,za+.5);FOC.append((xa+.8,y,za))
for i in range(22): y=(-HY+2)+(2*HY-4)*(i+.5)/22;x=HX+rT+1.5;g['foc'].caja(x-.3,x,y-1.6,y+1.6,zT+7,zT+8.4);FOC.append((x-.4,y,zT+7.7));g['met'].caja(x,x+.3,y-1.7,y+1.7,zT+6.9,zT+8.5);g['met'].caja(x+.3,x+.5,y-.15,y+.15,zT,zT+7)
for i in range(10): x=-22+44*(i+.5)/10;y=HY+rT+1.5;g['foc'].caja(x-1.5,x+1.5,y-.3,y,zT+7,zT+8.4);FOC.append((x,y-.4,zT+7.7));g['met'].caja(x-1.6,x+1.6,y,y+.3,zT+6.9,zT+8.5);g['met'].caja(x-.15,x+.15,y+.3,y+.5,zT,zT+7)
# campo
Q='norte';i=src.index('def cesped');j=src.index("gc=G('ces'");exec(src[i:j].replace("1/6.)","1/5.25)"))
gc=G('ces',cesped());X,Y=HX+6.6,HY+6.6;gc.q((-X,-Y,0),(X,-Y,0),(X,Y,0),(-X,Y,0));gc.fin()
e=.085;ra=lambda x0,y0,x1,y1:g['cal'].q((min(x0,x1)-e,min(y0,y1)-e,.03),(max(x0,x1)+e,min(y0,y1)-e,.03),(max(x0,x1)+e,max(y0,y1)+e,.03),(min(x0,x1)-e,max(y0,y1)+e,.03))
def arc(cx,cy,R,a,b,n=60):
    for i in range(n): t,u=a+(b-a)*i/n,a+(b-a)*(i+1)/n;g['cal'].q(*[(cx+math.cos(h)*r,cy+math.sin(h)*r,.03) for h,r in((t,R-e),(t,R+e),(u,R+e),(u,R-e))][::-1])
for s in(-1,1): ra(-HX,s*HY,HX,s*HY);ra(s*HX,-HY,s*HX,HY)
ra(-HX,0,HX,0);arc(0,0,9.15,0,6.2832);arc(0,0,.25,0,6.28,12)
for s in(-1,1):
    for w,d in((20.16,16.5),(9.16,5.5)): ra(-w,s*(HY-d),w,s*(HY-d));ra(-w,s*(HY-d),-w,s*HY);ra(w,s*(HY-d),w,s*HY)
    c0=math.acos(5.5/9.15);arc(0,s*(HY-11),9.15,(-s*math.pi/2)-c0,(-s*math.pi/2)+c0,30)
    for a_,b_ in(((-3.66,0),(-3.66,2.44)),((3.66,0),(3.66,2.44)),((-3.72,2.44),(3.72,2.44))): x0,x1=sorted((a_[0],b_[0]));z0,z1=sorted((a_[1],b_[1]));g['cal'].caja(x0-.08,x1+.08,s*HY-.08,s*HY+.08,z0,z1+.12)
    for i in range(23): x=-3.66+7.32*i/22;g['cal'].q((x-.012,s*HY,2.44),(x+.012,s*HY,2.44),(x+.012,s*(HY+2.2),0),(x-.012,s*(HY+2.2),0))
    for i in range(9): t=i/8;g['cal'].q((-3.66,s*(HY+2.2*t)-.012,2.44*(1-t)),(3.66,s*(HY+2.2*t)-.012,2.44*(1-t)),(3.66,s*(HY+2.2*t)+.012,2.44*(1-t)),(-3.66,s*(HY+2.2*t)+.012,2.44*(1-t)))
# alrededores: calle, farolas y edificios oscuros
g['pla'].q((-900,-900,-.1),(900,-900,-.1),(900,900,-.1),(-900,900,-.1))
random.seed(3)
for i in range(520):
    x,y=random.uniform(-420,420),random.uniform(-260,520)
    if abs(x)<HX+rT+12 and abs(y)<HY+rT+12: continue
    if i%2==0: w,d,h=random.uniform(9,20),random.uniform(9,24),random.uniform(10,30);g['ed'].caja(x-w,x+w,y-d,y+d,0,h)
    else: g['far'].caja(x-.5,x+.5,y-.5,y+.5,7,8)
for x in g.values(): x.fin()
i=src.index('def butaca');j=src.index('def sienta');s2=src[i:j];CW=1.12;exec(s2)
if LL=='lleno':
    PE=[]
    for t in range(12):
        with bpy.data.libraries.load(f'/tmp/lnv/lp/{t}.blend') as (a,b): b.objects=[o for o in a.objects if o.startswith('P')]
        PE+=[(o.name.split('_')[1],o.data) for o in b.objects]
    BU=[m for k,m in PE if k=='bufanda'];OT=[m for k,m in PE if k!='bufanda']
rn=random.Random(8);J=[]
for (x,y,z,a,b,q,k,i) in SE:
    if LL!='lleno' or V=='aire': o=bpy.data.objects.new('b',BB if b else BR);o.location=(x,y,z);o.rotation_euler=(0,0,a-math.pi/2);o.scale=(1,1.1,1.1);COL.objects.link(o)
    if LL=='lleno':
        o=bpy.data.objects.new('p',rn.choice(BU if rn.random()<.36 else OT));o.location=(x-math.cos(a)*.35+rn.uniform(-.1,.1),y-math.sin(a)*.35+rn.uniform(-.1,.1),z);e_=rn.uniform(1.08,1.3);o.scale=(e_*1.12,e_*1.12,e_);o.rotation_euler=(0,0,a-math.pi/2+rn.uniform(-.25,.25));COL.objects.link(o)
# banderas de la grada
if LL=='lleno':
    FL=[]
    for n,(t,c0,c1,fr) in enumerate((('SEVILLA FC',(196,14,32),(255,250,244),0),(None,(196,14,32),(250,246,240),6),('1890',(250,246,240),(196,14,32),0),('NERVIÓN',(196,14,32),(255,250,244),0),(None,(250,246,240),(196,14,32),2))):
        im=Image.new('RGB',(600,400),c0);d=ImageDraw.Draw(im)
        if t is None:
            for h in range(0,fr,2) if fr>2 else [0]: d.rectangle([0,h*400/fr,600,(h+1)*400/fr] if fr>2 else [0,0,600,200],fill=c1)
        else: S=300
        if t:
            while ImageFont.truetype(AN,S).getlength(t)>520: S-=4
            d.text((300,200),t,font=ImageFont.truetype(AN,S),fill=c1,anchor='mm')
        f=f'/tmp/lnv/ba{n}.png';im.save(f);v=[];fa=[];uv=[];W_,H_=5.4,3.4
        for p in range(17):
            for qv in range(9): u,w=p/16,qv/8;v.append((u*W_,.55*math.sin(u*7+w*1.5+n)*u**.6,3.2+w*H_-.5*u*u));uv.append((u,w))
        for p in range(16):
            for qv in range(8): t0=p*9+qv;fa.append((t0,t0+9,t0+10,t0+1))
        me=bpy.data.meshes.new('ba');me.from_pydata(v,[],fa);ul=me.uv_layers.new()
        for l in me.loops: ul.data[l.index].uv=uv[l.vertex_index]
        for p in me.polygons: p.use_smooth=True
        me.materials.append(mat('ba',img=f,r=.9));FL.append(me)
    pal=bpy.data.meshes.new('pa');pal.from_pydata([(-.05,0,1),(.05,0,1),(.05,0,7),(-.05,0,7)],[],[(0,1,2,3)]);pal.materials.append(mat('pa','#efe6d8'))
    for (x,y,z,a,b,q,k,i) in SE:
        if rn.random()<(.030 if q=='norte' else .012) and not(V=='hero' and y<-70):
            r=-math.radians(40)+rn.uniform(-.3,.3);e_=rn.uniform(.8,1.25)
            if V=='hero': r=rn.uniform(-.35,.35)
            for m in(rn.choice(FL),pal): o=bpy.data.objects.new('f',m);o.location=(x,y,z);o.rotation_euler=(0,0,r);o.scale=(e_,e_,e_);COL.objects.link(o)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.15,.19,.33,1);w.node_tree.nodes['Background'].inputs[1].default_value=.75
def area(x,y,z,tx,ty,tz,e,sx,sy,c=(1,.95,.86)):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=e;l.color=c;o=bpy.data.objects.new('a',l);o.location=(x,y,z);o.rotation_euler=(Vector((tx,ty,tz))-o.location).to_track_quat('-Z','Y').to_euler();COL.objects.link(o)
area(76,0,64,-20,0,6,150000,90,6);area(-76,0,64,20,0,6,150000,90,6);area(0,96,66,0,-20,4,100000,50,6);area(0,-96,66,0,30,8,110000,50,6);area(0,0,150,0,0,0,120000,60,90,(.9,.93,1))
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);COL.objects.link(co);sc.camera=co;cam.clip_end=3000
if V=='aire': az=math.radians(40);co.location=(-math.sin(az)*230,-math.cos(az)*230,226);ob=Vector((-1,-2,3));cam.angle=2*math.atan(119/322);R=(1600,1360)
else: co.location=(-3,-104,40);ob=Vector((0,40,9));cam.angle=math.radians(62);R=(1412,1440)
co.rotation_euler=(ob-co.location).to_track_quat('-Z','Y').to_euler();sc.render.resolution_x,sc.render.resolution_y=[v//2 for v in R] if BO else R
sc.render.engine='CYCLES';sc.cycles.samples=12 if BO else 36;sc.cycles.use_denoising=True;sc.cycles.max_bounces=4;sc.render.film_transparent=True;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Punchy';sc.view_settings.exposure=.25;sc.render.image_settings.color_mode='RGBA';sc.cycles.sample_clamp_indirect=4
bpy.context.view_layer.update()
def pv(x,y,z): c=world_to_camera_view(sc,co,Vector((x,y,z)));return c.x,1-c.y,c.z
if V=='aire' and LL=='vacio':
    J=[]
    for (x,y,z,a,b,q,k,i) in SE: u=pv(x,y,z+.7);J.append([round(u[0],4),round(u[1],4),'sur fondo pref norte'.split().index(q),k])
    json.dump(J,open('/tmp/lnv/aire.json','w'),separators=(',',':'))
print('butacas',len(SE));f=f'/tmp/lnv/{V}_{LL}'
sc.render.filepath=f+'_0.png';bpy.ops.render.render(write_still=True)
im=cv2.imread(f+'_0.png',-1).astype('f4')/255;h,w_=im.shape[:2];a=im[...,3:]
yy=np.linspace(0,1,h)[:,None,None];hz=max(.05,pv(0,900,0)[1]);sk=np.repeat(np.array([[.16,.075,.045]])*(1-np.clip(yy/hz,0,1))+np.array([[.52,.30,.23]])*np.clip(yy/hz,0,1)**1.8,w_,1).astype('f4')
o=im[...,:3]*a+sk*(1-a);lu=np.zeros((h,w_,3),'f4')
for q in FOC:
    u=pv(*q)
    if u[2]>0 and 0<u[0]<1 and 0<u[1]<1: cv2.circle(lu,(int(u[0]*w_),int(u[1]*h)),max(2,int(w_*(.0022 if V=='aire' else .0035))),(.82,.93,1.),-1)
for s,k in((.004,1.0),(.014,1.2),(.05,1.9)): o+=cv2.GaussianBlur(lu,(0,0),w_*s)*k
o+=cv2.GaussianBlur(np.clip(o-.93,0,1),(0,0),w_*.005)*.5
X_,Y_=np.meshgrid(np.linspace(-1,1,w_),np.linspace(-1,1,h));vg=1-np.clip(np.hypot(X_,Y_)-.72,0,1)[...,None]*.75
o=np.clip(o*vg,0,1);cv2.imwrite(f+'.png',(o*255).astype('u1'))
