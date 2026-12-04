"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { EyeIcon, EyeOffIcon, LockIcon, UserIcon } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { Spinner } from "@/components/ui/spinner"
import { loginAction } from "@/features/auth/actions"
import { loginSchema, type LoginInput } from "@/features/auth/schema"

export function LoginForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { remember: true },
  })

  const onSubmit = handleSubmit(async (data) => {
    const result = await loginAction(data)
    if (!result.ok) {
      toast.error(result.error)
      return
    }
    router.push("/admin")
    router.refresh()
  })

  return (
    <form
      onSubmit={onSubmit}
      className="flex w-full max-w-105 flex-col gap-5 rounded-[18px] border border-[#E1ECE4] bg-white p-9 shadow-[0_18px_44px_rgba(15,61,35,.08)]"
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-brand-dark">Đăng nhập</h1>
        <p className="text-sm text-[#4B6354]">Dành cho nhân viên được cấp tài khoản.</p>
      </div>

      <label className="flex flex-col gap-1.5 text-[13px] font-bold text-brand-dark">
        Tên đăng nhập
        <span className="relative">
          <UserIcon className="absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-[#7A9384]" aria-hidden />
          <input
            type="text"
            autoComplete="username"
            placeholder="ten-dang-nhap"
            aria-invalid={!!errors.username}
            className="h-12 w-full rounded-[10px] border border-[#B5CFBE] pr-3.5 pl-10 text-sm font-normal text-brand-dark outline-none focus-visible:border-primary aria-invalid:border-destructive"
            {...register("username")}
          />
        </span>
        {errors.username && <span className="text-xs font-normal text-destructive">{errors.username.message}</span>}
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
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            className="h-12 w-full rounded-[10px] border border-[#B5CFBE] pr-11 pl-10 text-sm font-normal text-brand-dark outline-none focus-visible:border-primary aria-invalid:border-destructive"
            {...register("password")}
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
        {errors.password && <span className="text-xs font-normal text-destructive">{errors.password.message}</span>}
      </label>

      <label className="flex items-center gap-2 text-sm font-normal text-[#4B6354]">
        <input type="checkbox" className="size-4 accent-primary" {...register("remember")} />
        Ghi nhớ đăng nhập
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex h-12.5 items-center justify-center gap-2 rounded-xl bg-primary text-base font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
      >
        {isSubmitting && <Spinner aria-hidden />}
        {isSubmitting ? "Đang đăng nhập…" : "Đăng nhập"}
      </button>
    </form>
  )
}
