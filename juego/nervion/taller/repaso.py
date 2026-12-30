# Repaso de respuestas (30 dic 2026): plantillas cruzadas con Wikipedia, traspasos y fichas de los nuevos. Añade sin mover los valores que ya había.
exec(open('/tmp/ner2/base.py').read())
import json
F0='/tmp/ner2/datos_v11.js';raw=open(F0).read();W=json.loads(raw.split('window.NERVION=')[1].rstrip().rstrip(';'));G=W['G'];gi={g[0]:i for i,g in enumerate(G)}
A=lambda x:''.join(c for c in U.normalize('NFD',x.lower()) if not U.combining(c))
N={'Neal Maupay':('',4.0),'Miguel Sierra':('miguel angel sierra',3.2),'Álvaro García Pascual':('garcia pascual|pascual',3.8),'Juan Iglesias':('',4.2),'Julio Díaz':('julio',3.0),'Fran González':('francisco gonzalez',2.5),'Robbie Ure':('robbie|robby ure',4.5),'Giorgi Kochorashvili':('kocho|giorgi|kochorasvili|kochorashvilli|cochorasvili',4.4),'Youssouf Fofana':('youssouf',4.4),'Lucas Stassin':('stasin',3.6),'Félix Correia':('felix',4.1),'Jon Guridi':('jon',4.1),'Arouna Sangante':('sangante',3.6),'Manuel Ángel':('',1.2),'Nico Guillén':('nicolas guillen|nico',2.2),'Iker Muñoz':('iker',1.3),'Ibra Sow':('ibrahima sow|ibra',1.0),'Jesuly':('',1.0),'Tamiou Kpebane':('tamiou',.8),'Marc Scuri':('',1.0),'Adrián Pérez':('adri perez',.9)}
for n,(a,f) in N.items(): assert n not in gi;gi[n]=len(G);G.append([n,a,2])
fa=lambda n:N[n][1] if n in N else fam(por[n]) if n in por else 0
Q=[q for d in W['dias'] for q in d];log={}
def busca(t):
    r=[q for q in Q if t in q[0]];assert len(r)==1,(t,len(r));return r[0]
def mete(t,*ns):
    q=busca(t);L=q[2]
    for n in ns:
        i=gi[n]
        if i in L[::2]: continue
        k=0
        while k<len(L) and fa(G[L[k]][0])>=fa(n): k+=2
        a=L[k-1] if k else 1000;b=L[k+1] if k<len(L) else None
        L[k:k]=[i,8777 if b is None else round((a+b)/2)];log.setdefault(q[0],[]).append('+'+n)
def quita(t,*ns):
    q=busca(t);L=q[2]
    for n in ns: k=L[::2].index(gi[n])*2;del L[k:k+2];log.setdefault(q[0],[]).append('-'+n)
CAN=['Miguel Sierra','Álvaro García Pascual','Manuel Ángel','Nico Guillén','Iker Muñoz','Ibra Sow','Jesuly','Tamiou Kpebane','Marc Scuri','Adrián Pérez']
# --- los seis primeros días
mete('delantero o extremo que',*'Neal Maupay|Miguel Sierra|Álvaro García Pascual|Robbie Ure|Lucas Stassin|Félix Correia|Manuel Ángel|Ibra Sow|Jesuly|Marc Scuri|Franco Vázquez|Isco|Denis Suárez|Luis Alberto|Gaël Kakuta'.split('|'))
mete('Di un argentino','Neal Maupay')
mete('portero que','Fran González')
mete('marcara en una final europea','Diego Carlos')
mete('lateral, derecho',*'Juan Iglesias|Julio Díaz|Arouna Sangante|Marc Scuri|Adrián Pérez|Gabriel Mercado|Aleix Vidal|José Crespo|Martín Cáceres|Sergio Sánchez|César Azpilicueta|Khalid Boulahrouz|Ivica Dragutinovic|Timothée Kolodziejczak|Kike Salas|Jon Guridi'.split('|'))
mete('canterano que llegara',*CAN,'Federico Fazio')
mete('20 goles o más','Isaac Romero')
mete('Di un francés','Neal Maupay','Youssouf Fofana','Arouna Sangante')
mete('jugara en el Real Madrid','Álvaro Negredo','David Cobeño','Fran González')
mete('Di un central',*'Arouna Sangante|Iker Muñoz|Tamiou Kpebane|Nico Guillén|Fernando|Genaro Rodríguez|Juan Iglesias'.split('|'))
mete('país africano',*'Arouna Sangante|Youssouf Fofana|Ibra Sow|Tamiou Kpebane'.split('|'))
mete('más de 200',*'Joan Jordán|Youssef En-Nesyri|Franco Vázquez'.split('|'))
MED='Giorgi Kochorashvili|Youssouf Fofana|Jon Guridi|Nico Guillén|Gary Medel'.split('|')
mete('Di un centrocampista que',*MED,*'Miguel Sierra|Daniel Carriço|Jesús Navas|Diego Capel|Vitolo|Pablo Sarabia|Papu Gómez|Diego Perotti|Adriano|Fernando Sales|Antonio Puerta|Alejandro Alfaro|Emiliano Armenteros|Joaquín Correa|Manu del Moral|Peque Fernández|Suso'.split('|'))
mete('Atlético de Madrid','Bono','Julio Díaz')
mete('jugara en el Villarreal','Martín Cáceres','Alfon González')
# --- temporadas y debuts
mete('temporada 2015-16','Diogo Figueiras');mete('temporada 2024-25','Mateo Mejía','Álvaro García Pascual')
mete('de 2015 en adelante',*CAN)
mete('entre 2019 y 2022') 
mete('provincia de Sevilla') if 0 else None
mete('andaluz del Sevilla','Álvaro García Pascual','Miguel Sierra')
mete('español del Sevilla nacido fuera','Juan Iglesias','Julio Díaz','Fran González','Jon Guridi')
mete('más de 100',*'Juanlu Sánchez|Kike Salas|Lucien Agoumé|Djibril Sow|José Ángel Carmona'.split('|'))
mete('45 partidos','Daniel Carriço')
# --- puestos
CF='Neal Maupay|Robbie Ure|Lucas Stassin|Álvaro García Pascual|Ibra Sow|Miguel Sierra|Lucas Ocampos|Franco Vázquez|Dodi Lukébakio|Papu Gómez|José Antonio Reyes'.split('|')
mete('Di un delantero centro',*CF[:6])
mete('Di un extremo',*'Félix Correia|Manuel Ángel|Jesuly|Miguel Sierra|Marc Scuri|Alexis Sánchez|Anthony Martial|Luis Alberto|Gaël Kakuta|Bryan Rabello|Walter Montoya|Manu del Moral|Peque Fernández|Iván Romero|Isco|Antonio Puerta|Franco Vázquez|Rafa Mir'.split('|'))
mete('Di un lateral derecho',*'Juan Iglesias|Arouna Sangante|Adrián Pérez|Marc Scuri|Sergio Sánchez|César Azpilicueta|Khalid Boulahrouz|Jon Guridi'.split('|'))
mete('Di un lateral izquierdo',*'Julio Díaz|Juan Iglesias'.split('|'))
mete('Di un mediocentro',*'Giorgi Kochorashvili|Youssouf Fofana|Jon Guridi|Nico Guillén|Denis Suárez|Franco Vázquez|Hannibal|Stanis Idumbo|Óscar Rodríguez|Duda|Daniel Carriço|Bryan Rabello|Papu Gómez|Isco|Luis Alberto|Ganso'.split('|'))
mete('Di un mediapunta',*'Vitolo|José Antonio Reyes|Munir El Haddadi|Alexis Sánchez|Miguel Sierra|Jon Guridi|Manu Bueno|Enzo Maresca|Vicente Iborra|Seydou Keita|Michael Krohn-Dehli|Erik Lamela|Ivan Rakitic'.split('|'))
mete('Di un portero extranjero')
mete('Di un defensa extranjero','Arouna Sangante','Tamiou Kpebane','Nemanja Gudelj')
mete('centrocampista extranjero',*'Giorgi Kochorashvili|Youssouf Fofana|Gary Medel|Daniel Carriço|Papu Gómez|Diego Perotti|Adriano|Joaquín Correa|Luciano Vietto|Erik Lamela|Lautaro Acosta|Emiliano Armenteros'.split('|'))
mete('delantero o extremo español',*'Miguel Sierra|Álvaro García Pascual|Manuel Ángel|Jesuly|Marc Scuri|Isco|Denis Suárez|Denis Cheryshev|Mateo Mejía|Leandro Antonetti|Luis Alberto|Antonio Puerta'.split('|'))
mete('Di un zurdo','Julio Díaz','Andrés Castrín','Miguel Sierra')
quita('Di un zurdo',*[n for n in ('Diego Perotti',) if gi[n] in busca('Di un zurdo')[2][::2]])
alt=lambda i:float(F.height[i]) if i>0 and str(F.height[i])!='nan' else 0
mete('1,90 o más',*[nm[i] for i in ids if 188<=alt(i)<190],*'Marius Stankevicius|Álvaro García Pascual|Robbie Ure|Arouna Sangante|Diego Carlos|Geoffrey Kondogbia'.split('|'))
mete('1,72 o menos',*[nm[i] for i in ids if 172<alt(i)<175],*'Piotr Trochowski|Julio Díaz|Neal Maupay|Benoît Trémoulinas|Luciano Vietto|Diogo Figueiras|Mateo Mejía'.split('|'))
mete('Di un portugués','Félix Correia');mete('Di un belga o','Lucas Stassin');mete('Di un alemán','Tamiou Kpebane')
# --- equipos de un país: vale cualquier categoría y cualquier torneo
PA=pd.read_csv(D+'player_performances.csv',low_memory=False,usecols=['player_id','competition_id','team_id','team_name','nb_on_pitch'])
PA=PA[PA.player_id.isin(ids)&(PA.nb_on_pitch>0)]
RES=r"Reserve|U\d\d|Primavera|Youth|Montevideo|Jugend"
T2={'inglesa':('inglés',['GB1','GB2','EFD2','CLO']),'italiana':('italiano',['IT1','IT2']),'francesa':('francés',['FR1','FR2']),'alemana':('alemán',['L1','L2']),'turca':('turco',['TR1','TR2']),'holandesa':('holandés',['NL1','NL2']),'portuguesa':('portugués',['PO1','PO2','POT1']),'griega':('griego',['GR1','GR2','GRS2']),'belga':('belga',['BE1','BE2','EJPL']),'argentina':('argentino',['ARG1','ARGC','AR1N','ARG2']),'brasileña':('brasileño',['BRA1','BRA2','BRA3']),'mexicana':('mexicano',['MEX1','MEXA','MEX2','MEXB'])}
MAS={'inglesa':'Neal Maupay|Juanlu Sánchez|Loïc Badé|Javier Chevantón|Marko Dmitrovic|Juan Muñoz|Marko Marin','italiana':'Youssouf Fofana|Félix Correia|Djibril Sow|Akor Adams|Federico Gattoni|Denis Cheryshev|Diego Carlos|José Campaña|Antonio Luna','francesa':'Neal Maupay|Youssouf Fofana|Lucas Stassin|Félix Correia|Arouna Sangante|Tanguy Nianzou|Oso|Stanis Idumbo','alemana':'Albert Sambi Lokonga|Andrés Palop','turca':'Wissam Ben Yedder|Matías Kranevitter|Gaël Kakuta|Diego Carlos','holandesa':'Félix Correia|Antonio Cotán','portuguesa':'Félix Correia|Giorgi Kochorashvili|Dodi Lukébakio|Joan Jordán|Juan Muñoz|Genaro Rodríguez|Alfonso Pastor|Leandro Antonetti|Duda','griega':'Rafa Mir|Alejandro Arribas|Grzegorz Krychowiak|Miroslav Stevanovic|Denis Cheryshev','belga':'Robbie Ure|Lucas Stassin|Federico Gattoni|Hiroshi Ibusuki','argentina':'Aldo Duscher|Federico Fazio','brasileña':'','mexicana':'Anthony Martial'}
for k,(adj,c) in T2.items():
    tt=set(PA[PA.competition_id.isin(c)&~PA.team_name.fillna('').str.contains(RES)].team_id)
    # equipos invitados de otro país fuera: solo los que juegan esa liga
    g=PA[PA.team_id.isin(tt)&PA.competition_id.isin(c)]
    t='en la liga '+k
    mete(t,*sorted({nm[int(i)] for i in g.player_id}),*[x for x in MAS[k].split('|') if x])
quita('en la liga inglesa','Luís Fabiano');quita('en la liga griega','Diego Capel');quita('en la liga portuguesa','Didier Zokora')
# --- clubes
for t,ns in {'el Oporto, el Benfica':'Félix Correia|Giorgi Kochorashvili|Dodi Lukébakio','Boca o River':'Federico Gattoni','Racing de San':'Pablo Alfaro','el Almería':'Daniel Carriço','el Rayo':'Adrià Pedrosa','el Getafe':'Juan Iglesias','el Levante':'Giorgi Kochorashvili','el Granada':'Alberto Flores|Miguel Layún','Marsella':'Neal Maupay|Youssouf Fofana|Stanis Idumbo','Milan o':'Youssouf Fofana','el Cádiz':'Álvaro García Pascual','el Valladolid':'Juan Iglesias'}.items(): mete(t,*ns.split('|'))
# --- goles y números (las previas también son Europa)
def gol(*c): return [nm[int(i)] for i in m[m.competition_id.isin(c)&(m.goals>0)].player_id.unique()]
mete('marcara en Champions',*gol('CL','CLQ'),'Luciano Vietto','Simon Kjaer')
mete('marcara en la UEFA',*gol('EL','UEFA','ELQ','UEQ'),'Marko Marin','Raul Rusescu','Daniel Carriço','Maxime Gonalons','Guilherme Arana')
mete('Copa del Rey',*'Luciano Vietto|Diogo Figueiras|Kike Salas|Alfon González|Adnan Januzaj|Isaac Romero|Peque Fernández|Tamiou Kpebane|Robbie Ure|Chidera Ejuke'.split('|'))
mete('10 goles o más','Luciano Vietto','Akor Adams')
mete('de penalti con','Alexis Sánchez','Akor Adams')
mete('seis temporadas','José Ángel Carmona','Javi Varas')
quita('cinco partidos','Oso')
mete('cinco partidos',*'Mateo Mejía|Alberto Collado|Alberto Flores|Fran González|Manuel Ángel|Iker Muñoz|Ibra Sow|Jesuly|Tamiou Kpebane|Marc Scuri|Adrián Pérez'.split('|'))
mete('solo estuviera una temporada','Alexis Sánchez','Batista Mendy','Isco')
mete('pagara 10',*'Kévin Gameiro|Nolito|Ganso|Wissam Ben Yedder|Aleix Vidal|Didier Zokora'.split('|'))
mete('vendiera por 15',*'Akor Adams|Seydou Keita|Gary Medel|Lucas Ocampos'.split('|')[:3])
mete('Copa América','Joaquín Correa')
i=gi.get('Ernesto Marcucci');mete('entrenador extranjero','Ernesto Marcucci')
# --- puestos que cambiaron con los años, y el gol de Palop en Donetsk
mete('Di un central','Jules Koundé','Fernando Navarro')
mete('marcara en la UEFA','Andrés Palop')
mete('Di un extremo',*'Marcos Acuña|Dani Alves|Juanlu Sánchez|Oso|Luis Muriel|Munir El Haddadi|Pablo Sarabia|Joaquín Correa|Franco Vázquez|Iago Aspas'.split('|'))
mete('Di un centrocampista que','Coke','Marcos Acuña','Aleix Vidal','Federico Fazio')
mete('Di un mediocentro','Federico Fazio','Isco')
mete('Di un mediapunta','Frédéric Kanouté','Coke','Iago Aspas','Wissam Ben Yedder','Lucas Ocampos')
mete('Di un lateral derecho','Aleix Vidal')
mete('Di un defensa extranjero','Diego Perotti') if 0 else None
# --- iniciales
for q in Q:
    x=re.search('empiece por ([A-Z])$',q[0])
    if x:
        mete(q[0],*[n for n in N if any(w.startswith(x[1].lower()) for w in A(n).replace('-',' ').split())])
# --- redacción: la ventana llega hasta hoy, y «equipo de un país» en vez de «liga»
for q in Q:
    a=list(q[:2])
    for k in(0,1):
        q[k]=q[k].replace('Que jugara aquí entre 2005 y 2025','Que jugara aquí desde 2005').replace('entre 2005 y 2025','desde 2005').replace('Hasta 2025','')
    q[1]=q[1].replace('Jugadores desde 2005','Jugadores del Sevilla desde 2005')
    if 'llegara al primer equipo' in q[0]: q[0]='Di un canterano que llegara al primer equipo de 2005 en adelante'
    if '1,90' in q[0] or '1,72' in q[0]: q[1]='Jugadores desde 2005. Centímetro arriba, centímetro abajo'
    x=re.search(r'jugara en la liga (\S+)',q[0])
    if x: q[0]=f'Di un sevillista que también jugara en un equipo {T2[x[1]][0]}';q[1]='Jugadores del Sevilla desde 2005. Vale cualquier categoría'
    if 'penalti con' in q[0] or 'seis temporadas' in q[0] or 'más de 100' in q[0]: pass
for q in Q:
    assert len(q[2])%2==0 and len(set(q[2][::2]))==len(q[2])//2 and q[2][-1]<=8777
open('/tmp/ner2/datos_v12.js','w').write(raw.split('window.NERVION=')[0]+'window.NERVION='+json.dumps(W,ensure_ascii=False,separators=(',',':'))+';\n')
print(sum(len(v) for v in log.values()),'cambios en',len(log),'preguntas; respuestas',sum(len(q[2])//2 for q in Q))
open('/tmp/ner2/log.txt','w').write('\n'.join(k+': '+' '.join(v) for k,v in log.items()))
print({q[0] for q in Q if '2025' in q[0]+q[1]})

for q in Q:
    v=q[2][1::2];assert all(a<=b for a,b in zip(v,v[1:])),q[0]
