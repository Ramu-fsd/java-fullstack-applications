import {useState} from 'react';
const API='http://localhost:8083/api';
export default function App(){
 const [token,setToken]=useState('');const [result,setResult]=useState('');const [error,setError]=useState('');
 async function call(path:string,method='GET'){setResult('');setError('');try{const r=await fetch(API+path,{method,headers:{...(token?{Authorization:`Bearer ${token}`} :{}),...(method==='POST'?{'Content-Type':'application/json'}:{})}});const body=await r.text();if(!r.ok)throw new Error(`${r.status} ${r.statusText}\n${body}`);setResult(body);}catch(e){setError(e instanceof Error?e.message:'Request failed');}}
 return <main className="shell"><header><div><small>SECURITY LAB · OAUTH2 RESOURCE SERVER</small><h1>JWT & RBAC API console</h1><p>Exercise public, authenticated, role-protected endpoints.</p></div><span className="pill">Local demo only</span></header>
 <section className="panel"><h2>1. Provide an access token</h2><p>Obtain a token from the local Keycloak realm using the browser authorization-code flow or a test client. Paste the access token below. Do not paste real production tokens.</p><textarea value={token} onChange={e=>setToken(e.target.value)} placeholder="eyJ... access token" rows={5}/></section>
 <section className="panel"><h2>2. Call API endpoints</h2><div className="actions"><button onClick={()=>call('/public/status')}>Public status</button><button onClick={()=>call('/profile')}>My profile</button><button onClick={()=>call('/reports')}>Protected reports</button><button onClick={()=>call('/admin/cache/evict','POST')}>Admin action</button></div><p className="muted">Expected: public works without a token; profile needs a valid token; reports needs REPORT_READER or ADMIN; admin action needs ADMIN.</p></section>
 {error&&<section className="panel error"><h3>Request failed</h3><pre>{error}</pre></section>}{result&&<section className="panel"><h3>Response</h3><pre>{result}</pre></section>}
 <footer>Demo credentials are documented in the local setup guide. Change or remove them before any shared deployment.</footer></main>
}
