import {api} from './client';
export const authApi={me:()=>api('/auth/me/'),logout:()=>{localStorage.removeItem('access');localStorage.removeItem('refresh')},addresses:()=>api('/addresses/'),createAddress:(body:unknown)=>api('/addresses/',{method:'POST',body:JSON.stringify(body)})};
