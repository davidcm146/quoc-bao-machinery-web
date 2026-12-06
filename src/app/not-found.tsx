import Link from "next/link"
import { HomeIcon, PhoneIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { siteConfig } from "@/config/site"
import { createMetadata } from "@/lib/seo"

// Next.js adds `noindex` to 404 responses automatically.
export const metadata = createMetadata({ locale: "vi", title: "Không tìm thấy trang" })

/**
 * Global 404 — only reached for a request that doesn't match the `[locale]`
 * segment at all (an in-app `notFound()` call renders the locale-aware one at
 * `[locale]/(site)/not-found.tsx` instead, inside the real site shell). This
 * route sits outside that locale context, so it can't use `SiteHeader`/
 * `SiteFooter` (they read the resolved locale) — a minimal, static, hardcoded
 * Vietnamese shell instead of a second shell built the same way.
 */
export default function NotFound() {
  return (
    <>
      <header className="border-b bg-background py-4">
        <div className="container-page flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element -- static asset, no next/image loader needed for a decorative mark */}
          <img src="/brand/logo.jpg" alt="" aria-hidden className="size-9 shrink-0 rounded-full" />
          <span className="text-lg leading-tight font-bold text-brand-dark md:text-xl">{siteConfig.name}</span>
        </div>
      </header>
      <main className="container-page flex flex-1 flex-col items-center justify-center gap-5 py-24 text-center">
        <p className="text-6xl font-bold text-primary">404</p>
        <h1 className="text-2xl font-bold md:text-3xl">Không tìm thấy trang bạn yêu cầu</h1>
        <p className="max-w-md text-muted-foreground">
          Trang có thể đã được di chuyển hoặc chưa được xây dựng. Hãy quay về trang chủ hoặc gọi cho chúng tôi
          để được tư vấn.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" className="h-11 px-5">
            <Link href="/">
              <HomeIcon data-icon="inline-start" />
              Về trang chủ
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-11 px-5">
            <a href={siteConfig.contact.hotlineHref} target="_blank" rel="noopener noreferrer">
              <PhoneIcon data-icon="inline-start" />
              {siteConfig.contact.hotline}
            </a>
          </Button>
        </div>
      </main>
      <footer className="border-t py-4 text-center text-xs text-muted-foreground">{siteConfig.legalName}</footer>
    </>
  )
}
