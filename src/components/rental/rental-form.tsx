"use client"

import { Link } from "@/i18n/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { SendIcon } from "lucide-react"
import { useTranslations } from "next-intl"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { siteConfig } from "@/config/site"
import { submitCustomerRequestAction } from "@/features/customer-requests/actions"
import { customerRequestFormSchema } from "@/features/customer-requests/schema"
import type { RentalMachine } from "@/features/products/schema"

/** Midnight today, local time, so "today" itself still passes the past-date check. */
function startOfToday(): Date {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  return date
}

/** `startOfToday()` as a `YYYY-MM-DD` string in local time, for the date input's `min` (`toISOString` would shift to UTC and could be off by a day). */
function todayDateInputValue(): string {
  const date = startOfToday()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

/**
 * Validates the browser form. `customer_requests` has no columns yet for a
 * rental's start date / duration / location, so this extends the real schema
 * with them for now — the future Server Action folds them into `message`
 * until the table grows dedicated columns.
 */
const rentalFormClientSchema = customerRequestFormSchema.extend({
  startDate: z.coerce
    .date({ error: "Vui lòng chọn ngày bắt đầu" })
    .refine((date) => date >= startOfToday(), "Ngày bắt đầu không được ở trong quá khứ"),
  /** Free text, e.g. "2 tháng". */
  duration: z.string().trim().min(1, "Vui lòng nhập thời gian thuê dự kiến"),
  location: z.string().trim().min(1, "Vui lòng nhập địa điểm sử dụng"),
  consent: z.literal(true, { error: "Vui lòng đồng ý để chúng tôi liên hệ lại" }),
})
type RentalFormInput = z.input<typeof rentalFormClientSchema>

/**
 * Rental request form (design-spec "RentalForm", anchor #yeu-cau-thue).
 * TODO(backend): Turnstile anti-spam, store consent + UTM (tech-spec §4).
 */
export function RentalForm({ rentalMachines }: { rentalMachines: RentalMachine[] }) {
  const t = useTranslations("RentalForm")
  const tStatus = useTranslations("RentalCard")
  const tQuote = useTranslations("QuoteForm")
  const tCommon = useTranslations("Common")
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RentalFormInput>({
    resolver: zodResolver(rentalFormClientSchema),
    defaultValues: { type: "RENT" },
  })

  const onSubmit = handleSubmit(async ({ startDate, duration, location, ...rest }) => {
    // `consent` isn't a column; customerRequestFormSchema strips unknown keys on parse.
    const details = t("messageDetails", {
      // `zodResolver` already coerced this to a real Date; the input type is
      // `unknown` because `z.coerce.date()` accepts any pre-coercion input.
      startDate: (startDate as Date).toLocaleDateString("vi-VN"),
      duration,
      location,
    })
    const result = await submitCustomerRequestAction({
      ...rest,
      message: `${details}${rest.message ? `\n${rest.message}` : ""}`,
    })
    if (!result.ok) {
      toast.error(result.error)
      return
    }
    toast.success(tQuote("successTitle"), { description: tQuote("successDescription") })
    reset()
  }, () => toast.error(tCommon("formInvalid")))

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="rental-form-title">
      <FieldGroup className="grid gap-4 sm:grid-cols-2">
        <Field data-invalid={!!errors.customerName || undefined}>
          <FieldLabel htmlFor="rental-name">
            {tQuote("nameLabel")} <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            id="rental-name"
            autoComplete="name"
            aria-invalid={!!errors.customerName}
            {...register("customerName")}
          />
          <FieldError errors={[errors.customerName]} />
        </Field>

        <Field data-invalid={!!errors.phone || undefined}>
          <FieldLabel htmlFor="rental-phone">
            {tQuote("phoneLabel")} <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            id="rental-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
          <FieldError errors={[errors.phone]} />
        </Field>

        <Field>
          <FieldLabel htmlFor="rental-company">{t("companyLabel")}</FieldLabel>
          <Input id="rental-company" autoComplete="organization" {...register("companyName")} />
        </Field>

        <Field>
          <FieldLabel htmlFor="rental-product">{t("productLabel")}</FieldLabel>
          <select
            id="rental-product"
            defaultValue=""
            className="h-11.5 w-full rounded-lg border border-input bg-transparent px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:h-11 md:text-sm"
            {...register("productId")}
          >
            <option value="">{t("productUnknown")}</option>
            {rentalMachines.map((machine) => (
              <option key={machine.id} value={machine.id}>
                {machine.name}
                {machine.rentalStatus !== "AVAILABLE" ? ` (${tStatus(`status.${machine.rentalStatus}`)})` : ""}
              </option>
            ))}
          </select>
        </Field>

        <Field data-invalid={!!errors.startDate || undefined}>
          <FieldLabel htmlFor="rental-start">
            {t("startDateLabel")} <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            id="rental-start"
            type="date"
            min={todayDateInputValue()}
            aria-invalid={!!errors.startDate}
            {...register("startDate")}
          />
          <FieldError errors={[errors.startDate]} />
        </Field>

        <Field data-invalid={!!errors.duration || undefined}>
          <FieldLabel htmlFor="rental-duration">
            {t("durationLabel")} <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            id="rental-duration"
            placeholder={t("durationPlaceholder")}
            aria-invalid={!!errors.duration}
            {...register("duration")}
          />
          <FieldError errors={[errors.duration]} />
        </Field>

        <Field className="sm:col-span-2" data-invalid={!!errors.location || undefined}>
          <FieldLabel htmlFor="rental-location">
            {t("locationLabel")} <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            id="rental-location"
            placeholder={t("locationPlaceholder")}
            aria-invalid={!!errors.location}
            {...register("location")}
          />
          <FieldError errors={[errors.location]} />
        </Field>

        <Field className="sm:col-span-2" data-invalid={!!errors.message || undefined}>
          <FieldLabel htmlFor="rental-note">{t("noteLabel")}</FieldLabel>
          <Textarea
            id="rental-note"
            rows={3}
            maxLength={900}
            placeholder={t("notePlaceholder")}
            aria-invalid={!!errors.message}
            {...register("message")}
          />
          <FieldError errors={[errors.message]} />
        </Field>

        <Field
          orientation="horizontal"
          data-invalid={!!errors.consent || undefined}
          className="items-start gap-2.5 sm:col-span-2"
        >
          <input
            id="rental-consent"
            type="checkbox"
            className="mt-0.5 size-4.5 shrink-0 accent-primary"
            aria-invalid={!!errors.consent}
            {...register("consent")}
          />
          <FieldLabel
            htmlFor="rental-consent"
            className="text-xs leading-snug font-normal text-muted-foreground"
          >
            {tQuote("consentPrefix", { name: siteConfig.name })}{" "}
            <Link
              href="/chinh-sach-bao-mat"
              className="font-medium text-primary underline underline-offset-2"
            >
              {tQuote("privacyPolicyLink")}
            </Link>
            .
          </FieldLabel>
        </Field>
        <FieldError className="sm:col-span-2" errors={[errors.consent]} />

        <Button
          type="submit"
          size="lg"
          className="h-12 w-fit justify-self-start text-base sm:col-span-2"
          disabled={isSubmitting}
        >
          {isSubmitting ? <Spinner data-icon="inline-start" aria-hidden /> : <SendIcon data-icon="inline-start" />}
          {t("submit")}
        </Button>
      </FieldGroup>
    </form>
  )
}
