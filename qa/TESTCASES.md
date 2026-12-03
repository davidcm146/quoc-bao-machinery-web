# Testcase – Admin & luồng dữ liệu (nhánh feature/UI)

Môi trường: `pnpm dev` (localhost:3000), Postgres local (docker), R2 đã cấu hình trong `.env.local`.
Dữ liệu test có tiền tố `[QA]` / slug `qa-…`, được giữ lại trong DB local sau khi test.
Kết quả chạy: xem `qa/RESULTS.md`.

## A. Đăng nhập admin (`/admin/login`)
| ID | Bước | Kết quả mong đợi |
|---|---|---|
| A1 | Mở `/admin` khi chưa đăng nhập | Chuyển về `/admin/login` |
| A2 | Bấm Đăng nhập với ô trống | Báo lỗi "Vui lòng nhập tên đăng nhập / mật khẩu", không gửi |
| A3 | Sai mật khẩu | Báo "Sai tên đăng nhập hoặc mật khẩu", không có cookie |
| A4 | Username không tồn tại | Cùng thông báo như A3 (không lộ user tồn tại) |
| A5 | Đúng tài khoản, có "Ghi nhớ" | Vào `/admin`; cookie `admin_session` httpOnly, sameSite=lax, hạn 7 ngày |
| A6 | Đúng tài khoản, bỏ "Ghi nhớ" | Cookie phiên (không có expires) |
| A7 | Đã đăng nhập mở `/admin/login` | Chuyển về `/admin` |
| A8 | Sửa nội dung cookie | Bị coi như chưa đăng nhập |
| A9 | Đăng xuất | Cookie bị xóa, `/admin` chuyển về login |
| A10 | Sai mật khẩu 15 lần liên tiếp | Nên có giới hạn/khóa tạm (chống dò mật khẩu) |

## B. Gửi thông tin (form công khai) → nhận thông tin (Admin › Yêu cầu khách hàng)
| ID | Bước | Kết quả mong đợi |
|---|---|---|
| B1 | Form báo giá trang chủ: gửi trống | Lỗi tiếng Việt ở họ tên, SĐT, đồng ý |
| B2 | SĐT sai (`12345`) | "Số điện thoại không hợp lệ" |
| B3 | Họ tên + SĐT hợp lệ, **không nhập email** | Gửi thành công, toast; form reset |
| B4 | Email sai định dạng | Lỗi email tiếng Việt |
| B5 | B3 hiện trong Admin › Yêu cầu: loại BUY, trạng thái Mới, đúng tên/SĐT/nội dung | Đúng |
| B6 | Form Liên hệ, chủ đề "Thuê máy" | Lưu loại RENT, nội dung có tiền tố chủ đề |
| B7 | Form Thuê máy (`/cho-thue-may-ep-bun`): chọn máy, ngày, thời gian, địa điểm | Lưu RENT, có tên máy, nội dung chứa ngày/thời gian/địa điểm |
| B8 | Form báo giá trên trang chi tiết sản phẩm | Yêu cầu gắn đúng sản phẩm (Admin hiện tên SP) |
| B9 | Badge "Mới" ở sidebar tăng khi có yêu cầu mới | Đúng số |
| B10 | Admin đổi trạng thái → Đã liên hệ | Lưu, có thời gian xử lý, badge giảm |
| B11 | Admin lọc theo loại / trạng thái / tìm theo SĐT | Đúng kết quả |
| B12 | Nội dung dài (gần 1000 ký tự) ở form thuê máy/liên hệ | Báo lỗi rõ ràng hoặc lưu được, không lỗi chung chung |
| B13 | Gọi action với `productId` không tồn tại / quá lớn | Từ chối gọn, không lỗi 500 |
| B14 | Gửi 10 lần liên tiếp | Nên có chống spam |

## C. Đăng sản phẩm (Admin › Sản phẩm)
| ID | Bước | Kết quả mong đợi |
|---|---|---|
| C1 | Tạo mới, để trống tên/slug | Lỗi tại trường |
| C2 | Slug sai định dạng (có dấu, khoảng trắng) | Lỗi slug |
| C3 | Nhập tên EN mà không có slug EN | Lỗi "Nhập cả tên và slug tiếng Anh…" |
| C4 | Tạo SP hợp lệ (VI, danh mục, mô tả, thông số, FAQ, 1 ảnh) | Toast "Đã tạo", có trong danh sách admin |
| C5 | SP vừa tạo hiện ngay trên web: trang danh mục, trang chi tiết, tìm kiếm | Có, đúng nội dung, ảnh |
| C6 | Tạo SP trùng slug | Lỗi "Slug tiếng Việt đã được dùng" |
| C7 | Bật "Có cho thuê" + Sẵn sàng | Hiện ở `/cho-thue-may-ep-bun` và trong form thuê |
| C8 | Đổi trạng thái thuê sang Bảo trì | Ẩn khỏi trang cho thuê |
| C9 | Sửa tên/mô tả | Web cập nhật ngay |
| C10 | Tắt "Hiện" (ẩn SP) | Trang chi tiết 404, mất khỏi danh mục/tìm kiếm/sitemap |
| C11 | Thêm bản EN (tên + slug) | Có trang `/en/…` |
| C12 | Xóa SP | Trang 404; yêu cầu khách hàng gắn SP vẫn còn |

## D. Đăng tin tức (Admin › Tin tức)
| ID | Bước | Kết quả mong đợi |
|---|---|---|
| D1 | Tạo mới để trống tiêu đề/slug/nội dung | Lỗi tại trường |
| D2 | Tạo bài hợp lệ: danh mục, tóm tắt, nội dung rich text (heading, list, bảng, link), ảnh bìa | Toast, có trong danh sách |
| D3 | Bài hiện ngay ở `/tin-tuc`, chuyên mục, trang chi tiết; nội dung hiển thị đúng định dạng | Đúng |
| D4 | Trùng slug | Báo lỗi |
| D5 | Sửa bài | Web cập nhật |
| D6 | Nhúng sản phẩm vào bài (nút "Sản phẩm") | Hiện khối SP, link đúng |
| D7 | Nội dung chứa HTML/script độc | Không chạy script ở trang public |
| D8 | Xóa bài | Trang 404 |

## E. Khác
| ID | Bước | Kết quả mong đợi |
|---|---|---|
| E1 | Tổng quan admin: số liệu khớp DB | Đúng |
| E2 | Tìm kiếm admin (`/admin/search`) | Ra SP, bài, yêu cầu |
| E3 | Gọi server action admin khi chưa đăng nhập | Bị từ chối |
