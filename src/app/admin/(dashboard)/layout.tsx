import { AdminHeader } from "@/components/admin/admin-header"
import { AdminSidebar } from "@/components/admin/admin-sidebar"

/**
 * Shell for every signed-in admin screen (design-spec "maybun-admin" §0).
 * `/admin/login` sits outside this route group so it keeps its own
 * standalone split-screen layout instead of this sidebar+header chrome.
 */
export default function AdminDashboardLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-screen bg-[#F4F7F5]">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader />
        <main className="flex flex-1 flex-col gap-6 p-7">{children}</main>
      </div>
    </div>
  )
}
