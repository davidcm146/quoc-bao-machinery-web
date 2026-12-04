import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

import { LoadingStatus } from "./loading-status"

/*
 * Placeholders shown by the public site's `loading.tsx` files while a page that
 * was not pre-rendered (a new product or article, search results) is rendered.
 * They copy the rough shape of the real page so nothing jumps when it arrives.
 */

/** Same green band as PageHeader: breadcrumb, eyebrow, title. */
export function PageHeaderSkeleton() {
  return (
    <div className="bg-primary-deep page-header-dots">
      <div className="container-page flex flex-col gap-5 py-6 pb-12">
        <Skeleton className="h-4 w-48 bg-white/15" />
        <Skeleton className="h-4 w-24 bg-white/15" />
        <Skeleton className="h-9 w-full max-w-md bg-white/20" />
      </div>
    </div>
  )
}

/** One product/article card: image, two lines of title, a footer line. */
export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2 rounded-lg border bg-card p-3", className)}>
      <Skeleton className="aspect-[4/3] w-full" />
      <Skeleton className="h-4 w-11/12" />
      <Skeleton className="h-4 w-2/3" />
      <Skeleton className="mt-1 h-4 w-1/3" />
    </div>
  )
}

export function CardGridSkeleton({ count = 6, className }: { count?: number; className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 md:gap-5 xl:grid-cols-3", className)}>
      {Array.from({ length: count }, (_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  )
}

/** Lines of body text; the last one shorter, like the end of a paragraph. */
export function TextSkeleton({ lines = 4, className }: { lines?: number; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton key={index} className={cn("h-4", index === lines - 1 ? "w-3/5" : "w-full")} />
      ))}
    </div>
  )
}

/** Default for any public page: header band, then a grid of cards. */
export function SitePageSkeleton() {
  return (
    <div aria-busy>
      <LoadingStatus />
      <PageHeaderSkeleton />
      <div className="container-page py-16">
        <CardGridSkeleton />
      </div>
    </div>
  )
}

/** Product page: gallery, name/summary, contact box, then the description. */
export function ProductPageSkeleton() {
  return (
    <div aria-busy>
      <LoadingStatus />
      <PageHeaderSkeleton />
      <div className="container-page flex flex-col gap-10 py-10">
        <div className="grid gap-7 lg:grid-cols-[1.3fr_1fr_0.8fr] lg:items-start">
          <div className="flex flex-col gap-3">
            <Skeleton className="aspect-[4/3] w-full rounded-xl" />
            <div className="grid grid-cols-4 gap-2.5">
              {Array.from({ length: 4 }, (_, index) => (
                <Skeleton key={index} className="aspect-square rounded-lg" />
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <Skeleton className="h-8 w-4/5" />
            <TextSkeleton lines={5} />
          </div>
          <Skeleton className="h-56 rounded-xl" />
        </div>
        <TextSkeleton lines={6} className="max-w-3xl" />
      </div>
    </div>
  )
}

/** Article page: cover image and body next to a sidebar of related links. */
export function ArticlePageSkeleton() {
  return (
    <div aria-busy>
      <LoadingStatus />
      <PageHeaderSkeleton />
      <div className="container-page grid grid-cols-1 gap-8 py-10 pb-16 lg:grid-cols-[1.9fr_1fr] lg:items-start">
        <div className="flex flex-col gap-6">
          <Skeleton className="aspect-video w-full rounded-xl" />
          <TextSkeleton lines={5} />
          <TextSkeleton lines={4} />
        </div>
        <div className="flex flex-col gap-4">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="flex gap-3">
              <Skeleton className="aspect-video w-28 shrink-0 rounded-lg" />
              <TextSkeleton lines={2} className="flex-1" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
