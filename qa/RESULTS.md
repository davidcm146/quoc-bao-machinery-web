# Kết quả test – Admin & luồng dữ liệu (nhánh feature/UI, 2026-12-03)

Testcase: `qa/TESTCASES.md`. Chạy bằng Playwright trên `pnpm dev` (localhost:3000) + Postgres local.
Tài khoản test: user `qa_tester` (tạo bằng `scripts/create-admin-user.ts`). Mật khẩu `admin` được cung cấp không khớp hash trong DB local.

**Tổng: 47 case – 33 PASS · 12 FAIL · 1 PARTIAL · 1 gộp (B13 → B7)**

## Bảng kết quả

### A. Đăng nhập
| ID | KQ | Ghi chú |
|---|---|---|
| A1 | PASS | `/admin` chưa đăng nhập → `/admin/login` |
| A2 | FAIL | Bấm Đăng nhập khi để trống: không hiện lỗi nào (form không render `errors`) |
| A3 | PASS | Sai mật khẩu → "Sai tên đăng nhập hoặc mật khẩu", không có cookie |
| A4 | PASS | User không tồn tại → cùng thông báo |
| A5 | PASS | Cookie `admin_session` httpOnly, Lax, 7 ngày |
| A6 | PASS | Bỏ "Ghi nhớ" → cookie phiên |
| A7 | PASS | Đã đăng nhập mở `/admin/login` → về `/admin` |
| A8 | PASS | Sửa cookie → bị từ chối |
| A9 | PASS | Đăng xuất xóa cookie. **Nhưng** token cũ copy trước đó vẫn dùng được tới hết hạn (cookie stateless) |
| A10 | FAIL | Sai mật khẩu 15 lần liên tiếp, lần 16 đúng vẫn vào được: không có giới hạn / khóa tạm |

### B. Gửi thông tin → nhận thông tin
| ID | KQ | Ghi chú |
|---|---|---|
| B1 | PASS | Lỗi tiếng Việt ở họ tên, SĐT, đồng ý |
| B2 | PASS | "Số điện thoại không hợp lệ" |
| B3 | PASS | Form báo giá trang chủ gửi thành công, lưu BUY/NEW |
| B4 | PASS | Email sai → "Email không hợp lệ" |
| B5 | PASS | Yêu cầu hiện trong Admin › Yêu cầu khách hàng, đúng thông tin |
| B6 | **FAIL** | **Form Liên hệ không gửi được nếu bỏ trống email** (email là tùy chọn). Trên mobile ô email bị ẩn → **không ai gửi được form Liên hệ từ điện thoại**. Có nhập email thì gửi được, chủ đề "Thuê máy" lưu RENT đúng |
| B7 | **FAIL** | **Form Thuê máy không gửi được khi chọn "Chưa rõ, cần tư vấn"** (mặc định) – không toast, không lỗi. Chọn 1 máy cụ thể thì gửi được, Admin hiện đúng máy, ngày, thời gian, địa điểm |
| B8 | PASS | Báo giá từ trang sản phẩm gắn đúng sản phẩm |
| B9 | PASS | Badge "Yêu cầu khách hàng" ở sidebar đúng số yêu cầu Mới |
| B10 | PASS | Đổi trạng thái → lưu thời gian xử lý, badge giảm |
| B11 | PASS | Lọc loại, trạng thái, tìm theo SĐT đúng |
| B12 | FAIL | Ghi chú dài (~990 ký tự) ở form thuê: chỉ toast chung "Dữ liệu không hợp lệ" (nội dung ghép thêm ngày/địa điểm vượt 1000 ký tự) |
| B13 | – | Gộp vào B7 (productId rỗng) |
| B14 | FAIL | 10 lần gửi liên tiếp cùng SĐT đều được lưu: không chống spam |

### C. Đăng sản phẩm
| ID | KQ | Ghi chú |
|---|---|---|
| C1 | PASS | Lỗi dưới tên, slug |
| C2 | PASS | Slug sai định dạng bị từ chối |
| C3 | PASS | Tên EN thiếu slug EN (và ngược lại) bị từ chối |
| C4 | **FAIL** | Tạo được SP, nhưng **upload ảnh luôn lỗi** và **không thêm được dòng thông số kỹ thuật** |
| C5 | PASS | SP hiện ngay ở danh mục, chi tiết, tìm kiếm |
| C6 | PASS | Trùng slug → lỗi tại trường |
| C7 | PASS | Cho thuê + Sẵn sàng → hiện ở trang cho thuê và form thuê |
| C8 | PASS | Bảo trì → ẩn khỏi trang cho thuê |
| C9 | PASS | Sửa → web cập nhật ngay |
| C10 | PASS | Ẩn → chi tiết 404, mất khỏi danh mục, tìm kiếm, sitemap |
| C11 | PASS | Bản EN có trang `/en/san-pham/…` |
| C12 | FAIL | Không có nút xóa sản phẩm trong Admin |

### D. Đăng tin tức
| ID | KQ | Ghi chú |
|---|---|---|
| D1 | FAIL | Nội dung gõ rồi xóa (`<p></p>`) vẫn qua validate → bài trống được đăng |
| D2 | PASS* | Tạo bài với H2, list, bảng, link OK. *Upload ảnh bìa lỗi (cùng lỗi C4) |
| D3 | PASS | Hiện ở `/tin-tuc`, chuyên mục, chi tiết; định dạng đúng |
| D4 | FAIL (nhẹ) | Trùng slug chỉ có toast, không hiện lỗi tại ô slug |
| D5 | PASS | Sửa bài → web cập nhật ngay |
| D6 | PARTIAL | Nhúng SP được, nhưng picker liệt kê cả SP đã ẩn → link 404 |
| D7 | **FAIL** | **Stored XSS**: dán `<iframe src="javascript:…">` vào editor → chạy script trên trang public và trong Admin |
| D8 | FAIL | Không có nút xóa bài viết |

### E. Khác
| ID | KQ | Ghi chú |
|---|---|---|
| E1 | PASS* | Số liệu dashboard khớp DB. *"Hôm nay có 15 yêu cầu mới" đếm cả yêu cầu đã xử lý trong khi ô bên cạnh ghi "Yêu cầu chưa xử lý 14" – dễ hiểu nhầm |
| E2 | PASS | Tìm kiếm admin ra SP, bài, khách hàng |
| E3 | PASS | Trang admin chưa đăng nhập → chuyển login; action cần đăng nhập |

---

## Danh sách lỗi cần sửa (theo mức ưu tiên)

### P0 – Nghiêm trọng
1. **Form Liên hệ không gửi được khi bỏ trống email; trên mobile không gửi được bao giờ.**
   - `src/components/contact/contact-form.tsx:137` đăng ký `email` → giá trị `""`; `customerRequestFormSchema.email = z.email().optional()` (`src/features/customer-requests/schema.ts:~54`) từ chối chuỗi rỗng. Ô email có `hidden sm:block` (~135) nên trên mobile lỗi bị ẩn luôn.
   - Sửa: trong schema dùng `z.union([z.literal(""), z.email(...)]).optional()` rồi chuyển `""` thành undefined (hoặc `register("email", { setValueAs: v => v || undefined })`). Không ẩn field có validate trên mobile.
2. **Form Thuê máy không gửi được với lựa chọn mặc định "Chưa rõ, cần tư vấn".**
   - `src/components/rental/rental-form.tsx:113-116`: option value `""` → `productId: ""` không khớp `idSchema` (`/^\d{1,19}$/`). Không có FieldError cho productId nên người dùng không thấy gì.
   - Sửa: `register("productId", { setValueAs: v => v || undefined })` hoặc schema chấp nhận `""`. Thêm `onInvalid` toast cho mọi form công khai.
3. **Stored XSS trong nội dung bài viết.**
   - `src/components/admin/rich-text-nodes.ts:31-37` lấy `src` của iframe dán vào mà không kiểm tra; `renderHTML` (~45-50) xuất nguyên; `src/app/[locale]/(site)/tin-tuc/[slug]/page.tsx:90` render bằng `dangerouslySetInnerHTML` không sanitize. Server action nhận HTML tùy ý.
   - Sửa: chỉ cho phép iframe YouTube (`https://www.youtube.com/embed/…`) ở cả parse và render; sanitize HTML **phía server** trước khi lưu và/hoặc trước khi render (vd. `sanitize-html` với allowlist thẻ/thuộc tính, chỉ `http(s):`/`mailto:` cho href/src).
   - Lỗi kèm theo: `rich-text-editor.tsx:93` chèn link bằng chuỗi `` `<a href="${url}">` `` không escape → nên dùng `editor.chain().setLink({ href })` và kiểm tra protocol.
4. **Upload ảnh/video luôn lỗi** ("Tải lên thất bại, vui lòng thử lại").
   - Trình duyệt PUT lên presigned URL R2 bị chặn CORS (origin `localhost:3000`). Cấu hình bucket, không phải code: thêm CORS rule cho bucket R2 (AllowedOrigins: `http://localhost:3000` + domain thật; AllowedMethods: `PUT`; AllowedHeaders: `content-type`). Nên hiện lỗi cụ thể hơn ở `src/lib/storage/upload.ts:~56`.
5. **Không thêm được thông số kỹ thuật sản phẩm.**
   - "+ Thêm thông số" thêm dòng `{label:""}` nhưng `serializeSpecRows` (`src/lib/specs.ts:24-28`) bỏ dòng không có label, Controller (~`product-edit-form.tsx:256-262`) parse lại thành `[]` → dòng biến mất ngay.
   - Sửa: giữ state dòng trong editor (local state), chỉ serialize khi submit.
6. **Không xóa được sản phẩm / bài viết từ Admin.** `deleteProductAction` (`src/features/products/actions.ts:52`) và `deleteArticleAction` (`src/features/articles/actions.ts:52`) không được dùng ở component nào. Thêm nút Xóa (có xác nhận) ở trang sửa và/hoặc danh sách.
7. **URL không tồn tại trả 500 thay vì 404** (`/khong-ton-tai`, `/en/khong-ton-tai`). Log: "runtime data during prerendering" ở `<SiteFooter />` trong `src/app/not-found.tsx:40`. Bọc phần đọc cookie/header trong `<Suspense>` hoặc dùng footer không đọc dữ liệu request ở not-found.

### P1 – Quan trọng
8. **Lưu sản phẩm thất bại im lặng**: FAQ thiếu câu trả lời, ảnh thiếu alt, lỗi ở tab đang không mở → bấm Lưu không có gì xảy ra. `product-edit-form.tsx` không hiển thị `errors.faqsVi/faqsEn/images/videos`; tab render có điều kiện. Thêm `handleSubmit(onSubmit, onInvalid)` với toast + đánh dấu tab có lỗi. Tương tự `post-edit-form.tsx` (`errors.images`).
9. **Nội dung bài viết rỗng vẫn đăng được**: `src/features/articles/schema.ts:69` `min(1)` – TipTap rỗng là `<p></p>`. Kiểm tra text sau khi bỏ thẻ.
10. **Không chống dò mật khẩu** (`src/features/auth/actions.ts`): thêm giới hạn số lần sai theo IP/username (vd. 5 lần/15 phút).
11. **Không chống spam form công khai** (`submitCustomerRequestAction`): thêm Turnstile (đã có TODO) và/hoặc rate-limit theo IP/SĐT.
12. **Form đăng nhập không hiện lỗi validate** (`src/components/admin/login-form.tsx`): lấy `errors` từ `formState` và render dưới ô.
13. **Product picker trong editor bài viết liệt kê SP đã ẩn** (`src/features/products/actions.ts:87` gọi `listProducts` không lọc `published`) → link 404. Link nhúng cũng thiếu tiền tố locale (`rich-text-nodes.ts:98`).
14. **Ghi chú dài ở form thuê/liên hệ** bị từ chối với thông báo chung: nội dung ghép (`rental-form.tsx:53-66`, `contact-form.tsx:61-67`) có thể vượt `message.max(1000)`. Giới hạn ô ghi chú (maxLength) ở client ≈ 800 hoặc tăng max server, và hiển thị lỗi cụ thể.

### P2 – Nhỏ
15. Trùng slug bài viết chỉ có toast, không gắn lỗi vào ô slug (`src/features/articles/mutations.ts:37,74` – trả `fieldErrors.slugVi`).
16. Đăng xuất không thu hồi token (cookie stateless): token bị lộ vẫn dùng được tới 7 ngày. Cân nhắc lưu `sessionVersion` trên user và tăng khi đăng xuất/đổi mật khẩu.
17. Lỗi dev "unstable value `new Date()` / `Date.now()` while prerendering" trên `/admin/login` (`src/app/admin/login/page.tsx:62`), và mọi trang admin (`src/lib/auth/session-cookie.ts:36`). Đánh dấu dynamic (`await connection()`) trước khi đọc thời gian.
18. Breadcrumb trang tạo mới ghi "Sửa sản phẩm" / "Sửa tin" (`src/components/admin/admin-header.tsx:16`).
19. Không có trạng thái nháp cho bài viết (lưu là đăng ngay); không có nút "Xem trên website" (`previewHref` không được truyền); slug không tự sinh từ tiêu đề.
20. Dashboard: "Hôm nay có N yêu cầu mới" đếm cả yêu cầu đã xử lý, mâu thuẫn với ô "Yêu cầu chưa xử lý".
21. Ngày bắt đầu thuê cho phép chọn ngày trong quá khứ.
22. Chi tiết yêu cầu trong Admin không giữ xuống dòng của nội dung (thêm `whitespace-pre-line`). Ngày giờ format bằng `toLocaleString` trong client component → có thể lệch giờ/hydration mismatch khi server chạy UTC.
23. URL chuyên mục tin dùng mã viết hoa (`/tin-tuc/chuyen-muc/EVENT`), không phải slug tiếng Việt.
24. **Bảo mật dev**: log `next dev` in nguyên tham số Server Action, gồm mật khẩu đăng nhập. Đừng chia sẻ log dev; đổi mật khẩu nếu đã lộ.
25. Docker Postgres đang publish cổng `0.0.0.0:5432` dù `docker-compose.yml` ghi `127.0.0.1:5432` → container được tạo từ cấu hình cũ; chạy lại `pnpm db:down && pnpm db:up`.

---

## Dữ liệu test còn trong DB local
- User: `qa_tester` (id 2).
- Yêu cầu khách hàng: id 2–16 (tên bắt đầu `[QA]`).
- Sản phẩm: id 11 (đã ẩn), 12, 13 (tên `[QA] …`).
- Bài viết: id 7, 8, 10, 11 (`[QA] …`) và **id 9 chứa payload XSS vô hại** (`/tin-tuc/qa-xss-d7-970362`, chỉ đặt `window.__qa_xss`) – nên xóa sau khi sửa lỗi #3.

Script & ảnh chụp: `/private/tmp/claude-501/-Users-minhgaa/808c9700-11ae-41c1-815d-f7d1edc7c8d8/scratchpad/` (`tool/`, `qa-me/`, `qa-products/`, `qa-articles/`) – thư mục tạm, có thể bị xóa.
