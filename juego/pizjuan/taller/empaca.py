# empaqueta geometría para el navegador
import gzip,struct,sys
from campo import *
A,B,C,ex=mundo.mundo();D,F=campo();ex['focos']=F;ex['coches']=mundo.COC;ex['balcones']=mundo.BAL;ex['bar']=ex['bar'];fuera=set(i for a,b in mundo.CQ for i in range(a,b))
import numpy as np
out={};blob=b''
def put(a):
    global blob
    while len(blob)%4: blob+=b'\0'
    o=[len(blob),int(a.size)];blob+=a.tobytes();return o
for n,g,S in(('A',A,3072),('B',B,3072),('C',C,1024),('D',D,1024)):
    d,pos=empaqueta(g,S);od=sorted([i for i in range(len(g.q)) if n!='A' or i not in fuera],key=lambda i:g.q[i][0]);V=np.array([g.q[i][1] for i in od],np.float64);c=(V.reshape(-1,3).max(0)+V.reshape(-1,3).min(0))/2;esc=max(np.abs(V.reshape(-1,3)-c).max(0))/32700
    P=np.round((V-c)/esc).astype('<i2');lm=np.zeros((len(od),4,2))
    for k,i in enumerate(od):
        x,y,w,h=pos[i];lm[k]=[(x+1.5,y+1.5),(x+w-1.5,y+1.5),(x+w-1.5,y+h-1.5),(x+1.5,y+h-1.5)]
    if n=='A':   # bordillos: cara hacia la calzada y luz del asfalto contiguo
        ia=next(k for k,i in enumerate(od) if MATS[g.q[i][0]]=='asfalto');ro=lm[ia].copy();gir=0
        for k in range(len(od)):
            if abs(V[k][:,0].mean())>4.99 and np.allclose(np.abs(V[k][:,0]),5) and V[k][:,1].max()<.15 and np.ptp(V[k][:,2])>50:
                V[k]=V[k][::-1].copy();e=.02 if V[k][0,0]<0 else .98
                for v in range(4): f=(16-V[k][v,2])/110;lm[k,v]=(ro[0]*(1-e)+ro[1]*e)*(1-f)+(ro[3]*(1-e)+ro[2]*e)*f
                gir+=1
        P=np.round((V-c)/esc).astype('<i2');print('bordillos',gir)
    # las calcas heredan la luz del suelo que tienen debajo
    sue=[k for k,i in enumerate(od) if MATS[g.q[i][0]] in('asfalto','acera','losa','albero') and np.ptp(V[k][:,1])<1e-4];nc=0
    for k,i in enumerate(od):
        if MATS[g.q[i][0]]!='calca': continue
        cx,cz=V[k][:,0].mean(),V[k][:,2].mean();y=V[k][0,1];me=None
        for f in sue:
            a=V[f];
            if a[:,0].min()-.01<=cx<=a[:,0].max()+.01 and a[:,2].min()-.01<=cz<=a[:,2].max()+.01 and abs(a[0,1]-y)<.03: me=f
        if me is None: print('calca sin suelo',cx,y,cz);continue
        a=V[me];ex_,ey=a[1]-a[0],a[3]-a[0]
        for v in range(4): p=V[k][v]-a[0];u=np.clip(p@ex_/(ex_@ex_),0,1);w=np.clip(p@ey/(ey@ey),0,1);lm[k,v]=(1-w)*((1-u)*lm[me][0]+u*lm[me][1])+w*((1-u)*lm[me][3]+u*lm[me][2])
        nc+=1
    print(n,'calcas',nc)
    lm=np.round(lm/S*65535).astype('<u2');uv=np.array([g.q[i][2] for i in od]);uv-=np.floor(uv.min(1,keepdims=True));uv=uv.astype('<f2')
    nr=np.cross(V[:,1]-V[:,0],V[:,2]-V[:,0]);nr/=np.maximum(np.linalg.norm(nr,axis=1,keepdims=True),1e-9);nr=np.round(nr*127).astype('i1')
    col=np.clip(np.array([g.q[i][3] for i in od])*180,0,255).astype('u1');em=np.array([g.q[i][4] for i in od],float);mx=np.maximum(em.max(1),1e-6);ex2=np.ceil(np.log2(mx));em8=np.concatenate([np.clip(em/2**ex2[:,None]*255,0,255),np.clip(ex2[:,None]+128,0,255)],1).astype('u1')
    # planos por atributo para que comprima mejor
    gr=[];ms=[g.q[i][0] for i in od]
    for m in sorted(set(ms)): gr.append([MATS[m],ms.index(m),ms.count(m)])
    out[n]={'n':len(od),'c':c.tolist(),'s':esc,'g':gr,'p':put(P.transpose(2,0,1).copy()),'uv':put(uv.transpose(2,0,1).copy()),'lm':put(lm.transpose(2,0,1).copy()),'nr':put(nr.T.copy()),'col':put(col.T.copy()),'em':put(em8.T.copy())}
out['ex']=ex
j=json.dumps(out,separators=(',',':')).encode();j+=b' '*((-len(j))%4)
z=gzip.compress(struct.pack('<I',len(j))+j+blob,9);import os;os.makedirs('/home/claude/app/juego/pizjuan',exist_ok=True);open('/home/claude/app/juego/pizjuan/mundo.gz','wb').write(z);gz=b'';print(len(z),len(gz),{k:out[k]['g'] for k in 'ABCD'})
