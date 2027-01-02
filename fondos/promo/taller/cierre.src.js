// Cierre con fecha para los fondos exclusivos (tlock sobre la baliza pública drand «quicknet»).
//   node cierre.cjs cifra <segundos unix>   < llave   > texto cerrado hasta esa fecha
//   node cierre.cjs abre promo.json abiertos.json     saca las llaves de los fondos cuya fecha ya ha llegado
const {timelockEncrypt,timelockDecrypt,Buffer:B}=require('tlock-js'),fs=require('fs');
const H='52db9ba70e0cc0f6eaf7803dd07447a1f5477735fd3f661792ba94600c84e971',GEN=1692803367,PER=3;
const info={public_key:'83cf0f2896adee7eb8b5f01fcad3912212c437e0073e911fb90022d3e760183c8c4b450b6a0a6c3ac6a5776a2d1064510d1fec758c921cc22b0e17e63aaf4bcb5ed66304de9cf809bd274ca73bab4af5a6e9c76a4bc09e76eae8991ef5ece45a',period:PER,genesis_time:GEN,hash:H,groupHash:'f477d5c89f21a17c863a7f937c6a6d15859414d2be09cd448d4279af331c5d3e',schemeID:'bls-unchained-g1-rfc9380',metadata:{beaconID:'quicknet'}};
const SITIOS=['https://api.drand.sh','https://api2.drand.sh','https://api3.drand.sh','https://drand.cloudflare.com'];
const pulso=async r=>{let e;if(process.env.PULSO)return JSON.parse(process.env.PULSO);for(const s of SITIOS)try{const a=await fetch(s+'/'+H+'/public/'+r,{signal:AbortSignal.timeout(8000)});if(a.ok)return await a.json();e=a.status}catch(x){e=x.message}throw new Error('sin baliza: '+e)};
const red={options:{disableBeaconVerification:false,noCache:false,chainVerificationParams:{chainHash:H,publicKey:info.public_key}},chain:()=>({baseUrl:SITIOS[0],info:async()=>info}),get:pulso,latest:()=>{throw new Error('no')}};
const ronda=t=>Math.ceil((t-GEN)/PER)+1;
(async()=>{const [,,que,a,b]=process.argv;
 if(que==='cifra'){process.stdout.write(await timelockEncrypt(ronda(+a),B.from(fs.readFileSync(0,'utf8').trim()),red));return}
 if(que==='abre'){const P=JSON.parse(fs.readFileSync(a,'utf8')),ahora=Date.now()/1000;let S={};try{S=JSON.parse(fs.readFileSync(b,'utf8'))}catch(x){}
  const o={};for(const f of P){if(S[f.id]){o[f.id]=S[f.id];continue}if(!f.cierre||ahora<f.abre+5)continue;
   try{const k=(await timelockDecrypt(f.cierre,red)).toString();if(!/^[A-Za-z0-9+/]{43}=$/.test(k))throw new Error('llave rara');o[f.id]=k;console.log('abierto',f.id)}catch(x){console.log('::warning::no se ha podido abrir',f.id,x.message)}}
  fs.writeFileSync(b,JSON.stringify(o));return}
 throw new Error('uso: cifra | abre')})().catch(e=>{console.error(e);process.exit(1)});
