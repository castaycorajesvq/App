from PIL import Image;import json,numpy as np
i=Image.open('consola.png');W,H=i.size;b=i.getbbox();a=np.asarray(i)[...,3];ys,xs=np.nonzero(a>8);b=(xs.min(),ys.min(),xs.max()+1,ys.max()+1);c=i.crop(b);c.save('out/consola.webp',quality=90,method=6);print(c.size)
for n in('base','esc'):
    q=np.asarray(Image.open(f'luz-{n}.png').convert('RGBA').crop(b)).astype(float);rgb=q[...,:3]*(q[...,3:]/255);rgb=rgb*(np.array([1,.42,.36]) if n=='base' else np.array([1,.72,.64]));al=rgb.max(2);al=np.where(al<3,0,al);col=np.where(al[...,None]>0,rgb/np.maximum(al,1)[...,None]*255,0)
    Image.fromarray(np.dstack([col,al]).clip(0,255).astype('uint8'),'RGBA').save(f'out/luz-{n}.webp',quality=86,method=6)
j=json.load(open('consola.json'));f=lambda p:[round((p[0]*W-b[0])/(b[2]-b[0])*100,2),round((p[1]*H-b[1])/(b[3]-b[1])*100,2)]
print({k:f(v) for k,v in j.items()},'aspecto',c.width/c.height)
L=json.load(open('linea.json'));r=c.height/c.width
tr=lambda P:'M'+'L'.join(f'{x*10:.1f} {y*10*r:.1f}' for x,y in map(f,P))
json.dump({k:tr(L[k]) for k in L}|dict(alto=round(1000*r,1),boca=f(json.load(open('consola.json'))['boca'])[1].item(),aspecto=f'{c.width}/{c.height}'),open('out/linea.json','w'));print(open('out/linea.json').read()[-160:])
for n in('rojo','crema','negro','oro','granate'):
    k=Image.open(f'cart-{n}.png');bb=k.getbbox();k=k.crop(bb) if n!='rojo' else k.crop(bb);k.save(f'out/cart-{n}.webp',quality=88,method=6);print(n,bb,k.size)
j=json.load(open('cart.json'));k=Image.open('cart-rojo.png');w,h=k.size;bb=k.getbbox();print({q:[round((v[0]*w-bb[0])/(bb[2]-bb[0])*100,2),round((v[1]*h-bb[1])/(bb[3]-bb[1])*100,2)] for q,v in j.items()})
