// Bündelt Transformers.js nur mit Whisper (alle anderen Modelltypen raus)
import { build } from 'esbuild'; import fs from 'fs'; import path from 'path';
const R = path.resolve('node_modules/@huggingface/transformers/src'), only = { 'models/models.js': /whisper/, 'models/tokenizers.js': /whisper/, 'models/processors.js': /whisper/, 'models/feature_extractors.js': /whisper/, 'models/image_processors.js': /$^/ };
const plugin = { name: 'nur-whisper', setup(b) { b.onResolve({ filter: /^(node:.*|sharp|onnxruntime-node|fs|path|url|.*\/onnx-node\.js)$/ }, a => ({ path: a.path, namespace: 'leer' })); b.onLoad({ filter: /.*/, namespace: 'leer' }, () => ({ contents: 'module.exports = {};', loader: 'js' })); b.onLoad({ filter: /transformers\/src\/.*\.js$/ }, a => { const r = path.relative(R, a.path); let s = fs.readFileSync(a.path, 'utf8');
  if (only[r]) s = s.split('\n').filter(l => !/^export .* from/.test(l) || only[r].test(l)).join('\n');
  if (r === 'models/registry.js') s = s.split('\n').filter(l => !/^\s*\[['"][^\]]*\],?\s*$/.test(l) || /whisper/i.test(l)).join('\n');
  return { contents: s, loader: 'js' }; }); } };
await build({ stdin: { contents: `export { env } from '${R}/env.js'; export { AutoProcessor } from '${R}/models/auto/processing_auto.js'; export { AutoTokenizer } from '${R}/models/auto/tokenization_auto.js'; import '${R}/models/registry.js'; import '${R}/models/auto/modeling_auto.js'; export { WhisperForConditionalGeneration } from '${R}/models/whisper/modeling_whisper.js'; export { AutomaticSpeechRecognitionPipeline } from '${R}/pipelines/automatic-speech-recognition.js';`, resolveDir: process.cwd() },
  bundle: true, minify: true, format: 'esm', platform: 'browser', conditions: ['browser'], outfile: '../tf.js', plugins: [plugin], alias: { 'onnxruntime-web/webgpu': 'onnxruntime-web/wasm' }, logLevel: 'error' });
console.log(fs.statSync('../tf.js').size);
