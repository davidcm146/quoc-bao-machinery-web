"use client"

import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { SendIcon } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  CONTACT_TOPIC_LABEL,
  contactFormSchema,
  type ContactFormInput,
  type ContactTopic,
} from "@/features/leads/schema"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"

const topics = Object.entries(CONTACT_TOPIC_LABEL) as [ContactTopic, string][]

/**
 * Contact request form (design-spec "Liên hệ" §5, with a topic picker).
 * TODO(backend): Server Action `submitContact` — Zod-validate, Turnstile,
 * email SiteSettings.notificationEmails, store consent + UTM (tech-spec §4).
 */
export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { topic: "mua-may" },
  })

  const onSubmit = handleSubmit(async () => {
    toast.info("Biểu mẫu chưa được kết nối máy chủ", {
      description: "Giao diện demo – chức năng gửi sẽ được bổ sung ở giai đoạn backend.",
    })
    reset()
  })

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Gửi yêu cầu liên hệ">
      <FieldGroup className="gap-4">
        <Field className="hidden sm:block">
          <FieldLabel>Bạn cần hỗ trợ về</FieldLabel>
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
                        ? "border-primary bg-[#EAF6EE] text-primary"
                        : "hover:border-primary"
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
          <Field data-invalid={!!errors.name || undefined}>
            <FieldLabel htmlFor="contact-name">
              Họ tên <span className="text-destructive">*</span>
            </FieldLabel>
            <Input id="contact-name" autoComplete="name" aria-invalid={!!errors.name} {...register("name")} />
            <FieldError errors={[errors.name]} />
          </Field>
          <Field data-invalid={!!errors.phone || undefined}>
            <FieldLabel htmlFor="contact-phone">
              Số điện thoại <span className="text-destructive">*</span>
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
          <Field className="hidden sm:block" data-invalid={!!errors.email || undefined}>
            <FieldLabel htmlFor="contact-email">Email</FieldLabel>
            <Input id="contact-email" type="email" autoComplete="email" {...register("email")} />
            <FieldError errors={[errors.email]} />
          </Field>
          <Field className="hidden sm:block">
            <FieldLabel htmlFor="contact-company">Công ty</FieldLabel>
            <Input id="contact-company" autoComplete="organization" {...register("company")} />
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="contact-message">Nội dung</FieldLabel>
          <Textarea
            id="contact-message"
            rows={4}
            placeholder="Loại máy, lưu lượng bùn, địa điểm…"
            {...register("message")}
          />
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

        <Button type="submit" size="lg" className="h-13 text-base" disabled={isSubmitting}>
          <SendIcon data-icon="inline-start" />
          Gửi yêu cầu
        </Button>
      </FieldGroup>
    </form>
  )
}
