# MapAI — Product Backlog, User Stories (INVEST) & Ma trận Truy vết (RTM)

**Dự án:** MapAI — Nền tảng khám phá địa điểm Đà Nẵng tích hợp Bản đồ tương tác & Trợ lý AI
**Tài liệu liên quan:** `BA.md`, `PAD.md`, `../GIT.md`.

*Lưu ý ước lượng:* Story Points (dãy Fibonacci) dưới đây là mức ước lượng khởi tạo để nhóm hiệu chỉnh lại trong buổi **Sprint Planning** dựa trên năng lực thực tế (capacity).

---

## 1. Nhóm MVP Cốt lõi (Must Have — Cam kết trong 3 Sprints)

### EPIC 1: Nền tảng Giao diện, Bản đồ & Tìm kiếm Đa nguồn

* **US-01 — Xây dựng Design System Foundations & Prototype tương tác**
  * **Story:** *Là một thành viên nhóm phát triển, tôi muốn có bộ Semantic Tokens, Component chuẩn (`DS-01..20`) và luồng Prototype (`PF-01..06`) thống nhất, để toàn nhóm triển khai giao diện đồng bộ và kiểm chứng trải nghiệm trước khi code sâu.*
  * **Ưu tiên:** Must Have | **Ước lượng:** 5 SP | **Truy vết:** `DS-01..20`, `SCR-01..08`, `PF-01..06`
  * **Acceptance Criteria:**
    * `TC-01-A`: **Given** bộ tài liệu và Figma đã chốt, **When** lập trình viên bắt đầu dựng một màn hình, **Then** tra cứu được đầy đủ token màu/chữ, trạng thái component và luồng chuyển tiếp.
    * `TC-01-B`: **Given** prototype cốt lõi `PF-01..06`, **When** chạy thử trên Desktop (`1440×900`) và Mobile (`390×844`), **Then** đi trọn được nhánh thành công lẫn nhánh lỗi và quay lại đúng ngữ cảnh.

* **US-02 — Mở Workspace bản đồ OpenFreeMap tương tác**
  * **Story:** *Là một Khách chưa đăng nhập (Guest), tôi muốn mở ngay bản đồ Đà Nẵng từ trang chủ mà không cần đăng nhập và thao tác pan/zoom mượt mà, để nhanh chóng định vị khu vực cần khám phá.*
  * **Ưu tiên:** Must Have | **Ước lượng:** 5 SP | **Truy vết:** `SCR-01`, `SCR-02`, `DS-09`, `DS-18`, `BD-01..06`
  * **Acceptance Criteria:**
    * `TC-02-A`: **Given** nguồn bản đồ OpenFreeMap khả dụng, **When** bấm *"Mở bản đồ"*, **Then** workspace `/map` hiển thị bản đồ, thanh công cụ (`MapToolbar`) và attribution; thao tác pan/zoom hoạt động bình thường.
    * `TC-02-B`: **Given** tài nguyên nền bản đồ bị lỗi, **When** mở trang, **Then** hiển thị thông báo lỗi kèm nút *"Thử lại"* (hoặc nguồn dự phòng) và không làm mất danh sách kết quả đang khả dụng.

* **US-03 — Tìm kiếm địa điểm đa nguồn có nhãn minh bạch**
  * **Story:** *Là một Du khách (`P1/P2`), tôi muốn tìm địa điểm theo từ khóa hoặc lọc theo danh mục và thấy rõ nguồn dữ liệu của từng kết quả, để chọn đúng địa điểm tin cậy trên bản đồ.*
  * **Ưu tiên:** Must Have | **Ước lượng:** 8 SP | **Truy vết:** `SCR-02`, `SCR-03`, `DS-04..08`, `PF-01`, `BD-07..10`
  * **Acceptance Criteria:**
    * `TC-03-A`: **Given** từ khóa hợp lệ, **When** tìm kiếm và chọn một kết quả, **Then** thẻ danh sách, ghim bản đồ và màn chi tiết khớp cùng một `canonicalId` và hiển thị rõ nguồn (`MapAI` / `OSM`).
    * `TC-03-B`: **Given** người dùng gõ liên tiếp (phản hồi đảo thứ tự) hoặc một nguồn dữ liệu bị lỗi, **When** truy vấn mới nhất hoàn tất, **Then** phản hồi cũ không ghi đè UI và trạng thái `Partial` được phân biệt rõ với `Empty`.

* **US-04 — Xem chi tiết địa điểm trung thực**
  * **Story:** *Là một Người dùng (`P1/P2/P3`), tôi muốn xem thông tin chi tiết của địa điểm đã chọn và nhận biết rõ những dữ liệu còn thiếu, để đưa ra quyết định ghé thăm chính xác.*
  * **Ưu tiên:** Must Have | **Ước lượng:** 3 SP | **Truy vết:** `SCR-03`, `DS-06`, `DS-08`, `PF-01`, `BD-11`
  * **Acceptance Criteria:**
    * `TC-04-A`: **Given** địa điểm có đầy đủ metadata, **When** mở chi tiết, **Then** hiển thị đầy đủ tên, nguồn, danh mục, địa chỉ, mô tả và các nút CTA (*Xem đường đi*, *Lưu địa điểm*).
    * `TC-04-B`: **Given** địa điểm thiếu ảnh, rating hoặc giờ mở cửa, **When** mở chi tiết, **Then** hiển thị trạng thái thiếu (*"Chưa có ảnh"*, *"Chưa có đánh giá"*), không tự tạo dữ liệu giả.

### EPIC 2: Trợ lý Hội thoại AI & Chỉ đường

* **US-05 — Hỏi đáp tìm kiếm bằng tiếng Việt với ChatAI**
  * **Story:** *Là một Khách lần đầu đến Đà Nẵng (`P1`), tôi muốn đặt câu hỏi bằng ngôn ngữ tự nhiên cho trợ lý AI và bấm trực tiếp vào thẻ gợi ý, để tìm nơi phù hợp mà không cần biết trước tên quán.*
  * **Ưu tiên:** Must Have | **Ước lượng:** 8 SP | **Truy vết:** `SCR-02`, `SCR-03`, `DS-10`, `DS-11`, `PF-02`, `AI-01..07`
  * **Acceptance Criteria:**
    * `TC-05-A`: **Given** câu hỏi có nhu cầu và khu vực rõ ràng, **When** gửi qua `ChatComposer`, **Then** hiển thị trạng thái xử lý (chặn gửi lặp) và trả về câu trả lời có căn cứ kèm thẻ địa điểm mở đúng trên bản đồ.
    * `TC-05-B`: **Given** câu hỏi mơ hồ (thiếu khu vực/GPS) hoặc dịch vụ AI lỗi, **When** xử lý, **Then** AI hỏi làm rõ hoặc giữ nguyên câu hỏi kèm nút *"Thử lại"*, tuyệt đối không bịa địa điểm/tuyến đường.

* **US-06 — Xem tuyến đường đến địa điểm đã chọn**
  * **Story:** *Là một Người dùng, tôi muốn chọn điểm xuất phát (qua GPS hoặc nhập thủ công) và phương tiện để xem tuyến đường tới địa điểm đích, để chủ động lên kế hoạch di chuyển.*
  * **Ưu tiên:** Must Have | **Ước lượng:** 8 SP | **Truy vết:** `SCR-04`, `DS-09`, `DS-12`, `PF-03`, `BD-13..14`
  * **Acceptance Criteria:**
    * `TC-06-A`: **Given** điểm đầu, điểm đích và phương tiện hợp lệ, **When** bấm *"Xem đường đi"*, **Then** bản đồ vẽ tuyến thực tế từ dịch vụ định tuyến kèm tóm tắt khoảng cách và thời gian ước tính.
    * `TC-06-B`: **Given** người dùng từ chối GPS hoặc chưa nhập điểm đầu, **When** yêu cầu tuyến, **Then** hệ thống cho phép chọn điểm thủ công, không dùng tọa độ mặc định gán nhãn là *"Vị trí hiện tại"*.

### EPIC 3: Tài khoản & Danh sách Yêu thích

* **US-07 — Đăng ký, Đăng nhập và Đăng xuất tài khoản**
  * **Story:** *Là một Khách truy cập, tôi muốn tạo tài khoản mới, đăng nhập và đăng xuất an toàn, để bảo vệ dữ liệu cá nhân và sử dụng các tính năng gắn với tài khoản.*
  * **Ưu tiên:** Must Have | **Ước lượng:** 5 SP | **Truy vết:** `SCR-05`, `SCR-06`, `DS-03`, `DS-18`, `PF-04`, `TK-01..07`
  * **Acceptance Criteria:**
    * `TC-07-A`: **Given** dữ liệu form hợp lệ, **When** đăng ký/đăng nhập/đăng xuất, **Then** UI và Backend phản ánh đúng phiên làm việc thực tế; đăng nhập thành công quay lại đúng ngữ cảnh trước đó.
    * `TC-07-B`: **Given** sai thông tin hoặc lỗi validation, **When** submit, **Then** báo lỗi tại trường tương ứng, giữ lại input phù hợp và không ghi token vào log.

* **US-08 — Lưu, Bỏ lưu và Quản lý địa điểm yêu thích**
  * **Story:** *Là một Người dùng đã đăng nhập, tôi muốn lưu/bỏ lưu địa điểm và xem lại danh sách đã lưu theo tài khoản của mình, để dễ dàng tra cứu lại trong chuyến đi.*
  * **Ưu tiên:** Must Have | **Ước lượng:** 5 SP | **Truy vết:** `SCR-03`, `SCR-07`, `DS-13`, `DS-14`, `PF-04`, `PF-05`
  * **Acceptance Criteria:**
    * `TC-08-A`: **Given** người dùng đã đăng nhập, **When** lưu hoặc bỏ lưu một địa điểm, **Then** trạng thái chỉ cập nhật thành công sau khi có ACK từ server và tải lại trang `/saved` vẫn đúng dữ liệu của tài khoản đó.
    * `TC-08-B`: **Given** Guest, phiên hết hạn hoặc lỗi request, **When** bấm lưu, **Then** mời đăng nhập (giữ `selectedPlaceId` & `pendingAction`) hoặc báo lỗi kèm retry, không báo thành công giả.

### EPIC 4: Chất lượng, Responsive & Bàn giao Production

* **US-09 — Trải nghiệm Responsive, Bàn phím & Khôi phục lỗi**
  * **Story:** *Là một Người dùng sử dụng điện thoại hoặc bàn phím, tôi muốn thao tác trọn vẹn luồng chính mà không bị tràn màn hình hay kẹt focus, và luôn có cách khôi phục khi gặp lỗi.*
  * **Ưu tiên:** Must Have | **Ước lượng:** 5 SP | **Truy vết:** `SCR-08`, `DS-15..17`, `PF-06`
  * **Acceptance Criteria:**
    * `TC-09-A`: **Given** viewport `1440×900`, `1024×768`, `390×844` và zoom `200%`, **When** đi qua luồng chính bằng chuột hoặc bàn phím, **Then** không tràn ngang, không kẹt focus, chuyển tab Mobile giữ nguyên hội thoại.
    * `TC-09-B`: **Given** mất mạng hoặc lỗi API, **When** thao tác gặp sự cố, **Then** hiển thị thông báo tiếng Việt rõ ràng kèm nút thử lại/sửa đầu vào, không lộ exception thô.

* **US-10 — Triển khai Web HTTPS & Kiểm thử nghiệm thu độc lập**
  * **Story:** *Là Giảng viên / Stakeholder, tôi muốn truy cập trực tiếp URL HTTPS công khai (kể cả deep link) để kiểm thử toàn bộ luồng cốt lõi trên dữ liệu thật.*
  * **Ưu tiên:** Must Have | **Ước lượng:** 3 SP | **Truy vết:** `PF-01..06`, `MVP-08`
  * **Acceptance Criteria:**
    * `TC-10-A`: **Given** bản phát hành đã deploy qua HTTPS, **When** người ngoài nhóm mở trực tiếp `/map`, `/saved` và chạy `PF-01..06`, **Then** FE/API/CORS hoạt động ổn định với dữ liệu thật.
    * `TC-10-B`: **Given** yêu cầu kiểm tra phát hành, **When** rà soát bundle và tài liệu release, **Then** không lộ secrets ở client và có đầy đủ thông tin phiên bản/cấu hình rollback.

---

## 2. Nhóm Backlog Mở rộng (Should / Could Have — Post-MVP)

| Mã | User Story tóm tắt | Ưu tiên | Ước lượng | Truy vết chức năng |
| --- | --- | --- | --- | --- |
| **EX-01** | *Là User, tôi muốn khôi phục mật khẩu qua email (link 60 phút, dùng 1 lần) để lấy lại quyền truy cập khi quên mật khẩu.* | Should | 5 SP | `TK-08`, `TK-09` |
| **EX-02** | *Là User, tôi muốn đóng góp địa điểm mới kèm ảnh và viết đánh giá 1–5 sao; là Admin, tôi muốn kiểm duyệt đóng góp đó để làm giàu dữ liệu Đà Nẵng.* | Should | 8 SP | `CD-01..06`, `DG-01..05`, `QT-11..12` |
| **EX-03** | *Là Du khách ở vùng sóng yếu, tôi muốn tải gói dữ liệu Đà Nẵng (kiểm tra SHA-256) để xem bản đồ PMTiles, tìm không dấu và tính tuyến $A^*$ hoàn toàn offline.* | Could | 13 SP | `DS-19`, `OF-01..24` |
| **EX-04** | *Là Du khách bận tay hoặc khách quốc tế, tôi muốn nói và nghe phản hồi AI song ngữ Việt – Anh (`VI/EN`) ngay trên khung chat.* | Could | 8 SP | `DS-20` |

---

## 3. Ma trận Truy vết Yêu cầu (Requirements Traceability Matrix — RTM)

| Mục tiêu (BG) | User Story | Màn hình (`SCR`) | Component (`DS`) | Luồng Prototype (`PF`) | Kịch bản kiểm thử (`TC`) |
| --- | --- | --- | --- | --- | --- |
| BG-01, BG-04 | US-01 | SCR-01..08 | DS-01..20 | PF-01..06 | TC-01-A, TC-01-B |
| BG-01 | US-02 | SCR-01, SCR-02 | DS-09, DS-18 | PF-01 | TC-02-A, TC-02-B |
| BG-01, BG-02 | US-03 | SCR-02, SCR-03 | DS-04..08 | PF-01 | TC-03-A, TC-03-B |
| BG-02 | US-04 | SCR-03 | DS-06, DS-08 | PF-01 | TC-04-A, TC-04-B |
| BG-01, BG-02 | US-05 | SCR-02, SCR-03 | DS-10, DS-11 | PF-02 | TC-05-A, TC-05-B |
| BG-01 | US-06 | SCR-04 | DS-09, DS-12 | PF-03 | TC-06-A, TC-06-B |
| BG-03 | US-07 | SCR-05, SCR-06 | DS-03, DS-18 | PF-04 | TC-07-A, TC-07-B |
| BG-03 | US-08 | SCR-03, SCR-07 | DS-13, DS-14 | PF-04, PF-05 | TC-08-A, TC-08-B |
| BG-04 | US-09 | SCR-08, Core | DS-15..17 | PF-06 | TC-09-A, TC-09-B |
| BG-04 | US-10 | All Routes | All Core | PF-01..06 | TC-10-A, TC-10-B |
