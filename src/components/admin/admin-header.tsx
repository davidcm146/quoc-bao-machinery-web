"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ExternalLinkIcon, LogOutIcon, SearchIcon } from "lucide-react"
import { toast } from "sonner"

import { logoutAction } from "@/features/auth/actions"

function getBreadcrumb(pathname: string): { parent?: string; current: string } {
  if (pathname === "/admin") return { current: "Tổng quan" }
  if (pathname === "/admin/leads") return { parent: "Tổng quan", current: "Yêu cầu khách hàng" }
  if (pathname === "/admin/posts") return { parent: "Tổng quan", current: "Tin tức" }
  if (pathname === "/admin/posts/new") return { parent: "Tin tức", current: "Thêm tin" }
  if (pathname.startsWith("/admin/posts/")) return { parent: "Tin tức", current: "Sửa tin" }
  if (pathname === "/admin/products") return { parent: "Tổng quan", current: "Sản phẩm" }
  if (pathname === "/admin/products/new") return { parent: "Sản phẩm", current: "Thêm sản phẩm" }
  if (pathname.startsWith("/admin/products/")) return { parent: "Sản phẩm", current: "Sửa sản phẩm" }
  if (pathname === "/admin/search") return { parent: "Tổng quan", current: "Tìm kiếm" }
  return { current: "Quản trị" }
}

export function AdminHeader({ username }: { username: string }) {
  const pathname = usePathname()
  const router = useRouter()
  const { parent, current } = getBreadcrumb(pathname)

  async function handleLogout() {
    await logoutAction()
    toast.success("Đã đăng xuất")
    router.push("/admin/login")
    router.refresh()
  }

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-[#E1ECE4] bg-white px-7">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
        {parent && (
          <>
            <span className="text-[#4B6354]">{parent}</span>
            <span className="text-[#9AB0A2]">/</span>
          </>
        )}
        <strong className="text-brand-dark">{current}</strong>
      </nav>

      <div className="flex flex-1 items-center justify-end gap-3">
        <form action="/admin/search" method="GET" className="relative hidden w-70 sm:block">
          <SearchIcon
            className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#7A9384]"
            aria-hidden
          />
          <input
            type="search"
            name="q"
            placeholder="Tìm tin, sản phẩm, khách hàng…"
            className="h-10 w-full rounded-[10px] border border-[#D3E6D9] bg-[#F8FBF9] pl-9 text-[13px] text-[#0F3D23] outline-none placeholder:text-[#7A9384] focus-visible:border-primary"
          />
        </form>

        <Link
          href="/"
          target="_blank"
          className="flex h-10 items-center gap-1.5 rounded-[10px] border border-[#D3E6D9] px-3.5 text-[13px] font-semibold text-brand-dark"
        >
          <ExternalLinkIcon className="size-4 text-primary" aria-hidden />
          <span className="hidden md:inline">Xem website</span>
        </Link>

        <div className="hidden items-center gap-2 border-l border-[#E1ECE4] pl-3 sm:flex">
          <span className="text-[13px] font-semibold text-brand-dark">{username}</span>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Đăng xuất"
            className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-[#D3E6D9] hover:bg-[#F8FBF9]"
          >
            <LogOutIcon className="size-4.5 text-brand-dark" aria-hidden />
          </button>
        </div>
      </div>
    </header>
  )
}
