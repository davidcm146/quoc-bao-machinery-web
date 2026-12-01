import type { ArticleSummary } from "@/features/articles/schema"

/**
 * Demo-only shape: the real `ArticleSummary` fields plus two things the current
 * database schema doesn't store yet, kept here (not in ./schema) so a real
 * backend integration doesn't inherit them by accident:
 * - `industry`: only meaningful for PROJECT articles, used by the "Dự án theo
 *   ngành" filter.
 * - `isHot` / `views`: back the "Tin hot" ranking on /tin-tuc.
 */
export type MockArticle = ArticleSummary & {
  industry?: string
  isHot: boolean
  views: number
}

const day = 24 * 60 * 60 * 1000
const daysAgo = (n: number) => new Date(Date.now() - n * day)

/**
 * TODO: replace with published Posts from the database, newest first.
 * Shared by the homepage teaser, /tin-tuc (list + category) and article
 * sidebars so every placeholder link on the site points at a slug that
 * actually renders.
 */
export const mockArticles: MockArticle[] = [
  {
    slug: "ra-mat-may-ep-bun-truc-vit-da-dia-the-he-moi",
    title: "Ra mắt máy ép bùn trục vít đa đĩa [MODEL] thế hệ mới",
    excerpt: "[Tóm tắt 1-2 câu về nội dung tin.]",
    category: "PRODUCT",
    createdAt: daysAgo(1),
    image: null,
    isHot: true,
    views: 540,
  },
  {
    slug: "so-sanh-may-ep-bun-truc-vit-da-dia-va-bang-tai",
    title: "So sánh máy ép bùn trục vít đa đĩa và băng tải: nên chọn loại nào?",
    excerpt: "Khác biệt về độ khô bùn, chi phí đầu tư và chế độ vận hành giữa hai dòng máy phổ biến nhất.",
    category: "PRODUCT",
    createdAt: daysAgo(2),
    image: null,
    isHot: true,
    views: 500,
  },
  {
    slug: "lap-dat-may-ep-bun-truc-vit-da-dia-cho-nha-may",
    title: "Lắp đặt máy ép bùn trục vít đa đĩa cho nhà máy [TÊN NHÀ MÁY]",
    excerpt: "[Tóm tắt 1-2 câu về nội dung tin.]",
    category: "PROJECT",
    industry: "thuc-pham-do-uong",
    createdAt: daysAgo(3),
    image: null,
    isHot: true,
    views: 460,
  },
  {
    slug: "cho-thue-thiet-bi-xu-ly-nuoc-thai-cho-cong-trinh",
    title: "Cho thuê thiết bị xử lý nước thải cho công trình [TÊN CÔNG TRÌNH]",
    excerpt: "[Tóm tắt 1-2 câu về nội dung tin.]",
    category: "PROJECT",
    industry: "khu-cong-nghiep",
    createdAt: daysAgo(4),
    image: null,
    isHot: true,
    views: 420,
  },
  {
    slug: "cach-chon-may-ep-bun-theo-luu-luong",
    title: "Cách chọn máy ép bùn theo lưu lượng bùn",
    excerpt: "Hướng dẫn tính công suất máy dựa trên lưu lượng, nồng độ bùn và thời gian vận hành.",
    category: "PRODUCT",
    createdAt: daysAgo(5),
    image: null,
    isHot: true,
    views: 390,
  },
  {
    slug: "tham-gia-trien-lam",
    title: "[TÊN CÔNG TY] tham gia triển lãm [TÊN TRIỂN LÃM]",
    excerpt: "[Tóm tắt 1-2 câu về nội dung tin.]",
    category: "EVENT",
    createdAt: daysAgo(6),
    image: null,
    isHot: true,
    views: 360,
  },
  {
    slug: "bao-tri-may-ep-bun-truc-vit-da-dia-dung-cach",
    title: "Bảo trì máy ép bùn trục vít đa đĩa đúng cách",
    excerpt: "Checklist bảo trì định kỳ giúp máy vận hành ổn định và kéo dài tuổi thọ.",
    category: "PRODUCT",
    createdAt: daysAgo(10),
    image: null,
    isHot: false,
    views: 210,
  },
  {
    slug: "khi-nao-can-thay-mang-tuyen-noi",
    title: "Khi nào cần thay màng/vật tư thiết bị tuyển nổi?",
    excerpt: "Dấu hiệu nhận biết vật tư tiêu hao đã đến hạn thay và ảnh hưởng của nó đến hiệu quả tuyển nổi.",
    category: "PRODUCT",
    createdAt: daysAgo(12),
    image: null,
    isHot: false,
    views: 180,
  },
  {
    slug: "hoa-chat-pac-polymer-dung-cho-xu-ly-bun-nuoc-thai",
    title: "Hóa chất PAC, polymer dùng cho xử lý bùn và nước thải",
    excerpt: "Vai trò của PAC và polymer trong việc keo tụ, tuyển nổi trước khi tách nước.",
    category: "PRODUCT",
    createdAt: daysAgo(14),
    image: null,
    isHot: false,
    views: 150,
  },
  {
    slug: "nhan-giai-thuong",
    title: "[TÊN CÔNG TY] nhận giải thưởng [TÊN GIẢI THƯỞNG]",
    excerpt: "[Tóm tắt 1-2 câu về nội dung tin.]",
    category: "EVENT",
    createdAt: daysAgo(16),
    image: null,
    isHot: false,
    views: 140,
  },
  {
    slug: "hoi-thao-giai-phap-xu-ly-bun-thai",
    title: "Hội thảo giải pháp xử lý bùn thải tại [ĐỊA ĐIỂM]",
    excerpt: "[Tóm tắt 1-2 câu về nội dung tin.]",
    category: "EVENT",
    createdAt: daysAgo(18),
    image: null,
    isHot: false,
    views: 120,
  },
  {
    slug: "ban-giao-may-ep-bun-bang-tai-cho-khach-hang",
    title: "Bàn giao máy ép bùn băng tải cho [TÊN KHÁCH HÀNG]",
    excerpt: "[Tóm tắt 1-2 câu về nội dung tin.]",
    category: "PROJECT",
    industry: "det-nhuom",
    createdAt: daysAgo(20),
    image: null,
    isHot: false,
    views: 110,
  },
  {
    slug: "he-thong-tuyen-noi-sieu-nong-cho-khu-cong-nghiep",
    title: "Hệ thống tuyển nổi siêu nông cho khu công nghiệp [TÊN KCN]",
    excerpt: "[Tóm tắt 1-2 câu về nội dung tin.]",
    category: "PROJECT",
    industry: "khu-cong-nghiep",
    createdAt: daysAgo(22),
    image: null,
    isHot: false,
    views: 95,
  },
]
