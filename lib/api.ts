export const API=process.env.NEXT_PUBLIC_API_URL||'/api';
const REQUEST_TIMEOUT_MS=15000;
export class ApiError extends Error{constructor(message:string,public status:number,public fields:Record<string,unknown>={}){super(message)}}
async function refreshToken(){const refresh=localStorage.getItem('refresh');if(!refresh)return null;const response=await fetch(`${API}/auth/refresh/`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({refresh}),signal:AbortSignal.timeout(REQUEST_TIMEOUT_MS)});if(!response.ok){localStorage.removeItem('access');localStorage.removeItem('refresh');return null}const data=await response.json();localStorage.setItem('access',data.access);return data.access as string}
export async function api(path:string,options:RequestInit={},retry=true){
  const token=typeof window!=='undefined'?localStorage.getItem('access'):null;const headers=new Headers(options.headers);
  if(options.body && !(options.body instanceof FormData))headers.set('Content-Type','application/json');if(token)headers.set('Authorization',`Bearer ${token}`);
  const response=await fetch(`${API}${path}`,{...options,headers,signal:options.signal||AbortSignal.timeout(REQUEST_TIMEOUT_MS)});
  if(response.status===401&&retry&&typeof window!=='undefined'){const access=await refreshToken();if(access)return api(path,options,false)}
  if(!response.ok){let data:Record<string,unknown>={};try{data=await response.json()}catch{}const detail=typeof data.detail==='string'?data.detail:'Request failed';throw new ApiError(detail,response.status,data)}
  if(response.status===204)return null;return response.json()
}
