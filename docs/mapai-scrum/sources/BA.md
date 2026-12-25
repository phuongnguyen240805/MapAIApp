# MapAI — Tài liệu Phân tích Nghiệp vụ (Business Analysis — BA)

**Dự án:** MapAI — Nền tảng khám phá địa điểm Đà Nẵng tích hợp Bản đồ tương tác & Trợ lý AI
**Tài liệu liên quan:** `PAD.md`, `backlog.md`, `../GIT.md`.

---

## 1. Phân tích Vấn đề & Tầm nhìn Sản phẩm (Problem Framing & Vision)

### 1.1. Hiện trạng & Nỗi đau người dùng (Root Cause Analysis)
1. **Phân mảnh ngữ cảnh (Context Switching):** Du khách tại Đà Nẵng phải chuyển đổi liên tục giữa nhiều công cụ (đọc review trên mạng xã hội $\rightarrow$ tìm tọa độ trên bản đồ $\rightarrow$ lưu ghi chú rời rạc), làm đứt gãy mạch ra quyết định.
2. **Rào cản diễn đạt nhu cầu:** Khách lần đầu đến Đà Nẵng (`P1`) biết mình muốn làm gì (*"ăn tối gần biển"*, *"cà phê gần Cầu Rồng"*) nhưng không biết tên địa điểm cụ thể để gõ từ khóa truyền thống.
3. **Thiếu minh bạch dữ liệu & Rủi ro ngoại tuyến:** Nhiều ứng dụng trộn lẫn dữ liệu hoặc dùng AI tự sinh thông tin (hallucination) gây sai lệch; đồng thời trải nghiệm bị gián đoạn hoàn toàn khi sóng 4G yếu tại các khu vực du lịch thực địa.

### 1.2. Tuyên bố Tầm nhìn (Product Vision Statement)
*Dành cho* du khách và người dân tại Đà Nẵng *có nhu cầu* tìm kiếm, đánh giá và lên lộ trình ghé thăm địa điểm nhanh chóng, **MapAI** là *nền tảng bản đồ tích hợp trợ lý AI* giúp hoàn tất trọn vẹn hành trình **"Tìm $\rightarrow$ Hiểu thông tin $\rightarrow$ Chọn nơi $\rightarrow$ Xem tuyến hoặc Lưu"** trong cùng một không gian duy nhất, *khác biệt ở* tính minh bạch nguồn dữ liệu (`MapAI` vs `OpenStreetMap`), không bịa đặt thông tin và sẵn sàng mở rộng ngoại tuyến.

---

## 2. Mục tiêu Nghiệp vụ & Tiêu chí Đo lường (Business Objectives & Success Criteria)

| Mã | Mục tiêu Nghiệp vụ (Business Objective) | Tiêu chí kiểm chứng (Verification Metrics) |
| --- | --- | --- |
| **BG-01** | **Tối ưu hành trình khám phá liền mạch** | Người dùng thử nghiệm (`P1`) hoàn thành luồng `PF-01..03` (tìm xem chi tiết  mở tuyến) mà không cần chuyển ứng dụng hay nhập lại ngữ cảnh. |
| **BG-02** | **Đảm bảo tính trung thực & minh bạch nguồn** | $100\%$ thẻ địa điểm hiển thị rõ nhãn nguồn (`MapAI` hoặc `OSM`); $0\%$ trường hợp AI tự sinh tọa độ, ảnh, rating hoặc giờ mở cửa giả khi dữ liệu thiếu. |
| **BG-03** | **Đảm bảo tính toàn vẹn dữ liệu cá nhân** | $100\%$ thao tác lưu/bỏ lưu (`US-08`) chỉ báo thành công sau khi có xác nhận (ACK) từ server và kiểm tra quyền sở hữu theo JWT. |
| **BG-04** | **Bàn giao Web MVP đạt chuẩn chất lượng** | Triển khai URL HTTPS hoạt động ổn định trên 3 viewport (`1440×900`, `1024×768`, `390×844`), đáp ứng mục tiêu WCAG 2.2 AA và điều hướng bàn phím. |

---

## 3. Phân tích Các bên liên quan & Chân dung người dùng (Stakeholders & Personas)

### 3.1. Ma trận Các bên liên quan & Tác nhân hệ thống (Stakeholders & Actors)

| Nhóm | Vai trò trong dự án / hệ thống | Quyền hạn & Mối quan tâm chính |
| --- | --- | --- |
| **Giảng viên** | External Stakeholder | Đánh giá tính thực tế của Increment, tính trung thực của dữ liệu kiểm thử (không giả mạo metrics) và khả năng chạy thật qua HTTPS. |
| **Guest** *(Khách chưa đăng nhập)* | Primary Actor (MVP) | Mở trang chủ, dùng bản đồ, tìm kiếm, hỏi AI văn bản, xem tuyến đường và dùng tính năng Offline cục bộ mà không bị ép đăng nhập. |
| **Registered User** | Primary Actor (MVP & Mở rộng) | Toàn bộ quyền Guest + Lưu/quản lý địa điểm yêu thích theo tài khoản, quản lý hồ sơ, gửi đóng góp địa điểm mới và viết đánh giá 1–5 sao. |
| **Admin** | Secondary Actor (Mở rộng) | Quản lý tài khoản (khóa/mở, phân quyền), quản lý địa điểm và kiểm duyệt (duyệt/từ chối có lý do) hàng đợi đóng góp cộng đồng. |

### 3.2. Hồ sơ Người dùng mục tiêu (Target Personas — Giả định cần kiểm chứng)

| Mã | Chân dung | Mức ưu tiên | Jobs-to-be-Done (JTBD) cốt lõi | Tiêu chí thành công khi thử nghiệm |
| --- | --- | --- | --- | --- |
| **P1** | **Khách lần đầu đến Đà Nẵng** | **Chính (MVP)** | *"Khi vừa đến Đà Nẵng, tôi muốn tìm những nơi phù hợp gần chỗ ở, xem mô tả, vị trí và đường đi để chọn điểm đến cho buổi đầu tiên."* | Tự chọn được địa điểm đúng tình huống thử và mở được tuyến đường từ điểm xuất phát đã chọn. |
| **P2** | **Khách từng đến Đà Nẵng** | Mở rộng | *"Khi đã biết vài điểm quen, tôi muốn xem khu vực sắp ghé còn lựa chọn mới nào và đối chiếu vị trí của nó với điểm dừng hiện tại."* | Tìm được một nơi mới trong khu vực đã chọn và giải thích được lý do nơi đó phù hợp. |
| **P3** | **Người dân địa phương** | Mở rộng | *"Khi nhóm bạn muốn hẹn gặp ở một khu vực, tôi muốn nhập nhu cầu tự nhiên để xem vị trí và chọn nhanh một nơi thuận tiện."* | Chọn được điểm hẹn đáp ứng nhu cầu và kiểm tra được vị trí chính xác trên bản đồ. |

---

## 4. Quy tắc Nghiệp vụ Cốt lõi (Business Rules — BR)

| Mã | Tên Quy tắc | Đặc tả chi tiết |
| --- | --- | --- |
| **BR-01** | **Tách biệt Basemap & Nguồn POI** | OpenFreeMap chỉ cung cấp nền bản đồ (tiles/style). Từng địa điểm phải mang định danh chuẩn `canonicalId` (`mapai:<uuid>` hoặc `osm:node:<id>`) và nhãn nguồn riêng biệt. |
| **BR-02** | **Trung thực dữ liệu (Anti-Hallucination)** | Thiếu ảnh, rating hoặc giờ mở cửa phải hiển thị trạng thái thiếu (*"Chưa có ảnh"*, *"Chưa có đánh giá"*). AI không được tự bịa tọa độ, khoảng cách hay xác nhận thao tác chưa thực thi. |
| **BR-03** | **Bảo toàn ngữ cảnh xác thực** | Khi Guest bấm *Lưu địa điểm*, hệ thống giữ `pendingAction=save` và `selectedPlaceId`; sau khi đăng nhập/đăng ký thành công sẽ tự động tiếp tục lưu đúng điểm đó. |
| **BR-04** | **An toàn vị trí & Định tuyến** | Chỉ xin quyền GPS khi người dùng chủ động yêu cầu. Khi bị từ chối GPS, cho phép chọn điểm xuất phát thủ công; cấm lấy tọa độ mặc định gán nhãn là *"Vị trí hiện tại"*. |
| **BR-05** | **Quy tắc tài khoản & Bảo mật** | Chính sách mật khẩu thống nhất giữa FE/BE (MVP đề xuất $\ge 8$ ký tự, giới hạn 72 byte UTF-8 theo BCrypt); link đặt lại mật khẩu hiệu lực 60 phút, dùng 1 lần. Ownership dữ liệu yêu thích bắt buộc kiểm tra từ JWT ở server. |
| **BR-06** | **Kiểm duyệt cộng đồng (Mở rộng)** | Địa điểm đóng góp mới luôn ở trạng thái `Pending`, không ghi đè trực tiếp dữ liệu OSM, chỉ công bố công khai sau khi Admin duyệt. Ảnh đóng góp hỗ trợ JPG/PNG/GIF/WebP $\le 5\text{ MB}$. |
| **BR-07** | **Giới hạn đánh giá (Mở rộng)** | Mỗi tài khoản chỉ có 01 đánh giá (1–5 sao, tối đa 2.000 ký tự) trên mỗi địa điểm MapAI đã duyệt; điểm cộng đồng MapAI tách biệt với điểm từ nguồn ngoài. |
| **BR-08** | **Toàn vẹn gói Offline (Mở rộng)** | Cập nhật gói dữ liệu Đà Nẵng phải kiểm tra `manifest`, dung lượng và mã băm **SHA-256** trước khi thay thế. Xóa gói bản đồ không được xóa dữ liệu Yêu thích và Lịch sử trên thiết bị. |

---

## 5. Quản trị Phạm vi & Ma trận Rủi ro (Scope & Risk Register)

* **Trong phạm vi MVP (3 Tuần):** Khu vực thí điểm Đà Nẵng; Web Responsive (Desktop/Tablet/Mobile); `MVP-01` đến `MVP-08` (Bản đồ OpenFreeMap, Tìm kiếm đa nguồn, Chi tiết, ChatAI văn bản, Chỉ đường, Tài khoản cơ bản, Yêu thích, Deploy HTTPS).
* **Ngoài phạm vi MVP (Đưa vào Backlog Mở rộng):** Đóng gói Native Android/iOS (Capacitor), Email khôi phục mật khẩu (`EX-01`), Đóng góp/Đánh giá/Admin (`EX-02`), Gói Offline PMTiles + $A^*$ (`EX-03`), Trợ lý Giọng nói VI/EN (`EX-04`).

| Mã | Rủi ro (Risk) | Mức độ | Biện pháp giảm thiểu (Mitigation Plan) |
| --- | --- | --- | --- |
| **R-01** | **Quá tải phạm vi (Scope Creep)** do cố nhồi Offline/Voice/Admin vào 3 tuần. | Cao | Chốt cứng ranh giới MVP với PO; chỉ kéo các story `EX-*` khi toàn bộ `US-01..10` đã đạt chuẩn DoD. |
| **R-02** | **Giới hạn Quota / Lỗi từ dịch vụ ngoài** (Geocoder, Routing, Gemini AI). | Cao | Thiết kế tầng Infrastructure Adapter kèm cơ chế `Partial Resilience` (một nguồn lỗi vẫn giữ nguồn tốt) và thông báo thử lại không mất đầu vào. |
| **R-03** | **Lệch pha giữa Thiết kế & Code** hoặc xung đột UI trên Mobile (bàn phím ảo che composer). | Trung bình | Áp dụng Design Tokens & Hợp đồng Component (`DS-01..20`) ngay từ Tuần 1; kiểm thử bắt buộc trên `390×844` ở mỗi Sprint Review. |
| **R-04** | **Race Condition trong Tìm kiếm** (kết quả truy vấn cũ trả về sau ghi đè kết quả mới). | Trung bình | Cài đặt Debounce `350ms` + cơ chế `Stale Guard` (hủy hoặc bỏ qua phản hồi không khớp ID truy vấn mới nhất). |
