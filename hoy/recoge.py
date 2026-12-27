#!/usr/bin/env python3
"""Hoy en Nervión: lee los canales RSS públicos de los medios, junta los titulares que hablan de lo mismo
y deja noticias.json. Solo titular, medio, hora y enlace: ni textos ni fotos de nadie."""
import urllib.robotparser,os,json,re,sys,html,time,hashlib,unicodedata,urllib.request
from concurrent.futures import ThreadPoolExecutor
from email.utils import parsedate_to_datetime
from datetime import datetime,timezone
import urllib.error
import xml.etree.ElementTree as ET
# medio, canal y, si el canal mezcla deportes, el trozo de dirección que identifica al Sevilla. Solo medios que dejan leer su canal.
F=[('Vamos Mi Sevilla','https://www.vamosmisevillafc.com/feed/',''),('Orgullo Biri','https://orgullobiri.com/feed/',''),('ElSevillista','https://www.elsevillista.es/feeds/posts/default?alt=rss',''),
('Marca','https://e00-marca.uecdn.es/rss/futbol/sevilla.xml',''),('AS','https://feeds.as.com/mrss-s/list/as/site/as.com/tag/sevilla_futbol_club_a/','sevilla'),('Diario de Sevilla','https://www.diariodesevilla.es/rss/sevillafc/',''),('Muchodeporte','https://www.muchodeporte.com/rss/sevilla_fc.xml','/sevilla-fc/'),('Muchodeporte','https://www.muchodeporte.com/feed/','/sevilla-fc/')]
UA='CastaYCoraje/1.0 (+https://castaycorajesvq.github.io/App/; titulares con enlace al medio)'
FUERA=re.compile(r'apuesta|cuota|pron[oó]stico|casino|hor[oó]scopo|loter[ií]a|c[oó]digo promocional',re.I)
TW=re.compile(r'(?:twitter|x)\.com/(\w{1,15})/status(?:es)?/(\d{17,20})');TI=re.compile(r'(?:data-tweet-?id=["\']|Tweet\.html\?[^"\'\s]*?\bid=)(\d{17,20})',re.I)
RB={}
def permite(u):
    # lo que diga el robots.txt de cada medio
    b='/'.join(u.split('/')[:3])
    if b not in RB:
        r=urllib.robotparser.RobotFileParser()
        try: r.parse(urllib.request.urlopen(urllib.request.Request(b+'/robots.txt',headers={'User-Agent':UA}),timeout=15).read().decode('utf8','ignore').splitlines())
        except Exception: r=None
        RB[b]=r
    return RB[b] is not None and RB[b].can_fetch('CastaYCoraje',u)
def corta(t,n=170):
    # solo un extracto muy breve, el que el medio ofrece para compartir; el artículo se lee en su web
    t=re.sub(r'\s+',' ',re.sub('<[^>]+>',' ',re.sub(r'<(script|style)\b.*?</\1>',' ',html.unescape(html.unescape(t or '')),flags=re.S))).strip()
    t=re.sub(r'\s*(\[…\]|\[\.\.\.\]|\.\.\.|…)\s*$','…',t)
    t=re.sub(r'\s*(?:\.\.\.|…)?\s*(?:leer|seguir leyendo|continuar leyendo)(?: m[aá]s)?\s*[»…]*$','…',t,flags=re.I)
    if len(t)<=n: return t
    return t[:n].rsplit(' ',1)[0].rstrip(' ,;:.(«"')+'…'
def meta(x,*k):
    for n in k:
        for m in re.findall(r'<meta\b[^>]*>',x[:400000]):
            if re.search(r'(?:property|name)\s*=\s*["\']'+re.escape(n)+r'["\']',m):
                c=re.search(r'content\s*=\s*"([^"]*)"|content\s*=\s*\'([^\']*)\'',m)
                if c and (c[1] or c[2]): return (c[1] or c[2]).strip()
    return ''
def autor(x):
    for m in re.findall(r'<script[^>]*ld\+json[^>]*>(.*?)</script>',x,re.S):
        try: j=json.loads(m)
        except Exception: continue
        p=[j]
        while p:
            q=p.pop()
            if isinstance(q,list): p+=q
            elif isinstance(q,dict):
                if 'Article' in str(q.get('@type','')) and q.get('author'):
                    a=q['author'];a=a[0] if isinstance(a,list) and a else a
                    a=a.get('name','') if isinstance(a,dict) else a
                    if isinstance(a,list): a=a[0] if a else ''
                    if isinstance(a,str) and a: return a
                p+=[v for v in q.values() if isinstance(v,(list,dict))]
    return meta(x,'author')
# Medios que han dado permiso para leer el artículo completo en la ficha. Aquí solo se marca: el texto no se guarda, lo pide el móvil al medio al abrirlo.
PERMISO={'Orgullo Biri','Vamos Mi Sevilla'}
def mira(l):
    # de cada noticia: tuits incrustados, entradilla para compartir, firma y minutos de lectura. None = no se ha podido mirar
    try:
        if not permite(l): return dict(v=2,x=[],d='',a='',n=0)
        w=urllib.request.urlopen(urllib.request.Request(l,headers={'User-Agent':UA}),timeout=20).read(3_000_000).decode('utf8','ignore')
    except Exception as e: print('noticia',l,type(e).__name__,getattr(e,'code',''));return None
    x=html.unescape(w).replace('\\/','/');o=[]
    for b in re.findall(r'<blockquote[^>]*twitter-.*?</blockquote>',x,re.S):
        m=TW.findall(b)
        if m: o.append(list(m[-1]))
    o+=[['i',i] for i in TI.findall(x)]
    d={}
    for u,i in o: d.setdefault(i,[u,i])
    z=re.search(r'<article\b.*?</article>',w,re.S);n=sum(len(re.sub('<[^>]+>',' ',q).split()) for q in re.findall(r'<p\b[^>]*>(.*?)</p>',z[0] if z else w,re.S))
    a=re.sub(r'\s+',' ',html.unescape(autor(w))).strip()
    return dict(v=2,x=list(d.values())[:6],d=corta(meta(w,'og:description','description','twitter:description')),a=a if 3<len(a)<50 and not re.search(r'https?:|@|^admin',a,re.I) else '',n=max(1,round(n/220)) if 90<n<4000 else 0)
def existe(u,i,todo=False):
    # servicio oficial de X para incrustar: confirma que el tuit sigue publicado y dice de quién es
    try:
        j=json.load(urllib.request.urlopen(urllib.request.Request('https://publish.twitter.com/oembed?omit_script=1&dnt=true&url=https://twitter.com/%s/status/%s'%(u,i),headers={'User-Agent':UA}),timeout=15))
        m=re.search(r'<p[^>]*>(.*?)</p>',j.get('html',''),re.S)
        x=html.unescape(re.sub('<[^>]+>','',re.sub(r'<br\s*/?>','\n',m[1]))) if m else ''
        x=re.sub(r'\s*\n\s*','\n',re.sub(r'[^\S\n]+',' ',re.sub(r'(?:https?://|pic\.twitter\.com/|pic\.x\.com/)\S+','',x))).strip()
        v=int(bool(re.search(r'pic\.(?:twitter|x)\.com/|/(?:video|photo)/1',j.get('html',''))))      # lleva foto o vídeo: la web enseña el tuit incrustado de X
        if todo: return dict(v=v,u=j.get('author_url','').rstrip('/').split('/')[-1],x=x,a=j.get('author_name',''))      # elegido por el dueño: vale en cualquier idioma y aunque sea solo foto o vídeo
        if not re.search(r'<p[^>]*lang="es"',j.get('html','')): return None      # solo en español
        return dict(v=v,u=j.get('author_url','').rstrip('/').split('/')[-1],x=x,a=j.get('author_name','')) if len(x)>=12 else None   # solo foto o vídeo: se pasa al siguiente
    except Exception as e: print('tuit',u,i,type(e).__name__,getattr(e,'code',''));return None if getattr(e,'code',0) in(401,403,404,410) else 0   # 0 = X no contesta: no quiere decir que se haya borrado
def baja(f,otra=True):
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
            o.append(dict(m=m,r=corta(g.get('description') or g.get('summary') or ''),t=t,l=l.split('?utm')[0],h=int(h.timestamp())))
        return m,u,'bien' if o else 'vacío',o
    except urllib.error.HTTPError as e: return m,u,f'HTTP {e.code}',[]
    except Exception as e:
        if otra: time.sleep(4);return baja(f,False)
        return m,u,f'{type(e).__name__} {getattr(e,"code","")}'.strip(),[]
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
def ficha(n,V):
    v=V.get(n['l'],{});d=v.get('d') or n['r']
    if len(d)<30 or re.search(r'function\(|[{}<>]',d) or d.lower().rstrip('.…')==n['t'].lower().rstrip('.…'): d=''
    a=v.get('a','');a='' if a.lower()==n['m'].lower() else a
    return dict(d=d,a=a,n=v.get('n',0))
def gh(ruta,datos=None,metodo=None):
    q=urllib.request.Request('https://api.github.com/repos/'+os.environ['GITHUB_REPOSITORY']+ruta,data=json.dumps(datos).encode() if datos else None,method=metodo,headers={'Authorization':'Bearer '+os.environ['GH_TOKEN'],'Accept':'application/vnd.github+json','User-Agent':UA})
    return json.load(urllib.request.urlopen(q,timeout=15))
def elegidos(ah,antes):
    # tuits que comparte el dueño: cada uno es un aviso abierto en GitHub por su cuenta. Los de cualquier otra persona no se miran. Duran 48 horas o hasta que cierre el aviso.
    if not os.environ.get('GH_TOKEN'): return []
    try: I=gh('/issues?state=open&sort=created&direction=desc&per_page=50&creator='+os.environ['GITHUB_REPOSITORY_OWNER'])
    except Exception as e: print('avisos',type(e).__name__,getattr(e,'code',''));return [q for q in antes if q['p']>ah-48*3600]
    T=[];ya=set();V={q['i']:q for q in antes}
    def cierra(n,texto=None):
        try:
            if texto: gh('/issues/%d/comments'%n,dict(body=texto))
            gh('/issues/%d'%n,dict(state='closed'),'PATCH')
        except Exception as e: print('no se cierra',n,type(e).__name__,getattr(e,'code',''))
    for s in I:
        if 'pull_request' in s or s.get('author_association')!='OWNER': continue
        m=TW.search((s.get('body') or '')+' '+s['title'])
        if not m: continue                              # un aviso normal, sin tuit
        n=s['number'];p=int(datetime.fromisoformat(s['created_at'].replace('Z','+00:00')).timestamp());u,i=m[1],m[2]
        if p<ah-48*3600: cierra(n);continue
        if i in ya: cierra(n);continue
        a=existe(u,i,True)
        if a is None: cierra(n,'X no deja mostrar este tuit: puede estar borrado o ser de una cuenta privada.');continue
        if a==0:
            if i not in V: continue                     # X no contesta: se vuelve a probar en la siguiente pasada
            a={k:V[i].get(k,0) for k in 'uxav'}
        ya.add(i)
        if len(T)<5: T.append(dict(a,i=i,h=((int(i)>>22)+1288834974657)//1000,p=p,s=n))
    print(len(T),'elegidos');return T
def main(sal):
    ah=int(time.time());E=[];N=[];vis=set()
    with ThreadPoolExecutor(8) as p: R=list(p.map(baja,F))
    V={};A={};P={}
    try:
        P=json.load(open(sys.argv[2]));V={k:v for k,v in P.get('visto',{}).items() if isinstance(v,dict) and v.get('v')==2}
        for t in P.get('temas',[]):
            for f in t['f']: A.setdefault(f['m'],[]).append(dict(r=f.get('d',''),m=f['m'],t=f['t'],l=f['l'],h=f['h']))
    except Exception as e: print('sin memoria',type(e).__name__)
    bien={m for m,u,e,o in R if o}
    for m,u,e,o in R:
        E.append([m,u,e,len(o)])
        if m not in bien: o=A.pop(m,[])             # si un medio falla, vale lo que se leyó antes
        for n in o:
            if n['l'] in vis or not ah-48*3600<n['h']<ah+900: continue
            vis.add(n['l']);N.append(n)
    N.sort(key=lambda n:-n['h']);S=[]
    falta=[n['l'] for n in N if n['l'] not in V][:60]
    for l in falta: permite(l)
    with ThreadPoolExecutor(4) as p:
        for l,x in zip(falta,p.map(mira,falta)):
            if x is not None: V[l]=x
    V={n['l']:V[n['l']] for n in N if n['l'] in V}
    for g in junta(N):
        por={}
        for n in g['n']: por.setdefault(n['m'],n)
        L=sorted(por.values(),key=lambda n:-n['h']);id_=hashlib.sha1(min(g['n'],key=lambda n:n['h'])['l'].encode()).hexdigest()[:10]
        edad=(ah-L[0]['h'])/3600;S.append(dict(id=id_,t=L[0]['t'],h=L[0]['h'],n=len(L),p=round(len(L)*10-edad*1.0,2),f=[dict(i=hashlib.sha1(n['l'].encode()).hexdigest()[:10],m=n['m'],t=n['t'],l=n['l'],h=n['h'],**ficha(n,V),**({'c':1} if n['m'] in PERMISO else {})) for n in L]))
    S.sort(key=lambda s:-s['p'])
    X={}
    for s in S:
        for n in N:
            if any(n['l']==q['l'] for q in s['f']):
                for u,i in V.get(n['l'],{}).get('x',[]):
                    h=((int(i)>>22)+1288834974657)//1000            # la fecha va dentro del número del tuit
                    if ah-14*86400<h<ah+900:
                        q=X.setdefault(i,dict(u=u,i=i,h=h,m=[],t=n['t'],l=n['l'],k=s['n']))
                        if n['m'] not in q['m']: q['m'].append(n['m'])
                        q['k']=max(q['k'],s['n'])
    # manda lo de las últimas 48 horas; si en días flojos no hay nada, sigue el último bueno (hasta dos semanas), para que la tarjeta no desaparezca
    q=P.get('tuit') or {}
    if q.get('i') and q.get('x') and q['h']>ah-14*86400: X.setdefault(q['i'],q).update(x=q['x'],a=q.get('a',''),u=q['u'])
    C=sorted(X.values(),key=lambda q:-(len(q['m'])*10+q['k']*5-(ah-q['h'])/3600*.55));print(len(C),'tuits');[print(' ',q['u'],q['i'],q['m'],q['k'],round((ah-q['h'])/3600),q['t']) for q in C]
    tu=None;mejor=None;C=[q for q in C if q['h']>ah-48*3600][:12]+[None]+[q for q in C if q['h']<=ah-48*3600][:12]
    for q in C:                                    # entre los que enlazan los medios, mejor uno limpio que uno lleno de adornos
        if q is None:
            if tu: break                                # hay uno reciente
            continue
        a=existe(q['u'],q['i'])
        if a==0 and q.get('x'): a=dict(u=q['u'],x=q['x'],a=q.get('a',''),v=q.get('v',0))
        if not a: continue
        adorno=len(re.findall(r'[#@]\w',a['x']))+sum(1 for c in a['x'] if ord(c)>0x2190 and unicodedata.category(c) in('So','Lu','Ll'))/2
        nota=len(q['m'])*10+q['k']*3-(ah-q['h'])/3600*.55-min(12,max(0,adorno-2)*2)+(15 if re.search(r'sevill|nervi[oó]n|pizju[aá]n',a['x']+' '+a['a'],re.I) else 0)+(8 if a['u'].lower()=='sevillafc' else 0)
        print('  nota',round(nota,1),a['a'],a['x'][:90].replace('\n',' / '))
        if mejor is None or nota>mejor: mejor=nota;q.update(a);tu=q
    json.dump(dict(a=ah,temas=S[:40],canales=E,tuit=tu,tuits=elegidos(ah,P.get('tuits') or []),visto=V),open(sal,'w'),ensure_ascii=False,separators=(',',':'))
    for e in E: print(*e)
    for s in S[:12]: print(s['n'],s['t'],[q['m'] for q in s['f']])
if __name__=='__main__': main(sys.argv[1] if len(sys.argv)>1 else 'noticias.json')
