import {initializeTestEnvironment} from '@firebase/rules-unit-testing';
import {readFile} from 'node:fs/promises';
import {doc,setDoc,onSnapshot,disableNetwork,enableNetwork} from 'firebase/firestore';

const minutes=Number(process.argv.find(x=>x.startsWith('--minutes='))?.split('=')[1]||60);
if(!Number.isFinite(minutes)||minutes<=0)throw Error('Duración inválida');
const env=await initializeTestEnvironment({projectId:'demo-armonia-soak',firestore:{host:'127.0.0.1',port:8080,rules:await readFile('firestore.rules','utf8')}});
const group='soak',session='628419',ids=['director','piano','voz'];
const memory=[];let missed=0,maxDelay=0,ticks=0;
try{
 await env.withSecurityRulesDisabled(async context=>{
  const db=context.firestore();await setDoc(doc(db,'groups',group),{name:'Prueba prolongada',ownerUid:'director'});
  for(const [uid,role] of ids.map((uid,i)=>[uid,['director','pianist','lead-vocal'][i]]))await setDoc(doc(db,'groups',group,'members',uid),{uid,role,status:'active'});
  for(const songId of ['song-a','song-b'])await setDoc(doc(db,'groups',group,'songs',songId),{ownerUid:'director',song:{id:songId,title:songId}});
 });
 const dbs=ids.map(id=>env.authenticatedContext(id,{email_verified:true}).firestore());
 const refs=dbs.map(db=>doc(db,'groups',group,'sessions',session));
 const seen=[null,null],stops=[1,2].map((index,j)=>onSnapshot(refs[index],snap=>{if(snap.exists())seen[j]=snap.data()}));
 const started=Date.now(),duration=minutes*60000,interval=20000;
 while(Date.now()-started<duration){
  const state={groupId:group,sessionId:session,hostUid:'director',songId:ticks%8<4?'song-a':'song-b',section:ticks%4,line:0,revision:ticks};
  const sent=Date.now();await setDoc(refs[0],state);
  const cutoff=Date.now()+5000;
  while((seen[0]?.revision!==ticks||seen[1]?.revision!==ticks)&&Date.now()<cutoff)await new Promise(r=>setTimeout(r,25));
  if(seen[0]?.revision!==ticks||seen[1]?.revision!==ticks)missed++;
  else maxDelay=Math.max(maxDelay,Date.now()-sent);
  if(ticks===Math.floor(duration/interval/2)){
   stops[0]();await disableNetwork(dbs[1]);await new Promise(r=>setTimeout(r,100));await enableNetwork(dbs[1]);
   stops[0]=onSnapshot(refs[1],snap=>{if(snap.exists())seen[0]=snap.data()});
  }
  if(ticks%15===0)memory.push({minute:Math.round((Date.now()-started)/60000),heapBytes:process.memoryUsage().heapUsed});
  ticks++;await new Promise(r=>setTimeout(r,Math.max(0,interval-(Date.now()-sent))));
 }
 stops.forEach(stop=>stop());
 const result={minutes:Math.round((Date.now()-started)/60000),ticks,missed,maxDelayMs:maxDelay,memory};
 console.log(JSON.stringify(result));if(missed)process.exitCode=1;
}finally{await env.cleanup()}
