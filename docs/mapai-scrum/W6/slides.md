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

Rà soát bàn giao · 26/12/2026

[Lời dẫn chi tiết và hỏi đáp](presenter-guide.md)

<!-- 0:00–0:30. Giới thiệu những người trực tiếp thực hiện và phạm vi bản demo. Tổng thời lượng đề xuất 8 phút. -->

---

# Người dùng mất ngữ cảnh khi đổi ứng dụng

- Khách mới đến biết mình muốn ăn gì nhưng chưa biết tên quán hay khu vực.
- Họ thường phải tìm nơi, đọc thông tin rồi nhập lại địa chỉ để chỉ đường.
- Nhóm ưu tiên khách tự túc lần đầu tới Đà Nẵng. Các persona được xây dựng từ nghiên cứu thứ cấp và còn chờ kiểm chứng với người dùng.

[Discovery và kế hoạch kiểm chứng](../W1/discovery.md)

<!-- 0:30–1:10. Nêu ví dụ khách tìm chỗ ăn tối gần chỗ ở. O1 là giả thuyết ưu tiên, đang chờ lượt kiểm chứng với P1. -->

---

# Từ tìm nơi đến mở tuyến trên cùng bản đồ

**Tìm địa điểm → xem chi tiết → chọn điểm đầu → mở đường**

Yêu cầu ưu tiên gồm bản đồ, tìm kiếm, chi tiết, chat, chỉ đường và tài khoản. Lưu địa điểm còn trong backlog của bản frontend đang trình bày.

[PRD](../W2/PRD.md) · [Journey](../sources/journey-features.md) · [Backlog và tiêu chí nghiệm thu](../sources/backlog.md)

<!-- 1:10–1:50. Nêu FR02, US-03 và TC-03-B để minh họa truy vết. Trip Planner có trong repo tham chiếu và nằm ngoài snapshot frontend trình bày. -->

---

# Bốn cụm màn hình trong Figma

- **Trang chủ và khám phá** đưa người dùng vào hành trình tìm kiếm.
- **Tài khoản** quản lý đăng nhập và hồ sơ.
- **Bản đồ** kết hợp kết quả, chi tiết, trợ lý và đường đi.
- **Quản trị** phục vụ dashboard, tài khoản và địa điểm.

[Đối chiếu frame, mã React và tiêu chí kiểm](../W2/check.md)

<!-- 1:50–2:30. Mở Figma node 18:1688 nếu có quyền. Khi trình bày dùng cụm Web - Bản đồ để chỉ ra MapPage, SearchBar và DirectionsPanel. -->

---

# Frontend tách giao diện khỏi lời gọi dịch vụ

**React Router, MapPage và MapLibre** → **API client** → **MapAI API**

Client gửi tìm kiếm, định tuyến và hội thoại tới API. Schema tham chiếu có Users, Locations, LocationReviews và AccountTokens. Thiết kế Favorites thuộc phần mở rộng.

[Kiến trúc và dữ liệu](../W2/architecture.md) · [Đường dẫn API](../W3/api.md)

<!-- 2:30–3:10. Lần theo SearchBar → searchLocations → GET /map/search. Schema tham chiếu ở 88f4b63 cần đối chiếu với backend đang chạy. -->

---

# Demo tìm, xem chi tiết và mở đường

1. Trên bản tích hợp, mở `/map` và đăng nhập bằng tài khoản thử.
2. Tìm `cà phê`, chọn kết quả và kiểm tra ghim cùng chi tiết.
3. Chọn chỉ đường, từ chối GPS và nhập điểm đầu thủ công.

**Phương án đã chạy thử:** Prototype dữ liệu mẫu `cà phê` → `Góc Xanh` → mở tuyến → tìm `xyz` để xem trạng thái rỗng.

[Kịch bản demo và điều kiện bàn giao](final.md) · [Prototype](../W2/prototype.html)

<!-- 3:10–5:10. Dùng bản tích hợp khi có FE/BE SHA và tài khoản thử. Lần kiểm URL tham chiếu trả 404 ở /map, nên chuẩn bị prototype mở cục bộ. -->

---

# Mỗi nguồn cung cấp một loại minh chứng

| Nguồn | Minh chứng |
|---|---|
| MapAI_FE | Snapshot frontend nguồn tại `f082019` |
| MapAi_test | Mốc kỹ thuật tham chiếu, gồm API và các nhánh mở rộng |
| MapAIApp | Mã demo, tiêu chí VKU, test và bằng chứng bàn giao |

[Chỉ mục hồ sơ SDLC](index.md) · [Đối chiếu nguồn và SHA](../evidence/source-baseline.md)

<!-- 5:10–5:45. Mở dòng W6-02 và lần theo một yêu cầu từ BG tới TC. Nêu rõ bản nguồn nào được dùng để xác minh mỗi kết quả. -->

---

# Build đạt và có minh chứng fixture

- **7/7 test Node** cho validator và API client giả lập.
- **4/5 ca Playwright trong lượt rà W6**, gồm ba viewport prototype và đăng nhập về đúng `/map`.
- **TC-03-B đạt khi chạy riêng** sau timeout trong lượt rà W6.

URL tham chiếu mở trang chủ. `/map` và `/login` trả `404` khi truy cập trực tiếp.

[Kết quả chạy lại và giới hạn](final.md) · [Kết quả HTTP](../W5/deploy.md)

<!-- 5:45–6:30. Phân biệt test fixture, test tích hợp và UAT. Mở bảng 20 ca AC nếu cần làm rõ nhánh còn thiếu. -->

---

# Scrum và AI dùng chung bằng chứng

**US-03** nối mục tiêu giảm đổi ứng dụng với ô tìm kiếm, trạng thái gợi ý và ca phản hồi đảo thứ tự.

**PO/BA** chốt câu hỏi và AC. **Figma/Dev** đối chiếu frame, component và service. **QA/Scrum** ghi coverage và công việc còn mở.

[Bài kiểm chứng sáu AI Skill](skills/README.md) · [Kế hoạch nhóm](../interleaved-execution.md)

<!-- 6:30–7:10. Cho xem bảng đầu vào và đầu ra US-03. Mỗi người trình bày phần đã trực tiếp thực hiện. -->

---

# Tiếp theo là đo giá trị với người dùng

- So MapAI với cách P1 thường dùng bằng tỷ lệ tự mở đúng tuyến, thời gian và số lần đổi ứng dụng.
- Cần bản tích hợp trước khi thu kết quả người dùng và chốt phạm vi FR07.
- Nhóm sẽ chốt hành động cải tiến tại retro và lưu quyết định kèm người nhận việc.

[Kế hoạch đo giá trị](value.md) · [Chuẩn bị retro](retro.md) · [Checklist](../README.md)

<!-- 7:10–8:00. Hỏi PO về phạm vi bàn giao và điều kiện chạy UAT. Số đo người dùng và nhận xét tại retro còn chờ nhóm. -->
