import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AdminSidebar/>
      <main className="flex-1 p-4 md:p-6">
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  )
}