import { MailIcon, MessageCircleIcon, PhoneIcon } from "lucide-react"

import { siteConfig } from "@/config/site"

export function TopBar() {
  const { contact } = siteConfig
  return (
    <>
      <div className="bg-brand-dark py-1.5 text-center text-xs text-on-dark-muted md:hidden">
        Khảo sát miễn phí · Bảo hành {siteConfig.warrantyMonths} tháng
      </div>
      <div className="hidden bg-brand-dark text-xs text-on-dark-muted md:block">
        <div className="container-page flex h-9 items-center justify-between gap-6 py-1.5">
          <p>Giờ làm việc: {contact.workingHours} · Khảo sát miễn phí toàn quốc</p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${contact.email}`} className="flex items-center gap-1.5 hover:text-white">
              <MailIcon className="size-3.5" aria-hidden />
              {contact.email}
            </a>
            <a
              href={contact.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white"
            >
              <MessageCircleIcon className="size-3.5" aria-hidden />
              Zalo: {contact.zalo}
            </a>
            <a
              href={contact.hotlineHref}
              data-event="click_call"
              data-event-location="topbar"
              className="flex items-center gap-1.5 rounded-full bg-gold py-0.5 pr-3 pl-0.5 text-sm font-extrabold text-gold-foreground"
            >
              <span className="relative flex size-5 shrink-0 items-center justify-center rounded-full bg-gold-foreground">
                <span className="absolute inset-0 animate-ping rounded-full bg-gold-foreground/50 motion-reduce:hidden" />
                <PhoneIcon className="relative size-3 text-gold" aria-hidden />
              </span>
              Hotline: {contact.hotline}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
