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

/**
 * Validates the browser form. Extends the real `customer_requests` schema
 * with a `consent` checkbox: required by every public form here, but not a
 * column in the database, so the future Server Action strips it before
 * calling the shared schema/mutation.
 */
const quoteFormClientSchema = customerRequestFormSchema.extend({
  consent: z.literal(true, { error: "Vui lòng đồng ý để chúng tôi liên hệ lại" }),
})
type QuoteFormInput = z.input<typeof quoteFormClientSchema>

/**
 * Quick quote form (proposal §2.8). Validation rules live in features/customer-requests/schema.ts
 * so the server action reuses exactly the same schema.
 * TODO(backend): anti-spam (Turnstile) and the `submit_quote` analytics event.
 */
export function QuoteForm({
  productId,
  productName,
  compact = false,
}: { productId?: string; productName?: string; compact?: boolean } = {}) {
  const t = useTranslations("QuoteForm")
  const tCommon = useTranslations("Common")
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormInput>({
    resolver: zodResolver(quoteFormClientSchema),
    defaultValues: { productId },
  })

  const onSubmit = handleSubmit(async (data) => {
    // `consent` isn't a column; customerRequestFormSchema strips unknown keys on parse.
    const result = await submitCustomerRequestAction(data)
    if (!result.ok) {
      toast.error(result.error)
      return
    }
    toast.success(t("successTitle"), { description: t("successDescription") })
    reset()
  }, () => toast.error(tCommon("formInvalid")))

  return (
    <form onSubmit={onSubmit} noValidate aria-label={t("ariaLabel")}>
      <FieldGroup className="gap-4">
        {productId && <input type="hidden" {...register("productId")} />}
        {productName && (
          <p className="text-sm text-muted-foreground">
            {t("quoteFor")} <strong className="text-brand-dark">{productName}</strong>
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Field data-invalid={!!errors.customerName || undefined}>
            <FieldLabel htmlFor="quote-name">
              {t("nameLabel")} <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="quote-name"
              autoComplete="name"
              aria-invalid={!!errors.customerName}
              {...register("customerName")}
            />
            <FieldError errors={[errors.customerName]} />
          </Field>

          <Field data-invalid={!!errors.phone || undefined}>
            <FieldLabel htmlFor="quote-phone">
              {t("phoneLabel")} <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="quote-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              aria-invalid={!!errors.phone}
              {...register("phone")}
            />
            <FieldError errors={[errors.phone]} />
          </Field>
        </div>

        {!compact && (
          <Field data-invalid={!!errors.message || undefined}>
            <FieldLabel htmlFor="quote-need">{t("needLabel")}</FieldLabel>
            <Textarea
              id="quote-need"
              rows={3}
              maxLength={1000}
              placeholder={t("needPlaceholder")}
              aria-invalid={!!errors.message}
              {...register("message")}
            />
            <FieldError errors={[errors.message]} />
          </Field>
        )}

        <Field
          orientation="horizontal"
          data-invalid={!!errors.consent || undefined}
          className="items-start gap-2.5"
        >
          <input
            id="quote-consent"
            type="checkbox"
            className="mt-0.5 size-4.5 shrink-0 accent-primary"
            aria-invalid={!!errors.consent}
            {...register("consent")}
          />
          <FieldLabel
            htmlFor="quote-consent"
            className="text-xs leading-snug font-normal text-muted-foreground"
          >
            {t("consentPrefix", { name: siteConfig.name })}{" "}
            <Link
              href="/chinh-sach-bao-mat"
              className="font-medium text-primary underline underline-offset-2"
            >
              {t("privacyPolicyLink")}
            </Link>
            .
          </FieldLabel>
        </Field>
        <FieldError errors={[errors.consent]} />

        <Button type="submit" size="lg" className="h-11 text-base" disabled={isSubmitting}>
          {isSubmitting ? <Spinner data-icon="inline-start" aria-hidden /> : <SendIcon data-icon="inline-start" />}
          {t("submit")}
        </Button>
      </FieldGroup>
    </form>
  )
}
