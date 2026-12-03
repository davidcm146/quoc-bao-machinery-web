import "server-only"

import { db } from "@/lib/db"
import { fileKeys, parseImages, parseVideos } from "@/lib/media"

import { findStorageKeys, uploadFolders } from "./rules"
import { deleteFiles, listFiles } from "./server"

/*
 * Removes uploads nothing uses: files uploaded in a form that was never saved,
 * or whose deletion after an edit failed. Run daily by /api/cron/cleanup-uploads.
 *
 * Safety:
 * - only files older than `minAgeHours`, so a form being filled right now keeps its uploads
 * - a file counts as used if any product or article references it, including
 *   images inside an article's HTML content
 * - refuses to delete more than half of the files in one run (e.g. connected to an
 *   empty database by mistake); `force` overrides that after a dry run
 */

export type CleanupOptions = {
  minAgeHours?: number
  /** Report what would be deleted, delete nothing. */
  dryRun?: boolean
  force?: boolean
}

export type CleanupReport = {
  checked: number
  unused: string[]
  deleted: number
  skipped?: string
}

/** Every key a product or article currently references. */
async function findUsedKeys(): Promise<Set<string>> {
  const [products, articles] = await Promise.all([
    db.product.findMany({ select: { images: true, videos: true } }),
    db.article.findMany({ select: { images: true, contentVi: true, contentEn: true } }),
  ])

  const used = new Set<string>()
  for (const product of products) {
    for (const key of fileKeys({ images: parseImages(product.images), videos: parseVideos(product.videos) }))
      used.add(key)
  }
  for (const article of articles) {
    for (const key of fileKeys({ images: parseImages(article.images) })) used.add(key)
    for (const key of findStorageKeys(`${article.contentVi}\n${article.contentEn ?? ""}`)) used.add(key)
  }
  return used
}

export async function deleteUnusedUploads({
  minAgeHours = 24,
  dryRun = false,
  force = false,
}: CleanupOptions = {}): Promise<CleanupReport> {
  const used = await findUsedKeys()
  const cutoff = Date.now() - minAgeHours * 60 * 60 * 1000

  let checked = 0
  const unused: string[] = []
  for (const folder of Object.keys(uploadFolders)) {
    for await (const file of listFiles(`${folder}/`)) {
      checked += 1
      if (file.lastModified.getTime() < cutoff && !used.has(file.key)) unused.push(file.key)
    }
  }

  if (dryRun || unused.length === 0) return { checked, unused, deleted: 0 }
  if (!force && checked >= 20 && unused.length > checked / 2) {
    return {
      checked,
      unused,
      deleted: 0,
      skipped: "More than half of the files look unused; check the list, then run again with force",
    }
  }

  await deleteFiles(unused)
  return { checked, unused, deleted: unused.length }
}
