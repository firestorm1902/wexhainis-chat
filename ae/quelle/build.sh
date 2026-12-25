#!/bin/sh
# Vereinssticker bauen: draw.js (SVG, t = 0..1) → 32 Bilder → ../{Name}.webp. Aufruf: build.sh [Name …], ohne Namen alle
cd "$(dirname "$0")" && T=$(mktemp -d) && export T && node -e "
const {chromium}=require('playwright'),D=require('./draw'),fs=require('fs'),W=process.argv.slice(1),Q=Object.keys(D).filter(k=>!W.length||W.includes(k));(async()=>{const b=await chromium.launch();await Promise.all([0,1,2,3].map(async()=>{const p=await b.newPage({viewport:{width:512,height:512}});let k;while(k=Q.shift()){fs.mkdirSync(process.env.T+'/'+k);for(let i=0;i<32;i++){await p.setContent('<style>*{margin:0}svg{display:block}</style>'+D[k](i/32));await p.screenshot({path:process.env.T+'/'+k+'/'+String(i).padStart(2,'0')+'.png',omitBackground:true})}}}));await b.close()})()" "$@" && python3 -c "
import glob,os
from PIL import Image
SLOW={'buh':85,'tuschel':92,'polonaise':95,'schwirrt':85,'blick':85}   # ms je Bild, sonst 66
for d in sorted(glob.glob(os.environ['T']+'/*')):
    F=[Image.open(f).convert('RGBA').resize((160,160),Image.LANCZOS) for f in sorted(glob.glob(d+'/*.png'))]; n='../'+os.path.basename(d)+'.webp'
    F[0].save(n,save_all=True,append_images=F[1:],duration=next((v for k,v in SLOW.items() if k in n),66),loop=0,quality=45,alpha_quality=60,method=4); print(n,os.path.getsize(n)//1024,'KB')"
