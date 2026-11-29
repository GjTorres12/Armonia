import test from 'node:test';
import assert from 'node:assert/strict';
import {reconcileCloudRecords} from '../src/cloud-merge.js';
const song=(id,updatedAt=1)=>({id,title:id,updatedAt});
test('caché vacía durante desconexión conserva los cantos descargados',()=>{
 const result=reconcileCloudRecords([song('a')],[],{knownIds:['a'],fromCache:true});
 assert.deepEqual(result.merged.map(x=>x.id),['a']);assert.deepEqual(result.knownIds,['a']);
});
test('borrado remoto confirmado no resucita una copia local al reiniciar',()=>{
 const result=reconcileCloudRecords([song('a')],[],{knownIds:['a']});
 assert.deepEqual(result.merged,[]);assert.deepEqual(result.knownIds,[]);
});
test('borrado local pendiente no reaparece mientras la nube lo confirma',()=>{
 const waiting=reconcileCloudRecords([], [song('a')],{knownIds:['a'],pendingDeletes:['a']});
 assert.deepEqual(waiting.merged,[]);assert.deepEqual(waiting.retryDeletes,['a']);
 const confirmed=reconcileCloudRecords([],[],{knownIds:waiting.knownIds,pendingDeletes:waiting.pendingDeletes});
 assert.deepEqual(confirmed.pendingDeletes,[]);
});
test('una edición nueva prevalece sin desplazar cantos del otro músico',()=>{
 const result=reconcileCloudRecords([song('a',3)], [song('a',2),song('b',2)],{knownIds:['a']});
 assert.deepEqual(result.merged.map(x=>x.id),['a','b']);assert.deepEqual(result.toUpload.map(x=>x.id),['a']);
});
