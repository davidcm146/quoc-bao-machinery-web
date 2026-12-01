import type { Metadata } from "next"

import { LeadsBoard } from "@/components/admin/leads-board"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: `Yêu cầu khách hàng – Quản trị ${siteConfig.name}`,
  robots: { index: false, follow: false },
}

export default function AdminLeadsPage() {
  return <LeadsBoard />
}
