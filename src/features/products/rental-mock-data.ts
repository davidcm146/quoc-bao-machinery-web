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
    categorySlug: "may-ep-bun-khung-ban",
    name: "Máy ép bùn khung bản [MODEL 1]",
    keySpec: { label: "Diện tích lọc", value: "[xx]", unit: "m²" },
    minRentalDays: "[__] ngày",
    status: "available",
  },
  {
    slug: "model-2",
    categorySlug: "may-ep-bun-khung-ban",
    name: "Máy ép bùn khung bản [MODEL 2]",
    keySpec: { label: "Diện tích lọc", value: "[xx]", unit: "m²" },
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
    categorySlug: "may-ep-bun-truc-vit",
    name: "Máy ép bùn trục vít [MODEL 1]",
    keySpec: { label: "Công suất", value: "[xx]", unit: "kg DS/h" },
    minRentalDays: "[__] ngày",
    status: "available",
  },
  {
    slug: "model-2",
    categorySlug: "may-ep-bun-truc-vit",
    name: "Máy ép bùn trục vít [MODEL 2]",
    keySpec: { label: "Công suất", value: "[xx]", unit: "kg DS/h" },
    minRentalDays: "[__] ngày",
    status: "rented",
  },
]
