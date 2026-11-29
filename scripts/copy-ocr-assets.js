import {copyFileSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';
const root=process.cwd(),out=resolve(root,'public/ocr');mkdirSync(out,{recursive:true});
const files=[
 ['node_modules/tesseract.js/dist/worker.min.js','worker.min.js'],
 ['node_modules/tesseract.js-core/tesseract-core.wasm.js','tesseract-core.wasm.js'],
 ['node_modules/@tesseract.js-data/spa/4.0.0_best_int/spa.traineddata.gz','spa.traineddata.gz'],
 ['node_modules/tesseract.js/LICENSE.md','LICENSE.tesseract.js.txt'],
 ['node_modules/tesseract.js-core/LICENSE','LICENSE.tesseract-core.txt']
];
for(const [src,dest] of files)copyFileSync(resolve(root,src),resolve(out,dest));
console.log(`OCR assets copiados (${files.length})`);
