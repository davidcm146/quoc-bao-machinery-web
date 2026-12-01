import { PageHeader } from "@/components/shared/page-header"
import { siteConfig } from "@/config/site"
import { createMetadata } from "@/lib/seo"

const sections = [
  {
    title: "Mục đích thu thập thông tin",
    body: "Thông tin (họ tên, số điện thoại, công ty) được thu thập khi bạn gửi yêu cầu báo giá hoặc thuê máy, nhằm mục đích liên hệ tư vấn và báo giá.",
  },
  {
    title: "Phạm vi sử dụng thông tin",
    body: `Thông tin chỉ được ${siteConfig.name} sử dụng nội bộ để liên hệ, tư vấn và chăm sóc khách hàng, không chia sẻ cho bên thứ ba vì mục đích thương mại.`,
  },
  {
    title: "Thời gian lưu trữ",
    body: "[Thời gian lưu trữ thông tin khách hàng — nội dung do doanh nghiệp cung cấp.]",
  },
  {
    title: "Quyền của khách hàng",
    body: "Khách hàng có quyền yêu cầu chỉnh sửa, cập nhật hoặc xóa thông tin cá nhân đã cung cấp bằng cách liên hệ qua hotline hoặc email.",
  },
  {
    title: "Cam kết bảo mật",
    body: "Việc thu thập và xử lý thông tin tuân thủ Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15. Thông tin chỉ được xử lý khi khách hàng đã đồng ý qua checkbox trên biểu mẫu.",
  },
]

export const metadata = createMetadata({
  title: `Chính sách bảo mật | ${siteConfig.name}`,
  description: `Chính sách bảo mật và xử lý thông tin khách hàng của ${siteConfig.name}.`,
  path: "/chinh-sach-bao-mat",
})

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: "Trang chủ", path: "/" },
          { name: "Chính sách bảo mật", path: "/chinh-sach-bao-mat" },
        ]}
        eyebrow="Chính sách"
        title="Chính sách bảo mật"
      />

      <div className="container-page flex flex-col gap-5 py-16">
        <div className="flex flex-col gap-6 text-base leading-relaxed text-foreground/80">
          {sections.map((section) => (
            <section key={section.title} className="flex flex-col gap-2">
              <h2 className="text-xl font-bold text-foreground">{section.title}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
