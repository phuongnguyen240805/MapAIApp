# MapAI: kế hoạch đan xen theo 36 tiêu chí

Phiên bản PREPARE, không phải lịch đã xảy ra. Sáu nhóm W của checklist không đồng nghĩa sáu tuần đã làm. Mỗi vòng gồm bốn đầu việc độc lập, xen giữa bốn người. Không chạy việc phụ thuộc trước khi source/AC được xác nhận. Ưu tiên những việc thật đang thiếu, không tạo commit nếu không có diff.

A = PO/BA; B = FE/UX; C = API/DevOps; D = QA/SM. Bảng cân bằng 9 đầu việc/người (độ lớn thực tế cần ước lượng lại); các mã W và điều kiện lấy từ WORK.md. Người được phân công chỉ đóng góp bằng danh tính Git của chính họ, không giả lập lịch sử. Với PO/BA ownership, A duyệt scope dù người khác chuẩn bị bản phân tích. Review chéo A→B→C→D→A; đổi reviewer nếu xung đột.

| Vòng | Vai trò đề xuất | Mã | Công việc | Kiểm chứng sau khi làm | Message dự kiến nếu có diff |
|---|---|---|---|---|---|
| 1 | A | W1-01 | Opportunity Backlog | So sánh ít nhất 3 vấn đề và lý do chọn. | `docs(po): rank discovery opportunities` |
| 1 | B | W1-03 | Target User / Persona | Tách giả định P1–P3 khỏi quan sát. | `docs(ux): map personas to tasks` |
| 1 | C | W3-02 | Repository and project structure | Đường dẫn router, bản đồ và service tồn tại tại SHA. | `docs(fe): map frontend entry points` |
| 1 | D | W1-04 | Evidence of problem validation | Có mẫu ẩn danh, ngày, ghi nhận và nguồn thật. | `docs(research): summarize verified interviews` |
| 2 | A | W1-02 | Problem Statement | Nêu người gặp, bối cảnh, trở ngại và tác động. | `docs(ba): clarify traveler pain points` |
| 2 | B | W2-04 | User Journey Map | Có bước, điểm vướng và nhánh GPS bị từ chối. | `docs(ux): map search and route journeys` |
| 2 | C | W3-01 | Development environment | Phiên bản, lockfile, lệnh và kết quả chạy thật. | `docs(dev): verify local setup` |
| 2 | D | W1-05 | Business Goal & Expected Outcome | BG có cách tính, mục tiêu và nguồn đo. | `docs(po): define measurable outcomes` |
| 3 | A | W1-06 | Initial Product Opportunity Canvas | Liên kết vấn đề, giả định, thí nghiệm và quyết định. | `docs(po): connect opportunity to experiment` |
| 3 | B | W2-02 | Value Proposition | Đối chiếu cách cũ với luồng tìm và mở đường. | `docs(ux): explain user value` |
| 3 | C | W2-08 | Solution Architecture and Database Design | So khóa, quan hệ và nguồn dữ liệu với backend. | `docs(db): align ERD with data contracts` |
| 3 | D | W2-07 | UI/UX Prototype | Thử luồng chính, lỗi và quay lại trên mobile và desktop. | `design(ux): refine interactive map flow` |
| 4 | A | W2-01 | Product Vision | Xác định người dùng và kết quả mong muốn. | `docs(po): align product vision` |
| 4 | B | W3-04 | Initial working application | Có SHA, URL và kết quả thao tác thật. | `docs(fe): record initial smoke check` |
| 4 | C | W3-03 | Database and API foundation | Có request/response đã che dữ liệu và liên kết schema. | `docs(api): verify place and favorite contracts` |
| 4 | D | W3-05 | Pull Requests and code review records | Có URL review thật, phản hồi và commit sửa nếu có. | `docs(review): link pull requests and feedback` |
| 5 | A | W2-03 | PRD | Đối chiếu FR01–07, phạm vi và phần chưa xác minh. | `docs(ba): reconcile PRD with implemented scope` |
| 5 | B | W2-05 | Product Backlog | Xác nhận Must/Should/Could và phụ thuộc. | `docs(ba): prioritize MVP backlog` |
| 5 | C | W4-05 | Updated technical documentation | Ghi thay đổi đã merge và lý do, không suy từ thiết kế. | `docs(architecture): record integration decisions` |
| 5 | D | W2-06 | User Stories and Acceptance Criteria | Đối chiếu US-01..10 với TC, không trùng mã. | `docs(ba): trace stories to acceptance cases` |
| 6 | A | W6-02 | Complete SDLC Artifact Repository | Tất cả liên kết có quyền xem và truy được nguồn. | `docs(sdlc): index verified project evidence` |
| 6 | B | W4-01 | Core MVP features | Mỗi tính năng có đường dẫn code, SHA và tình trạng AC. | `docs(mvp): trace implemented features` |
| 6 | C | W4-02 | Integrated frontend and backend | Kiểm tra lưu, tải lại, bỏ lưu qua backend thật. | `test(api): cover saved place round trip` |
| 6 | D | W4-03 | Test Cases and Test Data | Dữ liệu có và thiếu rating, kỳ vọng theo TC-04-B. | `test(qa): cover missing place metadata` |
| 7 | A | W5-03 | UAT Results | Có tác vụ, người thử ẩn danh, quan sát và quyết định. | `docs(uat): summarize participant feedback` |
| 7 | B | W5-06 | Product Usage Guide | Nhãn và thao tác khớp bản phát hành. | `docs(ux): verify user guide against UI` |
| 7 | C | W4-04 | Unit and Integration Test Results | Log có SHA, lệnh, số đạt, lỗi và ca bỏ qua. | `docs(qa): capture unit and integration runs` |
| 7 | D | W5-02 | Defect Log | Từng lỗi có bước tái hiện, phiên bản, retest khi có. | `docs(qa): track reproducible defects` |
| 8 | A | W6-04 | Product Value Assessment | Có mẫu số, so sánh BG và giới hạn dữ liệu. | `docs(po): evaluate product outcomes` |
| 8 | B | W6-01 | Final Working Product | Demo bản phát hành có bằng chứng luồng thành công và lỗi. | `docs(demo): verify final user journey` |
| 8 | C | W5-04 | Deployed MVP | URL HTTPS, tải lại trực tiếp và SHA deploy xác minh được. | `docs(release): verify deployed routes` |
| 8 | D | W5-01 | Test Execution Report | 20 ca phân biệt chưa chạy, đạt, lỗi, bị chặn. | `docs(qa): report test execution` |
| 9 | A | W6-06 | Team Retrospective | Có ý kiến thật, việc cải tiến, người theo dõi và hạn kiểm tra. | `docs(retro): record agreed improvements` |
| 9 | B | W6-05 | Final Presentation | Slide hoàn chỉnh, link demo và số liệu có nguồn. | `docs(demo): prepare evidence based presentation` |
| 9 | C | W5-05 | Release Notes | Gắn tag thật, thay đổi, giới hạn, phương án khôi phục. | `docs(release): summarize shipped changes` |
| 9 | D | W6-03 | AI Skills Kit | Mỗi skill có đầu vào, đầu ra thật và review của người dùng. | `docs(ai): document skill evaluation` |

## Gate và cách chạy
- Vòng 1–4: tập hợp Discovery/PRD nguồn, kiểm chứng Figma, kiểm tra cấu hình code độc lập. Không chấm các giả thuyết là dữ liệu thật.
- Vòng 5–6: PO chốt PRD và backlog trước Dev; QA chốt test cases trước chạy test. W6-02 cập nhật index tài liệu theo bất kỳ vòng nào, không tuyên bố hoàn thành.
- Vòng 7–9: W4-04 + W5-02 và W5-01 phải hoàn thành trước release/UAT thực; các việc UAT/đo outcome luôn chờ backend và người tham gia. Vòng là queue, không phải deadline hay cam kết đồng thời.
- Nhánh đang có: docs/requirements-validation (A), feature/map-ux-improvements (B), test/integration-and-release (D); C có thể tạo nhánh chore/api-integration từ main khi được giao. Không dùng các nhánh này để giả lập lịch sử.
- Mỗi người chạy MODE=AUDIT trước, sau đó MODE=PREPARE ROLE=<A/B/C/D> ITEM=<mã>. Review diff rồi MODE=COMMIT bằng danh tính Git hiện tại. Push nhánh, mở PR vào main và review thật. Không force push hay sửa ngày.

## Ba việc có thể bắt đầu ngay
1. A: W1-01/W1-03: kiểm chứng giả định, ghi người thử ẩn danh, không tự điền khảo sát.
2. B: W3-04 hoặc W4-01: xác minh UI với demo account/test backend thật, đọc dev findings.
3. C/D: W3-01 và W5-02: xử lý lỗi lint hiện có, chạy npm ci/build/lint/test và bổ sung kết quả thật. W4-02 bị chặn đến khi có backend hợp lệ.

Đối chiếu chín vòng với [ba chặng 20/10–15/12/2026](evidence/review-window.md). Các vai trò vẫn chia đều chín đầu việc. Số commit thực phụ thuộc các thay đổi độc lập, kích thước công việc và kết quả review.

## Quyết định ngày 25/12/2026
Đã duyệt thực hiện patch xử lý lint (W3-01/W4-05/W5-02) như bước độc lập có thể làm ngay, không cần backend. Việc duyệt này chỉ cho phép triển khai thay đổi đã kiểm thử, không xác nhận nghiệm thu sản phẩm hoặc lịch sử các Sprint. Trình tự PR hiện tại: tài liệu kế hoạch → sửa frontend → chứng cứ QA. Các nhiệm vụ còn lại chỉ chuyển Done khi có diff, kết quả kiểm tra và review thực.
