import assert from 'node:assert';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import {createApp} from '../server.js';
let claims;
const fetchImpl=async(url)=>String(url).includes('/tokeninfo')
 ?{ok:true,json:async()=>claims}:{ok:true,json:async()=>({id_token:'x'})};
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'warshty-allow-'));
const dist=fs.mkdtempSync(path.join(os.tmpdir(),'warshty-dist-'));
fs.writeFileSync(path.join(dist,'index.html'),'<title>app</title>');
const {server}=createApp({dataDir:dir,distDir:dist,adminSetupToken:'setup-token-1234567890',
 google:{clientId:'cid',clientSecret:'secret'},fetchImpl});
await new Promise(r=>server.listen(0,r));
const base=`http://127.0.0.1:${server.address().port}`;
const call=async(p,{method='GET',body,cookie}={})=>{const r=await fetch(base+p,{method,redirect:'manual',
 headers:{'Content-Type':'application/json',...(cookie?{Cookie:cookie}:{})},body:body?JSON.stringify(body):undefined});
 const text=await r.text();let json=null;try{json=JSON.parse(text)}catch{}
 const sc=r.headers.getSetCookie?r.headers.getSetCookie():[];
 return{status:r.status,json,text,location:r.headers.get('location'),setCookies:sc,
 cookie:sc.map(c=>c.split(';')[0]).join('; ')}};
const googleLogin=async(email,sub)=>{const start=await call('/api/auth/google');
 const state=new URL(start.location).searchParams.get('state');
 claims={aud:'cid',iss:'https://accounts.google.com',exp:Date.now()/1000+3600,sub,email,
  email_verified:true,name:'Google User'};
 return call(`/api/auth/google/callback?code=abc&state=${state}`,{cookie:start.cookie})};
let n=0;const ok=(name)=>{n++;console.log('✓',name)};
// setup admin + admin-issued normal user
const admin=await call('/api/auth/setup',{method:'POST',body:{name:'Admin',email:'admin@test.dev',password:'admin-pass-1',setupToken:'setup-token-1234567890'}});
assert.equal(admin.status,201);
await call('/api/admin/users',{method:'POST',cookie:admin.cookie,body:{username:'issued.user',name:'Issued',password:'issued-pass-1',role:'student'}});
assert.equal((await call('/api/auth/login',{method:'POST',body:{username:'issued.user',password:'issued-pass-1'}})).status,200);ok('normal admin-issued login remains');
// open registration closed
assert.equal((await call('/api/auth/register',{method:'POST',body:{name:'X',email:'x@gmail.com',password:'password1'}})).status,403);ok('open registration closed');
// non-allowed google refused, no account/session
let r=await googleLogin('stranger@gmail.com','sub-stranger');
assert.ok(r.location.includes('not_allowed'));assert.ok(!r.cookie.includes('warshty_session='));
assert.equal((await call('/api/admin/users',{cookie:admin.cookie})).json.users.length,2);ok('non-allowed Google email refused');
// admin email cannot be allowlisted / google admin refused
assert.equal((await call('/api/admin/allowed-emails',{method:'POST',cookie:admin.cookie,body:{email:'admin@test.dev',role:'student'}})).status,400);
r=await googleLogin('admin@test.dev','sub-admin');assert.ok(r.location.includes('admin_google'));ok('admin Google blocked');
// allow exact email as teacher
const allow=await call('/api/admin/allowed-emails',{method:'POST',cookie:admin.cookie,body:{email:'Allowed@Gmail.com',role:'teacher'}});
assert.equal(allow.status,201);assert.equal(allow.json.allowedEmail.email,'allowed@gmail.com');
// case variant of other email still refused
r=await googleLogin('allowed2@gmail.com','sub-2');assert.ok(r.location.includes('not_allowed'));ok('exact email only');
// allowed -> pending setup page, no session yet
r=await googleLogin('allowed@gmail.com','sub-allowed');
assert.ok(r.location.includes('googleSetup=1'));assert.ok(r.cookie.includes('warshty_google_pending='));
assert.ok(!r.cookie.includes('warshty_session='));
const page=await call('/?googleSetup=1',{cookie:r.cookie});
assert.ok(page.text.includes('أنشئ الآن اسم مستخدم وكلمة مرور'));ok('allowed Google prompts username/password');
// complete creates teacher with chosen credentials; pending single-use
const done=await call('/api/auth/google/complete',{method:'POST',cookie:r.cookie,body:{username:'my.teacher',password:'my-pass-123'}});
assert.equal(done.status,201);assert.equal(done.json.user.role,'teacher');assert.equal(done.json.user.username,'my.teacher');
assert.equal((await call('/api/auth/google/complete',{method:'POST',cookie:r.cookie,body:{username:'again.user',password:'my-pass-123'}})).status,401);
assert.equal((await call('/api/auth/login',{method:'POST',body:{username:'my.teacher',password:'my-pass-123'}})).status,200);ok('chosen username/password works normally');
// second google login direct while allowed
r=await googleLogin('allowed@gmail.com','sub-allowed');
assert.equal(r.location,'/');assert.ok(r.cookie.includes('warshty_session='));const gCookie=r.cookie;ok('allowed Google re-login');
// revoke: google refused + existing google session killed; normal login still admin-controlled account
const list=await call('/api/admin/allowed-emails',{cookie:admin.cookie});
const id=list.json.allowedEmails[0].id;
await call(`/api/admin/allowed-emails/${id}`,{method:'PATCH',cookie:admin.cookie,body:{active:false}});
assert.equal((await call('/api/me',{cookie:gCookie})).status,401);
r=await googleLogin('allowed@gmail.com','sub-allowed');assert.ok(r.location.includes('not_allowed'));ok('revoke blocks Google and kills session');
// re-allow + role change, delete
await call(`/api/admin/allowed-emails/${id}`,{method:'PATCH',cookie:admin.cookie,body:{active:true,role:'parent'}});
r=await googleLogin('allowed@gmail.com','sub-allowed');assert.equal(r.location,'/');
assert.equal((await call('/api/me',{cookie:r.cookie})).json.user.role,'parent');
await call(`/api/admin/allowed-emails/${id}`,{method:'DELETE',cookie:admin.cookie});
r=await googleLogin('allowed@gmail.com','sub-allowed');assert.ok(r.location.includes('not_allowed'));ok('re-allow/role/delete');
// non-admin cannot manage
const issued=await call('/api/auth/login',{method:'POST',body:{username:'issued.user',password:'issued-pass-1'}});
assert.equal((await call('/api/admin/allowed-emails',{cookie:issued.cookie})).status,403);ok('admin only allowlist');
server.close();fs.rmSync(dir,{recursive:true,force:true});fs.rmSync(dist,{recursive:true,force:true});
console.log(`\n${n}/${n} allowlist tests passed`);
