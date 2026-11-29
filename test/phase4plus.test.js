import test from 'node:test';
import assert from 'node:assert/strict';
import {LocalLiveSession,recognizePrintedText,createSessionCode,DB_NAME,saveBackup} from '../src/platform.js';
import {readFileSync} from 'node:fs';

test('códigos de sesión local son numéricos de seis cifras',()=>{
  assert.match(createSessionCode(),/^\d{6}$/);
});

test('respaldo JSON conserva canciones y repertorios sin alterar los originales',async()=>{
 const songs=[{id:'song-1',title:'Original'}],services=[{id:'service-1',songIds:['song-1']}];
 const backup=await saveBackup({songs,groups:[],services});
 const parsed=JSON.parse(JSON.stringify(backup));
 assert.equal(parsed.format,'armonia-full-backup');
 assert.deepEqual(parsed.songs,songs);assert.deepEqual(parsed.services,services);
 assert.deepEqual(parsed.scans,[]);assert.equal(songs[0].title,'Original');
});

test('cuaderno inicia en el primer canto, pasa de sección y libera la sesión al salir',async()=>{
  const {Window}=await import('happy-dom');
  const browser=new Window({url:'http://localhost/'});
  globalThis.window=browser;globalThis.document=browser.document;globalThis.localStorage=browser.localStorage;
  const {freshSong}=await import('../src/music.js');
  const song=freshSong('Canto de prueba');
  song.sections=[
    {id:'verse',label:'Estrofa',type:'verse',lines:[{id:'line-1',text:'Primera página',chords:[]}]},
    {id:'chorus',label:'Coro',type:'chorus',lines:[{id:'line-2',text:'Segunda página',chords:[]}]}
  ];
  const module=await import(`../src/phase4plus.js?book=${Date.now()}`);
  const draw=()=>{browser.document.body.innerHTML=module.phasePage('live',[song]);module.bindPhase('live',[song])};
  let exited=false;browser.__armoniaDraw=draw;browser.__armoniaSetRoute=()=>{exited=true};browser.__armoniaPage=()=>exited?'inicio':'live';
  try{
    draw();assert.equal(browser.document.querySelector('#live-song').value,song.id);
    browser.document.querySelector('#live-join').click();
    await new Promise(resolve=>setTimeout(resolve,30));
    assert.equal(browser.document.querySelector('#live-join').textContent,'Salir de sesión');
    const sheet=browser.document.querySelector('#live-sheet');
    browser.document.querySelector('#live-next').click();
    assert.equal(browser.document.querySelector('#live-sheet'),sheet,'el pase conserva la hoja y sus eventos');
    assert.match(browser.document.querySelector('#live-sheet').textContent,/Segunda página/);
    browser.document.querySelector('#live-exit').click();assert.equal(exited,true);
    assert.equal(browser.ononline,null);assert.equal(browser.onoffline,null);
  }finally{if(!exited)browser.document.querySelector('#live-exit')?.click();await browser.happyDOM.abort();delete globalThis.window;delete globalThis.document;delete globalThis.localStorage}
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

test('la interfaz declara límites de OCR, privacidad y transporte en vivo',()=>{
  const app=readFileSync('src/phase4plus.js','utf8'),rules=readFileSync('firestore.rules','utf8');
  assert.match(app,/La IA queda pendiente y no se enviarán fotografías/);assert.match(app,/id="scan-handwriting" disabled/);assert.doesNotMatch(app,/import\('\.\/handwriting-ai\.js'\)/);assert.match(app,/LocalLiveSession/);assert.match(app,/Reconocer letra impresa aquí/);assert.match(app,/startCloudLiveSession/);
  assert.match(rules,/allow read, write: if false/);assert.match(rules,/match \/presence\/{uid}/);assert.match(readFileSync('database.rules.json','utf8'),/"\.write": false/);assert.match(readFileSync('public/sw.js','utf8'),/caches\.match/);assert.equal(DB_NAME,'armonia-local-v4');
});

test('todas las nuevas rutas generan vistas con funciones y límites explícitos',async()=>{
  const {Window}=await import('happy-dom');
  const window=new Window({url:'http://localhost/'});globalThis.localStorage=window.localStorage;
  const module=await import(`../src/phase4plus.js?routes=${Date.now()}`);
  const pages=['scanner','groups','services','live','admin'];
  for(const page of pages){const html=module.phasePage(page,[]);assert.ok(html.length>100,page);assert.doesNotMatch(html,/FASE [0-9]/)}
  assert.match(module.phasePage('scanner',[]),/input id="scan-files"/);assert.match(module.phasePage('scanner',[]),/id="scan-handwriting" disabled/);assert.match(module.phasePage('admin',[]),/Usuario<input/);assert.doesNotMatch(module.phasePage('admin',[]),/Configuración técnica|Enviar verificación/);assert.match(module.phasePage('admin',[]),/Recuperar contraseña/);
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
  assert.throws(()=>validateFirebaseConfig({...base,emulatorHost:'firebase.example.test'}),/solo puede ejecutarse/);
  assert.throws(()=>validateFirebaseConfig({...base,appId:''}),/Completa/);
});

test('la lectura descargada de un grupo solo se reabre para la misma cuenta',async()=>{
 const {Window}=await import('happy-dom');const browser=new Window();globalThis.localStorage=browser.localStorage;
 try{
  const {canUseCachedGroup}=await import('../src/firebase-client.js');
  localStorage.setItem('armonia-firebase-active-group-v1','grupo-a');
  localStorage.setItem('armonia-firebase-group-owner-v1','usuario-a');
  assert.equal(canUseCachedGroup('grupo-a','usuario-a'),true);
  assert.equal(canUseCachedGroup('grupo-a','usuario-b'),false);
  assert.equal(canUseCachedGroup('grupo-b','usuario-a'),false);
 }finally{await browser.happyDOM.abort();delete globalThis.localStorage}
});

test('el inicio divide los SDK pesados y los controles táctiles conservan foco visible',async()=>{
  const source=readFileSync('src/firebase-client.js','utf8'),phase=readFileSync('src/phase4plus.js','utf8'),css=readFileSync('src/style.css','utf8');
  assert.match(source,/import\('firebase\/firestore'\)/);assert.doesNotMatch(source,/^import .*from 'firebase\//m);
  assert.match(phase,/import\('\.\/ocr\.js'\)/);assert.match(phase,/closest\?\.\('input,select,textarea/);
  assert.match(css,/focus-visible/);assert.match(css,/\.lyric-input\{font-size:18px/);
});

import {parseHandwritingResult} from '../src/handwriting-ai.js';
test('respuesta de manuscrito conserva líneas y candidatos sin insertarlos como acordes',()=>{
 const result=parseHandwritingResult('```json\n{"lines":[{"text":"Canto con gozo","chords":[{"token":"G7","aboveWord":"gozo","uncertain":true}]}]}\n```',2);
 assert.equal(result.lines[0].text,'Canto con gozo');assert.equal(result.candidates[0].token,'G7');assert.equal(result.candidates[0].uncertain,true);assert.equal(result.candidates[0].page,2);
 assert.throws(()=>parseHandwritingResult('{"lines":[{"text":4}]}',1),/inválida/);
});
