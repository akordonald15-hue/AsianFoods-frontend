'use client';
import {useEffect,useState} from 'react';
import {useRouter} from 'next/navigation';
import {authApi} from '@/lib/api/auth';

export default function DashboardGuard({children}:{children:React.ReactNode}){
  const router=useRouter();const [allowed,setAllowed]=useState(false);
  useEffect(()=>{authApi.me().then((user:{role:string})=>{if(['staff','restaurant_admin','system_admin'].includes(user.role))setAllowed(true);else router.replace('/customer-dashboard')}).catch(()=>router.replace('/login'))},[router]);
  if(!allowed)return <main className="content"><p>Checking access…</p></main>;
  return <>{children}</>;
}
