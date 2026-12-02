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
import { RENTAL_STATUS_LABEL } from "@/components/shared/rental-card"
import { siteConfig } from "@/config/site"
import { customerRequestFormSchema } from "@/features/customer-requests/schema"
import { rentalMachines } from "@/features/products/rental-mock-data"

/**
 * Validates the browser form. `customer_requests` has no columns yet for a
 * rental's start date / duration / location, so this extends the real schema
 * with them for now — the future Server Action folds them into `message`
 * until the table grows dedicated columns.
 */
const rentalFormClientSchema = customerRequestFormSchema.extend({
  startDate: z.coerce.date({ error: "Vui lòng chọn ngày bắt đầu" }),
  /** Free text, e.g. "2 tháng". */
  duration: z.string().trim().min(1, "Vui lòng nhập thời gian thuê dự kiến"),
  location: z.string().trim().min(1, "Vui lòng nhập địa điểm sử dụng"),
  consent: z.literal(true, { error: "Vui lòng đồng ý để chúng tôi liên hệ lại" }),
})
type RentalFormInput = z.input<typeof rentalFormClientSchema>

/**
 * Rental request form (design-spec "RentalForm", anchor #yeu-cau-thue).
 * TODO(backend): Server Action `submitRental` — Zod-validate, Turnstile, email
 * SiteSettings.notificationEmails, store consent + UTM (tech-spec §4).
 */
export function RentalForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RentalFormInput>({
    resolver: zodResolver(rentalFormClientSchema),
    defaultValues: { type: "RENT" },
  })

  const onSubmit = handleSubmit(async () => {
    toast.info("Biểu mẫu chưa được kết nối máy chủ", {
      description: "Giao diện demo – chức năng gửi sẽ được bổ sung ở giai đoạn backend.",
    })
    reset()
  })

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="rental-form-title">
      <FieldGroup className="grid gap-4 sm:grid-cols-2">
        <Field data-invalid={!!errors.customerName || undefined}>
          <FieldLabel htmlFor="rental-name">
            Họ tên <span className="text-destructive">*</span>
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
            Số điện thoại <span className="text-destructive">*</span>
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
          <FieldLabel htmlFor="rental-company">Công ty</FieldLabel>
          <Input id="rental-company" autoComplete="organization" {...register("companyName")} />
        </Field>

        <Field>
          <FieldLabel htmlFor="rental-product">Máy cần thuê</FieldLabel>
          <select
            id="rental-product"
            defaultValue=""
            className="h-11.5 w-full rounded-lg border border-input bg-transparent px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:h-11 md:text-sm"
            {...register("productId")}
          >
            <option value="">Chưa rõ, cần tư vấn</option>
            {rentalMachines.map((machine) => (
              <option
                key={`${machine.categorySlug}/${machine.slug}`}
                value={`${machine.categorySlug}/${machine.slug}`}
              >
                {machine.name}
                {machine.status !== "available" ? ` (${RENTAL_STATUS_LABEL[machine.status]})` : ""}
              </option>
            ))}
          </select>
        </Field>

        <Field data-invalid={!!errors.startDate || undefined}>
          <FieldLabel htmlFor="rental-start">
            Ngày bắt đầu <span className="text-destructive">*</span>
          </FieldLabel>
          <Input id="rental-start" type="date" aria-invalid={!!errors.startDate} {...register("startDate")} />
          <FieldError errors={[errors.startDate]} />
        </Field>

        <Field data-invalid={!!errors.duration || undefined}>
          <FieldLabel htmlFor="rental-duration">
            Thời gian thuê dự kiến <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            id="rental-duration"
            placeholder="Ví dụ: 2 tuần, 3 tháng"
            aria-invalid={!!errors.duration}
            {...register("duration")}
          />
          <FieldError errors={[errors.duration]} />
        </Field>

        <Field className="sm:col-span-2" data-invalid={!!errors.location || undefined}>
          <FieldLabel htmlFor="rental-location">
            Địa điểm sử dụng <span className="text-destructive">*</span>
          </FieldLabel>
          <Input
            id="rental-location"
            placeholder="Tỉnh/thành, khu công nghiệp…"
            aria-invalid={!!errors.location}
            {...register("location")}
          />
          <FieldError errors={[errors.location]} />
        </Field>

        <Field className="sm:col-span-2">
          <FieldLabel htmlFor="rental-note">Ghi chú</FieldLabel>
          <Textarea
            id="rental-note"
            rows={3}
            placeholder="Loại bùn, lưu lượng, điều kiện lắp đặt…"
            {...register("message")}
          />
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
        <FieldError className="sm:col-span-2" errors={[errors.consent]} />

        <Button
          type="submit"
          size="lg"
          className="h-12 w-fit justify-self-start text-base sm:col-span-2"
          disabled={isSubmitting}
        >
          <SendIcon data-icon="inline-start" />
          Gửi yêu cầu thuê
        </Button>
      </FieldGroup>
    </form>
  )
}
