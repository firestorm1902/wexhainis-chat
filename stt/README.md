# Sprachnachrichten als Text (läuft nur auf dem Gerät)

- `m/de/`: `primeline/whisper-tiny-german-1224` (Apache 2.0). Gewichte mit `pack.py` als int8 je Kanal gespeichert und beim Laden auf float32 zurückgerechnet. Das übliche dynamische Quantisieren (int8-Rechnung) macht das Modell unbrauchbar, bitte nicht „vereinfachen“.
- `tf.js`: Transformers.js 4.3.2 (Apache 2.0), mit `build.mjs` gebündelt: nur Whisper, `onnxruntime-web/webgpu` ersetzt durch `onnxruntime-web/wasm`. (Mit allen Modelltypen hält GitHub einen Klassennamen für einen API-Schlüssel und lehnt den Push ab.)
- `ort-wasm-simd-threaded.*`: ONNX Runtime Web 1.31 (MIT).
- `w.js`: Worker. Bleibt im Zwischenspeicher `wex-stt-1` (siehe `sw.js`). Neue Fassung der Dateien = neuer Cache-Name.
