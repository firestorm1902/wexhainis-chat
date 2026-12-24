// Sprachnachricht → Text, nur auf dem Gerät (siehe README.md). Rein: { id, pcm } (Float32, 16 kHz, mono). Raus: { p } Ladefortschritt 0–1, { run } Umwandlung läuft, { id, text } oder { id, err }
import { env, AutoProcessor, AutoTokenizer, WhisperForConditionalGeneration, AutomaticSpeechRecognitionPipeline } from './tf.js';
const B = new URL('./', import.meta.url);
env.allowRemoteModels = false; env.allowLocalModels = true; env.useBrowserCache = false;   // Zwischenspeicher macht sw.js
env.localModelPath = B.pathname + 'm/';   // Pfad, keine volle Adresse: sonst findet die Bibliothek die Dateien nicht
env.backends.onnx.wasm.wasmPaths = { mjs: B.href + 'ort-wasm-simd-threaded.mjs', wasm: B.href + 'ort-wasm-simd-threaded.wasm' }; env.backends.onnx.wasm.numThreads = 1;
const SUM = 38.7e6, L = {}; let P = null;
const prog = e => { if (e.status !== 'progress' || !/onnx$/.test(e.file)) return; L[e.file] = e.loaded; postMessage({ p: Math.min(1, Object.values(L).reduce((a, b) => a + b, 0) / SUM) }); };
const load = () => P || (P = Promise.all([AutoProcessor.from_pretrained('de'), AutoTokenizer.from_pretrained('de'), WhisperForConditionalGeneration.from_pretrained('de', { dtype: 'q8', device: 'wasm', progress_callback: prog })])
  .then(([processor, tokenizer, model]) => new AutomaticSpeechRecognitionPipeline({ task: 'automatic-speech-recognition', model, tokenizer, processor })).catch(e => { P = null; throw e; }));
onmessage = async e => {
  const { id, pcm } = e.data;
  try { const f = await load(); postMessage({ run: true }); const o = await f(pcm, { language: 'german', task: 'transcribe', chunk_length_s: 30, stride_length_s: 5 }); postMessage({ id, text: String(o.text || '').trim() }); }
  catch (x) { postMessage({ id, err: String((x && x.message) || x).slice(0, 300) }); }
};
