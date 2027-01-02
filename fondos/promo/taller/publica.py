#!/usr/bin/env python3
"""Fondos exclusivos con código. El repositorio es público: el ORIGINAL y el CÓDIGO no se suben nunca, ni en un commit de paso.
Sube solo: una vista borrosa con marca de agua (.webp), el fondo cifrado (.bin) y su miniatura cifrada (.mini).
Con el código se saca la llave; y al llegar la fecha, el cierre (drand) la suelta y el fondo queda abierto para todos sin tocar nada.

  publica.py nuevo <imagen fuera del repo> "<Título>" [--x URL] [--dias 7 | --abre 2027-01-09T21:00] [--codigo XXXX] [--prueba]
  publica.py x <id> <URL de la publicación>      pone o cambia el enlace de X
  publica.py abre <id> <código>                  lo abre ya para todos
  publica.py quita <id>
Necesita: pip install pillow cryptography, y node."""
import argparse,base64,datetime,io,json,os,re,secrets,subprocess,sys,unicodedata
from zoneinfo import ZoneInfo
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
from PIL import Image,ImageFilter,ImageEnhance,ImageOps
T=os.path.dirname(os.path.abspath(__file__));P=os.path.dirname(T);REPO=os.path.dirname(os.path.dirname(P));J=os.path.join(P,'promo.json');IT=600000
b6=lambda b:base64.b64encode(b).decode()
lee=lambda:json.load(open(J)) if os.path.exists(J) else []
def guarda(L): open(J,'w').write(json.dumps(L,ensure_ascii=False,indent=1)+'\n')
norma=lambda c:re.sub('[^A-Z0-9]','',c.upper())
deriva=lambda c,sal:PBKDF2HMAC(hashes.SHA256(),32,sal,IT).derive(norma(c).encode())
def cifra(k,d,i): v=os.urandom(12);return v+AESGCM(k).encrypt(v,d,i.encode())
def tuit(u):
    m=re.search(r'(?:twitter|x)\.com/(\w{1,15})/status(?:es)?/(\d{15,20})',u or '')
    if not m: sys.exit('Ese enlace no es de una publicación de X')
    return f'https://x.com/{m[1]}/status/{m[2]}'
def vista(im):
    """540 px de ancho, sacada de una copia de 200: borrosa de verdad, no hay detalle que recuperar."""
    w=540;h=round(w*im.height/im.width);p=im.resize((200,round(200*im.height/im.width)),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.5)).resize((w,h),Image.BICUBIC)
    p=ImageEnhance.Brightness(p).enhance(.86).convert('RGBA');g=Image.open(os.path.join(REPO,'logo.png')).convert('RGBA');capa=Image.new('RGBA',(w*2,h*2));s=g.resize((124,124),Image.LANCZOS);s.putalpha(s.getchannel('A').point(lambda a:int(a*.36)))
    for f,y in enumerate(range(0,h*2,176)):
        for x in range(-90 if f%2 else 0,w*2,180): capa.alpha_composite(s,(max(x,0),y))
    capa=capa.rotate(24,Image.BICUBIC);p.alpha_composite(capa.crop((w//2,h//2,w//2+w,h//2+h)));return p.convert('RGB')
def webp(i,q): o=io.BytesIO();i.save(o,'WEBP',quality=q,method=6);return o.getvalue()
def nuevo(a):
    ruta=os.path.abspath(a.imagen)
    if ruta.startswith(REPO+os.sep): sys.exit('El original no puede estar dentro del repositorio: es público')
    d=open(ruta,'rb').read();im=Image.open(io.BytesIO(d));tipo=Image.MIME[im.format];im=ImageOps.exif_transpose(im).convert('RGB')
    tz=ZoneInfo('Europe/Madrid');ab=datetime.datetime.fromisoformat(a.abre).replace(tzinfo=tz) if a.abre else datetime.datetime.now(tz)+datetime.timedelta(days=a.dias)
    i=datetime.datetime.now(tz).strftime('%Y%m%d')+'-'+re.sub('[^a-z0-9]+','-',unicodedata.normalize('NFD',a.titulo.lower()).encode('ascii','ignore').decode()).strip('-')
    L=[f for f in lee() if f['id']!=i];abc='ABCDEFGHJKMNPQRSTUVWXYZ23456789';c=a.codigo or 'CYC-'+'-'.join(''.join(secrets.choice(abc) for _ in range(4)) for _ in range(2))
    if len(norma(c))<8: sys.exit('Código demasiado corto: se podría adivinar probando. Mínimo 8 letras o números, mejor al azar')
    k=os.urandom(32);sal=os.urandom(16);ext=os.path.splitext(ruta)[1].lower()
    open(f'{P}/{i}.bin','wb').write(cifra(k,d,i));m=im.copy();m.thumbnail((400,900));open(f'{P}/{i}.mini','wb').write(cifra(k,webp(m,82),i));open(f'{P}/{i}.webp','wb').write(webp(vista(im),72))
    cierre=subprocess.run(['node',T+'/cierre.cjs','cifra',str(int(ab.timestamp()))],input=b6(k),capture_output=True,text=True,check=True).stdout
    f=dict(id=i,titulo=a.titulo,archivo=re.sub(r'[^\w-]+','-',a.titulo).strip('-')+ext,tipo=tipo,w=im.width,h=im.height,abre=int(ab.timestamp()),sal=b6(sal),it=IT,llaves=[b6(cifra(deriva(c,sal),k,i))],cierre=cierre)
    if a.x: f['x']=tuit(a.x)
    if a.prueba: f['prueba']=1
    guarda([f]+L);print('id:',i,'\ncódigo (no lo guardes en el repo):',c,'\nse abre a todos:',ab.strftime('%d/%m/%Y %H:%M'),'hora de Madrid')
def busca(L,i):
    for f in L:
        if f['id']==i: return f
    sys.exit('No existe '+i)
z=argparse.ArgumentParser();s=z.add_subparsers(dest='que',required=True);n=s.add_parser('nuevo');n.add_argument('imagen');n.add_argument('titulo');n.add_argument('--x');n.add_argument('--dias',type=float,default=7);n.add_argument('--abre');n.add_argument('--codigo');n.add_argument('--prueba',action='store_true')
q=s.add_parser('x');q.add_argument('id');q.add_argument('url');q=s.add_parser('abre');q.add_argument('id');q.add_argument('codigo');q=s.add_parser('quita');q.add_argument('id');a=z.parse_args();L=lee()
if a.que=='nuevo': nuevo(a)
elif a.que=='x': busca(L,a.id)['x']=tuit(a.url);guarda(L)
elif a.que=='abre':
    f=busca(L,a.id);v=base64.b64decode(f['llaves'][0]);f['k']=b6(AESGCM(deriva(a.codigo,base64.b64decode(f['sal']))).decrypt(v[:12],v[12:],f['id'].encode()));guarda(L)
elif a.que=='quita':
    busca(L,a.id);guarda([f for f in L if f['id']!=a.id])
    for e in('bin','mini','webp'): os.path.exists(f'{P}/{a.id}.{e}') and os.remove(f'{P}/{a.id}.{e}')
