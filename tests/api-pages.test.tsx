import React from 'react';
import {render,screen,cleanup} from '@testing-library/react';
import {afterEach,beforeEach,describe,expect,it,vi} from 'vitest';
import {api,ApiError} from '@/lib/api';
import Cart from '@/app/cart/page';
import Orders from '@/app/orders/page';
import Tracking from '@/app/tracking/page';
import Dashboard from '@/app/dashboard/page';
import Reports from '@/app/dashboard/reports/page';
import Inventory from '@/app/dashboard/inventory/page';
import Coupons from '@/app/dashboard/coupons/page';
import Audits from '@/app/dashboard/audits/page';
import Users from '@/app/dashboard/users/page';
import Menu from '@/app/menu/page';

vi.mock('next/navigation',()=>({useRouter:()=>({push:vi.fn(),replace:vi.fn()})}));
const response=(data:unknown,status=200)=>({ok:status>=200&&status<300,status,json:async()=>data,blob:async()=>new Blob(['pdf'])}) as Response;
afterEach(()=>{cleanup();localStorage.clear();vi.restoreAllMocks()});
beforeEach(()=>{history.pushState({},'', '/');});

describe('API client',()=>{
  it('adds the stored access token',async()=>{localStorage.setItem('access','token');const f=vi.fn().mockResolvedValue(response({ok:true}));global.fetch=f;await api('/auth/me/');expect((f.mock.calls[0][1] as RequestInit).headers).toBeInstanceOf(Headers);expect(((f.mock.calls[0][1] as RequestInit).headers as Headers).get('Authorization')).toBe('Bearer token')});
  it('refreshes once after an expired access token',async()=>{localStorage.setItem('access','old');localStorage.setItem('refresh','refresh');global.fetch=vi.fn().mockResolvedValueOnce(response({detail:'expired'},401)).mockResolvedValueOnce(response({access:'new'})).mockResolvedValueOnce(response({id:'1'}));expect(await api('/auth/me/')).toEqual({id:'1'});expect(localStorage.getItem('access')).toBe('new')});
  it('clears credentials when refresh fails',async()=>{localStorage.setItem('access','old');localStorage.setItem('refresh','bad');global.fetch=vi.fn().mockResolvedValueOnce(response({},401)).mockResolvedValueOnce(response({},401));await expect(api('/auth/me/')).rejects.toBeInstanceOf(ApiError);expect(localStorage.getItem('access')).toBeNull()});
  it('normalizes field errors',async()=>{global.fetch=vi.fn().mockResolvedValue(response({detail:'Invalid request',email:['Already used']},400));await expect(api('/auth/register/')).rejects.toMatchObject({message:'Invalid request',status:400})});
});

describe('customer API pages',()=>{
  it('renders a server cart',async()=>{localStorage.setItem('access','token');global.fetch=vi.fn().mockResolvedValue(response({items:[{id:'ci',menu_item:'mi',quantity:2,line_total:'13000',menu_item_detail:{name:'Sushi Platter',price:'6500',is_available:true}}],total:'13000'}));render(<Cart/>);expect(await screen.findByText('Sushi Platter')).toBeInTheDocument();expect(screen.getAllByText('₦13,000')).toHaveLength(2)});
  it('renders the empty-cart state',async()=>{global.fetch=vi.fn().mockResolvedValue(response({items:[],total:'0'}));render(<Cart/>);expect(await screen.findByText('Your cart is empty.')).toBeInTheDocument()});
  it('renders a cart API error',async()=>{localStorage.setItem('access','token');global.fetch=vi.fn().mockResolvedValue(response({detail:'Session expired'},401));render(<Cart/>);expect(await screen.findByRole('alert')).toHaveTextContent('Session expired')});
  it('renders real order history',async()=>{global.fetch=vi.fn().mockResolvedValue(response({results:[{id:'o1',reference:'12345678-0000',created_at:'2026-07-18T10:00:00Z',total:'5000',status:'pending',payment:{status:'success',method:'demo_card'}}]}));render(<Orders/>);expect(await screen.findByText('12345678')).toBeInTheDocument();expect(screen.getByText('success')).toBeInTheDocument()});
  it('renders an empty order history',async()=>{global.fetch=vi.fn().mockResolvedValue(response({results:[]}));render(<Orders/>);expect(await screen.findByText('No orders have been placed.')).toBeInTheDocument()});
  it('renders chronological status history',async()=>{history.pushState({},'','/tracking?id=o1');global.fetch=vi.fn().mockResolvedValue(response({id:'o1',reference:'12345678',status:'accepted',receipt_token:'r1',payment:{method:'demo_card',status:'success'},status_history:[{previous_status:'pending',new_status:'accepted',reason:'',created_at:'2026-07-18T10:00:00Z'}]}));render(<Tracking/>);expect(await screen.findByText('ACCEPTED')).toBeInTheDocument();expect(screen.getByText(/demo_card/)).toBeInTheDocument()});
  it('renders a menu API failure without fixtures',async()=>{global.fetch=vi.fn().mockRejectedValue(new Error('Network unavailable'));render(<Menu/>);expect(await screen.findByRole('alert')).toHaveTextContent('Network unavailable');expect(screen.queryByText('Ember Jollof')).not.toBeInTheDocument()});
});

describe('management API pages',()=>{
  it('renders database-derived dashboard metrics',async()=>{global.fetch=vi.fn().mockResolvedValueOnce(response([{id:'r1',name:'Veloura'}])).mockResolvedValueOnce(response({revenue:'10000',orders:2,average_order_value:'5000',low_stock:[],top_items:[]}));render(<Dashboard/>);expect(await screen.findByText('₦10,000')).toBeInTheDocument();expect(screen.getByText('Veloura')).toBeInTheDocument()});
  it('renders analytics status distribution',async()=>{global.fetch=vi.fn().mockResolvedValueOnce(response([{id:'r1'}])).mockResolvedValueOnce(response({revenue:'10000',orders:2,average_order_value:'5000',coupon_redemptions:1,top_items:[],low_stock:[],status_distribution:[{status:'pending',count:2}]}));render(<Reports/>);expect(await screen.findByText('pending: 2')).toBeInTheDocument()});
  it('renders inventory and ledger values',async()=>{global.fetch=vi.fn().mockResolvedValueOnce(response([{id:'r1'}])).mockResolvedValueOnce(response({results:[{id:'i1',quantity:4,low_stock_threshold:5,is_low_stock:true,menu_item:'m1'}]})).mockResolvedValueOnce(response({results:[{id:'t1',transaction_type:'stock_in',quantity:4,quantity_before:0,quantity_after:4,reason:'Opening stock',created_at:'2026-07-18'}]}));render(<Inventory/>);expect(await screen.findByText('Low stock')).toBeInTheDocument();expect(screen.getByText(/Opening stock/)).toBeInTheDocument()});
  it('renders coupon redemption counts',async()=>{global.fetch=vi.fn().mockResolvedValueOnce(response([{id:'r1'}])).mockResolvedValueOnce(response({results:[{id:'c1',code:'SAVE10',discount_type:'percentage',discount_value:'10',minimum_spend:'1000',usage_count:3,active:true,expires_at:null}]}));render(<Coupons/>);expect(await screen.findByText('SAVE10')).toBeInTheDocument();expect(screen.getByText('3')).toBeInTheDocument()});
  it('renders audit records',async()=>{global.fetch=vi.fn().mockResolvedValue(response({results:[{id:'a1',action:'api_request',path:'/api/orders/',method:'POST',status_code:201,created_at:'2026-07-18T10:00:00Z'}]}));render(<Audits/>);expect(await screen.findByText('/api/orders/')).toBeInTheDocument()});
  it('renders platform users',async()=>{global.fetch=vi.fn().mockResolvedValue(response({results:[{id:'u1',email:'admin@example.com',first_name:'System',last_name:'Admin',role:'system_admin',is_active:true}]}));render(<Users/>);expect(await screen.findByText('admin@example.com')).toBeInTheDocument();expect(screen.getByText('system_admin')).toBeInTheDocument()});
});
