# geometría + empaquetado + horno rápido
cd /tmp/p4; python3 mundo.py; python3 empaca.py | cut -c1-120; bash const.sh; cp tx/{ventanas,bajos}{,_e}.webp /home/claude/app/juego/pizjuan/tx/
for z in ${1:-B A}; do MUE=${2:-8} python3 horno.py $z 2>&1 | grep LISTO; python3 lm.py $z; done; echo FIN
