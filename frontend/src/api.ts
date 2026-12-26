const BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
let authToken = localStorage.getItem('plrs_token') || '';
export function setAuthToken(token:string){ authToken=token; if(token) localStorage.setItem('plrs_token',token); else localStorage.removeItem('plrs_token'); }
async function request(path:string, options:RequestInit={}) {
  const headers:Record<string,string>={'Content-Type':'application/json',...(options.headers as Record<string,string>||{})};
  if(authToken) headers.Authorization=`Bearer ${authToken}`;
  const res=await fetch(`${BASE}${path}`,{...options,headers});
  if(!res.ok){let message=`Request failed: ${res.status}`;try{const data=await res.json();message=data.detail||message}catch{};throw new Error(message)}
  return res.json();
}
export const api={
 login:(user_id:string,password:string)=>request('/api/auth/login',{method:'POST',body:JSON.stringify({user_id,password})}),
 register:(name:string,email:string,password:string)=>request('/api/auth/register',{method:'POST',body:JSON.stringify({name,email,password})}),
 student:()=>request('/api/student'),
 courses:(q='')=>request(`/api/courses${q?`?q=${encodeURIComponent(q)}`:''}`),
 recommendations:()=>request('/api/recommendations'), gap:()=>request('/api/skills/gap'), path:()=>request('/api/learning-path'), analytics:()=>request('/api/analytics'), enrollments:()=>request('/api/enrollments'),
 enroll:(id:number)=>request(`/api/enroll/${id}`,{method:'POST'}), progress:(id:number,p:number)=>request(`/api/enrollments/${id}?progress=${p}`,{method:'PATCH'}),
 quiz:(payload:unknown)=>request('/api/quizzes',{method:'POST',body:JSON.stringify(payload)}), updateStudent:(payload:unknown)=>request('/api/student',{method:'PATCH',body:JSON.stringify(payload)}),
 chatHistory:()=>request('/api/chat/history'), ask:(message:string)=>request('/api/chat',{method:'POST',body:JSON.stringify({message})})
};
