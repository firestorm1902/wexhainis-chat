#!/bin/sh
# Eigene Narrenfiguren bauen: draw.js (SVG, t = 0..1) → 32 Bilder → ../wexhorn.webp, ../wexhexe.webp, ../wexnarr.webp
cd "$(dirname "$0")" && T=$(mktemp -d) && export T && node -e "
const {chromium}=require('playwright'),D=require('./draw'),fs=require('fs');(async()=>{const b=await chromium.launch();for(const k in D){fs.mkdirSync(process.env.T+'/'+k);const p=await b.newPage({viewport:{width:512,height:512}});for(let i=0;i<32;i++){await p.setContent('<style>*{margin:0}svg{display:block}</style>'+D[k](i/32));await p.screenshot({path:process.env.T+'/'+k+'/'+String(i).padStart(2,'0')+'.png',omitBackground:true})}}await b.close()})()" && python3 -c "
import glob,os
from PIL import Image
for k,n in (('zottel','wexhorn'),('hexe','wexhexe'),('schelle','wexnarr')):
    F=[Image.open(f).convert('RGBA').resize((160,160),Image.LANCZOS) for f in sorted(glob.glob(os.environ['T']+'/'+k+'/*.png'))]
    F[0].save('../'+n+'.webp',save_all=True,append_images=F[1:],duration=66,loop=0,quality=45,alpha_quality=60,method=6)"
