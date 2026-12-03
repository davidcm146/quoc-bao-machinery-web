# Sửa lỗi UI – so với design "Phương án C"

Project: `/Users/minhgaa/Documents/quoc-bao-machinery-web` (Next.js 16, Tailwind 4, shadcn).
Đọc `AGENTS.md` trước khi sửa. Dev server: http://localhost:3000.

**Design gốc** (HTML mockup; file desktop không có tiền tố, file mobile 390px bắt đầu bằng `M`; dữ liệu của `<sc-for>` nằm trong `renderVals()` cuối mỗi file):
`/private/tmp/claude-501/-Users-minhgaa/808c9700-11ae-41c1-815d-f7d1edc7c8d8/scratchpad/design/project/*.dc.html`

**Ảnh so sánh** (trái = design, phải = app):
`/private/tmp/claude-501/-Users-minhgaa/808c9700-11ae-41c1-815d-f7d1edc7c8d8/scratchpad/shots/cmp/`

| Route app | Design desktop | Design mobile |
|---|---|---|
| `/` | TrangChuC | MTrangChuC |
| `/san-pham` | TatCaSanPhamC | MTatCaSanPhamC |
| `/san-pham/may-ep-bun-khung-ban` | DanhMucC | MDanhMucC |
| `/san-pham/may-ep-bun-khung-ban/model-1` | SanPhamC | MSanPhamC |
| `/cho-thue-may-ep-bun` | ChoThueC | MChoThueC |
| `/tin-tuc` | TinTucC | MTinTucC |
| `/tin-tuc/so-sanh-may-ep-bun-khung-ban-va-bang-tai` | BaiVietC | MBaiVietC |
| `/lien-he` | LienHeC | MLienHeC |
| `/gioi-thieu` | GioiThieuC | MGioiThieuC |
| Menu mobile | — | MMenuC |

**Không sửa:** ảnh mock `/mock/test-machine.jpg` trong `ImagePlaceholder` (đang cố ý dùng để test), các chữ `[PLACEHOLDER]`.

Số dòng ghi "~" là gần đúng, có thể lệch vài dòng.

---

## P0 – Nội dung bị ẩn / vỡ layout

### 1. Hero trang chủ không hiện chữ (desktop + mobile)
- File: `src/components/home/hero.tsx`
- Nguyên nhân: mỗi slide render `<ImagePlaceholder className="size-full …">` trong luồng layout. Ảnh chiếm 100% chiều cao nên khối chữ bị đẩy xuống dưới, và `overflow-hidden` của section cắt mất nó. Đo được: H1 ở y≈847, section kết thúc ở y≈689.
- Sửa: cho placeholder `absolute inset-0` (giữ scale/transition). Khối chữ phải nằm trên ảnh và overlay gradient (`relative` hoặc `z-10`).

### 2. Khối kéo lên bằng margin âm bị hero/ảnh đè lên
- `src/app/(site)/san-pham/page.tsx` ~64: `ul` dải danh mục (`-mt-24`)
- `src/app/(site)/gioi-thieu/page.tsx` ~97: `dl` dải số liệu (`-mt-24`)
- `src/app/(site)/lien-he/page.tsx` ~90: dải kênh liên hệ. Ảnh bản đồ che mất nhãn Hotline / Zalo / Email / Tải về.
- Nguyên nhân: `PageHeader` và khung bản đồ là `relative`, còn khối kéo lên không có position/z-index.
- Sửa: thêm `relative z-10` cho các khối đó. Đối chiếu design: ở GioiThieuC, dải số liệu nằm **dưới** hero 48px chứ không chồng lên.

### 3. Trang bài viết tràn ngang trên mobile
- File: `src/app/(site)/tin-tuc/[slug]/page.tsx` ~67 (grid), ~112 (bảng `min-w-[480px]`)
- Hiện tượng: scrollWidth 498px ở viewport 390px, cả trang trượt ngang.
- Sửa: grid thêm `grid-cols-1` (hoặc `minmax(0,1fr)`), cột article thêm `min-w-0`, để bảng cuộn bên trong wrapper `overflow-x-auto`. Thêm dòng gợi ý "← Vuốt ngang để xem đủ bảng →" như MBaiVietC.

### 4. Tab "Giới thiệu" ở trang chủ mobile chồng lên nội dung
- File: `src/components/home/about-section.tsx` ~76
- Nguyên nhân: `TabsList` có `group-data-horizontal/tabs:h-8` (trong `src/components/ui/tabs.tsx`), lớp này thắng `h-auto`. Tab "Nhà xưởng" rớt dòng và đè lên danh sách.
- Sửa: thêm `group-data-horizontal/tabs:h-auto` vào className của TabsList. Kiểm tra trigger cũng không bị `h-[calc(100%-1px)]` làm méo. Design mobile cho các tab dạng pill cuộn ngang.

### 5. Tab Mô tả / Thông số / Hỏi đáp ở trang sản phẩm mobile bị rớt dòng
- File: `src/app/(site)/san-pham/[category]/[slug]/page.tsx` ~326–339
- Sửa: 3 tab bằng nhau trên một hàng (`flex-1`, bỏ `flex-wrap`, giảm padding). Trên mobile đổi nhãn thành "Thông số". Nền trắng, gạch chân xanh, sticky dưới header như MSanPhamC.

### 6. Bảng thông số bị cắt cột giá trị trên mobile
- File: `src/components/shared/spec-table.tsx` ~19 (`min-w-[480px]`)
- Ảnh hưởng: trang sản phẩm và mục "Điều kiện thuê" ở `/cho-thue-may-ep-bun`.
- Sửa: bỏ `min-w` cho bảng 2 cột (design mobile để bảng vừa màn hình). Riêng "Điều kiện thuê" trên mobile, design xếp nhãn trên giá trị (`<dl>`).

### 7. Trang danh mục mobile thiếu UI riêng
- File: `src/app/(site)/san-pham/[category]/page.tsx` (~97 `order-last`, ~86–93, ~123–126)
- Thiếu, theo MDanhMucC:
  - Hàng chip danh mục vuốt ngang ngay dưới hero (chip đang chọn màu xanh đặc).
  - Hai nút "⚲ Bộ lọc (n)" và "⇅ Mới nhất" (mở dạng sheet), thay cho việc dồn cả sidebar desktop xuống cuối trang.
  - Banner tối "Cần thuê máy thay vì mua? / Xem máy cho thuê →" sau phân trang.
- Ẩn nút "Tư vấn chọn máy" ở hero trên mobile. Trên mobile, ẩn sidebar (danh mục, bộ lọc, thẻ tư vấn).

---

## P1 – Lệch design dùng chung nhiều trang

### 8. H1 của PageHeader đang chữ mảnh
- File: `src/components/shared/page-header.tsx` ~88: thêm `font-bold` (đo được weight 400, design 800). Preflight reset font-weight, `globals.css` ~131 không set lại.
- Cùng file ~83: eyebrow thiếu `uppercase` (design: "SẢN PHẨM", "DỊCH VỤ", "LIÊN HỆ"…).

### 9. Mobile: các danh sách phải vuốt ngang thay vì xếp dọc
Design dùng hàng cuộn ngang (`display:flex; overflow-x:auto; gap:10px; padding:0 16px`, ẩn scrollbar) cho:
- Trang chủ: danh mục, sản phẩm nổi bật, tin tức. Trang chủ mobile đang cao 10.300px, design khoảng 5.150px.
- `/san-pham`: dải danh mục (pill 1 hàng, đang là lưới 2 cột cao ~620px). Mỗi nhóm sản phẩm là carousel, link "Tất cả →" nằm cạnh tiêu đề (~64, ~85, ~108).
- Sản phẩm liên quan ở trang sản phẩm (~370).
- `/gioi-thieu`: lãnh đạo, chứng nhận, logo khách hàng.
- Tin tức: nhóm chuyên mục dùng dòng gọn (ảnh 112×80 bên trái + tag + tiêu đề) thay cho `ArticleCard` lớn (`tin-tuc/page.tsx` ~135–139).
- Cho thuê: chip lọc (Tất cả / Sẵn sàng / Khung bản…) và thẻ máy nằm ngang (ảnh 112px bên trái). Bỏ sidebar lọc và box "Cần máy gấp?" ở cuối trang (~170, ~210).

### 10. Header/footer mobile
- Thiếu dải trên cùng "Khảo sát miễn phí · Bảo hành [xx] tháng" (nền `#0F3D23`, chữ 12px, căn giữa). Top bar desktop hiện bị ẩn hẳn trên mobile: `src/components/layout/top-bar.tsx`.
- Footer mobile phải là bản gọn: tên công ty, địa chỉ/MST/hotline/email, một hàng link nối tiếp, ©. Không chia 4 cột, không có bản đồ (`src/components/layout/site-footer.tsx`).

### 11. Ô nhập quá thấp
- Input/select của shadcn đang cao 32px (`h-8`). Design: 44px desktop, 46px mobile. Ảnh hưởng: `src/components/rental/rental-form.tsx` (~71), `contact-form`, `quote-form`. Nên chỉnh ở form, hoặc thêm size cho `Input`.

---

## P2 – Lệch design theo trang

### Trang chủ (`src/components/home/*`)
- `stats-band.tsx`: căn trái, vạch vàng 3px bên trái mỗi số liệu (design), không căn giữa. Nhãn "Dự án đã thực hiện" (app đang ghi "Dự án đã bàn giao").
- `featured-products.tsx`: ô danh mục thêm dòng "[xx] sản phẩm". Footer thẻ sản phẩm có nút xanh "Báo giá" và nút mũi tên.
- `rental-promo.tsx`: thẻ bo góc nằm trong container (nửa trái chữ, nửa phải ảnh), không tràn full-width. Nút "Gửi yêu cầu thuê".
- `industries-grid.tsx`: link "Xem tất cả dự án →" (app: "Xem tin dự án").
- `partners-marquee.tsx`: logo trong ô chữ nhật bằng nhau, marquee 1 hàng. App có hàng thứ hai kích thước khác. Thêm hàng chip chứng nhận ([Chứng nhận 1], [Giải thưởng]).
- `process-steps.tsx`: tiêu đề "Từ khảo sát đến vận hành", căn trái, vòng tròn viền to. Mobile: timeline dọc có rail bên trái.
- `quote-form.tsx`: tiêu đề "Yêu cầu báo giá nhanh" trong thẻ. Họ tên và SĐT trên cùng một hàng (desktop). Hotline dạng icon tròn vàng, số lớn.

### `/san-pham`
- Dải danh mục desktop: 7 thẻ nổi riêng, không phải một panel trắng.
- Thẻ sản phẩm (`src/components/shared/product-card.tsx` ~27–36, data `san-pham/page.tsx` ~39): 2 dòng thông số nhãn/giá trị (vd "Diện tích lọc [xx] m²", "Động cơ [xx] kW"), footer "Liên hệ" bên trái, nút nhỏ "Báo giá" bên phải.
- Nút "Nhờ kỹ sư tư vấn" đặt **sau** bảng so sánh (~166).

### `/san-pham/[category]`
- Desktop: bỏ form "Yêu cầu báo giá nhanh" (chỉ mobile mới có, ~156–163). Bỏ thẻ "Cần tư vấn chọn máy?" trong sidebar (`category-sidebar.tsx` ~82).
- Dòng thông số thẻ: "Diện tích lọc: [xx] m²" (~43), không phải "Thông số chính: [xx]".

### `/san-pham/[category]/[slug]`
- Desktop: 3 nút xếp như design. "Nhận báo giá" và "Chat Zalo" chung một hàng, "Hỏi thuê máy này" (viền xanh) full-width bên dưới (~275).
- Mock `isRentable = … && n % 2 === 0` (~159) khiến model-1 không có nhãn "CÓ CHO THUÊ" và nút thuê. Nên cho model-1 rentable để demo.
- Thông số chính dạng bullet list (desktop, ~261). Tiêu đề Mô tả / Thông số / Hỏi đáp / Liên quan thêm vạch xanh 4px bên trái (~345, 351, 356, 362).
- Mobile:
  - Gallery: ảnh chính full-width + hàng 4 thumbnail bên dưới (`src/components/product/product-gallery.tsx` ~20–21).
  - Hàng badge "[Còn hàng]" / "CÓ CHO THUÊ" trên H1.
  - Thông số chính dạng lưới 2×2.
  - Checklist cam kết 2×2 gọn thay cho thẻ hotline lớn (~248–268, ~302–323).

### `/cho-thue-may-ep-bun`
- Dùng `SectionHeading` (eyebrow QUY TRÌNH / MÁY SẴN SÀNG / ĐIỀU KIỆN / YÊU CẦU THUÊ, H2 32px) thay cho H2 tự viết 24px (~151, 203, 221).
- Khối form: eyebrow và H2 "Gửi yêu cầu thuê máy" nằm **trên** thẻ. Phụ đề "Kiểm tra máy sẵn sàng và báo giá thuê trong ngày." (~228–234).
- `rental-form.tsx`:
  - Form chia 2 cột theo cặp: Họ tên | SĐT, Công ty | Máy, Ngày | Thời gian (~39, ~89).
  - Nút gửi rộng theo chữ, không full-width (~153).
  - "Ngày bắt đầu" là trường bắt buộc (schema ~33) nên cần thêm dấu `*`.
  - Câu đồng ý dùng `siteConfig.name` thay cho "công ty". Bỏ khoảng hở giữa link và dấu "." (~137–149).
- Nút hotline ở hero thiếu icon điện thoại (~143). H2 FAQ thiếu vạch xanh (~238). Mobile hero chỉ còn 1 CTA vàng full-width.

### `/tin-tuc`
- "Tin hot": thêm thumbnail 96×68 giữa số thứ tự và tiêu đề, gạch vàng dưới tiêu đề (`tin-tuc/page.tsx` ~90–111).
- Tiêu đề bài nổi bật 24px (~56 đang `text-lg`). Tiêu đề thẻ 18px (`src/components/shared/article-card.tsx` ~19).
- "Tin mới nhất" có gạch xanh dưới tiêu đề (~45). H2 các nhóm chuyên mục có vạch xanh trái (~124). Hai bài nhỏ trong "Tin mới nhất" thiếu ngày đăng.

### `/tin-tuc/[slug]`
- Đoạn mở đầu dùng chữ đậm màu tối, không phải xanh semibold. Tác giả hiển thị "[Tên tác giả]".
- Mobile:
  - "Mục lục" dùng `<details open>` đóng/mở được.
  - "Tin xem nhiều" dạng list có tiêu đề vạch xanh, không phải box header tối (~181–191).

### `/lien-he`
- Kênh liên hệ: icon tròn 48px (hotline vàng, Zalo badge chữ "Zalo" xanh dương), giá trị hotline xanh 18px (~99). Mobile: thẻ 2×2 có màu.
- Bản đồ: section tràn hết chiều ngang (~540px), ghim có nhãn di chuyển theo tab văn phòng (~76–88).
- `src/components/contact/office-card.tsx`:
  - Hiện SĐT riêng của văn phòng ("[SĐT TRỤ SỞ]"), không phải "[HOTLINE] · Hotline [HOTLINE]" (~57).
  - Thêm tên văn phòng làm tiêu đề phụ.
  - Tab văn phòng `whitespace-nowrap` (mobile đang rớt dòng "Trụ sở / chính", ~42).
- Khối form: eyebrow và heading phía trên cả 2 cột, viền thẻ 1px `#D3E6D9` (không phải 2px xanh) (~113–125). Aside phòng ban dùng `self-start` (~129–161).
- `contact-form.tsx`:
  - Pill chủ đề đang chọn: nền `#EAF6EE`, chữ và viền xanh, không tô đặc (~65).
  - Câu đồng ý dùng tên công ty (~137).
- `src/features/leads/schema.ts` ~64: `z.email()` cần message tiếng Việt (đang hiện "Invalid email address").
- FAQ: nền `#F4FAF6`, tiêu đề bên trái, một cột câu hỏi bên phải, có dấu +/⌄ cho biết bấm mở được (~166–189).
- Mobile rút gọn theo MLienHeC:
  - Form "Gửi yêu cầu" chỉ có tên, SĐT, nội dung.
  - Phòng ban không có mô tả.

### `/gioi-thieu` (`src/app/(site)/gioi-thieu/page.tsx`)
- Hero: nút vàng "Tải hồ sơ năng lực" đi trước, rồi nút viền "Xem video" (app đang đảo kiểu, ~75–91). Mobile: "Hồ sơ năng lực" / "Video".
- Số liệu: căn trái, có vạch chia cột.
- Story: eyebrow "CÂU CHUYỆN CỦA CHÚNG TÔI", badge năm hình chữ nhật bo góc ở góc trên phải (~113–121).
- Nền `#F4FAF6` full-width cho mục "Định hướng" (~143) và mục "Đối tác" (~265).
- Mốc phát triển: đường nối màu xanh, năm 22px (~182–188). Mobile: timeline dọc có rail trái.
- Nhà xưởng (~196–225):
  - Section tối full-bleed.
  - Gallery 1 ảnh lớn 2×2 + 5 ô ("Kho linh kiện", "Chạy thử máy"…, bỏ "Khu kiểm tra").
  - Bullet là chấm tròn vàng, chữ đậm.
  - Mobile: ảnh trước checklist, bố cục 1 lớn + 2 nhỏ.
- Trích dẫn giám đốc có dấu ngoặc kép lớn màu vàng. Mobile: avatar nhỏ cạnh trích dẫn.
- Chức danh lãnh đạo màu xanh, weight 600.
- Đối tác: bỏ `[&>span]:hidden` để hiện chú thích chứng nhận (~278). Logo khách hàng ô 170×84, marquee có fade 2 mép (~285).
- CTA: tiêu đề bên trái, nút bên phải, nút tải có icon (~291). Mobile: 1 nút "Liên hệ tư vấn" full-width.
- Mobile hơi tràn ngang (scrollWidth 395px / 390px): tìm phần tử rộng quá và sửa. `/lien-he` cũng bị tương tự.

---

## P3 – Khác
- Next.js cảnh báo "`params` accessed outside of `<Suspense>`" ở `/san-pham/[category]`, `/san-pham/[category]/[slug]` và `/tin-tuc/[slug]`. Xem docs trong `node_modules/next/dist/docs/` để xử lý đúng cách cho Next 16.
- Có 1 lần thấy lỗi hydration mismatch ở trang chủ mobile (không tái hiện được). Nghi do slider hero, kiểm tra lại sau khi sửa mục 1.

---

## Cách kiểm tra sau khi sửa
1. `pnpm typecheck && pnpm lint`
2. Mở từng route ở 1440px và 390px, so với artboard tương ứng.
3. Không có trang nào tràn ngang: `document.documentElement.scrollWidth === innerWidth` ở 390px.
4. Hero trang chủ thấy rõ H1 và 2 nút. Các slide chuyển 5 giây.
5. Các khối kéo lên (`/san-pham`, `/gioi-thieu`, `/lien-he`) hiện đủ mép trên và nhãn.
