
import type { Prisma, Article as ArticleRow } from "@/generated/prisma/client"

import { parseImages } from "@/lib/media"
import { faqItemSchema } from "@/types/common"

import type { Article, ArticleInputData } from "./schema"

import { z } from "zod"

/** Bad JSON in the database must not break a page: fall back to no FAQs. */
const faqsSchema = z.array(faqItemSchema).catch([])

/** Database row → Article entity. */
export function toArticle(row: ArticleRow): Article {
  return {
    id: row.id.toString(),
    category: row.category as Article["category"],
    titleVi: row.titleVi,
    titleEn: row.titleEn ?? "",
    slugVi: row.slugVi,
    slugEn: row.slugEn ?? "",
    excerptVi: row.excerptVi,
    excerptEn: row.excerptEn ?? "",
    contentVi: row.contentVi,
    contentEn: row.contentEn ?? "",
    faqsVi: faqsSchema.parse(row.faqsVi),
    faqsEn: faqsSchema.parse(row.faqsEn),
    images: parseImages(row.images),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

/** Validated form data → Prisma columns for create/update. */
export function toArticleWriteData(data: ArticleInputData) {
  return {
    category: data.category,
    titleVi: data.titleVi,
    titleEn: data.titleEn || null,
    slugVi: data.slugVi,
    slugEn: data.slugEn || null,
    excerptVi: data.excerptVi,
    excerptEn: data.excerptEn || null,
    contentVi: data.contentVi,
    contentEn: data.contentEn || null,
    faqsVi: data.faqsVi,
    faqsEn: data.faqsEn,
    images: data.images,
  } satisfies Prisma.ArticleCreateInput
}
