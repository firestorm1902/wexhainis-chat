#!/bin/sh
# Vereinssticker bauen: draw.js (SVG, t = 0..1) → 32 Bilder → ../{Name}.webp (160 px, Chat) und ../wa/{Name}.webp (512 px, höchstens 500 KB: WhatsApp und GIF).
# Aufruf: build.sh [Name …], ohne Namen alle. Vorhandene 160-px-Dateien bleiben, außer mit NEU=1 (dann wex-ae-1 in sw.js hochzählen).
cd "$(dirname "$0")" && mkdir -p ../wa && T=$(mktemp -d) && export T && node -e "
const {chromium}=require('playwright'),D=require('./draw'),fs=require('fs'),W=process.argv.slice(1),Q=Object.keys(D).filter(k=>!W.length||W.includes(k)),F=fs.readFileSync('oswald.woff2').toString('base64');(async()=>{const b=await chromium.launch();await Promise.all([0,1,2].map(async()=>{const p=await b.newPage({viewport:{width:512,height:512}});await p.setContent('<style>@font-face{font-family:Oswald;font-weight:700;src:url(data:font/woff2;base64,'+F+')}*{margin:0}svg{display:block}</style><div id=x></div>');await p.evaluate(()=>document.fonts.load('700 20px Oswald'));let k;while(k=Q.shift()){fs.mkdirSync(process.env.T+'/'+k);for(let i=0;i<32;i++){await p.evaluate(([s,t])=>{const e=document.getElementById('x');e.innerHTML=s;const g=e.querySelector('[data-css]');if(g){const D=+g.dataset.css*1000;g.getAnimations({subtree:true}).forEach(a=>{a.pause();const c=a.effect.getComputedTiming(),P=c.duration*(/alternate/.test(c.direction)?2:1),n=Math.max(1,Math.round(D/P)),d=c.delay;a.currentTime=d+(((t*n-d/P)%1+1)%1)*P})}},[D[k](i/32),i/32]);await p.screenshot({path:process.env.T+'/'+k+'/'+String(i).padStart(2,'0')+'.png',omitBackground:true})}}}));await b.close()})()" "$@" && python3 -c "
import glob,os
from multiprocessing import Pool
from PIL import Image
SLOW={'buh':85,'tuschel':92,'polonaise':95,'schwirrt':85,'blick':85,'kreis':110,'selfie':95,'nacht':95,'neujahr':90,'streit':90,'welle':80,'cool':85,'regen':80,'frage':85,'morgen':85,**dict.fromkeys('kasse umleitung pokal uhr film tippt kisten album striche'.split(),81),'schlaeft':100,'schwarm':110,'laola':95,'krone':90,'batman':90,'putzt':80,'kaffee':85,'flieger':85,**dict.fromkeys('liest engel sonne badet astro kapitaen detektiv giesst'.split(),105),**dict.fromkeys('krank sorry ohje pirat handy fussball gleich'.split(),82),**dict.fromkeys('ruf drehmega drehchor dreh summ summduo summchor summblume zweischenk zweistreit zweischirm zweiauto pizza besser dabei alleprost wagen'.split(),88),**dict.fromkeys('zweischlaf zweipsst pyramide'.split(),105)}   # ms je Bild, sonst 66
def one(d):
    k=os.path.basename(d); P=[Image.open(f).convert('RGBA') for f in sorted(glob.glob(d+'/*.png'))]; ms=next((v for s,v in SLOW.items() if k.endswith(s) or k[:-1].endswith(s)),66); n='../'+k+'.webp'
    if not os.path.exists(n) or os.environ.get('NEU'):
        F=[f.resize((160,160),Image.LANCZOS) for f in P]; F[0].save(n,save_all=True,append_images=F[1:],duration=ms,loop=0,quality=45,alpha_quality=60,method=4)
    w='../wa/'+k+'.webp'
    for q in (34,22,12,5):
        if q==5: P=[f.resize((440,440),Image.LANCZOS).resize((512,512),Image.LANCZOS) for f in P]   # sehr viel Bewegung: etwas weicher
        P[0].save(w,save_all=True,append_images=P[1:],duration=ms,loop=0,quality=q,alpha_quality=10,method=6)
        if os.path.getsize(w)<480000: break
    return '%s %d KB, 512 px %d KB'%(k,os.path.getsize(n)//1024,os.path.getsize(w)//1024)
with Pool(4) as p:
    for l in p.imap(one,sorted(glob.glob(os.environ['T']+'/*'))): print(l,flush=True)" && rm -rf "$T"
