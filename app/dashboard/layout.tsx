import Sidebar from '@/components/Sidebar';
import DashboardGuard from '@/components/DashboardGuard';
export default function DashboardLayout({children}:{children:React.ReactNode}){return <DashboardGuard><div className="dashboard"><Sidebar/><main className="content">{children}</main></div></DashboardGuard>}
