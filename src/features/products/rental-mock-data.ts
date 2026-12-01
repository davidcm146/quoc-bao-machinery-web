import type { RentalMachine } from "@/components/shared/rental-card"

/**
 * Rentable machines, shared by `/cho-thue-may-ep-bun` (listing) and
 * `RentalForm` (the "Máy cần thuê" select) so both always agree on which
 * machines can actually be rented.
 * TODO: replace with rentable products from the database (`rental.status`).
 */
export const rentalMachines: RentalMachine[] = [
  {
    slug: "model-1",
    categorySlug: "may-ep-bun-truc-vit-da-dia",
    name: "Máy ép bùn trục vít đa đĩa [MODEL 1]",
    keySpec: { label: "Công suất", value: "[xx]", unit: "kg DS/h" },
    minRentalDays: "[__] ngày",
    status: "available",
  },
  {
    slug: "model-2",
    categorySlug: "may-ep-bun-truc-vit-da-dia",
    name: "Máy ép bùn trục vít đa đĩa [MODEL 2]",
    keySpec: { label: "Công suất", value: "[xx]", unit: "kg DS/h" },
    minRentalDays: "[__] ngày",
    status: "available",
  },
  {
    slug: "model-1",
    categorySlug: "may-ep-bun-bang-tai",
    name: "Máy ép bùn băng tải [MODEL 1]",
    keySpec: { label: "Khổ băng", value: "[xx]", unit: "mm" },
    minRentalDays: "[__] ngày",
    status: "rented",
  },
  {
    slug: "model-2",
    categorySlug: "may-ep-bun-bang-tai",
    name: "Máy ép bùn băng tải [MODEL 2]",
    keySpec: { label: "Khổ băng", value: "[xx]", unit: "mm" },
    minRentalDays: "[__] ngày",
    status: "available",
  },
  {
    slug: "model-1",
    categorySlug: "thiet-bi-tuyen-noi-sieu-nong",
    name: "Thiết bị tuyển nổi siêu nông [MODEL 1]",
    keySpec: { label: "Lưu lượng", value: "[xx]", unit: "m³/h" },
    minRentalDays: "[__] ngày",
    status: "available",
  },
  {
    slug: "model-2",
    categorySlug: "thiet-bi-tuyen-noi-sieu-nong",
    name: "Thiết bị tuyển nổi siêu nông [MODEL 2]",
    keySpec: { label: "Lưu lượng", value: "[xx]", unit: "m³/h" },
    minRentalDays: "[__] ngày",
    status: "rented",
  },
]
