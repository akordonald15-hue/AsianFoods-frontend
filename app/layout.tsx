import './globals.css';
export const metadata={
  title:'Asian Foods | Bold Asian cravings, delivered',
  description:'Modern Asian food ordering with fresh dishes, quick checkout and order tracking',
  applicationName:'Asian Foods',
  icons:{icon:[{url:'/favicon.svg',type:'image/svg+xml'}],shortcut:'/favicon.svg',apple:'/favicon.svg'},
  manifest:'/site.webmanifest',
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
