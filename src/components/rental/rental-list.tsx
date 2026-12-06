"use client"

import { useMemo, useState } from "react"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/button"
import { RentalCard } from "@/components/shared/rental-card"
import { siteConfig } from "@/config/site"
import type { RentalMachine, RentalStatus } from "@/features/products/schema"
import { cn } from "@/lib/utils"

type StatusFilter = Exclude<RentalStatus, "MAINTENANCE">

/**
 * Filterable rental machine list (design-spec "FilterBox" + grid). Category
 * options come from the machines actually on offer (not a fixed list), so the
 * filter never offers a type nothing is currently available in.
 */
export function RentalList({ rentalMachines }: { rentalMachines: RentalMachine[] }) {
  const t = useTranslations("RentalPage")
  const tCard = useTranslations("RentalCard")
  const [categoryFilter, setCategoryFilter] = useState<Set<string>>(new Set())
  const [statusFilter, setStatusFilter] = useState<Set<StatusFilter>>(new Set())

  const categoryOptions = useMemo(() => {
    const seen = new Map<string, string>()
    for (const machine of rentalMachines) {
      if (!seen.has(machine.category)) seen.set(machine.category, machine.categoryName)
    }
    return Array.from(seen, ([code, name]) => ({ code, name }))
  }, [rentalMachines])

  const statusOptions: { value: StatusFilter; label: string }[] = [
    { value: "AVAILABLE", label: tCard("status.AVAILABLE") },
    { value: "RENTED", label: tCard("status.RENTED") },
  ]

  const filtered = rentalMachines.filter((machine) => {
    if (categoryFilter.size > 0 && !categoryFilter.has(machine.category)) return false
    if (statusFilter.size > 0 && !statusFilter.has(machine.rentalStatus)) return false
    return true
  })
  const availableCount = filtered.filter((m) => m.rentalStatus === "AVAILABLE").length
  const hasActiveFilters = categoryFilter.size > 0 || statusFilter.size > 0

  function toggleCategory(code: string) {
    setCategoryFilter((prev) => {
      const next = new Set(prev)
      if (next.has(code)) next.delete(code)
      else next.add(code)
      return next
    })
  }

  function toggleStatus(value: StatusFilter) {
    setStatusFilter((prev) => {
      const next = new Set(prev)
      if (next.has(value)) next.delete(value)
      else next.add(value)
      return next
    })
  }

  function clearFilters() {
    setCategoryFilter(new Set())
    setStatusFilter(new Set())
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr] lg:items-start">
      <aside className="hidden flex-col gap-5 lg:flex">
        <section className="overflow-hidden rounded-lg border">
          <h2 className="bg-brand-dark px-4.5 py-3 text-sm font-bold text-brand-dark-foreground">
            {t("filterTitle")}
          </h2>
          <div className="flex flex-col gap-4.5 p-4.5">
            {categoryOptions.length > 0 && (
              <fieldset className="flex flex-col gap-2.5">
                <legend className="mb-1 font-bold text-brand-dark">{t("filterMachineType")}</legend>
                {categoryOptions.map((option) => (
                  <label key={option.code} className="flex items-center gap-2.5 text-sm">
                    <input
                      type="checkbox"
                      className="size-4.5 accent-primary"
                      checked={categoryFilter.has(option.code)}
                      onChange={() => toggleCategory(option.code)}
                    />
                    {option.name}
                  </label>
                ))}
              </fieldset>
            )}
            <fieldset className="flex flex-col gap-2.5">
              <legend className="mb-1 font-bold text-brand-dark">{t("filterStatus")}</legend>
              {statusOptions.map((option) => (
                <label key={option.value} className="flex items-center gap-2.5 text-sm">
                  <input
                    type="checkbox"
                    className="size-4.5 accent-primary"
                    checked={statusFilter.has(option.value)}
                    onChange={() => toggleStatus(option.value)}
                  />
                  {option.label}
                </label>
              ))}
            </fieldset>
            {hasActiveFilters && (
              <Button type="button" variant="outline" className="h-11" onClick={clearFilters}>
                {t("filterClear")}
              </Button>
            )}
          </div>
        </section>

        <div className="flex flex-col gap-2 rounded-xl bg-primary p-5 text-primary-foreground">
          <strong className="text-base">{t("urgentTitle")}</strong>
          <span className="text-sm text-primary-foreground/85">
            {t("urgentCallNow", { phone: siteConfig.contact.hotline })}
          </span>
        </div>
      </aside>

      <section aria-labelledby="danh-sach" className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 border-b-2 border-primary pb-2.5">
          <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
            <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
            {t("listReadyEyebrow")}
          </span>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 id="danh-sach" className="text-2xl font-bold md:text-[2rem]">
              {t("listTitle")}
            </h2>
            <span className="text-sm text-muted-foreground">{t("availableCount", { count: availableCount })}</span>
          </div>
        </div>

        {categoryOptions.length > 0 && (
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:hidden">
            <button
              type="button"
              onClick={clearFilters}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap",
                !hasActiveFilters ? "border-primary bg-primary text-primary-foreground" : "text-muted-foreground"
              )}
            >
              {t("filterAll")}
            </button>
            {categoryOptions.map((option) => (
              <button
                key={option.code}
                type="button"
                onClick={() => toggleCategory(option.code)}
                className={cn(
                  "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap",
                  categoryFilter.has(option.code)
                    ? "border-primary bg-primary text-primary-foreground"
                    : "text-muted-foreground"
                )}
              >
                {option.name}
              </button>
            ))}
          </div>
        )}

        {filtered.length > 0 ? (
          <ul className="flex flex-col gap-3 sm:grid sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
            {filtered.map((machine) => (
              <li key={machine.id}>
                <RentalCard machine={machine} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            {rentalMachines.length === 0 ? t("noMachinesYet") : t("noMachinesMatchFilter")}
          </p>
        )}
      </section>
    </div>
  )
}
