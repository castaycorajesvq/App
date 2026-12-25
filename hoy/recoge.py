#!/usr/bin/env python3
"""Hoy en Nervión: lee los canales RSS públicos de los medios, junta los titulares que hablan de lo mismo
y deja noticias.json. Solo titular, medio, hora y enlace: ni textos ni fotos de nadie."""
import json,re,sys,html,time,hashlib,unicodedata,urllib.request
from concurrent.futures import ThreadPoolExecutor
from email.utils import parsedate_to_datetime
from datetime import datetime,timezone
import xml.etree.ElementTree as ET
# medio, canal y, si el canal mezcla deportes, el trozo de dirección que identifica al Sevilla. Solo medios que dejan leer su canal.
F=[('Vamos Mi Sevilla','https://www.vamosmisevillafc.com/feed/',''),('Orgullo Biri','https://orgullobiri.com/feed/',''),('ElSevillista','https://www.elsevillista.es/feeds/posts/default?alt=rss',''),
('Marca','https://e00-marca.uecdn.es/rss/futbol/sevilla.xml',''),('Diario de Sevilla','https://www.diariodesevilla.es/rss/sevillafc/',''),('Muchodeporte','https://www.muchodeporte.com/rss/sevilla_fc.xml','/sevilla-fc/'),('Muchodeporte','https://www.muchodeporte.com/feed/','/sevilla-fc/')]
UA='CastaYCoraje/1.0 (+https://castaycorajesvq.github.io/App/; titulares con enlace al medio)'
FUERA=re.compile(r'apuesta|cuota|pron[oó]stico|casino|hor[oó]scopo|loter[ií]a|c[oó]digo promocional',re.I)
TW=re.compile(r'(?:twitter|x)\.com/(\w{1,15})/status(?:es)?/(\d{17,20})')
def tuits(i):
    # tuits que el propio medio incrusta en su noticia; de cada cita cuenta el último enlace, que es el del tuit
    x=html.unescape(html.unescape(''.join((c.text or '') for c in i.iter())));o=[]
    for b in re.findall(r'<blockquote[^>]*twitter-tweet.*?</blockquote>',x,re.S) or ([x] if TW.search(x) else []):
        m=TW.findall(b)
        if m: o.append(m[-1])
    return o
def existe(u,i):
    # servicio oficial de X para incrustar: confirma que el tuit sigue publicado
    try: return bool(json.load(urllib.request.urlopen(urllib.request.Request('https://publish.twitter.com/oembed?omit_script=1&dnt=true&url=https://twitter.com/%s/status/%s'%(u,i),headers={'User-Agent':UA}),timeout=15)).get('html'))
    except Exception as e: print('tuit',u,i,type(e).__name__,getattr(e,'code',''));return False
def baja(f):
    m,u,solo=f
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':UA,'Accept':'application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.5'}),timeout=20);d=r.read(3_000_000)
        x=ET.fromstring(d.lstrip());o=[]
        for i in x.iter():
            if i.tag.split('}')[-1] not in('item','entry'): continue
            g={}
            for c in i:
                k=c.tag.split('}')[-1]
                if k=='link' and c.get('href'):
                    if c.get('rel','alternate')=='alternate': g['link']=c.get('href')
                elif k not in g: g[k]=(c.text or '').strip()
            t=re.sub(r'\s+',' ',html.unescape(html.unescape(re.sub('<[^>]+>','',g.get('title',''))))).strip();l=g.get('link','').strip();p=g.get('pubDate') or g.get('published') or g.get('updated') or g.get('date') or ''
            try: h=parsedate_to_datetime(p)
            except Exception:
                try: h=datetime.fromisoformat(p.replace('Z','+00:00'))
                except Exception: continue
            if h.tzinfo is None: h=h.replace(tzinfo=timezone.utc)
            if not t or not l.startswith('http') or FUERA.search(t) or solo not in l: continue
            o.append(dict(m=m,t=t,l=l.split('?utm')[0],h=int(h.timestamp()),x=tuits(i)))
        return m,u,'bien' if o else 'vacío',o
    except Exception as e: return m,u,f'{type(e).__name__} {getattr(e,"code","")}'.strip(),[]
PARA=set('el la los las un una unos unas de del al a en y e o u que se su sus con por para es ha han no si lo le les mas ya sin sobre ante tras entre este esta estos estas ser como cuando muy pero sevilla fc futbol club sevillista sevillistas nervion equipo partido jugador liga laliga hoy asi todo toda video oficial ultima hora dia ano anos nuevo nueva tras hace gran primer primera sanchez pizjuan ramon'.split())
def claves(t):
    t=''.join(c for c in unicodedata.normalize('NFD',t.lower()) if unicodedata.category(c)!='Mn');return {w[:7] for w in re.findall(r'[a-z0-9]{3,}',t) if w not in PARA}
def junta(N):
    from collections import Counter;import math
    K=[claves(n['t']) for n in N];df=Counter(w for k in K for w in k);T=len(N);peso=lambda s:sum(math.log((T+1)/df[w]) for w in s)
    G=[]
    for n,k in zip(N,K):
        mejor=None
        for g in G:
            c=max((peso(k&q)/max(1e-6,min(peso(k),peso(q))) if len(k&q)>=2 else 0) for q in g['k'])
            if c>=.46 and (mejor is None or c>mejor[0]) and abs(n['h']-g['n'][0]['h'])<36*3600: mejor=(c,g)
        if mejor: mejor[1]['n'].append(n);mejor[1]['k'].append(k)
        else: G.append({'n':[n],'k':[k]})
    return G
def main(sal):
    ah=int(time.time());E=[];N=[];vis=set()
    with ThreadPoolExecutor(8) as p: R=list(p.map(baja,F))
    for m,u,e,o in R:
        E.append([m,u,e,len(o)])
        for n in o:
            if n['l'] in vis or not ah-48*3600<n['h']<ah+900: continue
            vis.add(n['l']);N.append(n)
    N.sort(key=lambda n:-n['h']);S=[]
    for g in junta(N):
        por={}
        for n in g['n']: por.setdefault(n['m'],n)
        L=sorted(por.values(),key=lambda n:-n['h']);id_=hashlib.sha1(min(g['n'],key=lambda n:n['h'])['l'].encode()).hexdigest()[:10]
        edad=(ah-L[0]['h'])/3600;S.append(dict(id=id_,t=L[0]['t'],h=L[0]['h'],n=len(L),p=round(len(L)*10-edad*.55,2),f=[dict(i=hashlib.sha1(n['l'].encode()).hexdigest()[:10],m=n['m'],t=n['t'],l=n['l'],h=n['h']) for n in L]))
    S.sort(key=lambda s:-s['p'])
    X={}
    for s in S:
        for n in N:
            if any(n['l']==q['l'] for q in s['f']):
                for u,i in n['x']:
                    h=((int(i)>>22)+1288834974657)//1000            # la fecha va dentro del número del tuit
                    if ah-48*3600<h<ah+900:
                        q=X.setdefault(i,dict(u=u,i=i,h=h,m=[],t=n['t'],l=n['l'],k=s['n']))
                        if n['m'] not in q['m']: q['m'].append(n['m'])
                        q['k']=max(q['k'],s['n'])
    C=sorted(X.values(),key=lambda q:-(len(q['m'])*10+q['k']*5-(ah-q['h'])/3600*.55));print(len(C),'tuits');[print(' ',q['u'],q['i'],q['m'],q['k'],round((ah-q['h'])/3600),q['t']) for q in C]
    tu=next((q for q in C[:6] if existe(q['u'],q['i'])),None)
    if not S: print('sin noticias',E);sys.exit(1)
    json.dump(dict(a=ah,temas=S[:40],canales=E,tuit=tu),open(sal,'w'),ensure_ascii=False,separators=(',',':'))
    for e in E: print(*e)
    for s in S[:12]: print(s['n'],s['t'],[q['m'] for q in s['f']])
if __name__=='__main__': main(sys.argv[1] if len(sys.argv)>1 else 'noticias.json')
