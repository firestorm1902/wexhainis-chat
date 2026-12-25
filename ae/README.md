# Bewegte Emojis
Quelle: [Noto Animated Emoji](https://googlefonts.github.io/noto-emoji-animation/), © Google, Lizenz [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode). Geändert: verkleinert auf 160 px, halbe Bildrate (`build.py`). Die Quelle steht auch in der App (Sticker und GIFs → Bewegt) und muss dort bleiben.
Nachricht: `kind: 'stk'`, `st: 'ae' + Codepunkt`. Liste mit deutschen Suchwörtern: `AE` in `index.html`.

## Eigene Narrenfiguren
`wexhorn` (Hofgoisch), `wexhexe` (Taubentalhexe), `wexnarr` (Gloggenglauer) sind selbst gezeichnet (`quelle/draw.js`, bauen mit `quelle/build.sh`), nicht von Google. Wer eine ändert, zählt den Zwischenspeicher `wex-ae-1` in `sw.js` hoch, sonst bleibt auf den Handys die alte Fassung.
