// Cloudflare adapter, preserving the existing cloud service contract.
import {validateSong} from './music.js';
const API='https://armonia-api.nexorasystems.workers.dev/api';
const KEY='armonia-cf-session-v1',GROUP='armonia-cf-active-group-v1',OWNER='armonia-cf-active-owner-v1';
let session=null,user=null,role='',initializing=null;
const listeners=new Set(),subscriptions=new Set();
function stored(){try{return JSON.parse(sessionStorage.getItem(KEY)||'null')}catch{return null}}
function notify(){for(const cb of listeners)queueMicrotask(()=>{if(listeners.has(cb))cb(user)})}
function setSession(s){session=s;user=s?.user?{...s.user,authenticated:true}:null;if(s)sessionStorage.setItem(KEY,JSON.stringify(s));else sessionStorage.removeItem(KEY);notify()}
function stopSubscriptions(){for(const stop of [...subscriptions])stop()}
function clearSession(){stopSubscriptions();clearActiveGroup();setSession(null)}
async function request(path,{method='GET',data,anonymous=false,signal}={}){
 const token=session?.token;
 const headers={};if(data!==undefined)headers['Content-Type']='application/json';if(!anonymous&&token)headers.Authorization='Bearer '+token;
 const r=await fetch(API+path,{method,headers,body:data===undefined?undefined:JSON.stringify(data),cache:'no-store',signal});
 if(r.status===401&&!anonymous&&token===session?.token)clearSession();
 const result=await r.json();if(!r.ok)throw Object.assign(Error(result.error||'No se pudo conectar.'),{status:r.status});return result
}
const groupPath=g=>'/groups/'+encodeURIComponent(g);
function requireUser(){if(!user||!session||session.expiresAt<=Date.now())throw Error('Inicia sesión.');return user}
export async function initializeFirebase(){
 if(initializing)return initializing;
 initializing=(async()=>{if(session)return{user};const saved=stored();if(!saved?.token||!saved?.user||saved.expiresAt<=Date.now()){sessionStorage.removeItem(KEY);return{user:null}}session=saved;try{const u=await request('/auth/me');setSession({...saved,user:u})}catch(e){if(e.status===401)clearSession();else if(!navigator.onLine)setSession(saved);else{session=null;throw e}}return{user}})();
 try{return await initializing}finally{initializing=null}
}
export function authStateChanged(cb){listeners.add(cb);queueMicrotask(()=>{if(listeners.has(cb))cb(user)});return()=>listeners.delete(cb)}
async function authenticate(action,username,password){const result=await request('/auth/'+action,{method:'POST',data:{username,password},anonymous:true});const {recoveryCode,...credentials}=result;stopSubscriptions();clearActiveGroup();setSession(credentials);return recoveryCode?{...user,recoveryCode}:user}
export const createAccount=(u,p)=>authenticate('register',u,p);
export const signIn=(u,p)=>authenticate('login',u,p);
export async function recoverAccount(username,password,recoveryCode){const result=await request('/auth/recover',{method:'POST',data:{username,password,recoveryCode},anonymous:true});clearSession();return result}
export const rotateRecoveryCode=password=>request('/auth/recovery-code',{method:'POST',data:{password}});
export async function signOut(){try{if(session)await request('/auth/logout',{method:'POST'})}finally{clearSession()}}
export const getFirebaseConfig=()=>({configured:true});
export const hasFirebaseConfig=()=>true;
export const getFirebaseUser=()=>user;
export const getActiveGroupId=()=>localStorage.getItem(GROUP)||'';
export const getActiveGroupRole=()=>role;
export const canUseCachedGroup=(g,uid)=>!!g&&!!uid&&g===getActiveGroupId()&&localStorage.getItem(OWNER)===uid;
export function clearActiveGroup(){localStorage.removeItem(GROUP);localStorage.removeItem(OWNER);role=''}
export const firebaseStatus=()=>({configured:true,user,groupId:getActiveGroupId(),role});
function activate(g){localStorage.setItem(GROUP,g.id);localStorage.setItem(OWNER,requireUser().uid);role=g.role;return g}
export async function createCloudGroup(name){requireUser();return activate(await request('/groups',{method:'POST',data:{name}}))}
export const listCloudGroups=()=>request('/groups');
export async function selectCloudGroup(g){requireUser();return activate(await request(groupPath(g)))}
export async function createGroupInvite(g){const r=await request(groupPath(g)+'/invites',{method:'POST',data:{}});return {...r,expiresAt:new Date(r.expiresAt),url:location.origin+location.pathname+'?invite='+encodeURIComponent(r.token)}}
export const joinGroupWithInvite=token=>request('/invites/join',{method:'POST',data:{token}});
export const listPendingMembers=g=>request(groupPath(g)+'/members/pending');
export const listGroupMembers=g=>request(groupPath(g)+'/members');
export const changeGroupMemberRole=(g,uid,role)=>request(groupPath(g)+'/members/'+encodeURIComponent(uid)+'/role',{method:'PUT',data:{role}});
export const revokeGroupMember=(g,uid)=>request(groupPath(g)+'/members/'+encodeURIComponent(uid),{method:'DELETE'});
export const approveGroupMember=(g,uid,role='member')=>request(groupPath(g)+'/members/'+encodeURIComponent(uid)+'/approve',{method:'POST',data:{role}});
const recordPath=(g,k,id)=>groupPath(g)+'/'+k+'/'+encodeURIComponent(id);
export function saveCloudSong(g,s){validateSong(s);return request(recordPath(g,'songs',s.id),{method:'PUT',data:s})}
export const deleteCloudSong=(g,id)=>request(recordPath(g,'songs',id),{method:'DELETE'});
export async function syncCloudSongs(g,songs){for(const s of songs)await saveCloudSong(g,s)}
function validateService(s){if(!s||typeof s.id!=='string'||typeof s.title!=='string'||typeof s.date!=='string'||!Array.isArray(s.songIds)||!s.songIds.every(x=>typeof x==='string'))throw Error('Repertorio inválido.');return s}
export function saveCloudService(g,s){validateService(s);return request(recordPath(g,'services',s.id),{method:'PUT',data:s})}
export const deleteCloudService=(g,id)=>request(recordPath(g,'services',id),{method:'DELETE'});
function poll(fn,onError,interval){let stopped=false,timer=null,controller=null;async function tick(){if(stopped)return;controller=new AbortController();try{await fn(controller.signal)}catch(e){if(!stopped&&e.name!=='AbortError')onError(e)}finally{if(!stopped)timer=setTimeout(tick,interval)}}const stop=()=>{stopped=true;clearTimeout(timer);controller?.abort();subscriptions.delete(stop)};subscriptions.add(stop);void tick();return stop}
function subscribe(g,kind,validate,onRecords,onError){requireUser();let last=null;return poll(async signal=>{if(!navigator.onLine)return;const records=await request(groupPath(g)+'/'+kind,{signal}),valid=[],invalid=[];for(const record of records){try{valid.push(validate(record))}catch(e){invalid.push(record?.id||'');onError(e)}}const fingerprint=JSON.stringify([valid,invalid]);if(fingerprint!==last){last=fingerprint;onRecords(valid,false,invalid)}},onError,7000)}
export const startCloudSongSync=async(g,cb,err=()=>{})=>subscribe(g,'songs',validateSong,cb,err);
export const startCloudServiceSync=async(g,cb,err=()=>{})=>subscribe(g,'services',validateService,cb,err);
export async function startCloudLiveSession(g,sid,{onState=()=>{},onCount=()=>{},onError=()=>{}}={}){
 requireUser();const path=groupPath(g)+'/live/'+encodeURIComponent(sid),clientId=crypto.randomUUID();let closed=false,revision=null,count=null;
 const heartbeat=()=>request(path+'/presence',{method:'POST',data:{clientId}});
 await heartbeat();let initial;
 try{initial=await request(path)}catch(e){await request(path+'/presence',{method:'DELETE',data:{clientId}}).catch(()=>{});throw e}
 const consume=r=>{if(closed)return;if(r.state&&r.state.revision!==revision){revision=r.state.revision;onState(r.state)}if(r.count!==count){count=r.count;onCount(count)}};
 consume(initial);
 const stop=poll(async signal=>{if(navigator.onLine)consume(await request(path,{signal}))},onError,1500);
 const stopHeartbeat=poll(async()=>{if(navigator.onLine)await heartbeat()},onError,30000);
 return{hadState:!!initial.state,resync:async()=>consume(await request(path)),publish:async state=>{if(closed)throw Error('Sesión cerrada.');return request(path,{method:'PUT',data:state})},close:async()=>{if(closed)return;closed=true;stop();stopHeartbeat();await request(path+'/presence',{method:'DELETE',data:{clientId}}).catch(()=>{})}};
}
