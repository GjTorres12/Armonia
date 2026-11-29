import test from 'node:test';
import assert from 'node:assert/strict';
import {Window} from 'happy-dom';
import {readdirSync} from 'node:fs';
import {resolve} from 'node:path';

test('flujo de interfaz: biblioteca, alta, anclaje, guardado, lector y transposición',async()=>{
  const window=new Window({url:'http://localhost/'});
  window.document.body.innerHTML='<div id="app"></div>';window.localStorage.clear();
  Object.assign(globalThis,{window,document:window.document,localStorage:window.localStorage,confirm:()=>true,innerWidth:1280});
  const file=readdirSync('dist/assets').find(f=>/^index-.*\.js$/.test(f));
  await import(`${resolve('dist/assets',file)}?ui=${Date.now()}`);
  assert.match(document.querySelector('h1').textContent,/música nos/);
  document.querySelector('[data-page="library"]').click();assert.equal(document.querySelectorAll('.song-row').length,3);
  const search=document.querySelector('#search');search.value='luz en mi camino';search.dispatchEvent(new window.Event('input',{bubbles:true}));assert.equal(document.querySelectorAll('.song-row').length,1);assert.equal(document.querySelector('#search'),search,'la búsqueda no recrea toda la pantalla');search.value='';search.dispatchEvent(new window.Event('input',{bubbles:true}));assert.equal(document.querySelectorAll('.song-row').length,3);
  document.querySelector('[data-new]').click();
  assert.equal(document.querySelector('.preview-panel').parentElement.className,'editor-layout','la vista previa debe estar en la segunda columna');
  const title=document.querySelector('#song-title');title.value='Canto de interfaz';title.dispatchEvent(new window.Event('input',{bubbles:true}));
  const lyric=document.querySelector('[data-lyric]');lyric.value='Luz para el mundo';lyric.dispatchEvent(new window.Event('input',{bubbles:true}));lyric.setSelectionRange(4,8);lyric.dispatchEvent(new window.Event('select',{bubbles:true}));
  document.querySelector('[data-add-chord]').click();const chord=document.querySelector('#chord-value');document.querySelector('[data-root="Re"]').click();assert.equal(chord.value,'Re');chord.value='Dm7';document.querySelector('[data-chord-save]').click();
  assert.ok(document.querySelector('[data-chord-edit]').textContent.trim().startsWith('Dm7'));document.querySelector('[data-editor-done]').click();
  const saved=JSON.parse(localStorage.getItem('armonia-songs-v1')),created=saved.find(s=>s.title==='Canto de interfaz');
  assert.ok(created);assert.equal(created.sections[0].lines[0].chords[0].at,4);assert.deepEqual(created.sections[0].lines[0].chords[0].anchor,{start:4,end:8,token:'para'});
  document.querySelector(`[data-read="${created.id}"]`).click();assert.equal(document.querySelector('.read-sheet h1').textContent,'Canto de interfaz');
  const key=document.querySelector('#reader-key');key.value='E';key.dispatchEvent(new window.Event('change',{bubbles:true}));
  assert.match(document.querySelector('.read-kicker').textContent,/TONO E/);assert.match(document.querySelector('.read-line code').textContent,/F#m7/);window.happyDOM.abort();
});
