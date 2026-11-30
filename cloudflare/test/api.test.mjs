import test from 'node:test';
import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import api from '../api-candidate.mjs';
class Binding{
 constructor(){this.db=new DatabaseSync(':memory:');for(const f of ['0001_initial.sql','0002_recovery.sql'])this.db.exec(readFileSync(new URL('../migrations/'+f,import.meta.url),'utf8'))}
 prepare(sql){const db=this.db;const make=(params=[])=>({bind:(...v)=>make(v),first:async()=>db.prepare(sql).get(...params)??null,all:async()=>({results:db.prepare(sql).all(...params)}),run:async()=>({meta:{changes:db.prepare(sql).run(...params).changes}})});return make()}
 async batch(statements){this.db.exec('BEGIN');try{const out=[];for(const s of statements)out.push(await s.run());this.db.exec('COMMIT');return out}catch(e){this.db.exec('ROLLBACK');throw e}}
}
test('Cloudflare API: cuentas, grupo privado, invitaciones, permisos, estado en vivo y recuperación',async()=>{
 const DB=new Binding(),env={DB,AUTH_PEPPER:'fixture-only-not-a-deployed-secret-123456789'};
 const call=async(path,{method='GET',data,token,origin='https://gjtorres12.github.io',ip='203.0.113.1'}={})=>{
  const headers={origin,'cf-connecting-ip':ip};if(token)headers.authorization='Bearer '+token;if(data!==undefined)headers['content-type']='application/json';
  const response=await api.fetch(new Request('https://armonia.invalid/api'+path,{method,headers,body:data===undefined?undefined:JSON.stringify(data)}),env);return{status:response.status,data:await response.json()}
 };
 try{
  assert.equal((await call('/groups')).status,401);
  assert.equal((await call('/groups',{origin:'https://untrusted.invalid'})).status,403);
  const register=async(username,ip)=>{const r=await call('/auth/register',{method:'POST',data:{username,password:'fixture-password-2026'},ip});assert.equal(r.status,201);assert.match(r.data.recoveryCode,/^[a-f0-9]{64}$/);return r.data};
  const admin=await register('fixture-admin','203.0.113.1'),musician=await register('fixture-musician','203.0.113.2'),outsider=await register('fixture-outsider','203.0.113.3');
  const g=await call('/groups',{method:'POST',token:admin.token,data:{name:'Grupo ficticio'}});assert.equal(g.status,201);const path='/groups/'+g.data.id;
  assert.equal((await call(path+'/songs',{token:outsider.token})).status,403);
  const invite=await call(path+'/invites',{method:'POST',token:admin.token,data:{}});assert.equal(invite.status,201);
  const join=await call('/invites/join',{method:'POST',token:musician.token,data:{token:invite.data.token}});assert.equal(join.data.status,'pending');
  assert.equal((await call(path+'/songs',{token:musician.token})).status,403);
  assert.equal((await call(path+'/members/'+musician.user.uid+'/approve',{method:'POST',token:admin.token,data:{role:'pianist'}})).status,200);
  const memberList=await call(path+'/members',{token:admin.token});assert.equal(memberList.status,200);assert.equal(memberList.data.find(x=>x.uid===musician.user.uid)?.role,'pianist');
  assert.equal((await call(path+'/members/'+musician.user.uid+'/role',{method:'PUT',token:admin.token,data:{role:'director'}})).status,200);
  assert.equal((await call(path+'/members/'+admin.user.uid,{method:'DELETE',token:admin.token})).status,409);
  const song={id:'fixture-song',title:'Canto ficticio',sections:[{lines:[{text:'Texto de prueba',chords:[]}]}]};
  assert.equal((await call(path+'/songs/'+song.id,{method:'PUT',token:musician.token,data:song})).status,403);
  assert.equal((await call(path+'/songs/'+song.id,{method:'PUT',token:admin.token,data:song})).status,200);
  assert.equal((await call(path+'/songs',{token:musician.token})).data[0].id,song.id);
  const live=path+'/live/123456',state={songId:song.id,section:0,line:0};
  assert.equal((await call(live,{method:'PUT',token:musician.token,data:state})).status,403);
  assert.equal((await call(live,{method:'PUT',token:admin.token,data:state})).status,200);
  assert.equal((await call(live,{token:musician.token})).data.state.songId,song.id);
  assert.equal((await call(live,{token:outsider.token})).status,403);
  const removal=await call(path+'/members/'+musician.user.uid,{method:'DELETE',token:admin.token});assert.equal(removal.status,200);assert.equal(removal.data.revoked,true);
  assert.equal((await call(path+'/songs',{token:musician.token})).status,403);
  const recovered=await call('/auth/recover',{method:'POST',data:{username:'fixture-admin',password:'fixture-new-password-2026',recoveryCode:admin.recoveryCode}});assert.equal(recovered.status,200);
  assert.equal((await call('/auth/me',{token:admin.token})).status,401);
  assert.equal((await call('/auth/recover',{method:'POST',data:{username:'fixture-admin',password:'fixture-other-password',recoveryCode:admin.recoveryCode}})).status,401);
  const login=await call('/auth/login',{method:'POST',data:{username:'fixture-admin',password:'fixture-new-password-2026'}});assert.equal(login.status,200);
  assert.equal((await call('/auth/logout',{method:'POST',token:login.data.token})).status,200);
  assert.equal((await call('/auth/me',{token:login.data.token})).status,401);
 }finally{DB.db.close()}
});
