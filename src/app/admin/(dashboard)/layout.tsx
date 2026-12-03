import { redirect } from "next/navigation"

import { AdminHeader } from "@/components/admin/admin-header"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { getNewRequestCount } from "@/features/customer-requests/queries"
import { getSessionUser } from "@/lib/auth/session"

/**
 * Shell for every signed-in admin screen (design-spec "maybun-admin" §0).
 * `/admin/login` sits outside this route group so it keeps its own
 * standalone split-screen layout instead of this sidebar+header chrome.
 * Session-gated and reads live data; no static shell, so it blocks instead of
 * streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data).
 */
export const instant = false

export default async function AdminDashboardLayout({ children }: LayoutProps<"/admin">) {
  const user = await getSessionUser()
  if (!user) redirect("/admin/login")

  const newLeadsCount = await getNewRequestCount()

  return (
    <div className="flex min-h-screen bg-[#F4F7F5]">
      <AdminSidebar username={user.username} newLeadsCount={newLeadsCount} />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader username={user.username} />
        <main className="flex flex-1 flex-col gap-6 p-7">{children}</main>
      </div>
    </div>
  )
}
