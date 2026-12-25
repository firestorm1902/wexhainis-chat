/* Baut für alle Wex-Apps: share.jpg (Vorschaubild für WhatsApp und andere, 1200 × 630) und 404.html (Seite für falsche Links).
   Aufruf: node share.js [app …]. Erwartet die sechs App-Ordner nebeneinander. Neue App: Zeile in A ergänzen, dazu im Kopf der index.html
   description, robots und og:… wie in den anderen Apps.
   node share.js start: Seiten für firestorm1902.github.io selbst (Repo firestorm1902.github.io): 404.html für Adressen, die zu keiner App gehören, und index.html. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),D=require('./draw'),R=path.join(__dirname,'../../..');
const A={ // Ordner: [Name, Zeile im Bild, Sticker, Zeitpunkt, Symbol]
  strichliste:['WexGetränke','Die Getränke-Strichliste','wexsummstriche',.8,'icons/icon-512.png'],stundentracker:['WexStunden','Einsätze und Arbeitsstunden','wexsummuhr',.5,'icon-512.png'],
  umzug:['WexUmzug','Umzüge, Anmeldung und Bus','wexsummdrehdurch',.08,'icon-512.png'],chat:['We(x) Chat','Der Chat für den Verein','wexsummtippt',.8,'icon-512.png'],
  apps:['WexApps','Alle Apps an einem Ort','wexsummschwarm',.05,'icon-512.png'],admin:['WexSuperAdmin','Verwaltung der Wex-Apps','wexsummkrone',.25,'icon-512.png']};
const W=process.argv.slice(2),F=fs.readFileSync(path.join(__dirname,'oswald.woff2')).toString('base64');
const ic=o=>'/wexhainis-'+o+(o==='strichliste'?'/icons':'');
const START=[['apps','WexApps'],['strichliste','Strichliste'],['stundentracker','Stundentracker'],['umzug','WexUmzug'],['chat','We(x) Chat']];   // ohne Admin-App
// h = eigene Überschrift, t = Text, L = Links; ohne L die Knöpfe der App
const seite=(o,n,h='Hier ist nichts',t='Der Link ist falsch, oder die Seite gibt es nicht mehr.',L=null,T='Seite nicht gefunden – '+n)=>`<!DOCTYPE html>
<!-- Erzeugt von wexhainis-chat/ae/quelle/share.js, dort ändern -->
<html lang="de"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex, nofollow"><title>${T}</title>
<link rel="icon" href="${ic(o)}/favicon-32.png" type="image/png">
<script>try{var m=localStorage.getItem('wex_theme');if(m==='dark'||m==='light')document.documentElement.dataset.theme=m}catch(e){}</script>
<style>:root{--bg:#f4f3ee;--fg:#1b1a17;--mu:#5d5a50;--ln:#cfcabb}@media(prefers-color-scheme:dark){:root:not([data-theme=light]){--bg:#141414;--fg:#f4f1e6;--mu:#b5b0a2;--ln:#4a473e}}[data-theme=dark]{--bg:#141414;--fg:#f4f1e6;--mu:#b5b0a2;--ln:#4a473e}
*{box-sizing:border-box}body{margin:0;min-height:100vh;min-height:100dvh;display:flex;align-items:center;justify-content:center;padding:24px 18px;background:var(--bg);color:var(--fg);font:1.05rem/1.45 system-ui,-apple-system,sans-serif;text-align:center}main{width:100%;max-width:380px}img{width:200px;height:200px}h1{margin:6px 0 8px;font-size:1.6rem;line-height:1.2}p{margin:0 0 22px;color:var(--mu)}a{display:block;padding:14px;border-radius:14px;font-weight:700;text-decoration:none;color:var(--fg);border:2px solid var(--ln);margin-top:10px}a.p{background:#f5c000;border-color:#f5c000;color:#141414}a:focus-visible{outline:3px solid #2f6f8f;outline-offset:2px}</style></head>
<body><main><picture><source media="(prefers-reduced-motion:reduce)" srcset="${ic(o)}/icon-192.png"><img src="/wexhainis-chat/ae/wexsummfrage.webp" alt="" width="200" height="200"></picture>
<h1>${h}</h1><p>${t}</p>
${L?L.map(([k,m],i)=>`<a${i?'':' class="p"'} href="/wexhainis-${k}/">${m}</a>`).join('\n'):`<a class="p" href="/wexhainis-${o}/">${n} öffnen</a>${o==='apps'?'':'<a href="/wexhainis-apps/">Zu WexApps</a>'}`}</main></body></html>
`;
if(!W.length||W.includes('start')){const d=path.join(R,'firestorm1902.github.io');if(fs.existsSync(d)){fs.writeFileSync(path.join(d,'404.html'),seite('apps','Wexhainis','Hier ist nichts','Der Link ist falsch oder unvollständig. Wohin möchtest du?',START));
fs.writeFileSync(path.join(d,'index.html'),seite('apps','Wexhainis','Die Apps der Wexhainis','Welche App möchtest du öffnen?',START,'Die Apps der Wexhainis'));console.log('start')}else console.log('start: Ordner firestorm1902.github.io fehlt')}
if(W.length&&W.every(x=>x==='start'))return;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630}}),m=fs.readFileSync(path.join(__dirname,'build.sh'),'utf8').match(/await p\.evaluate\((\(\[s,t\]\)=>\{.*?\}),\[D\[k\]/)[1];
for(const o in A){if(W.length&&!W.includes(o))continue;const [n,z,s,t,i]=A[o],d=path.join(R,'wexhainis-'+o);
await p.setContent(`<style>@font-face{font-family:Oswald;font-weight:700;src:url(data:font/woff2;base64,${F})}*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#f4f3ee;position:relative;overflow:hidden;font-family:Oswald}#x{position:absolute;right:50px;top:50px;width:510px;height:510px}#x svg{width:510px;height:510px}.l{position:absolute;left:76px;top:0;bottom:22px;width:590px;display:flex;flex-direction:column;justify-content:center;color:#141414}.l img{width:128px;height:128px;border-radius:28px;margin-bottom:28px}.l b{font-size:92px;line-height:1.1;white-space:nowrap}.l span{font-size:42px;line-height:1.3;color:#5d5a50;margin-top:12px}.s{position:absolute;left:0;right:0;bottom:0;height:22px;background:repeating-linear-gradient(115deg,#f5c000 0 44px,#141414 44px 88px)}</style><div class="l"><img src="data:image/png;base64,${fs.readFileSync(path.join(d,i)).toString('base64')}"><b>${n}</b><span>${z}</span></div><div id="x"></div><div class="s"></div>`);
await p.evaluate(()=>document.fonts.load('700 20px Oswald'));await p.evaluate(`(${m})(${JSON.stringify([D[s](t),t])})`);await p.screenshot({path:path.join(d,'share.jpg'),type:'jpeg',quality:84});fs.writeFileSync(path.join(d,'404.html'),seite(o,n));
const r=await p.evaluate(()=>[...document.querySelectorAll('.l b,.l span')].map(e=>e.scrollWidth));console.log(o,Math.round(fs.statSync(path.join(d,'share.jpg')).size/1024)+' KB',r.join('/'))}await b.close()})();
