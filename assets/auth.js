// talks to the account server. No address in settings.py = the practice server on this PC.
window.MV=(()=>{
const U='https://xobkqpjehubncpvrgflz.supabase.co',K='sb_publishable_sO6eRL3VynfKzo24p5Y4Bw_uTmRk8_M'||'demo',DEMO=!U,KEY='mv-session';
const st=()=>{for(const s of [localStorage,sessionStorage]){try{const v=JSON.parse(s.getItem(KEY));if(v)return [s,v]}catch{}}return [null,null]};
const put=(v,keep)=>{const s=keep===undefined?(st()[0]||localStorage):keep?localStorage:sessionStorage;drop();s.setItem(KEY,JSON.stringify({a:v.access_token,r:v.refresh_token,x:Date.now()+v.expires_in*1000}))};
const drop=()=>{localStorage.removeItem(KEY);sessionStorage.removeItem(KEY)};
async function call(m,p,body,tok){
 let r;try{r=await fetch(U+p,{method:m,headers:{apikey:K,...(tok?{Authorization:'Bearer '+tok}:{}),'Content-Type':'application/json'},body:body?JSON.stringify(body):undefined})}catch{throw Error('offline')}
 const t=await r.text();let j=null;try{j=t?JSON.parse(t):null}catch{}
 if(!r.ok){const e=Error(r.status===429?'slow_down':j?.error_code||(typeof j?.code==='string'&&/^[a-z_]+$/.test(j.code)?j.code:'')||j?.message||j?.msg||'server');e.status=r.status;throw e}
 return j}
let busy=null;
async function token(){
 const v=st()[1];if(!v)throw Error('sign_in');if(v.x-Date.now()>60000)return v.a;
 busy??=call('POST','/auth/v1/token?grant_type=refresh_token',{refresh_token:v.r}).then(n=>{put(n);return n.access_token}).catch(e=>{if(e.message==='offline'||e.message==='slow_down'||e.status>=500)throw e;const w=st()[1];if(w&&w.r!==v.r)return w.a;drop();throw Error('sign_in')}).finally(()=>{busy=null});
 return busy}
const authed=async(m,p,b)=>{try{return await call(m,p,b,await token())}catch(e){if(e.status===401){drop();throw Error('sign_in')}throw e}};
const here=lang=>encodeURIComponent(location.origin+(lang==='en'?'/en/account/':'/cuenta/'));
return{DEMO,has:()=>!!st()[1],drop,
 adopt(h){const q=new URLSearchParams(h);if(!q.get('access_token')||!q.get('refresh_token'))return null;put({access_token:q.get('access_token'),refresh_token:q.get('refresh_token'),expires_in:+q.get('expires_in')||3600},true);return q.get('type')},
 join:(email,password,data)=>call('POST','/auth/v1/signup?redirect_to='+here(data.lang),{email,password,data}),
 again:(email,lang)=>call('POST','/auth/v1/resend?redirect_to='+here(lang),{type:'signup',email}),
 async enter(email,password,keep){put(await call('POST','/auth/v1/token?grant_type=password',{email,password}),keep)},
 forgot:(email,lang)=>call('POST','/auth/v1/recover?redirect_to='+here(lang),{email}),
 async password(p){await authed('PUT','/auth/v1/user',{password:p});await authed('POST','/auth/v1/logout?scope=others').catch(()=>{})},
 async leave(all){try{await authed('POST','/auth/v1/logout?scope='+(all?'global':'local'))}catch(e){if(all&&e.message!=='sign_in')throw e}drop()},
 rpc:(f,a={})=>authed('POST','/rest/v1/rpc/'+f,a),
 list:t=>authed('GET',`/rest/v1/${t}?select=*&order=${t==='ledger'?'id':'created_at'}.desc&limit=50`),
 dev:(p,b)=>authed('POST','/dev/'+p,b)}
})();
