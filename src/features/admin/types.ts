/**
 * Admin-only read models for the mock `/admin` UI (design-handoff
 * "maybun-admin"). These mirror the shapes in `docs/admin-spec.md` but are
 * kept separate from the public `features/*` schemas, which model the
 * public-facing read view rather than the full editable admin record.
 * TODO: replace with real Payload CMS collections (`leads`, `posts`, `products`).
 */

export type LeadType = "bao-gia" | "thue-may" | "lien-he"
export type LeadStatus = "moi" | "da-lien-he" | "da-bao-gia" | "chot" | "huy"

export const LEAD_TYPE_LABEL: Record<LeadType, string> = {
  "bao-gia": "Báo giá",
  "thue-may": "Thuê máy",
  "lien-he": "Liên hệ",
}

export const LEAD_STATUS_LABEL: Record<LeadStatus, string> = {
  moi: "Mới",
  "da-lien-he": "Đã liên hệ",
  "da-bao-gia": "Đã báo giá",
  chot: "Chốt",
  huy: "Hủy",
}

export type AdminLead = {
  id: string
  type: LeadType
  name: string
  phone: string
  email?: string
  company?: string
  topic?: string
  productOfInterest?: string
  status: LeadStatus
  source: string
  utm?: string
  createdAtLabel: string
  message?: string
  sourceUrl: string
  consentAtLabel: string
  rental?: {
    machineType: string
    startDate: string
    duration: string
    location: string
  }
}

export type AdminPostStatus = "published" | "draft" | "scheduled"
export type AdminPostCategory = "tin-san-pham" | "tin-su-kien" | "tin-du-an"

export const POST_STATUS_LABEL: Record<AdminPostStatus, string> = {
  published: "Đã đăng",
  draft: "Nháp",
  scheduled: "Hẹn giờ",
}

export const POST_CATEGORY_LABEL: Record<AdminPostCategory, string> = {
  "tin-san-pham": "Tin sản phẩm",
  "tin-su-kien": "Tin sự kiện",
  "tin-du-an": "Tin dự án",
}

export type AdminPost = {
  id: string
  title: string
  slug: string
  category: AdminPostCategory
  isHot: boolean
  status: AdminPostStatus
  views: number | null
  publishedAtLabel: string
}

export type AdminProductStatus = "con-hang" | "dat-hang" | "ngung"
export type AdminRentalStatus = "san-sang" | "dang-cho-thue" | "bao-tri" | null

export const PRODUCT_STATUS_LABEL: Record<AdminProductStatus, string> = {
  "con-hang": "Còn hàng",
  "dat-hang": "Đặt hàng",
  ngung: "Ngừng",
}

export const RENTAL_STATUS_LABEL: Record<Exclude<AdminRentalStatus, null>, string> = {
  "san-sang": "Sẵn sàng",
  "dang-cho-thue": "Đang cho thuê",
  "bao-tri": "Bảo trì",
}

export type AdminProduct = {
  id: string
  name: string
  code: string
  categorySlug: string
  categoryName: string
  featured: boolean
  rentalStatus: AdminRentalStatus
  status: AdminProductStatus
  updatedAtLabel: string
}
