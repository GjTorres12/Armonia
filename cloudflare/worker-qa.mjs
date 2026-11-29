import api from './api-candidate.mjs';
export default {async fetch(req,env){
 if(new URL(req.url).pathname==='/health')return api.fetch(req,env);
 return new Response(JSON.stringify({error:'QA access disabled pending validation'}),{status:503,headers:{'content-type':'application/json','cache-control':'no-store'}});
}};
