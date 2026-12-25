# Bewegte Emojis
Quelle: [Noto Animated Emoji](https://googlefonts.github.io/noto-emoji-animation/), © Google, Lizenz [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode). Geändert: verkleinert auf 160 px, halbe Bildrate (`build.py`). Die Quelle steht auch in der App (Sticker und GIFs → Bewegt) und muss dort bleiben.
Nachricht: `kind: 'stk'`, `st: 'ae' + Codepunkt`. Liste mit deutschen Suchwörtern: `AE` in `index.html`.

## Vereinssticker
`wex*.webp` sind selbst gezeichnet, nicht von Google: Hofgoisch (`wexhorn*`), Taubentalhexe (`wexhexe*`), Gloggenglauer (`wexnarr*`), Wilde Wefzg (`wexwefz*`), Wespenwache (`wexwache*`), Paare (`wexduo*`), alle zusammen (`wexgr*`). Quelle `quelle/draw.js` (Figuren `FIG`, Bewegungen `ACT`, `WA` Wespenwache, `EX` für jede Figur, `DUO` Paare, `GR` Gruppe), bauen mit `quelle/build.sh [Name …]`, Liste `VST` in `index.html`. Wer eine vorhandene ändert, zählt `wex-ae-1` in `sw.js` hoch, sonst bleibt auf den Handys die alte Fassung.
