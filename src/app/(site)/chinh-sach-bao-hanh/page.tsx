import { PageHeader } from "@/components/shared/page-header"
import { siteConfig } from "@/config/site"
import { createMetadata } from "@/lib/seo"

const sections = [
  {
    title: "Phạm vi bảo hành",
    body: "[Các hạng mục được bảo hành: động cơ, bơm thủy lực, tủ điện điều khiển... — nội dung do doanh nghiệp cung cấp.]",
  },
  {
    title: "Thời gian bảo hành",
    body: `Máy mới được bảo hành ${siteConfig.warrantyMonths} tháng kể từ ngày bàn giao, hoặc theo thỏa thuận ghi trong hợp đồng.`,
  },
  {
    title: "Điều kiện bảo hành",
    body: "[Vận hành đúng hướng dẫn kỹ thuật, không tự ý sửa chữa hoặc thay thế linh kiện không chính hãng.]",
  },
  {
    title: "Quy trình yêu cầu bảo hành",
    body: "[Liên hệ hotline → kỹ thuật tiếp nhận và khảo sát từ xa/tại hiện trường → xử lý hoặc thay thế linh kiện.]",
  },
  {
    title: "Trường hợp không áp dụng bảo hành",
    body: "[Hư hỏng do thiên tai, tự ý can thiệp phần cứng/phần mềm, hoặc sử dụng sai mục đích thiết kế.]",
  },
]

export const metadata = createMetadata({
  title: `Chính sách bảo hành | ${siteConfig.name}`,
  description: `Chính sách bảo hành máy ép bùn và thiết bị do ${siteConfig.name} cung cấp.`,
  path: "/chinh-sach-bao-hanh",
})

export default function WarrantyPolicyPage() {
  return (
    <>
      <PageHeader
        breadcrumb={[
          { name: "Trang chủ", path: "/" },
          { name: "Chính sách bảo hành", path: "/chinh-sach-bao-hanh" },
        ]}
        eyebrow="Chính sách"
        title="Chính sách bảo hành"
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
