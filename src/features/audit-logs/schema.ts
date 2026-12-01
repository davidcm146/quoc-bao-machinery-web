import { z } from "zod"

import { locales } from "@/types/i18n"
import { idSchema } from "@/types/common"

/*
 * Mirrors the `audit_logs` table: admin changes and visitor events for any entity.
 * Rows are written by the server only, so there is no input/form schema.
 */

export const auditActorTypeSchema = z.enum(["ADMIN", "VISITOR", "SYSTEM"])
export type AuditActorType = z.infer<typeof auditActorTypeSchema>

export const auditEntityTypeSchema = z.enum(["PRODUCT", "ARTICLE", "USER", "CUSTOMER_REQUEST"])
export type AuditEntityType = z.infer<typeof auditEntityTypeSchema>

export const auditActionSchema = z.enum(["CREATE", "UPDATE", "DELETE", "LOGIN", "VIEW", "BUY_CLICK"])
export type AuditAction = z.infer<typeof auditActionSchema>

export const auditLogSchema = z.object({
  id: idSchema,
  actorType: auditActorTypeSchema,
  userId: idSchema.nullable(),
  entityType: auditEntityTypeSchema,
  entityId: idSchema.nullable(),
  action: auditActionSchema,
  locale: z.enum(locales).nullable(),
  /** `{ before, after }` on UPDATE. */
  changes: z.unknown().nullable(),
  /** Referrer, click source, … */
  metadata: z.record(z.string(), z.unknown()).nullable(),
  ipAddress: z.string().max(45).nullable(),
  userAgent: z.string().max(500).nullable(),
  createdAt: z.date(),
})
export type AuditLog = z.infer<typeof auditLogSchema>
