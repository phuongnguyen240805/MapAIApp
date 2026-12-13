---
marp: true
theme: default
paginate: true
style: |
  section { background: #101b2d; color: #eef5ff; padding: 64px; }
  h1, h2 { color: #72e4c5; }
  a { color: #a7d2ff; }
  strong { color: #ffffff; }
  section::after { color: #a7bed0; }
---

<!-- _paginate: false -->

# MapAI

## Khám phá Đà Nẵng trong một hành trình

Đề tài Quản lý dự án Agile/Scrum · VKU

Giai đoạn đối chiếu 20/10–15/12/2026

<!-- Mở đầu trong 30 giây. Giới thiệu bốn vai trò nhóm đã xác nhận trước buổi trình bày. -->

---

# Người dùng mất ngữ cảnh khi đổi ứng dụng

- Khách mới đến biết mình muốn ăn gì nhưng chưa biết tên quán hay khu vực.
- Họ thường phải tìm nơi, đọc thông tin rồi nhập lại địa chỉ để chỉ đường.
- Nhóm ưu tiên khách tự túc lần đầu tới Đà Nẵng. Các persona được xây dựng từ nghiên cứu thứ cấp và còn chờ kiểm chứng với người dùng.

[Discovery và kế hoạch kiểm chứng](../W1/discovery.md)

<!-- Nêu ví dụ khách tìm chỗ ăn tối gần nơi ở. Trình bày ba cơ hội trong backlog và vì sao ưu tiên việc đổi ứng dụng. -->

---

# Từ tìm nơi đến mở tuyến trên cùng bản đồ

**Tìm địa điểm → xem chi tiết → chọn điểm đầu → mở đường**

Yêu cầu ưu tiên gồm bản đồ, tìm kiếm, chi tiết, chat, chỉ đường và tài khoản. Lưu địa điểm còn trong backlog của bản frontend đang trình bày.

[PRD](../W2/PRD.md) · [Journey](../sources/journey-features.md) · [Backlog và tiêu chí nghiệm thu](../sources/backlog.md)

<!-- Nêu US-03 và TC-03-B làm ví dụ về tiêu chí lỗi. Nếu giảng viên hỏi Trip Planner, mở bằng chứng commit repo tham chiếu từ slide lịch sử. -->

---

# Bốn cụm màn hình trong Figma

- **Trang chủ và khám phá** đưa người dùng vào hành trình tìm kiếm.
- **Tài khoản** quản lý đăng nhập và hồ sơ.
- **Bản đồ** kết hợp kết quả, chi tiết, trợ lý và đường đi.
- **Quản trị** phục vụ dashboard, tài khoản và địa điểm.

[Đối chiếu frame, mã React và tiêu chí kiểm](../W2/check.md)

<!-- Mở Figma node 18:1688. Đo màu, token và prototype transition vẫn cần lượt review chi tiết. -->

---

# Frontend tách giao diện khỏi lời gọi dịch vụ

**React Router, MapPage và MapLibre** → **API client** → **MapAI API**

Client gửi tìm kiếm, định tuyến và hội thoại tới API. Schema tham chiếu có Users, Locations, LocationReviews và AccountTokens. Thiết kế Favorites thuộc phần mở rộng.

[Kiến trúc và dữ liệu](../W2/architecture.md) · [Đường dẫn API](../W3/api.md)

<!-- Giải thích một request tìm kiếm đi từ ô nhập, qua service tới endpoint. Đọc schema tĩnh ở SHA 88f4b63. -->

---

# Demo tìm, xem chi tiết và mở đường

1. Mở bản đồ và đăng nhập bằng tài khoản thử khi có backend.
2. Tìm một địa điểm, mở thẻ và kiểm tra dữ liệu đang hiển thị.
3. Chọn chỉ đường và nhập điểm đầu. Chuẩn bị nhánh từ chối GPS để minh họa việc nhập tay.

Nếu môi trường chạy chưa sẵn sàng, dùng [prototype dữ liệu mẫu](../W2/prototype.html) với từ khóa “cà phê”. [Hướng dẫn demo](../W5/guide.md).

<!-- Người demo kiểm môi trường trước buổi trình bày. Gọi rõ prototype dùng dữ liệu mẫu và sơ đồ mô phỏng. -->

---

# Hồ sơ Git xác định rõ từng nguồn

| Nguồn | Minh chứng |
|---|---|
| MapAI_FE | 28 commit gốc từ tháng 3–4/2026, cây code nguồn trùng với cây import ban đầu |
| MapAi_test | 41 commit trong kỳ, có các mốc online/offline, bản đồ và Trip Planner |
| MapAIApp | 19 commit trong baseline main, cộng các thay đổi hồi cứu và sửa mới trên nhánh đối chiếu |

[Mốc tháng 10–12 và commit gốc](../evidence/review-window.md)

<!-- Giải thích vì sao tháng 10 trống ở các ref đã kiểm tra. Chỉ dùng SHA và ngày thật khi nói về tiến độ. -->

---

# Bảy test tự động đạt

- **4 ca unit** cho email, tên và hành vi kiểm mật khẩu ở frontend.
- **3 ca fixture** cho truy vấn tiếng Việt, payload định tuyến và nhánh lỗi.
- **Build đạt**, lint không có error, còn 4 cảnh báo đã ghi.

Tích hợp với máy chủ thật, UAT và SHA bản triển khai cần được xác nhận.

[Báo cáo kiểm thử](../W5/test-report.md) · [Kết quả truy cập demo](../W5/deploy.md)

<!-- Nêu ranh giới của fixture từ service qua HTTP client đến fetch giả lập. Khi được hỏi, mở test và bảng 20 ca AC. -->

---

# Scrum và AI dùng chung bằng chứng

**PO/BA** định mục tiêu và Story. **FE/UX** nối thiết kế với giao diện. **API/DevOps** kiểm contract và môi trường. **QA/SM** quản lý kiểm thử, review và hoạt động Sprint.

Mỗi vai trò có chín đầu việc trong bảng 36 tiêu chí. Sáu skill dùng chung PRD, node Figma, mã nguồn và mã TC.

[Kế hoạch nhóm](../interleaved-execution.md) · [Ví dụ đầu vào và đầu ra của từng skill](skills/README.md)

<!-- Giao cho từng thành viên trình bày phần họ trực tiếp làm và chọn một đầu ra để mở. -->

---

# Đo được người dùng có tìm và mở đúng tuyến

- Tỷ lệ tự hoàn thành = số lượt tìm đúng và mở đúng tuyến / tổng lượt hợp lệ.
- So sánh thời gian và số lần chuyển công cụ giữa MapAI và cách người dùng quen dùng.
- Tổng hợp quan sát UAT, chốt thay đổi với PO và ghi hành động retro có người phụ trách.

[Kế hoạch đo giá trị](value.md) · [Kịch bản UAT](../W5/uat.md) · [Checklist 36 đầu ra](../README.md)

<!-- Kết thúc với dữ liệu còn thiếu. Nhóm chưa có mẫu số xác thực để kết luận về tác động sản phẩm. -->
