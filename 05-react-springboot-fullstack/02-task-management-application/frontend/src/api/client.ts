const BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';
export async function request<T>(path:string, init?:RequestInit):Promise<T>{
  const response=await fetch(`${BASE}${path}`,{...init,headers:{'Content-Type':'application/json',...init?.headers}});
  if(!response.ok){const body=await response.json().catch(()=>({message:response.statusText}));throw new Error(body.message??`HTTP ${response.status}`);}
  if(response.status===204)return undefined as T;
  return response.json() as Promise<T>;
}
