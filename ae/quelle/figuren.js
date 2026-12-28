// Figuren für die Tour auf der Karte (Kern: core/wex-map.js): 16 Bilder nebeneinander, je 144 px → wexhainis-stundentracker/core/figuren/*.webp, dazu *-g.webp (560 px, ein Bild). Aufruf: node figuren.js
const { chromium } = require('playwright'), D = require('./draw'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const OUT = path.join(__dirname, '../../../wexhainis-stundentracker/core/figuren'), N = 16, W = 144, F = fs.readFileSync(path.join(__dirname, 'oswald.woff2')).toString('base64');
const inner = s => s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''), svg = x => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="' + W + '" height="' + W + '">' + x + '</svg>';
const cloud = t => { const y = 4 * Math.sin(t * Math.PI * 2); return '<g transform="translate(0 ' + y + ')" fill="#fdfcf6" stroke="#b9b4a4" stroke-width="6"><path d="M96 492q-52 0-52-42t50-44q6-40 52-38 26-34 72-20 40-28 84-2 42-20 74 14 48-4 54 40 46 6 44 48t-54 44z"/></g>'; };
const cut = s => s.replace(/<text[^>]*>[^<]*Auf geht[^<]*<\/text>/g, ''), fit = (s, k, y) => '<g transform="translate(' + 256 * (1 - k) + ' ' + y + ') scale(' + k + ')">' + s + '</g>';
const FIG = {
  wefz: t => inner(D.wexwefzflug(t)), hexe: t => inner(D.wexhexebesen(t)),
  horn: t => fit(inner(D.wexhornhallo(t)), .86, -34) + cloud(t), narr: t => fit(inner(D.wexnarrhallo(t)), .86, -26) + cloud(t), wache: t => fit(inner(D.wexwachehuepf(t)), .92, -30) + cloud(t),
  bus: t => cut(inner(D.wexgrbus(t))), busl: t => '<g transform="translate(512 0) scale(-1 1)">' + cut(inner(D.wexgrbus(t))).replace('<text x="256" y="354"', '<text transform="translate(512 0) scale(-1 1)" x="256" y="354"') + '</g>'
};
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); const b = await chromium.launch(), p = await b.newPage({ viewport: { width: N * W, height: W } });
  for (const k in FIG) {
    // jedes Bild einzeln als <img>, damit sich gleiche Kennungen (clipPath) nicht in die Quere kommen
    const S = Array.from({ length: N }, (_, i) => svg('<style>@font-face{font-family:Oswald;src:url(data:font/woff2;base64,' + F + ')}</style>' + FIG[k](i / N)));
    await p.setContent('<style>body{margin:0;display:flex;background:transparent}img{width:' + W + 'px;height:' + W + 'px;flex:none}</style>' + S.map(s => '<img src="data:image/svg+xml;base64,' + Buffer.from(s).toString('base64') + '">').join('')); await p.waitForTimeout(500);
    const f = path.join(OUT, k + '.png'); await p.screenshot({ path: f, omitBackground: true }); execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],quality=62,alpha_quality=80,method=6)', f, path.join(OUT, k + '.webp')]); fs.unlinkSync(f);
    // großes Standbild für Intro und Schluss im Video
    if (k !== 'busl') { await p.setViewportSize({ width: 560, height: 560 }); await p.setContent('<style>body{margin:0}img{width:560px;height:560px;display:block}</style><img src="data:image/svg+xml;base64,' + Buffer.from(svg('<style>@font-face{font-family:Oswald;src:url(data:font/woff2;base64,' + F + ')}</style>' + FIG[k](.3))).toString('base64') + '">'); await p.waitForTimeout(300); await p.screenshot({ path: f, omitBackground: true }); execFileSync('python3', ['-c', 'import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],quality=80,alpha_quality=90,method=6)', f, path.join(OUT, k + '-g.webp')]); fs.unlinkSync(f); await p.setViewportSize({ width: N * W, height: W }); }
    console.log(k, fs.statSync(path.join(OUT, k + '.webp')).size);
  } await b.close();
})();
