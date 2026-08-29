import {api} from './client';
export const restaurantsApi={mine:()=>api('/restaurants/mine/'),list:()=>api('/restaurants/'),analytics:(id:string)=>api(`/restaurants/${id}/analytics/`)};
