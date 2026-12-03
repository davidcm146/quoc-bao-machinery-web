"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { InboxIcon, LayoutDashboardIcon, LogOutIcon, NewspaperIcon, PackageIcon } from "lucide-react"
import { toast } from "sonner"

import { siteConfig } from "@/config/site"
import { logoutAction } from "@/features/auth/actions"
import { cn } from "@/lib/utils"

type NavItem = {
  href: string
  label: string
  icon: typeof LayoutDashboardIcon
  exact?: boolean
  badge?: boolean
}

const NAV: NavItem[] = [
  { href: "/admin", label: "Tổng quan", icon: LayoutDashboardIcon, exact: true },
  { href: "/admin/leads", label: "Yêu cầu khách hàng", icon: InboxIcon, badge: true },
]

const NAV_CONTENT = [
  { href: "/admin/posts", label: "Tin tức", icon: NewspaperIcon },
  { href: "/admin/products", label: "Sản phẩm", icon: PackageIcon },
] as const

function NavLink({
  href,
  label,
  Icon,
  active,
  badge,
}: {
  href: string
  label: string
  Icon: typeof LayoutDashboardIcon
  active: boolean
  badge?: number
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-sm font-semibold transition-colors",
        active ? "bg-primary text-white" : "text-[#C9E2D1] hover:bg-white/8 hover:text-white"
      )}
    >
      <Icon className="size-4.5 shrink-0" aria-hidden />
      <span className="flex-1">{label}</span>
      {!!badge && (
        <span className="rounded-full bg-gold px-2 py-0.5 text-[11px] font-extrabold text-gold-foreground">
          {badge}
        </span>
      )}
    </Link>
  )
}

export function AdminSidebar({ username, newLeadsCount }: { username: string; newLeadsCount: number }) {
  const pathname = usePathname()
  const router = useRouter()

  async function handleLogout() {
    await logoutAction()
    toast.success("Đã đăng xuất")
    router.push("/admin/login")
    router.refresh()
  }

  return (
    <aside className="flex w-62 shrink-0 flex-col bg-brand-dark p-3.5 text-white">
      <div className="flex items-center gap-2.5 border-b border-white/10 px-2 pb-4.5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-primary text-[13px] font-extrabold">
          L
        </span>
        <div className="flex flex-col leading-tight">
          <strong className="text-[15px]">{siteConfig.name}</strong>
          <span className="text-xs text-[#9CC4AA]">Quản trị website</span>
        </div>
      </div>

      <nav className="mt-3.5 flex flex-col gap-0.5">
        {NAV.map((item) => (
          <NavLink
            key={item.href}
            href={item.href}
            label={item.label}
            Icon={item.icon}
            active={item.exact ? pathname === item.href : pathname.startsWith(item.href)}
            badge={item.badge ? newLeadsCount : undefined}
          />
        ))}

        <p className="mt-4.5 mb-1.5 px-3 text-[11px] font-extrabold tracking-[0.1em] text-[#7FA88E] uppercase">
          Nội dung
        </p>
        {NAV_CONTENT.map((item) => (
          <NavLink
            key={item.href}
            href={item.href}
            label={item.label}
            Icon={item.icon}
            active={pathname.startsWith(item.href)}
          />
        ))}
      </nav>

      <div className="mt-auto flex items-center gap-2.5 border-t border-white/10 px-2 pt-3.5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold text-[13px] font-extrabold text-gold-foreground">
          AD
        </span>
        <div className="flex flex-1 flex-col leading-tight">
          <strong className="text-[13px]">{username}</strong>
          <span className="text-[11px] text-[#9CC4AA]">Quản trị viên</span>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          aria-label="Đăng xuất"
          className="flex size-9 shrink-0 items-center justify-center rounded-lg text-[#C9E2D1] hover:bg-white/8 hover:text-white"
        >
          <LogOutIcon className="size-4.5" aria-hidden />
        </button>
      </div>
    </aside>
  )
}
