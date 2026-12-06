import { z } from "zod"

import type { Prisma, Product as ProductRow } from "@/generated/prisma/client"
import { mainImageView, parseImages, parseVideos, toImageView, toVideoView } from "@/lib/media"
import { productPaths } from "@/lib/seo"
import { faqItemSchema } from "@/types/common"
import { pickLocale, type Locale } from "@/types/i18n"

import { getProductCategoryByCode } from "./categories"
import type {
  Product,
  ProductDetail,
  ProductInputData,
  ProductListItem,
  ProductPath,
  ProductSummary,
  RentalMachine,
} from "./schema"

const faqsSchema = z.array(faqItemSchema).catch([])

function hasEnglishPage(row: { nameEn: string | null; slugEn: string | null }): boolean {
  return Boolean(row.nameEn && row.slugEn)
}
function pageIn(
  row: { nameVi: string; nameEn: string | null; slugVi: string; slugEn: string | null },
  locale: Locale
): { slug: string; name: string } | null {
  if (locale === "en" && !hasEnglishPage(row)) return null
  return {
    slug: pickLocale(locale, { vi: row.slugVi, en: row.slugEn ?? "" }),
    name: pickLocale(locale, { vi: row.nameVi, en: row.nameEn ?? "" }),
  }
}

/* ---- Admin ---------------------------------------------------------- */

export function toProduct(row: ProductRow): Product {
  return {
    id: row.id.toString(),
    category: row.category as Product["category"],
    nameVi: row.nameVi,
    nameEn: row.nameEn,
    slugVi: row.slugVi,
    slugEn: row.slugEn,
    descriptionVi: row.descriptionVi,
    descriptionEn: row.descriptionEn,
    specificationsVi: row.specificationsVi,
    specificationsEn: row.specificationsEn,
    faqsVi: faqsSchema.parse(row.faqsVi),
    faqsEn: faqsSchema.parse(row.faqsEn),
    images: parseImages(row.images),
    videos: parseVideos(row.videos),
    rentable: row.rentable,
    rentalStatus: row.rentalStatus as Product["rentalStatus"],
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

export const productListItemSelect = {
  id: true,
  category: true,
  nameVi: true,
  nameEn: true,
  slugVi: true,
  slugEn: true,
  images: true,
  rentable: true,
  rentalStatus: true,
  published: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.ProductSelect
type ProductListItemRow = Prisma.ProductGetPayload<{ select: typeof productListItemSelect }>

export function toProductListItem(row: ProductListItemRow): ProductListItem {
  return {
    id: row.id.toString(),
    category: row.category as Product["category"],
    categoryName: getProductCategoryByCode(row.category)?.name.vi ?? row.category,
    nameVi: row.nameVi,
    nameEn: row.nameEn,
    slugVi: row.slugVi,
    slugEn: row.slugEn,
    hasEnglishPage: hasEnglishPage(row),
    image: mainImageView(row.images, "vi"),
    rentable: row.rentable,
    rentalStatus: row.rentalStatus as Product["rentalStatus"],
    published: row.published,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

export function toProductWriteData(data: ProductInputData) {
  return {
    category: data.category,
    nameVi: data.nameVi,
    nameEn: data.nameEn,
    slugVi: data.slugVi,
    slugEn: data.slugEn,
    descriptionVi: data.descriptionVi,
    descriptionEn: data.descriptionEn,
    specificationsVi: data.specificationsVi,
    specificationsEn: data.specificationsEn,
    faqsVi: data.faqsVi,
    faqsEn: data.faqsEn,
    images: data.images,
    videos: data.videos,
    rentable: data.rentable,
    rentalStatus: data.rentalStatus,
  } satisfies Prisma.ProductCreateInput
}

export const productSummarySelect = {
  category: true,
  nameVi: true,
  nameEn: true,
  slugVi: true,
  slugEn: true,
  images: true,
  rentable: true,
} satisfies Prisma.ProductSelect
type ProductSummaryRow = Prisma.ProductGetPayload<{ select: typeof productSummarySelect }>

export function toProductSummary(row: ProductSummaryRow, locale: Locale): ProductSummary | null {
  const category = getProductCategoryByCode(row.category)
  const page = pageIn(row, locale)
  if (!category || !page) return null

  return {
    ...page,
    categorySlug: category.slug[locale],
    image: mainImageView(row.images, locale),
    rentable: row.rentable,
  }
}

export function toProductDetail(row: ProductRow, locale: Locale): ProductDetail | null {
  const category = getProductCategoryByCode(row.category)
  const page = pageIn(row, locale)
  if (!category || !page) return null

  return {
    id: row.id.toString(),
    category: category.code,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    locale,
    ...page,
    description: pickLocale(locale, { vi: row.descriptionVi, en: row.descriptionEn }),
    specifications: pickLocale(locale, { vi: row.specificationsVi, en: row.specificationsEn }),
    faqs: faqsSchema.parse(pickLocale(locale, { vi: row.faqsVi, en: row.faqsEn })),
    images: parseImages(row.images).map((image) => toImageView(image, locale)),
    videos: parseVideos(row.videos).map(toVideoView),
    categorySlug: category.slug[locale],
    categoryName: category.name[locale],
    slugs: { vi: row.slugVi, en: hasEnglishPage(row) ? row.slugEn : null },
  }
}

export const rentalMachineSelect = {
  id: true,
  category: true,
  nameVi: true,
  nameEn: true,
  slugVi: true,
  slugEn: true,
  images: true,
  rentalStatus: true,
} satisfies Prisma.ProductSelect
type RentalMachineRow = Prisma.ProductGetPayload<{ select: typeof rentalMachineSelect }>

export function toRentalMachine(row: RentalMachineRow, locale: Locale): RentalMachine | null {
  const category = getProductCategoryByCode(row.category)
  const page = pageIn(row, locale)
  if (!category || !page || !row.rentalStatus || row.rentalStatus === "MAINTENANCE") return null

  return {
    id: row.id.toString(),
    ...page,
    category: category.code,
    categoryName: category.name[locale],
    categorySlug: category.slug[locale],
    image: mainImageView(row.images, locale),
    rentable: true,
    rentalStatus: row.rentalStatus as RentalMachine["rentalStatus"],
  }
}

export const productPathSelect = {
  category: true,
  nameVi: true,
  nameEn: true,
  slugVi: true,
  slugEn: true,
  updatedAt: true,
} satisfies Prisma.ProductSelect
type ProductPathRow = Prisma.ProductGetPayload<{ select: typeof productPathSelect }>

export function toProductPath(row: ProductPathRow, locale: Locale): ProductPath | null {
  const category = getProductCategoryByCode(row.category)
  const page = pageIn(row, locale)
  if (!category || !page) return null

  return {
    categorySlug: category.slug[locale],
    slug: page.slug,
    updatedAt: row.updatedAt,
    paths: productPaths(category.code, { vi: row.slugVi, en: hasEnglishPage(row) ? row.slugEn : null }),
  }
}
