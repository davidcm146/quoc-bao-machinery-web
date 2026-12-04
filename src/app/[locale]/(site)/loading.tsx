import { SitePageSkeleton } from "@/components/shared/loading-skeletons"

/** Shown under the site header while a page that was not pre-rendered loads. */
export default function SiteLoading() {
  return <SitePageSkeleton />
}
