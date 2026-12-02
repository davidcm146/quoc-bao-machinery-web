"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { EyeIcon, EyeOffIcon, LockIcon, MailIcon } from "lucide-react"
import { toast } from "sonner"

export function LoginForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    toast.info("Giao diện demo", {
      description: "Chức năng đăng nhập sẽ được kết nối khi dựng Payload CMS thật.",
    })
    router.push("/admin")
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-105 flex-col gap-5 rounded-[18px] border border-[#E1ECE4] bg-white p-9 shadow-[0_18px_44px_rgba(15,61,35,.08)]"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-brand-dark">Đăng nhập</h1>
        <p className="text-sm text-[#4B6354]">Dành cho nhân viên được cấp tài khoản.</p>
      </div>

      <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brand-dark">
        Email
        <span className="relative">
          <MailIcon
            className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#7A9384]"
            aria-hidden
          />
          <input
            type="email"
            required
            placeholder="ten@congty.vn"
            className="h-12 w-full rounded-[10px] border border-[#B5CFBE] pr-3.5 pl-10 text-sm font-normal text-brand-dark outline-none focus-visible:border-primary"
          />
        </span>
      </label>

      <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brand-dark">
        Mật khẩu
        <span className="relative">
          <LockIcon
            className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#7A9384]"
            aria-hidden
          />
          <input
            type={showPassword ? "text" : "password"}
            required
            defaultValue="matkhau123"
            className="h-12 w-full rounded-[10px] border border-[#B5CFBE] pr-11 pl-10 text-sm font-normal text-brand-dark outline-none focus-visible:border-primary"
          />
          <button
            type="button"
            aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
            onClick={() => setShowPassword((v) => !v)}
            className="absolute top-1/2 right-1.5 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#7A9384] hover:text-brand-dark"
          >
            {showPassword ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
          </button>
        </span>
      </label>

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 font-normal text-[#4B6354]">
          <input type="checkbox" defaultChecked className="size-4 accent-primary" />
          Ghi nhớ đăng nhập
        </label>
        <a href="#" className="font-bold text-primary hover:underline">
          Quên mật khẩu?
        </a>
      </div>

      <button
        type="submit"
        className="h-12.5 rounded-xl bg-primary text-base font-bold text-primary-foreground hover:bg-primary/90"
      >
        Đăng nhập
      </button>

      <div className="flex items-start gap-2 rounded-[10px] bg-[#F4FAF6] p-3 text-xs text-[#4B6354]">
        <LockIcon className="mt-0.5 size-3.5 shrink-0" aria-hidden />
        Khóa tạm 15 phút sau 5 lần nhập sai. Liên hệ quản trị viên nếu cần cấp lại mật khẩu.
      </div>
    </form>
  )
}
