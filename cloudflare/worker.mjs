// Infrastructure probe only. No user data endpoints until auth is implemented.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = {"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-content-type-options":"nosniff"};
    if (request.method !== "GET" || url.pathname !== "/health") return new Response(JSON.stringify({error:"not_found"}),{status:404,headers});
    try {
      const row = await env.DB.prepare("SELECT 1 AS ready").first();
      return new Response(JSON.stringify({service:"armonia",stage:"infrastructure",database:row?.ready===1?"ok":"unavailable"}),{status:row?.ready===1?200:503,headers});
    } catch {
      return new Response(JSON.stringify({service:"armonia",database:"unavailable"}),{status:503,headers});
    }
  }
};
