"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import type { UploadFolder, UploadKind } from "@/lib/storage/rules"
import { uploadFile, type UploadedFile } from "@/lib/storage/upload"

/** A file being sent (or that failed), shown as a tile with progress or an error. */
export type PendingUpload = {
  id: string
  name: string
  progress: number
  error: string | null
}

/**
 * Uploads files one tile each and reports every finished file through `onUploaded`.
 * Removing a pending tile cancels its upload; leaving the page cancels them all.
 */
export function useUploads({
  folder,
  kind,
  onUploaded,
}: {
  folder: UploadFolder
  kind: UploadKind
  onUploaded: (file: UploadedFile) => void
}) {
  const [pending, setPending] = useState<PendingUpload[]>([])
  const controllers = useRef(new Map<string, AbortController>())
  const onUploadedRef = useRef(onUploaded)

  useEffect(() => {
    onUploadedRef.current = onUploaded
  }, [onUploaded])

  useEffect(() => {
    const active = controllers.current
    return () => active.forEach((controller) => controller.abort())
  }, [])

  const update = (id: string, patch: Partial<PendingUpload>) =>
    setPending((items) => items.map((item) => (item.id === id ? { ...item, ...patch } : item)))

  const start = useCallback(
    (files: FileList | File[]) => {
      for (const file of Array.from(files)) {
        const id = crypto.randomUUID()
        const controller = new AbortController()
        controllers.current.set(id, controller)
        setPending((items) => [...items, { id, name: file.name, progress: 0, error: null }])

        void uploadFile(file, {
          folder,
          kind,
          signal: controller.signal,
          onProgress: (progress) => update(id, { progress }),
        }).then((result) => {
          controllers.current.delete(id)
          if (controller.signal.aborted) return
          if (!result.ok) return update(id, { error: result.error })
          setPending((items) => items.filter((item) => item.id !== id))
          onUploadedRef.current(result.file)
        })
      }
    },
    [folder, kind]
  )

  const dismiss = useCallback((id: string) => {
    controllers.current.get(id)?.abort()
    controllers.current.delete(id)
    setPending((items) => items.filter((item) => item.id !== id))
  }, [])

  return { pending, start, dismiss, isUploading: pending.some((item) => !item.error) }
}
