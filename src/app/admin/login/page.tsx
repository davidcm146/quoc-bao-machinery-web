import { redirect } from "next/navigation"
import type { Metadata } from "next"

import { LoginForm } from "@/components/admin/login-form"
import { siteConfig } from "@/config/site"
import { getSessionUser } from "@/lib/auth/session"
import { getCurrentYear } from "@/lib/current-year"

export const metadata: Metadata = {
  title: `Đăng nhập – Quản trị ${siteConfig.name}`,
  robots: { index: false, follow: false },
}

/** Reads the session cookie to redirect signed-in admins; no static shell, so it
 * blocks instead of streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data). */
export const instant = false

export default async function AdminLoginPage() {
  const user = await getSessionUser()
  if (user) redirect("/admin")
  const year = await getCurrentYear()

  return (
    <div className="flex min-h-screen flex-wrap">
      <div className="relative flex min-h-[320px] flex-1 basis-130 flex-col justify-between overflow-hidden bg-brand-dark page-header-dots p-12 text-white">
        <svg
          aria-hidden
          viewBox="0 0 600 600"
          className="pointer-events-none absolute -right-40 -bottom-48 size-150"
        >
          <circle cx="300" cy="300" r="260" className="fill-primary/40" />
          <circle
            cx="300"
            cy="300"
            r="300"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="2"
            strokeDasharray="6 14"
            className="opacity-65"
          />
        </svg>

        <div className="relative flex items-center gap-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-primary text-[13px] font-extrabold">
            L
          </span>
          <strong className="text-[15px]">{siteConfig.name}</strong>
        </div>

        <div className="relative flex max-w-lg flex-col gap-4">
          <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-gold uppercase">
            <span aria-hidden className="h-0.75 w-7 rounded-full bg-gold" />
            Quản trị website
          </span>
          <h1 className="text-[2.25rem] leading-tight font-extrabold text-white">
            Quản lý tin tức, sản phẩm và yêu cầu báo giá ở một nơi
          </h1>
          <p className="text-base text-[#BFE0CA]">
            Nhận thông báo ngay khi khách gửi yêu cầu báo giá hoặc thuê máy.
          </p>
        </div>

        <p className="relative text-sm text-[#9CC4AA]">© {year} {siteConfig.legalName}</p>
      </div>

      <div className="flex flex-1 basis-120 items-center justify-center bg-[#F4F7F5] p-8">
        <LoginForm />
      </div>
    </div>
  )
}
