"use client"

import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { SendIcon } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { siteConfig } from "@/config/site"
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
 * so the future server handler reuses exactly the same schema.
 * TODO(backend): call a Server Action that stores the customer_requests row
 * and emails the person in charge; add anti-spam and the `submit_quote` event.
 */
export function QuoteForm({
  productId,
  productName,
  compact = false,
}: { productId?: string; productName?: string; compact?: boolean } = {}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormInput>({
    resolver: zodResolver(quoteFormClientSchema),
    defaultValues: { productId },
  })

  const onSubmit = handleSubmit(async () => {
    toast.info("Biểu mẫu chưa được kết nối máy chủ", {
      description: "Giao diện demo – chức năng gửi sẽ được bổ sung ở giai đoạn backend.",
    })
    reset()
  })

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Yêu cầu báo giá nhanh">
      <FieldGroup className="gap-4">
        {productId && <input type="hidden" {...register("productId")} />}
        {productName && (
          <p className="text-sm text-muted-foreground">
            Yêu cầu báo giá cho: <strong className="text-brand-dark">{productName}</strong>
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2">
          <Field data-invalid={!!errors.customerName || undefined}>
            <FieldLabel htmlFor="quote-name">
              Họ tên <span className="text-destructive">*</span>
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
              Số điện thoại <span className="text-destructive">*</span>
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
          <Field>
            <FieldLabel htmlFor="quote-need">Nhu cầu</FieldLabel>
            <Textarea
              id="quote-need"
              rows={3}
              placeholder="Loại máy, lưu lượng bùn…"
              {...register("message")}
            />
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
            Tôi đồng ý để {siteConfig.name} liên hệ và xử lý thông tin theo{" "}
            <Link
              href="/chinh-sach-bao-mat"
              className="font-medium text-primary underline underline-offset-2"
            >
              Chính sách bảo mật
            </Link>
            .
          </FieldLabel>
        </Field>
        <FieldError errors={[errors.consent]} />

        <Button type="submit" size="lg" className="h-11 text-base" disabled={isSubmitting}>
          <SendIcon data-icon="inline-start" />
          Gửi yêu cầu
        </Button>
      </FieldGroup>
    </form>
  )
}
