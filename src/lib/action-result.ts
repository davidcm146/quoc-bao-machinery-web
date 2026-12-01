import { z } from "zod"

/**
 * Return type of every Server Action. Actions never throw to the client for
 * expected failures (validation, not found…); they return `{ ok: false }` so
 * forms can show the message. Unexpected errors still throw and hit error.tsx.
 */
export type ActionResult<T = void> =
  { ok: true; data: T } | { ok: false; error: string; fieldErrors?: Record<string, string[] | undefined> }

export function ok(): ActionResult<void>
export function ok<T>(data: T): ActionResult<T>
export function ok<T>(data?: T): ActionResult<T | undefined> {
  return { ok: true, data }
}

export function fail(error: string, fieldErrors?: Record<string, string[] | undefined>): ActionResult<never> {
  return { ok: false, error, fieldErrors }
}

/** Turns a zod error into field errors the form can map onto its inputs. */
export function failValidation(error: z.ZodError): ActionResult<never> {
  return fail(
    "Dữ liệu không hợp lệ",
    z.flattenError(error).fieldErrors as Record<string, string[] | undefined>
  )
}
