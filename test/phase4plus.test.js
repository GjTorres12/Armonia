import test from 'node:test';
import assert from 'node:assert/strict';
import {LocalLiveSession,recognizePrintedText,createSessionCode,DB_NAME} from '../src/platform.js';
import {readFileSync} from 'node:fs';

test('códigos de sesión local son numéricos de seis cifras',()=>{
  assert.match(createSessionCode(),/^\d{6}$/);
});

test('BroadcastChannel transmite el estado al otro participante local',async()=>{
  const code=`test-${Date.now()}-${Math.random()}`;let received=null,peers=1;
  const first=new LocalLiveSession(code,()=>{},n=>{peers=Math.max(peers,n)});
  first.publish({songId:'song-a',section:2,line:1});
  await new Promise(resolve=>setTimeout(resolve,30));
  const second=new LocalLiveSession(code,state=>{received=state});
  await new Promise(resolve=>setTimeout(resolve,80));
  assert.deepEqual(received,{songId:'song-a',section:2,line:1});assert.ok(peers>=2);
  first.publish({songId:'song-a',section:3,line:0});await new Promise(resolve=>setTimeout(resolve,30));
  assert.deepEqual(received,{songId:'song-a',section:3,line:0});first.close();second.close();
});

test('la interfaz declara límites de OCR, Firebase y transporte en vivo',()=>{
  const app=readFileSync('src/phase4plus.js','utf8'),rules=readFileSync('firestore.rules','utf8');
  assert.match(app,/La opción de manuscritos envía la foto/);assert.match(app,/solo alcanza pestañas del mismo navegador/);assert.match(app,/Reconocer letra impresa aquí/);assert.match(app,/startCloudLiveSession/);
  assert.match(rules,/allow read, write: if false/);assert.match(rules,/match \/presence\/{uid}/);assert.match(readFileSync('database.rules.json','utf8'),/"\.write": false/);assert.match(readFileSync('public/sw.js','utf8'),/caches\.match/);assert.equal(DB_NAME,'armonia-local-v4');
});

test('todas las nuevas rutas generan vistas con funciones y límites explícitos',async()=>{
  const {Window}=await import('happy-dom');
  const window=new Window({url:'http://localhost/'});globalThis.localStorage=window.localStorage;
  const module=await import(`../src/phase4plus.js?routes=${Date.now()}`);
  const pages=['scanner','groups','services','live','admin'];
  for(const page of pages){const html=module.phasePage(page,[]);assert.ok(html.length>100,page);assert.doesNotMatch(html,/FASE [0-9]/)}
  assert.match(module.phasePage('scanner',[]),/input id="scan-files"/);
  assert.match(module.phasePage('services',[]),/Programar culto/);
  assert.match(module.phasePage('live',[]),/sesión/);
  window.happyDOM.abort();
});

test('Tesseract.js con modelo español reconoce texto impreso local de prueba',async()=>{
  const {createWorker,OEM}=await import('tesseract.js');
  const {resolve}=await import('node:path');
  const worker=await createWorker('spa',OEM.LSTM_ONLY,{langPath:resolve('node_modules/@tesseract.js-data/spa/4.0.0_best_int'),gzip:true,cacheMethod:'none'});
  try{const result=await worker.recognize(resolve('test/fixtures/ocr-print-smoke.png'));assert.match(result.data.text,/Luz del mundo/i);assert.ok(result.data.confidence>40)}finally{await worker.terminate()}
});

test('la configuración Firebase valida HTTPS y todos los campos antes de inicializar',async()=>{
  const {validateFirebaseConfig}=await import('../src/firebase-client.js');
  const base={apiKey:'public-key',authDomain:'demo.firebaseapp.com',projectId:'demo',appId:'1:123:web:abc'};
  assert.equal(validateFirebaseConfig(base).projectId,'demo');
  assert.equal(validateFirebaseConfig({...base,emulatorHost:'127.0.0.1'}).emulatorHost,'127.0.0.1');
  assert.throws(()=>validateFirebaseConfig({...base,appId:''}),/Completa/);
});

test('el inicio divide los SDK pesados y los controles táctiles conservan foco visible',async()=>{
  const source=readFileSync('src/firebase-client.js','utf8'),phase=readFileSync('src/phase4plus.js','utf8'),css=readFileSync('src/style.css','utf8');
  assert.match(source,/import\('firebase\/firestore'\)/);assert.doesNotMatch(source,/^import .*from 'firebase\//m);
  assert.match(phase,/import\('\.\/ocr\.js'\)/);assert.match(phase,/closest\?\.\('input,textarea,select/);
  assert.match(css,/focus-visible/);assert.match(css,/\.lyric-input\{font-size:18px/);
});

import {parseHandwritingResult} from '../src/handwriting-ai.js';
test('respuesta de manuscrito conserva líneas y candidatos sin insertarlos como acordes',()=>{
 const result=parseHandwritingResult('```json\n{"lines":[{"text":"Canto con gozo","chords":[{"token":"G7","aboveWord":"gozo","uncertain":true}]}]}\n```',2);
 assert.equal(result.lines[0].text,'Canto con gozo');assert.equal(result.candidates[0].token,'G7');assert.equal(result.candidates[0].uncertain,true);assert.equal(result.candidates[0].page,2);
 assert.throws(()=>parseHandwritingResult('{"lines":[{"text":4}]}',1),/inválida/);
});
