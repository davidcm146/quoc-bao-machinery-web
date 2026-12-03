import type { Metadata } from "next"

import { LeadsBoard } from "@/components/admin/leads-board"
import { siteConfig } from "@/config/site"
import { customerRequestStatusSchema, customerRequestTypeSchema } from "@/features/customer-requests/schema"
import { getCustomerRequestTypeCounts, listCustomerRequests } from "@/features/customer-requests/queries"

export const metadata: Metadata = {
  title: `Yêu cầu khách hàng – Quản trị ${siteConfig.name}`,
  robots: { index: false, follow: false },
}

const PAGE_SIZE = 20

/** Filtered by searchParams, reads live data; no static shell, so it blocks
 * instead of streaming a placeholder (https://nextjs.org/docs/messages/instant-shell-url-data). */
export const instant = false

export default async function AdminLeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  const sp = await searchParams
  const typeParsed = customerRequestTypeSchema.safeParse(sp.type)
  const type = typeParsed.success ? typeParsed.data : undefined
  const statusParsed = customerRequestStatusSchema.safeParse(sp.status)
  const status = statusParsed.success ? statusParsed.data : undefined
  const search = typeof sp.search === "string" && sp.search.trim() ? sp.search : undefined
  const page = Number(sp.page) > 0 ? Number(sp.page) : 1

  const [list, typeCounts] = await Promise.all([
    listCustomerRequests({ type, status, search, page, pageSize: PAGE_SIZE }),
    getCustomerRequestTypeCounts(),
  ])

  return (
    <LeadsBoard
      items={list.items}
      total={list.total}
      page={list.page}
      pageSize={list.pageSize}
      typeCounts={typeCounts}
      currentType={type}
      currentStatus={status}
      currentSearch={search ?? ""}
    />
  )
}
