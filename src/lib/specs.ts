/**
 * `specifications_vi` / `specifications_en` are stored as plain text, one spec
 * per line in "Label: Value" form — this is the only place that format is
 * parsed or built, so the public page and the Admin table editor can't drift.
 */
export type SpecRow = { label: string; value: string }

/** A line with no colon becomes a label-only row (e.g. a section heading). */
export function parseSpecRows(text: string | null): SpecRow[] {
  if (!text) return []
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const colon = line.indexOf(":")
      return colon === -1
        ? { label: line, value: "" }
        : { label: line.slice(0, colon).trim(), value: line.slice(colon + 1).trim() }
    })
}

/** Rows with no label are dropped (an empty row the admin hasn't filled in yet). */
export function serializeSpecRows(rows: SpecRow[]): string {
  return rows
    .filter((row) => row.label.trim())
    .map((row) => (row.value.trim() ? `${row.label.trim()}: ${row.value.trim()}` : row.label.trim()))
    .join("\n")
}
