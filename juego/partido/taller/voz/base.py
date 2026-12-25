import sys;sys.argv=['x','']
exec(open('mezcla.py').read())
O='/home/claude/app/juego/partido/audio/'
def lecho(T,n,sem,brillo):   # masa de gente sin letra: cientos de voces habladas a la vez + aire
    d=rumor(T,n);e=rumor(T,n);e=np.roll(e[::-1],int(3.1*SR),0)*.0+np.roll(rumor(T,n//2),int(5*SR),0);x=d+e;a=rg.normal(0,1,(int(T*SR),2));a=np.stack([sosfilt(butter(2,[260,brillo],'band',fs=SR,output='sos'),a[:,c]) for c in(0,1)],1);m=1+.25*np.sin(2*np.pi*np.arange(len(a))/len(a)*3)+.15*np.sin(2*np.pi*np.arange(len(a))/len(a)*7);return x/x.std(),a/a.std()*m[:,None]
def ritmo(T,b,g):
    p=np.zeros((int(T*SR),2));B=60/b;n=int(round(T/B))
    for i in range(n):
        m=i%8
        if m in(0,2,4,5): pon(p,bombo(),i*B,.9*g)
        if m in(6,7): pon(p,palmas(60,.02),i*B,1.1*g);pon(p,bombo(80),i*B,.5*g)
    return p
T=32.
v,a=lecho(T,120,1,2400);x=v*.75+a*.30;x=rev(x,HC,.35);guarda('r_calle',x,56,.8)
b=ritmo(T,120,1.);y=v*.35+a*.6+rev(b,HE,.45)*2.6;y=rev(y,HE,.45)
for _ in range(16): s=silbido();q=rg.rand();pon(y,s[:,None]*np.array([1-q,q]),rg.uniform(0,T),rg.uniform(.1,.4))
guarda('r_estadio',y,72,.9)
c=rev(b,HC,.4)*2.2+v*.5+a*.25
for _ in range(9): s=silbido();q=rg.rand();pon(c,s[:,None]*np.array([1-q,q]),rg.uniform(0,T),rg.uniform(.1,.35))
guarda('r_previa',c,64,.85)
