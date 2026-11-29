import test, {before,after} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {initializeTestEnvironment,assertSucceeds,assertFails} from '@firebase/rules-unit-testing';
import {doc,setDoc,getDoc,onSnapshot,Timestamp,updateDoc} from 'firebase/firestore';
import {initializeApp,deleteApp} from 'firebase/app';
import {getAuth,connectAuthEmulator,createUserWithEmailAndPassword,signOut,signInWithEmailAndPassword,sendEmailVerification,applyActionCode,sendPasswordResetEmail,confirmPasswordReset} from 'firebase/auth';
import {Window} from 'happy-dom';

const enabled=process.env.ARMONIA_FIREBASE_EMULATOR_TEST==='1';
let env;
before(async()=>{if(enabled)env=await initializeTestEnvironment({projectId:'demo-armonia-tests',firestore:{host:'127.0.0.1',port:8080,rules:await readFile('firestore.rules','utf8')}})});
after(async()=>env?.cleanup());
test('Firebase Emulator: aislamiento entre grupos, permisos de dirección y presencia',{skip:!enabled},async t=>{
 await t.test('prepara dos grupos independientes',async()=>env.withSecurityRulesDisabled(async ctx=>{
  const db=ctx.firestore();
  await setDoc(doc(db,'groups','iglesia-a'),{name:'Iglesia A',ownerUid:'admin-a'});
  await setDoc(doc(db,'groups','iglesia-a','members','admin-a'),{uid:'admin-a',role:'admin',status:'active'});
  await setDoc(doc(db,'groups','iglesia-a','members','musico-a'),{uid:'musico-a',role:'pianist',status:'active'});
  await setDoc(doc(db,'groups','iglesia-a','members','pendiente-a'),{uid:'pendiente-a',role:'member',status:'pending'});
  await setDoc(doc(db,'groups','iglesia-b'),{name:'Iglesia B',ownerUid:'admin-b'});
  await setDoc(doc(db,'groups','iglesia-b','members','admin-b'),{uid:'admin-b',role:'admin',status:'active'});
  await setDoc(doc(db,'groups','iglesia-a','songs','canto-1'),{ownerUid:'admin-a',song:{id:'canto-1',title:'Canto de prueba'}});
 }));
 await t.test('miembro lee su grupo pero no el otro',async()=>{
  const db=env.authenticatedContext('musico-a',{email_verified:true}).firestore();
  await assertSucceeds(getDoc(doc(db,'groups','iglesia-a','songs','canto-1')));
  await assertFails(getDoc(doc(db,'groups','iglesia-b')));
 });
 await t.test('músico no altera cantos ni sesiones; director sí',async()=>{
  const musician=env.authenticatedContext('musico-a',{email_verified:true}).firestore();
  await assertFails(setDoc(doc(musician,'groups','iglesia-a','songs','nuevo'),{ownerUid:'musico-a',song:{id:'nuevo'}}));
  await assertFails(setDoc(doc(musician,'groups','iglesia-a','sessions','123456'),{groupId:'iglesia-a',sessionId:'123456',hostUid:'musico-a',songId:'canto-1',section:0,line:0}));
  const director=env.authenticatedContext('admin-a',{email_verified:true}).firestore();
  await assertSucceeds(setDoc(doc(director,'groups','iglesia-a','sessions','123456'),{groupId:'iglesia-a',sessionId:'123456',hostUid:'admin-a',songId:'canto-1',section:0,line:0}));
  await assertFails(setDoc(doc(director,'groups','iglesia-a','sessions','123457'),{groupId:'iglesia-a',sessionId:'123457',hostUid:'admin-a',songId:'no-compartido',section:0,line:0}));
  await assertFails(setDoc(doc(director,'groups','iglesia-a','sessions','123458'),{groupId:'iglesia-a',sessionId:'123458',hostUid:'admin-a',songId:'canto-1',section:-1,line:0}));
  await assertFails(setDoc(doc(musician,'groups','iglesia-a','services','culto-1'),{ownerUid:'musico-a',service:{id:'culto-1',title:'Culto',date:'2026-12-01',songIds:[]}}));
  await assertSucceeds(setDoc(doc(director,'groups','iglesia-a','services','culto-1'),{ownerUid:'admin-a',service:{id:'culto-1',title:'Culto',date:'2026-12-01',songIds:[]}}));
 });
 await t.test('dirección puede editar sin cambiar la propiedad del canto o repertorio',async()=>{
  await env.withSecurityRulesDisabled(async ctx=>setDoc(doc(ctx.firestore(),'groups','iglesia-a','members','director-a'),{uid:'director-a',role:'director',status:'active'}));
  const director=env.authenticatedContext('director-a',{email_verified:true}).firestore();
  await assertSucceeds(updateDoc(doc(director,'groups','iglesia-a','songs','canto-1'),{song:{id:'canto-1',title:'Actualizado por dirección'},updatedAt:Timestamp.now()}));
  await assertSucceeds(updateDoc(doc(director,'groups','iglesia-a','services','culto-1'),{service:{id:'culto-1',title:'Culto actualizado',date:'2026-12-01',songIds:[]},updatedAt:Timestamp.now()}));
  await assertFails(updateDoc(doc(director,'groups','iglesia-a','songs','canto-1'),{ownerUid:'director-a'}));
 });
 await t.test('presencia solo permite escribir la propia identidad',async()=>{
  const musician=env.authenticatedContext('musico-a',{email_verified:true}).firestore();
  const now=Timestamp.now();
  await assertSucceeds(setDoc(doc(musician,'groups','iglesia-a','sessions','123456','presence','musico-a'),{uid:'musico-a',role:'pianist',joinedAt:now,lastSeen:now}));
  await assertFails(setDoc(doc(musician,'groups','iglesia-a','sessions','123456','presence','admin-a'),{uid:'admin-a',role:'admin',joinedAt:now,lastSeen:now}));
 });
 await t.test('latido de presencia sigue permitido después de dos minutos',async()=>{
  await env.withSecurityRulesDisabled(async ctx=>setDoc(doc(ctx.firestore(),'groups','iglesia-a','sessions','123456','presence','musico-a'),{uid:'musico-a',role:'pianist',joinedAt:Timestamp.fromMillis(Date.now()-180000),lastSeen:Timestamp.fromMillis(Date.now()-60000)}));
  const musician=env.authenticatedContext('musico-a',{email_verified:true}).firestore();
  await assertSucceeds(updateDoc(doc(musician,'groups','iglesia-a','sessions','123456','presence','musico-a'),{lastSeen:Timestamp.now()}));
  await assertFails(updateDoc(doc(musician,'groups','iglesia-a','sessions','123456','presence','musico-a'),{joinedAt:Timestamp.now()}));
 });
 await t.test('solo administración aprueba solicitudes de integrantes',async()=>{
  const admin=env.authenticatedContext('admin-a',{email_verified:true}).firestore(),musician=env.authenticatedContext('musico-a',{email_verified:true}).firestore();
  await assertFails(setDoc(doc(musician,'groups','iglesia-a','members','pendiente-a'),{uid:'pendiente-a',role:'director',status:'active'}));
  await assertSucceeds((await import('firebase/firestore')).updateDoc(doc(admin,'groups','iglesia-a','members','pendiente-a'),{role:'pianist',status:'active',approvedBy:'admin-a'}));
 });
 await t.test('Firestore entrega cambios de sesión en tiempo real a otro miembro',async()=>{
  const musician=env.authenticatedContext('musico-a',{email_verified:true}).firestore(),director=env.authenticatedContext('admin-a',{email_verified:true}).firestore();
  const session=doc(musician,'groups','iglesia-a','sessions','654321');
  await setDoc(doc(director,'groups','iglesia-a','sessions','654321'),{groupId:'iglesia-a',sessionId:'654321',hostUid:'admin-a',songId:'canto-1',section:0,line:0});
  await new Promise((resolve,reject)=>{let first=true;const timer=setTimeout(()=>{stop();reject(Error('Firestore no propagó el cambio al suscriptor dentro de 5 s'))},5000);const stop=onSnapshot(session,snap=>{try{if(!snap.exists())return;const value=snap.data();if(first){first=false;setDoc(doc(director,'groups','iglesia-a','sessions','654321'),{...value,line:2})}else if(value.line===2){clearTimeout(timer);stop();resolve()} }catch(error){clearTimeout(timer);stop();reject(error)}},error=>{clearTimeout(timer);stop();reject(error)})});
 });
});

test('Firebase Auth Emulator: alta, verificación, restablecimiento e inicio de sesión',{skip:!enabled},async()=>{
 const app=initializeApp({apiKey:'demo-key',authDomain:'demo-armonia-tests.firebaseapp.com',projectId:'demo-armonia-tests'},'armonia-auth-emulator-test'),auth=getAuth(app),email=`armonia-${Date.now()}@example.test`;
 connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
 try{
  const created=await createUserWithEmailAndPassword(auth,email,'ArmoniaPass123!');assert.equal(created.user.emailVerified,false);
  await sendEmailVerification(created.user);
  let response=await fetch('http://127.0.0.1:9099/emulator/v1/projects/demo-armonia-tests/oobCodes');assert.equal(response.ok,true);
  let codes=(await response.json()).oobCodes||[],verify=codes.find(x=>x.email===email&&x.requestType==='VERIFY_EMAIL');assert.ok(verify?.oobCode,'Auth Emulator debe emitir el código de verificación');
  await applyActionCode(auth,verify.oobCode);await auth.currentUser.reload();assert.equal(auth.currentUser.emailVerified,true);
  await sendPasswordResetEmail(auth,email);response=await fetch('http://127.0.0.1:9099/emulator/v1/projects/demo-armonia-tests/oobCodes');codes=(await response.json()).oobCodes||[];const reset=codes.find(x=>x.email===email&&x.requestType==='PASSWORD_RESET');assert.ok(reset?.oobCode,'Auth Emulator debe emitir el código de restablecimiento');
  await confirmPasswordReset(auth,reset.oobCode,'ArmoniaNueva123!');await signOut(auth);const logged=await signInWithEmailAndPassword(auth,email,'ArmoniaNueva123!');assert.equal(logged.user.email,email);
 }finally{await signOut(auth).catch(()=>{});await deleteApp(app)}
});

test('tres clientes independientes reciben páginas, canto y reconexión en el emulador',{skip:!enabled},async()=>{
 const group='grupo-tres-clientes',sessionId='369258';
 await env.withSecurityRulesDisabled(async ctx=>{
  const db=ctx.firestore();
  await setDoc(doc(db,'groups',group),{name:'Grupo de prueba',ownerUid:'director-test'});
  for(const [uid,role] of [['director-test','director'],['piano-test','pianist'],['voz-test','lead-vocal']])
   await setDoc(doc(db,'groups',group,'members',uid),{uid,role,status:'active'});
  for(const id of ['canto-uno','canto-dos'])
   await setDoc(doc(db,'groups',group,'songs',id),{ownerUid:'director-test',song:{id,title:id}});
 });
 const leader=env.authenticatedContext('director-test',{email_verified:true}).firestore();
 const piano=env.authenticatedContext('piano-test',{email_verified:true}).firestore();
 const voice=env.authenticatedContext('voz-test',{email_verified:true}).firestore();
 const ref=db=>doc(db,'groups',group,'sessions',sessionId);
 const seen={piano:[],voice:[]};
 let stopPiano=onSnapshot(ref(piano),snap=>{if(snap.exists())seen.piano.push(snap.data())});
 const stopVoice=onSnapshot(ref(voice),snap=>{if(snap.exists())seen.voice.push(snap.data())});
 const waitFor=async(predicate)=>{const until=Date.now()+5000;while(!predicate()){if(Date.now()>until)throw Error('Un cliente no recibió el estado en 5 segundos');await new Promise(r=>setTimeout(r,20))}};
 try{
  for(let n=0;n<12;n++){
   const state={groupId:group,sessionId,hostUid:'director-test',songId:n<6?'canto-uno':'canto-dos',section:n%6,line:0};
   await setDoc(ref(leader),state);
   await waitFor(()=>seen.piano.at(-1)?.section===state.section&&seen.piano.at(-1)?.songId===state.songId&&seen.voice.at(-1)?.section===state.section&&seen.voice.at(-1)?.songId===state.songId);
   if(n===5){stopPiano();stopPiano=onSnapshot(ref(piano),snap=>{if(snap.exists())seen.piano.push(snap.data())});}
  }
  assert.equal(seen.piano.at(-1).songId,'canto-dos');assert.equal(seen.voice.at(-1).section,5);
  await assertFails(getDoc(ref(env.authenticatedContext('intruso',{email_verified:true}).firestore())));
 }finally{stopPiano();stopVoice()}
});

test('Firebase client: crea grupo, comparte cantos y repertorios y publica la sesión',{skip:!enabled},async()=>{
 const browser=new Window();globalThis.localStorage=browser.localStorage;globalThis.location=browser.location;
 const client=await import('../src/firebase-client.js'),music=await import('../src/music.js'),email=`armonia-client-${Date.now()}@example.test`;
 let stopSongs=null,stopServices=null,live=null,app=null;
 try{
  await client.initializeFirebase({apiKey:'demo-key',authDomain:'demo-armonia-tests.firebaseapp.com',projectId:'demo-armonia-tests',appId:'1:123:web:armonia',emulatorHost:'127.0.0.1'});
  await client.createAccount(email,'ArmoniaPass123!');app=(await import('firebase/app')).getApps().find(x=>x.name==='armonia-workspace');const auth=getAuth(app);
  const response=await fetch('http://127.0.0.1:9099/emulator/v1/projects/demo-armonia-tests/oobCodes'),codes=(await response.json()).oobCodes||[],verification=codes.find(x=>x.email===email&&x.requestType==='VERIFY_EMAIL');assert.ok(verification?.oobCode);await applyActionCode(auth,verification.oobCode);await auth.currentUser.reload();await auth.currentUser.getIdToken(true);
  const group=await client.createCloudGroup('Grupo de integración');assert.equal(group.role,'admin');await client.selectCloudGroup(group.id);
  const song=music.freshSong('Canto emulador');await client.saveCloudSong(group.id,song);
  const seenSong=new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('No llegó el canto guardado al listener')),5000);client.startCloudSongSync(group.id,items=>{if(items.some(x=>x.id===song.id)){clearTimeout(timeout);resolve(items.find(x=>x.id===song.id))}},reject).then(stop=>stopSongs=stop).catch(reject)});assert.equal((await seenSong).title,'Canto emulador');
  const service={id:'culto-integration',title:'Culto emulador',date:'2026-12-06T10:00',songIds:[song.id],songKeys:{[song.id]:'C'},participants:[],updatedAt:Date.now()};await client.saveCloudService(group.id,service);
  const seenService=new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('No llegó el repertorio guardado al listener')),5000);client.startCloudServiceSync(group.id,items=>{if(items.some(x=>x.id===service.id)){clearTimeout(timeout);resolve(items.find(x=>x.id===service.id))}},reject).then(stop=>stopServices=stop).catch(reject)});assert.equal((await seenService).title,'Culto emulador');
  live=await client.startCloudLiveSession(group.id,'246810');await live.publish({songId:song.id,section:0,line:0});assert.equal(client.getActiveGroupRole(),'admin');
  const invite=await client.createGroupInvite(group.id);await live.close();live=null;
  await client.signOut();
  const musicianEmail=`armonia-musico-${Date.now()}@example.test`;
  await client.createAccount(musicianEmail,'ArmoniaPass123!');
  const invitations=await (await fetch('http://127.0.0.1:9099/emulator/v1/projects/demo-armonia-tests/oobCodes')).json();
  const musicianCode=invitations.oobCodes.find(x=>x.email===musicianEmail&&x.requestType==='VERIFY_EMAIL');
  assert.ok(musicianCode?.oobCode);await applyActionCode(auth,musicianCode.oobCode);await auth.currentUser.reload();await auth.currentUser.getIdToken(true);
  const pending=await client.joinGroupWithInvite(invite.token);assert.equal(pending.status,'pending');
  assert.equal((await client.listCloudGroups()).length,0);
  await client.signOut();await client.signIn(email,'ArmoniaPass123!');
  assert.equal((await client.listPendingMembers(group.id)).length,1);
  await client.approveGroupMember(group.id,(await client.listPendingMembers(group.id))[0].uid,'pianist');
  await client.signOut();await client.signIn(musicianEmail,'ArmoniaPass123!');
  assert.equal((await client.listCloudGroups()).length,1);
  await client.selectCloudGroup(group.id);assert.equal(client.getActiveGroupRole(),'pianist');
  await assert.rejects(client.saveCloudSong(group.id,music.freshSong('Edición prohibida')));
 }finally{stopSongs?.();stopServices?.();await live?.close().catch(()=>{});const appToDelete=(await import('firebase/app')).getApps().find(x=>x.name==='armonia-workspace');if(appToDelete)await (await import('firebase/app')).deleteApp(appToDelete);await browser.happyDOM.abort();delete globalThis.localStorage;delete globalThis.location}
});
