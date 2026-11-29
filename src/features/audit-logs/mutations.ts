import "server-only"

import type { Prisma } from "@/generated/prisma/client"
import type { Locale } from "@/types/i18n"

import type { AuditAction, AuditActorType, AuditEntityType } from "./schema"

/*
 * Writes for audit logs (Data Access Layer).
 * Server only: other features' mutations call recordAuditLog() inside their
 * transaction, so the change and its log row are saved together or not at all.
 * Never called from a form.
 */

export type AuditLogEntry = {
  actorType: AuditActorType
  userId?: bigint | null
  entityType: AuditEntityType
  entityId?: bigint | null
  action: AuditAction
  locale?: Locale | null
  /** `{ before, after }`: plain JSON only (no bigint, no Date objects). */
  changes?: Prisma.InputJsonValue
  metadata?: Prisma.InputJsonObject
  ipAddress?: string | null
  userAgent?: string | null
}

export async function recordAuditLog(tx: Prisma.TransactionClient, entry: AuditLogEntry): Promise<void> {
  await tx.auditLog.create({
    data: {
      actorType: entry.actorType,
      userId: entry.userId ?? null,
      entityType: entry.entityType,
      entityId: entry.entityId ?? null,
      action: entry.action,
      locale: entry.locale ?? null,
      changes: entry.changes,
      metadata: entry.metadata,
      ipAddress: entry.ipAddress ?? null,
      userAgent: entry.userAgent ?? null,
    },
  })
}
