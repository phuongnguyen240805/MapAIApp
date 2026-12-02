# Phân công checklist 36 tiêu chí

Khoảng thời gian cần đối chiếu 20/10–15/12/2026: [bảng evidence](evidence/review-window.md). Các người làm và reviewer ở dưới là vai trò đề xuất, không phải tác giả hoặc review đã xảy ra.

## Phân công đề xuất cho phần còn thiếu
A = PO/BA, B = FE/UX, C = API/DevOps, D = QA. Mỗi cột ghi người làm → người review. Dùng đúng cột tương ứng quy mô nhóm. Chọn việc theo bằng chứng còn thiếu. 36 dòng là 36 tiêu chí, số commit thực tế có thể khác. Các tên commit dưới đây chỉ dùng khi đã có thay đổi tương ứng.

|Mã và đầu ra|4 người|3 người|Thông điệp dự kiến|Điều kiện rà soát|
|---|---|---|---|---|
|W1-01 Opportunity Backlog|A → B|A → B|`docs(po): rank discovery opportunities`|So sánh ít nhất 3 vấn đề và lý do chọn.|
|W1-02 Problem Statement|A → B|A → B|`docs(ba): clarify traveler pain points`|Nêu người gặp, bối cảnh, trở ngại và tác động.|
|W1-03 Target User / Persona|A → B|B → C|`docs(ux): map personas to tasks`|Tách giả định P1–P3 khỏi quan sát.|
|W1-04 Evidence of problem validation|D → C|A → B|`docs(research): summarize verified interviews`|Có mẫu ẩn danh, ngày, ghi nhận và nguồn thật.|
|W1-05 Business Goal & Expected Outcome|A → B|A → B|`docs(po): define measurable outcomes`|BG có cách tính, mục tiêu và nguồn đo.|
|W1-06 Initial Product Opportunity Canvas|A → B|A → B|`docs(po): connect opportunity to experiment`|Liên kết vấn đề, giả định, thí nghiệm và quyết định.|
|W2-01 Product Vision|A → B|A → B|`docs(po): align product vision`|Xác định người dùng và kết quả mong muốn.|
|W2-02 Value Proposition|B → D|A → B|`docs(ux): explain user value`|Đối chiếu cách cũ với luồng tìm và mở đường.|
|W2-03 PRD|A → B|A → B|`docs(ba): reconcile PRD with implemented scope`|Đối chiếu FR01–07, phạm vi và phần chưa xác minh.|
|W2-04 User Journey Map|B → D|B → C|`docs(ux): map search and route journeys`|Có bước, điểm vướng và nhánh GPS bị từ chối.|
|W2-05 Product Backlog|A → B|A → B|`docs(ba): prioritize MVP backlog`|Xác nhận Must/Should/Could và phụ thuộc.|
|W2-06 User Stories and Acceptance Criteria|A → B|A → B|`docs(ba): trace stories to acceptance cases`|Đối chiếu US-01..10 với TC, không trùng mã.|
|W2-07 UI/UX Prototype|B → D|B → C|`design(ux): refine interactive map flow`|Thử luồng chính, lỗi và quay lại trên mobile và desktop.|
|W2-08 Solution Architecture and Database Design|C → A|C → A|`docs(db): align ERD with data contracts`|So khóa, quan hệ và nguồn dữ liệu với backend.|
|W3-01 Development environment|C → A|C → A|`docs(dev): verify local setup`|Phiên bản, lockfile, lệnh và kết quả chạy thật.|
|W3-02 Repository and project structure|B → D|B → C|`docs(fe): map frontend entry points`|Đường dẫn router, bản đồ và service tồn tại tại SHA.|
|W3-03 Database and API foundation|C → A|C → A|`docs(api): verify place and favorite contracts`|Có request/response đã che dữ liệu và liên kết schema.|
|W3-04 Initial working application|B → D|B → C|`docs(fe): record initial smoke check`|Có SHA, URL và kết quả thao tác thật.|
|W3-05 Pull Requests and code review records|D → C|A → B|`docs(review): link pull requests and feedback`|Có URL review thật, phản hồi và commit sửa nếu có.|
|W4-01 Core MVP features|B → D|B → C|`docs(mvp): trace implemented features`|Mỗi tính năng có đường dẫn code, SHA và tình trạng AC.|
|W4-02 Integrated frontend and backend|C → A|C → A|`test(api): cover saved place round trip`|Kiểm tra lưu, tải lại, bỏ lưu qua backend thật.|
|W4-03 Test Cases and Test Data|D → C|B → C|`test(qa): cover missing place metadata`|Dữ liệu có và thiếu rating, kỳ vọng theo TC-04-B.|
|W4-04 Unit and Integration Test Results|D → C|C → A|`docs(qa): capture unit and integration runs`|Log có SHA, lệnh, số đạt, lỗi và ca bỏ qua.|
|W4-05 Updated technical documentation|C → A|C → A|`docs(architecture): record integration decisions`|Ghi thay đổi đã merge và lý do, không suy từ thiết kế.|
|W5-01 Test Execution Report|D → C|C → A|`docs(qa): report test execution`|20 ca phân biệt chưa chạy, đạt, lỗi, bị chặn.|
|W5-02 Defect Log|D → C|B → C|`docs(qa): track reproducible defects`|Từng lỗi có bước tái hiện, phiên bản, retest khi có.|
|W5-03 UAT Results|D → C|A → B|`docs(uat): summarize participant feedback`|Có tác vụ, người thử ẩn danh, quan sát và quyết định.|
|W5-04 Deployed MVP|C → A|C → A|`docs(release): verify deployed routes`|URL HTTPS, tải lại trực tiếp và SHA deploy xác minh được.|
|W5-05 Release Notes|C → A|C → A|`docs(release): summarize shipped changes`|Gắn tag thật, thay đổi, giới hạn, phương án khôi phục.|
|W5-06 Product Usage Guide|B → D|B → C|`docs(ux): verify user guide against UI`|Nhãn và thao tác khớp bản phát hành.|
|W6-01 Final Working Product|B → D|B → C|`docs(demo): verify final user journey`|Demo bản phát hành có bằng chứng luồng thành công và lỗi.|
|W6-02 Complete SDLC Artifact Repository|A → B|A → B|`docs(sdlc): index verified project evidence`|Tất cả liên kết có quyền xem và truy được nguồn.|
|W6-03 AI Skills Kit|D → C|C → A|`docs(ai): document skill evaluation`|Mỗi skill có đầu vào, đầu ra thật và review của người dùng.|
|W6-04 Product Value Assessment|A → B|A → B|`docs(po): evaluate product outcomes`|Có mẫu số, so sánh BG và giới hạn dữ liệu.|
|W6-05 Final Presentation|B → D|B → C|`docs(demo): prepare evidence based presentation`|Slide hoàn chỉnh, link demo và số liệu có nguồn.|
|W6-06 Team Retrospective|D → C|A → B|`docs(retro): record agreed improvements`|Có ý kiến thật, việc cải tiến, người theo dõi và hạn kiểm tra.|

## Ví dụ chia một thay đổi thực tế
Nếu có bằng chứng US-03 hiển thị kết quả cũ khi nhập liên tiếp, mở Issue kèm cách tái hiện và TC-03-B. Người B tạo nhánh fix/us-03-search-order, người C kiểm tra phản hồi đảo thứ tự. Nếu lỗi được xác nhận, sửa và thêm kiểm thử hồi quy trong cùng commit `fix(search): ignore stale place responses`. Nếu cần, ghi kết quả kiểm tra riêng trong PR. Nếu mã đang xử lý đúng, chỉ bổ sung kiểm thử còn thiếu. Không tạo lỗi để có commit sửa.

## Kiểm tra trước khi đóng
- [ ] Đã ghi đúng nhánh, SHA gốc và ngày kiểm tra.
- [ ] Có diff thực, không chứa bí mật hoặc dữ liệu người tham gia.
- [ ] Đã đối chiếu AC và ghi cả kết quả thất bại.
- [ ] Reviewer đã đọc thay đổi và ghi nhận xét của chính mình.
- [ ] Đã đính kèm liên kết thực tế và cập nhật trạng thái sau merge.

## Thứ tự thực hiện đan xen
Sử dụng [kế hoạch 9 vòng](interleaved-execution.md) cùng bảng phân công gốc. Mỗi vòng cân bằng bốn đầu việc, không áp đặt ngày hồi tố. Mỗi nhiệm vụ chỉ commit khi có thay đổi đã kiểm chứng.
