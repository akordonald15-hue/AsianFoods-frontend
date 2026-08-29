import {api} from './client';
export const managementApi={
 menu:(restaurant:string)=>api(`/menu/?restaurant=${restaurant}`),createMenu:(body:unknown)=>api('/menu/',{method:'POST',body:JSON.stringify(body)}),updateMenu:(id:string,body:unknown)=>api(`/menu/${id}/`,{method:'PATCH',body:JSON.stringify(body)}),
 inventory:(restaurant:string)=>api(`/inventory/?menu_item__restaurant=${restaurant}`),alerts:()=>api('/inventory/alerts/'),adjust:(id:string,quantity:number,reason:string)=>api(`/inventory/${id}/adjust/`,{method:'POST',body:JSON.stringify({quantity,reason})}),transactions:()=>api('/inventory-transactions/'),
 coupons:()=>api('/coupons/'),createCoupon:(body:unknown)=>api('/coupons/',{method:'POST',body:JSON.stringify(body)}),
 users:()=>api('/admin/users/'),audits:()=>api('/admin/audits/')};
