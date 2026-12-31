# Nuevo valor de las respuestas (31 dic 2026): pesa más lo poco que se recuerda al jugador (partidos, goles, años desde que se fue) que su puesto en la lista.
exec(open('/tmp/ner2/base.py').read())
import json,sys
raw=open('/tmp/ner2/datos_v15.js').read();W=json.loads(raw.split('window.NERVION=')[1].rstrip().rstrip(';'));G=W['G']
SUELO={'Odysseas Vlachodimos':5.0,'César Azpilicueta':5.3,'Isaac Romero':5.7,'Juanlu Sánchez':5.7,'José Ángel Carmona':5.4,'Kike Salas':5.6,'Lucien Agoumé':5.2,'Djibril Sow':5.2,'Rubén Vargas':5.2,'Gabriel Suazo':5.0,'Chidera Ejuke':5.0,'Akor Adams':5.3,'Batista Mendy':4.2,'Adnan Januzaj':4.9,'Tanguy Nianzou':5.1,'Marcão':4.9,'Peque Fernández':4.7,'Ørjan Nyland':5.2,'Fábio Cardoso':3.3,'Andrés Castrín':3.8,'Oso':4.4,'Alexis Sánchez':5.8,'Alfon González':4.0,'Manu Bueno':4.0,'Saúl Ñíguez':5.2,'Diego López':3.6,'Salvatore Sirigu':3.0,
 'Neal Maupay':4.2,'Miguel Sierra':3.4,'Álvaro García Pascual':3.7,'Juan Iglesias':4.7,'Julio Díaz':3.7,'Fran González':3.0,'Robbie Ure':5.0,'Giorgi Kochorashvili':4.8,'Youssouf Fofana':4.8,'Lucas Stassin':4.4,'Félix Correia':4.6,'Jon Guridi':4.6,'Arouna Sangante':4.4,'Manuel Ángel':2.4,'Nico Guillén':3.0,'Iker Muñoz':2.2,'Ibra Sow':2,'Jesuly':2,'Tamiou Kpebane':2,'Marc Scuri':2,'Adrián Pérez':2}
def recuerdo(n):
    f=0
    if n in por:
        i=por[n];f=fam(i);u=ult[i] or '05/06';a=max(0,26-int(u[:2])-3)
        f-=min(1.5,.12*a)*min(1,max(0,(6-f)/2.2))
    return max(f,SUELO.get(n,0))
TOP=8777;J_=set(por)|set(SUELO)
for d in W['dias']:
    for q in d:
        L=q[2];E=[(L[k],L[k+1]) for k in range(0,len(L),2)];n=len(E);jug=sum(G[g][0] in J_ for g,_ in E)
        if jug==n:
            E=sorted(((g,recuerdo(G[g][0])) for g,_ in E),key=lambda x:-x[1]);a=min(7,E[0][1]);b=max(2.2,E[-1][1]);o=[]
            for r,(g,f) in enumerate(E):
                x=.3*r/(n-1)+.7*min(1,max(0,(a-f)/((a-b) or 1)));o+=[g,TOP if x>=.93 else round(1000+(TOP-1000)*x**.92)]
        else:
            o=[]
            for g,v in E: x=(max(0,v-1000)/7777)**(1/1.05);o+=[g,TOP if x>=.93 else round(1000+(TOP-1000)*x**.8)]
        q[2]=o
json.dump(W,open('/tmp/ner2/v16.json','w'),ensure_ascii=False)
if __name__=='__main__':
    O=json.loads(raw.split('window.NERVION=')[1].rstrip().rstrip(';'));v=[x for d in W['dias'] for q in d for x in q[2][1::2]]
    print('reparto',[sum(a<=x<b for x in v) for a,b in((0,2000),(2000,3500),(3500,5000),(5000,6500),(6500,8000),(8000,9000))],[(z,G[z][0]) for z in range(0)])
    for d in W['dias']:
        for q in d:
            if re.search('central que|portero que|Real Madrid|delantero centro que|temporada 2012-13|Di un argentino|en el Málaga|más de 200|equipo italiano|presidente|campeón del mundo|temporada 2024|20 goles',q[0]): print('##',q[0],'\n ',', '.join(f'{G[q[2][k]][0]} {q[2][k+1]}' for k in range(0,len(q[2]),2)))
