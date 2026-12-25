#!/usr/bin/env python3
"""Hoy en Nervión: lee los canales RSS públicos de los medios, junta los titulares que hablan de lo mismo
y deja noticias.json. Solo titular, medio, hora y enlace: ni textos ni fotos de nadie."""
import json,re,sys,html,time,hashlib,unicodedata,urllib.request
from concurrent.futures import ThreadPoolExecutor
from email.utils import parsedate_to_datetime
from datetime import datetime,timezone
import xml.etree.ElementTree as ET
# medio, canal, ¿es solo del Sevilla?
F=[('Vamos Mi Sevilla','https://www.vamosmisevillafc.com/feed/',1),('ElDesmarque','https://www.eldesmarque.com/sevilla/sevilla-futbol-club/feed/',1),('ElDesmarque','https://www.eldesmarque.com/rss/futbol/sevilla-fc',1),
('La Colina de Nervión','https://www.lacolinadenervion.com/feed/',1),('Orgullo Biri','https://orgullobiri.com/feed/',1),('ElSevillista','https://www.elsevillista.es/feeds/posts/default?alt=rss',1),('ElSevillista.net','https://www.elsevillista.net/feeds/posts/default?alt=rss',1),
('Marca','https://e00-marca.uecdn.es/rss/futbol/sevilla.xml',1),('Marca','https://objetos.estaticos-marca.com/rss/futbol/sevilla.xml',1),('AS','https://feeds.as.com/mrss-s/list/as/site/as.com/tag/sevilla_fc_a',1),('AS','https://as.com/rss/tags/sevilla_fc_a.xml',1),
('Diario de Sevilla','https://www.diariodesevilla.es/rss/sevillafc/',1),('Estadio Deportivo','https://www.estadiodeportivo.com/rss/sevilla-fc.xml',1),('Estadio Deportivo','https://www.estadiodeportivo.com/rss/futbol/sevilla-fc/',1),('ABC de Sevilla','https://www.abc.es/rss/2.0/deportes/sevilla-fc/',1),('ABC de Sevilla','https://www.abc.es/rss/feeds/abc_SevillaFC.xml',1),
('Mundo Deportivo','https://www.mundodeportivo.com/rss/futbol/sevilla-fc',1),('Sport','https://www.sport.es/es/rss/sevilla/rss.xml',1),('Muchodeporte','https://www.muchodeporte.com/rss/sevilla_fc.xml',1),('Muchodeporte','https://www.muchodeporte.com/feed/',0),('El Correo de Andalucía','https://www.elcorreoweb.es/rss/section/1220025',0),('Superdeporte','https://www.estadiodeportivo.com/feed/',0)]
UA='CastaYCoraje/1.0 (+https://castaycorajesvq.github.io/App/; titulares con enlace al medio)'
SEV=re.compile(r'sevill|nervi[oó]n|pizju[aá]n|\bbiris\b',re.I);FUERA=re.compile(r'apuesta|cuota|pron[oó]stico|casino|hor[oó]scopo|loter[ií]a|c[oó]digo promocional',re.I)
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
            if not t or not l.startswith('http') or FUERA.search(t) or (not solo and not SEV.search(t+' '+l)): continue
            o.append(dict(m=m,t=t,l=l.split('?utm')[0],h=int(h.timestamp())))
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
    ah=int(time.time());E=[];N=[];vis=set();ok=set()
    with ThreadPoolExecutor(8) as p: R=list(p.map(baja,F))
    for m,u,e,o in R:
        E.append([m,u,e,len(o)])
        if o and m in ok: continue
        if o: ok.add(m)
        for n in o:
            if n['l'] in vis or not ah-48*3600<n['h']<ah+900: continue
            vis.add(n['l']);N.append(n)
    N.sort(key=lambda n:-n['h']);S=[]
    for g in junta(N):
        por={}
        for n in g['n']: por.setdefault(n['m'],n)
        L=sorted(por.values(),key=lambda n:-n['h']);id_=hashlib.sha1(min(g['n'],key=lambda n:n['h'])['l'].encode()).hexdigest()[:10]
        edad=(ah-L[0]['h'])/3600;S.append(dict(id=id_,t=L[0]['t'],h=L[0]['h'],n=len(L),p=round(len(L)*10-edad*.55,2),f=[dict(m=n['m'],t=n['t'],l=n['l'],h=n['h']) for n in L]))
    S.sort(key=lambda s:-s['p'])
    if not S: print('sin noticias',E);sys.exit(1)
    json.dump(dict(a=ah,temas=S[:40],canales=E),open(sal,'w'),ensure_ascii=False,separators=(',',':'))
    for e in E: print(*e)
    for s in S[:12]: print(s['n'],s['t'],[q['m'] for q in s['f']])
if __name__=='__main__': main(sys.argv[1] if len(sys.argv)>1 else 'noticias.json')
