"use client"

import { Link } from "@/i18n/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { SendIcon } from "lucide-react"
import { useTranslations } from "next-intl"
import { Controller, useForm } from "react-hook-form"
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
import { cn } from "@/lib/utils"

/**
 * UI-only topic picker: `customer_requests` only distinguishes RENT/BUY, so
 * `topic` never reaches the backend as-is — it's mapped to `type` and folded
 * into `message` (see `topicToRequest` below) before the row is ever saved.
 */
const contactTopicSchema = z.enum(["mua-may", "thue-may", "phu-tung-vai-loc", "bao-tri-sua-chua", "khac"])
type ContactTopic = z.infer<typeof contactTopicSchema>

const TOPICS: ContactTopic[] = ["mua-may", "thue-may", "phu-tung-vai-loc", "bao-tri-sua-chua", "khac"]

/** `customer_requests.type` has no "contact"/"khác" bucket, so anything that isn't a rental request is a BUY-type inquiry. */
function topicToRequestType(topic: ContactTopic) {
  return topic === "thue-may" ? ("RENT" as const) : ("BUY" as const)
}

const contactFormClientSchema = customerRequestFormSchema.extend({
  topic: contactTopicSchema,
  consent: z.literal(true, { error: "Vui lòng đồng ý để chúng tôi liên hệ lại" }),
})
type ContactFormInput = z.input<typeof contactFormClientSchema>

/**
 * Contact request form (design-spec "Liên hệ" §5, with a topic picker).
 * TODO(backend): Turnstile anti-spam, store consent + UTM (tech-spec §4).
 */
export function ContactForm() {
  const t = useTranslations("ContactForm")
  const tQuote = useTranslations("QuoteForm")
  const tCommon = useTranslations("Common")
  const topics = TOPICS.map((value) => [value, t(`topics.${value}`)] as const)
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormClientSchema),
    defaultValues: { topic: "mua-may" },
  })

  const onSubmit = handleSubmit(async ({ topic, ...rest }) => {
    // `topic`/`consent` aren't columns; customerRequestFormSchema strips unknown keys on parse.
    const topicLabel = t(`topics.${topic}`)
    const result = await submitCustomerRequestAction({
      ...rest,
      type: topicToRequestType(topic),
      message: `[${topicLabel}] ${rest.message ?? ""}`.trim(),
    })
    if (!result.ok) {
      toast.error(result.error)
      return
    }
    toast.success(tQuote("successTitle"), { description: tQuote("successDescription") })
    reset()
  }, () => toast.error(tCommon("formInvalid")))

  return (
    <form onSubmit={onSubmit} noValidate aria-label={t("ariaLabel")}>
      <FieldGroup className="gap-4">
        <Field className="hidden sm:block">
          <FieldLabel>{t("topicLabel")}</FieldLabel>
          <Controller
            control={control}
            name="topic"
            render={({ field }) => (
              <div className="flex flex-wrap gap-2">
                {topics.map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={field.value === value}
                    onClick={() => field.onChange(value)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-sm font-semibold",
                      field.value === value
                        ? "border-2 border-primary bg-secondary text-primary"
                        : "border-input text-[#3D4854] hover:border-primary"
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field data-invalid={!!errors.customerName || undefined}>
            <FieldLabel htmlFor="contact-name">
              {tQuote("nameLabel")} <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="contact-name"
              autoComplete="name"
              aria-invalid={!!errors.customerName}
              {...register("customerName")}
            />
            <FieldError errors={[errors.customerName]} />
          </Field>
          <Field data-invalid={!!errors.phone || undefined}>
            <FieldLabel htmlFor="contact-phone">
              {tQuote("phoneLabel")} <span className="text-destructive">*</span>
            </FieldLabel>
            <Input
              id="contact-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              aria-invalid={!!errors.phone}
              {...register("phone")}
            />
            <FieldError errors={[errors.phone]} />
          </Field>
          <Field data-invalid={!!errors.email || undefined}>
            <FieldLabel htmlFor="contact-email">Email</FieldLabel>
            <Input id="contact-email" type="email" autoComplete="email" {...register("email")} />
            <FieldError errors={[errors.email]} />
          </Field>
          <Field className="hidden sm:block">
            <FieldLabel htmlFor="contact-company">{t("companyLabel")}</FieldLabel>
            <Input id="contact-company" autoComplete="organization" {...register("companyName")} />
          </Field>
        </div>

        <Field data-invalid={!!errors.message || undefined}>
          <FieldLabel htmlFor="contact-message">{t("messageLabel")}</FieldLabel>
          <Textarea
            id="contact-message"
            rows={4}
            maxLength={900}
            placeholder={t("messagePlaceholder")}
            aria-invalid={!!errors.message}
            {...register("message")}
          />
          <FieldError errors={[errors.message]} />
        </Field>

        <Field
          orientation="horizontal"
          data-invalid={!!errors.consent || undefined}
          className="items-start gap-2.5"
        >
          <input
            id="contact-consent"
            type="checkbox"
            className="mt-0.5 size-4.5 shrink-0 accent-primary"
            aria-invalid={!!errors.consent}
            {...register("consent")}
          />
          <FieldLabel
            htmlFor="contact-consent"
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
        <FieldError errors={[errors.consent]} />

        <Button type="submit" size="lg" className="h-13 text-base" disabled={isSubmitting}>
          {isSubmitting ? <Spinner data-icon="inline-start" aria-hidden /> : <SendIcon data-icon="inline-start" />}
          {tQuote("submit")}
        </Button>
      </FieldGroup>
    </form>
  )
}
