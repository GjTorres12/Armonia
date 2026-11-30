// Armonía API: Cloudflare Worker + D1.
const TTL = 7*86400000, ITERATIONS=100000;
const roles=new Set(['member','director','pianist','guitarist','bassist','drummer','lead-vocal','second-vocal','third-vocal']);
const encoder=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const bytes=s=>Uint8Array.from(s.match(/../g)||[],x=>parseInt(x,16));
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const digest=async s=>hex(await crypto.subtle.digest('SHA-256',encoder.encode(s)));
async function passwordHash(password,salt,pepper){
  const key=await crypto.subtle.importKey('raw',encoder.encode(password+'\0'+pepper),'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:bytes(salt),iterations:ITERATIONS,hash:'SHA-256'},key,256));
}
const equal=(a,b)=>{if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let n=0;for(let i=0;i<a.length;i++)n|=a.charCodeAt(i)^b.charCodeAt(i);return n===0;};
class ApiError extends Error{constructor(status,message){super(message);this.status=status;}}
function fail(status,message){throw new ApiError(status,message)}
function need(ok,status,message){if(!ok)fail(status,message)}
function str(x,max=100){return typeof x==='string'&&x.length>0&&x.length<=max}
const idOk=x=>str(x,128)&&/^[A-Za-z0-9_-]+$/.test(x);
const userName=x=>String(x??'').trim().toLowerCase();
const userOk=x=>/^[a-z0-9][a-z0-9._@+\-]{2,79}$/.test(x);
function stmt(db,sql,...params){return db.prepare(sql).bind(...params)}
const one=(db,sql,...params)=>stmt(db,sql,...params).first();
const all=async(db,sql,...params)=>(await stmt(db,sql,...params).all()).results;
const run=(db,sql,...params)=>stmt(db,sql,...params).run();
async function rate(db,key,limit,windowMs){
 const now=Date.now(),bucket=await digest(key);
 const row=await one(db,`INSERT INTO auth_attempts(bucket,window_start,attempts) VALUES(?,?,1)
 ON CONFLICT(bucket) DO UPDATE SET attempts=CASE WHEN window_start<=? THEN 1 ELSE attempts+1 END,
 window_start=CASE WHEN window_start<=? THEN excluded.window_start ELSE window_start END RETURNING attempts`,
 bucket,now,now-windowMs,now-windowMs);
 need(row&&row.attempts<=limit,429,'Demasiados intentos. Intenta más tarde.');
}
async function body(req,max=200000){
 need(req.headers.get('content-type')?.split(';')[0]==='application/json',415,'Formato no válido.');
 const reader=req.body?.getReader();need(reader,400,'Falta contenido.');
 let size=0,parts=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>max){await reader.cancel();fail(413,'Contenido demasiado grande.')}parts.push(value)}
 const data=new Uint8Array(size);let off=0;for(const p of parts){data.set(p,off);off+=p.length}
 try{const value=JSON.parse(new TextDecoder().decode(data));need(value&&typeof value==='object'&&!Array.isArray(value),400,'Datos inválidos.');return value}catch{fail(400,'JSON inválido.')}
}
async function issue(db,user){const token=random(),now=Date.now();const r=await run(db,'INSERT INTO auth_sessions(token_hash,user_id,expires_at,created_at) SELECT ?,id,?,? FROM accounts WHERE id=? AND password_version=? AND disabled=0',await digest(token),now+TTL,now,user.id,user.password_version??1);need(r.meta.changes===1,401,'Vuelve a iniciar sesión.');return{token,user:{uid:user.id,username:user.username},expiresAt:now+TTL}}
async function authenticated(req,db){const token=req.headers.get('authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];need(token,401,'Inicia sesión.');const hash=await digest(token);const u=await one(db,'SELECT a.id,a.username FROM auth_sessions s JOIN accounts a ON a.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? AND a.disabled=0',hash,Date.now());need(u,401,'Sesión vencida.');return{...u,hash}}
async function member(db,group,user,allowed){const m=await one(db,'SELECT role FROM memberships WHERE group_id=? AND user_id=? AND status=\'active\'',group,user.id);need(m&&(!allowed||allowed.includes(m.role)),403,'No tienes permiso en este grupo.');return m}
const directors=['admin','director'];
export default {async fetch(req,env){
 const url=new URL(req.url),origin=req.headers.get('origin');
 const allowed=new Set(['https://gjtorres12.github.io',url.origin]);
 const headers={'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff','vary':'Origin'};
 if(origin&&allowed.has(origin))Object.assign(headers,{'access-control-allow-origin':origin,'access-control-allow-methods':'GET, POST, PUT, DELETE, OPTIONS','access-control-allow-headers':'Authorization, Content-Type'});
 const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
 try{
   need(!origin||allowed.has(origin),403,'Origen no permitido.');
   if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
   const db=env.DB,method=req.method,p=url.pathname.split('/').filter(Boolean).map(decodeURIComponent);
   if(url.pathname==='/health'&&method==='GET'){const row=await one(db,'SELECT 1 AS ready');return json({service:'armonia',stage:'candidate',database:row?.ready===1?'ok':'unavailable'})}
   need(p.shift()==='api',404,'Ruta no encontrada.');
   if(p[0]==='auth'&&p.length===2&&['register','login','recover'].includes(p[1])&&method==='POST'){
      need(typeof env.AUTH_PEPPER==='string'&&env.AUTH_PEPPER.length>=32,503,'Acceso todavía no habilitado.');
      const b=await body(req,4096),name=userName(b.username),password=b.password;
      need(userOk(name)&&typeof password==='string'&&password.length<=128,400,'Usuario o contraseña inválidos.');
      const ip=req.headers.get('cf-connecting-ip')||'unknown';
      await rate(db,'ip:'+ip,20,900000);await rate(db,'user:'+name,8,900000);
      if(p[1]==='register'){
        need(password.length>=12,400,'Usa al menos 12 caracteres.');
        const salt=random(),id=crypto.randomUUID(),hash=await passwordHash(password,salt,env.AUTH_PEPPER),recoveryCode=random();
        const result=await run(db,'INSERT OR IGNORE INTO accounts(id,username,password_hash,salt,created_at,recovery_hash) VALUES(?,?,?,?,?,?)',id,name,hash,salt,Date.now(),await digest(recoveryCode));
        need(result.meta.changes===1,409,'No se pudo crear la cuenta con ese usuario.');
        return json({...await issue(db,{id,username:name}),recoveryCode},201);
      }
      if(p[1]==='recover'){
        need(password.length>=12&&typeof b.recoveryCode==='string'&&/^[a-f0-9]{64}$/.test(b.recoveryCode),400,'Datos de recuperación inválidos.');
        const old=await digest(b.recoveryCode),salt=random(),nextCode=random(),hash=await passwordHash(password,salt,env.AUTH_PEPPER);
        const updated=await one(db,'UPDATE accounts SET password_hash=?,salt=?,recovery_hash=?,password_version=password_version+1 WHERE username=? AND recovery_hash=? AND disabled=0 RETURNING id',hash,salt,await digest(nextCode),name,old);
        need(updated?.id,401,'Usuario o código de recuperación incorrectos.');
        return json({ok:true,recoveryCode:nextCode});
      }
      const u=await one(db,'SELECT * FROM accounts WHERE username=?',name);
      const actual=await passwordHash(password,u?.salt||'00'.repeat(32),env.AUTH_PEPPER);
      need(u&&!u.disabled&&equal(actual,u.password_hash),401,'Usuario o contraseña incorrectos.');
      return json(await issue(db,u));
   }
   const user=await authenticated(req,db),now=Date.now();
   if(p[0]==='auth'&&p.length===2){
      if(p[1]==='me'&&method==='GET')return json({uid:user.id,username:user.username});
      if(p[1]==='logout'&&method==='POST'){await run(db,'DELETE FROM auth_sessions WHERE token_hash=?',user.hash);return json({ok:true})}
      if(p[1]==='recovery-code'&&method==='POST'){
        const b=await body(req,4096);need(typeof b.password==='string'&&b.password.length<=128,400,'Contraseña inválida.');
        await rate(db,'recovery-code:'+user.id,5,900000);
        const u=await one(db,'SELECT * FROM accounts WHERE id=? AND disabled=0',user.id);need(u,401,'Sesión vencida.');
        need(equal(await passwordHash(b.password,u.salt,env.AUTH_PEPPER),u.password_hash),401,'Contraseña incorrecta.');
        const recoveryCode=random();const r=await run(db,'UPDATE accounts SET recovery_hash=? WHERE id=? AND password_version=? AND disabled=0 AND EXISTS(SELECT 1 FROM auth_sessions WHERE token_hash=? AND expires_at>?)',await digest(recoveryCode),user.id,u.password_version,user.hash,now);need(r.meta.changes===1,401,'Vuelve a iniciar sesión.');return json({recoveryCode});
      }
   }
   if(p[0]==='groups'&&p.length===1){
      if(method==='GET')return json(await all(db,"SELECT g.id,g.name,m.role FROM groups g JOIN memberships m ON m.group_id=g.id WHERE m.user_id=? AND m.status='active' ORDER BY g.name",user.id));
      if(method==='POST'){
         const b=await body(req,4096),name=String(b.name??'').trim();need(name.length>=2&&name.length<=80,400,'Nombre de grupo inválido.');
         const id=crypto.randomUUID();await db.batch([stmt(db,'INSERT INTO groups(id,name,owner_id,created_at) VALUES(?,?,?,?)',id,name,user.id,now),stmt(db,"INSERT INTO memberships(group_id,user_id,role,status,created_at) VALUES(?,?,'admin','active',?)",id,user.id,now)]);return json({id,name,role:'admin'},201)
      }
   }
   if(p[0]==='invites'&&p[1]==='join'&&p.length===2&&method==='POST'){
      const b=await body(req,4096);need(/^[a-f0-9]{64}$/.test(b.token),400,'Invitación inválida.');
      const inv=await one(db,'SELECT i.group_id,g.name FROM invites i JOIN groups g ON g.id=i.group_id JOIN memberships m ON m.group_id=i.group_id AND m.user_id=i.issuer_id WHERE i.token_hash=? AND i.expires_at>? AND m.status=\'active\' AND m.role IN (\'admin\',\'director\')',await digest(b.token),now);
      need(inv,404,'Invitación vencida o inválida.');await run(db,"INSERT OR IGNORE INTO memberships(group_id,user_id,role,status,created_at) VALUES(?,?,'member','pending',?)",inv.group_id,user.id,now);const m=await one(db,'SELECT status FROM memberships WHERE group_id=? AND user_id=?',inv.group_id,user.id);return json({groupId:inv.group_id,name:inv.name,status:m.status});
   }
   need(p[0]==='groups'&&idOk(p[1]),404,'Ruta no encontrada.');
   const gid=p[1],kind=p[2];const membership=await member(db,gid,user);
   if(p.length===2&&method==='GET')return json({id:gid,role:membership.role});
   if(kind==='invites'&&p.length===3&&method==='POST'){
      await member(db,gid,user,directors);const token=random(),expires=now+72*3600000;
      await run(db,'INSERT INTO invites(token_hash,group_id,issuer_id,expires_at) VALUES(?,?,?,?)',await digest(token),gid,user.id,expires);return json({token,expiresAt:expires},201)
   }
   if(kind==='members'&&p.length===3&&method==='GET'){
      await member(db,gid,user,['admin']);const group=await one(db,'SELECT owner_id FROM groups WHERE id=?',gid);
      const items=await all(db,"SELECT a.id AS uid,a.username,m.role,m.status FROM memberships m JOIN accounts a ON a.id=m.user_id WHERE m.group_id=? AND m.status='active' ORDER BY m.created_at",gid);
      return json(items.map(x=>({...x,id:x.uid,displayName:x.username,canManage:membership.role==='admin',canRemove:x.uid!==group?.owner_id})))
   }
   if(kind==='members'&&idOk(p[3])&&p[4]==='role'&&p.length===5&&method==='PUT'){
      await member(db,gid,user,['admin']);const b=await body(req,4096);need(roles.has(b.role),400,'Rol inválido.');
      const target=await one(db,"SELECT role FROM memberships WHERE group_id=? AND user_id=? AND status='active'",gid,p[3]);
      need(target&&target.role!=='admin',404,'Integrante no encontrado.');await run(db,"UPDATE memberships SET role=? WHERE group_id=? AND user_id=? AND status='active'",b.role,gid,p[3]);return json({updated:true})
   }
   if(kind==='members'&&idOk(p[3])&&p.length===4&&method==='DELETE'){
      await member(db,gid,user,['admin']);
      const target=await one(db,"SELECT m.role,g.owner_id FROM memberships m JOIN groups g ON g.id=m.group_id WHERE m.group_id=? AND m.user_id=? AND m.status IN ('active','pending')",gid,p[3]);
      need(target,404,'Integrante no encontrado.');need(target.owner_id!==p[3],409,'No se puede retirar al administrador principal del grupo.');
      if(target.role==='admin'){const count=await one(db,"SELECT COUNT(*) AS total FROM memberships WHERE group_id=? AND role='admin' AND status='active'",gid);need((count?.total||0)>1,409,'El grupo debe conservar un administrador.')}
      await db.batch([stmt(db,'DELETE FROM live_presence WHERE group_id=? AND user_id=?',gid,p[3]),stmt(db,'DELETE FROM memberships WHERE group_id=? AND user_id=?',gid,p[3])]);return json({revoked:true})
   }
   if(kind==='members'&&p[3]==='pending'&&p.length===4&&method==='GET'){
      await member(db,gid,user,directors);
      const items=await all(db,"SELECT a.id AS uid,a.username,m.role,m.status FROM memberships m JOIN accounts a ON a.id=m.user_id WHERE m.group_id=? AND m.status='pending'",gid);
      return json(items.map(x=>({...x,id:x.uid,displayName:x.username,canApprove:membership.role==='admin'})))
   }
   if(kind==='members'&&idOk(p[3])&&p[4]==='approve'&&p.length===5&&method==='POST'){
      await member(db,gid,user,['admin']);const b=await body(req,4096);need(roles.has(b.role),400,'Rol inválido.');const r=await run(db,"UPDATE memberships SET role=?,status='active' WHERE group_id=? AND user_id=? AND status='pending'",b.role,gid,p[3]);need(r.meta.changes===1,404,'Solicitud no encontrada.');return json({approved:true})
   }
   if(['songs','services'].includes(kind)){
      if(p.length===3&&method==='GET')return json((await all(db,'SELECT body FROM '+kind+' WHERE group_id=? ORDER BY id',gid)).map(x=>JSON.parse(x.body)));
      need(p.length===4&&idOk(p[3]),404,'Identificador inválido.');await member(db,gid,user,directors);
      if(method==='PUT'){const b=await body(req);need(b.id===p[3],400,'Identificador incorrecto.');
        if(kind==='songs')need(str(b.title,500)&&Array.isArray(b.sections)&&b.sections.length<=200,400,'Canto inválido.');
        else need(str(b.title,500)&&str(b.date,40)&&Array.isArray(b.songIds)&&b.songIds.every(idOk),400,'Repertorio inválido.');
        await run(db,'INSERT INTO '+kind+'(group_id,id,body,updated_at) VALUES(?,?,?,?) ON CONFLICT(group_id,id) DO UPDATE SET body=excluded.body,updated_at=excluded.updated_at',gid,p[3],JSON.stringify(b),now);return json({ok:true})
      }
      if(method==='DELETE'){await run(db,'DELETE FROM '+kind+' WHERE group_id=? AND id=?',gid,p[3]);return json({ok:true})}
   }
   if(kind==='live'&&/^\d{6}$/.test(p[3])&&p.length===4){
     const sid=p[3];
     if(method==='GET'){
       const state=await one(db,'SELECT song_id AS songId,section,line,revision,updated_at AS updatedAt FROM live_sessions WHERE group_id=? AND id=?',gid,sid);
       const count=await one(db,'SELECT COUNT(DISTINCT client_id) AS count FROM live_presence WHERE group_id=? AND session_id=? AND last_seen>=?',gid,sid,now-90000);
       return json({state,count:count.count})
     }
     if(method==='PUT'){
       await member(db,gid,user,directors);const b=await body(req,4096);
       need(idOk(b.songId)&&Number.isSafeInteger(b.section)&&b.section>=0&&Number.isSafeInteger(b.line)&&b.line>=0,400,'Estado musical inválido.');
       const song=await one(db,'SELECT body FROM songs WHERE group_id=? AND id=?',gid,b.songId);need(song,404,'El canto debe estar compartido.');
       need(b.section<JSON.parse(song.body).sections.length,400,'Página inválida.');
       await run(db,'INSERT INTO live_sessions(group_id,id,song_id,host_id,section,line,updated_at) VALUES(?,?,?,?,?,?,?) ON CONFLICT(group_id,id) DO UPDATE SET song_id=excluded.song_id,host_id=excluded.host_id,section=excluded.section,line=excluded.line,updated_at=excluded.updated_at,revision=revision+1',gid,sid,b.songId,user.id,b.section,b.line,now);
       return json({ok:true})
     }
   }
   if(kind==='live'&&/^\d{6}$/.test(p[3])&&p[4]==='presence'&&p.length===5){
      const b=await body(req,4096);need(idOk(b.clientId),400,'Cliente inválido.');
      if(method==='POST'){await run(db,'INSERT INTO live_presence(group_id,session_id,user_id,client_id,last_seen) VALUES(?,?,?,?,?) ON CONFLICT(group_id,session_id,user_id,client_id) DO UPDATE SET last_seen=excluded.last_seen',gid,p[3],user.id,b.clientId,now);return json({ok:true})}
      if(method==='DELETE'){await run(db,'DELETE FROM live_presence WHERE group_id=? AND session_id=? AND user_id=? AND client_id=?',gid,p[3],user.id,b.clientId);return json({ok:true})}
   }
   fail(404,'Ruta no encontrada.');
 }catch(e){if(e instanceof ApiError)return json({error:e.message},e.status);console.error('Armonia API error',e?.name);return json({error:'No se pudo completar la operación.'},500)}
}};
