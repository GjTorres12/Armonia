// QA Worker accepts only explicitly marked fixture requests; no unrestricted registration.
import api from './api-candidate.mjs';
export default {async fetch(req,env){
 const u=new URL(req.url);
 if(u.pathname==='/health'&&req.method==='GET')return api.fetch(req,env);
 if(req.headers.get('X-Armonia-QA')!=='fixture-only')return new Response(JSON.stringify({error:'QA fixture header required'}),{status:403,headers:{'content-type':'application/json','cache-control':'no-store'}});
 if(/^\/api\/auth\/(register|login|recover)$/.test(u.pathname)&&req.method==='POST'){
  const b=await req.clone().json().catch(()=>null);
  if(!/^qa-[a-z0-9-]{8,60}$/.test(b?.username||''))return new Response(JSON.stringify({error:'Fixture accounts only'}),{status:403,headers:{'content-type':'application/json','cache-control':'no-store'}});
 }
 return api.fetch(req,env);
}};
