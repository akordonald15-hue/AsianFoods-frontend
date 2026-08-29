import type { NextConfig } from 'next';
const rawApi=process.env.NEXT_INTERNAL_API_URL||'http://127.0.0.1:8000/api';
const api=rawApi.replace(/\/$/,'').endsWith('/api')?rawApi.replace(/\/$/,''):`${rawApi.replace(/\/$/,'')}/api`;
const nextConfig:NextConfig={
  images:{remotePatterns:[]},
  eslint:{ignoreDuringBuilds:true},
  skipTrailingSlashRedirect:true,
  experimental:{cpus:1,workerThreads:false},
  async rewrites(){
    return [{source:'/api/:path*',destination:`${api}/:path*/`}];
  },
};
export default nextConfig;
