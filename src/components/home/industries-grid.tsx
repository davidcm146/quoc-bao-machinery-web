import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { ImagePlaceholder } from "@/components/shared/image-placeholder"
import { revealDelay } from "@/lib/reveal"
import { routes } from "@/lib/routes"

/** TODO: replace with `HomePage.industries` from Payload. */
const industries = [
  { name: "Thực phẩm, đồ uống", slug: "thuc-pham-do-uong" },
  { name: "Cao su", slug: "cao-su" },
  { name: "Nước cấp, nước thải đô thị", slug: "nuoc-cap-nuoc-thai-do-thi" },
  { name: "Chăn nuôi, giết mổ", slug: "chan-nuoi-giet-mo" },
  { name: "Dệt nhuộm", slug: "det-nhuom" },
  { name: "Giấy, in ấn", slug: "giay-in-an" },
  { name: "Hóa chất, mỹ phẩm", slug: "hoa-chat-my-pham" },
  { name: "Khu công nghiệp", slug: "khu-cong-nghiep" },
]

export function IndustriesGrid() {
  return (
    <section aria-labelledby="industries-title" className="container-page py-14 md:py-20">
      <div
        data-reveal
        className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b-2 border-primary pb-2.5"
      >
        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.1em] text-primary uppercase">
            <span aria-hidden className="h-0.75 w-7 rounded-full bg-primary" />
            Dự án
          </span>
          <h2 id="industries-title" className="text-2xl font-bold md:text-[2rem]">
            Dự án theo ngành
          </h2>
        </div>
        <Link
          href={routes.newsCategory("tin-du-an")}
          className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          Xem tất cả dự án
          <ArrowRightIcon className="size-4" aria-hidden />
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {industries.map((industry, index) => (
          <li key={industry.slug} data-reveal style={revealDelay(index, 60)}>
            <Link
              href={`${routes.newsCategory("tin-du-an")}?nganh=${industry.slug}`}
              className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-xl"
            >
              <ImagePlaceholder
                label="Ảnh ngành"
                className="absolute inset-0 size-full rounded-none [&>span]:hidden"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-brand-dark/10 to-transparent"
              />
              <span className="relative p-3 text-sm font-bold text-white">{industry.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
