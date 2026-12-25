# Bewegte Emojis
Quelle: [Noto Animated Emoji](https://googlefonts.github.io/noto-emoji-animation/), © Google, Lizenz [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode). Geändert: verkleinert auf 160 px, halbe Bildrate (`build.py`). Die Quelle steht auch in der App (Sticker und GIFs → Bewegt) und muss dort bleiben.
Nachricht: `kind: 'stk'`, `st: 'ae' + Codepunkt`. Liste mit deutschen Suchwörtern: `AE` in `index.html`.

## Vereinssticker
`wex*.webp` sind selbst gezeichnet, nicht von Google: Hofgoisch (`wexhorn*`), Taubentalhexe (`wexhexe*`), Gloggenglauer (`wexnarr*`), Wilde Wefzg (`wexwefz*`), Wespenwache (`wexwache*`), Paare (`wexduo*`), zu dritt (`wextrio*`), alle zusammen (`wexgr*`). Quelle `quelle/draw.js` (Figuren `FIG`, Bewegungen `ACT`, `WA` Wespenwache, `EX` und `NEW` für jede Figur, `DUO` Paare, `GR` Gruppe, `NG` für 2, 3 oder 5 Figuren), bauen mit `quelle/build.sh [Name …]`, Liste `VST` in `index.html`. Wer eine vorhandene ändert, zählt `wex-ae-1` in `sw.js` hoch, sonst bleibt auf den Handys die alte Fassung.

`wa/` enthält dieselben Sticker in 512 px (höchstens 500 KB, Vorgabe von WhatsApp). Daraus macht die App GIFs und Stickerpakete (`stkOut`, `waGif`, `waPack` in `index.html`). Jeder Vereinssticker braucht beide Fassungen, `build.sh` erzeugt sie. Paket `.wastickers` = Zip mit `title.txt`, `author.txt`, `tray.png` (96 px) und 3 bis 30 WebP. Schrift `quelle/oswald.woff2`: Oswald, [SIL OFL 1.1](https://openfontlicense.org).
