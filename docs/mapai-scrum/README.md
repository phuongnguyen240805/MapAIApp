# MapAI · Theo dõi 36 đầu ra VKU

Rà soát trên `main` tại `ec6bf90`, cập nhật kiểm thử ngày 25/12/2026 và đối chiếu thêm đầu ra tuần 6 ngày 26/12/2026. [Đề cương](https://claude.ai/artifact/P4n5zVN9U6prFjyUQzEd36#week-2) · [Bằng chứng Git 20/10–15/12](evidence/review-window.md) · [Phân công nhóm](team-work-plan.md) · [Audit trước đó](evidence/coverage-2026-12-25.md).

**19 có minh chứng cho đầu ra, 14 có minh chứng một phần, 3 chờ dữ liệu thực tế.** Trạng thái mô tả bằng chứng trong repo. Các quyết định nghiệm thu thuộc nhóm và giảng viên.

## Tuần 1

| Mã | Đầu ra | Minh chứng | Đã có và phần cần bổ sung |
|---|---|---|---|
| W1-01 | [Opportunity Backlog](W1/discovery.md) | Có | Ba cơ hội được ưu tiên và có giả thuyết để kiểm chứng. |
| W1-02 | [Problem Statement](W1/discovery.md) | Có | Nêu người dùng, bối cảnh và việc phải nhập lại thông tin khi đổi ứng dụng. |
| W1-03 | [Target User / Persona](sources/personas.md) | Có | Có ba persona giả định và xác định P1 làm đối tượng ưu tiên. |
| W1-04 | [Evidence of problem validation](W1/discovery.md) | Một phần | Có nghiên cứu thứ cấp. Còn thiếu quan sát hoặc phỏng vấn người dùng có ngày và mẫu số. |
| W1-05 | [Business Goal & Expected Outcome](sources/BA.md) | Có | Có mục tiêu BG-01–04. Số đo thực tế được theo dõi ở W6-04. |
| W1-06 | [Initial Product Opportunity Canvas](W1/discovery.md) | Có | Có vấn đề, giả định, thử nghiệm và điều kiện quyết định. |

## Tuần 2

| Mã | Đầu ra | Minh chứng | Đã có và phần cần bổ sung |
|---|---|---|---|
| W2-01 | [Product Vision](W2/PRD.md) | Có | Tầm nhìn mô tả người dùng và hành trình tiếng Việt từ nhu cầu tới điểm đến. |
| W2-02 | [Value Proposition](W2/PRD.md) | Có | Mô tả giá trị của việc tìm, xem và mở đường trên cùng bản đồ. |
| W2-03 | [PRD](W2/PRD.md) | Một phần | Có FR01–07 và truy vết theo code. PO cần chốt phạm vi Guest và yêu thích trước phát hành. |
| W2-04 | [User Journey Map](sources/journey-features.md) | Có | Hành trình và điểm vướng đã được đặc tả. |
| W2-05 | [Product Backlog](sources/backlog.md) | Có | Có mức ưu tiên, ước lượng và mục ngoài MVP. PO cần chốt phạm vi phát hành ở W2-03. |
| W2-06 | [User Stories and Acceptance Criteria](sources/backlog.md) | Có | Có 10 story và 20 ca nghiệm thu. Kết quả thực thi nằm ở W5-01. |
| W2-07 | [UI/UX Prototype](W2/check.md) | Một phần | Đã xem bốn cụm Figma và chạy tìm → chi tiết → tuyến mẫu trên ba viewport. Còn thiếu kiểm tra luồng khác và Figma Present. |
| W2-08 | [Solution Architecture and Database Design](W2/architecture.md) | Một phần | Có ERD và schema tham chiếu ghim SHA. Còn thiếu xác minh schema của môi trường bàn giao. |

## Tuần 3

| Mã | Đầu ra | Minh chứng | Đã có và phần cần bổ sung |
|---|---|---|---|
| W3-01 | [Development environment](W3/setup.md) | Có | Cài theo lockfile, build và lint chạy được. Lint còn bốn cảnh báo. |
| W3-02 | [Repository and project structure](W3/structure.md) | Có | Chỉ rõ entry point, router, cấu trúc module và nguồn import. |
| W3-03 | [Database and API foundation](W3/api.md) | Một phần | Đã đối chiếu mã client, controller và migration từ repo tham chiếu. Cần chạy trên backend được xác nhận. |
| W3-04 | [Initial working application](W3/smoke.md) | Có | Ứng dụng render và quay lại bản đồ sau khi đăng nhập với API giả lập trên Edge. |
| W3-05 | [Pull Requests and code review records](W3/review.md) | Một phần | Có PR nguồn và ba PR MapAIApp. Còn thiếu review submission của thành viên. |

## Tuần 4

| Mã | Đầu ra | Minh chứng | Đã có và phần cần bổ sung |
|---|---|---|---|
| W4-01 | [Core MVP features](W4/mvp.md) | Một phần | Có code FR01–06 và kiểm một phần trên browser. FR07 yêu thích và AC còn lại chưa đủ. |
| W4-02 | [Integrated frontend and backend](W4/integration.md) | Một phần | Có các bài kiểm service và browser với fixture. Cần đúng FE/BE SHA và môi trường thật. |
| W4-03 | [Test Cases and Test Data](W4/cases.md) | Có | Có 20 ca và dữ liệu mẫu. Code test chạy lại dùng dữ liệu giả lập. |
| W4-04 | [Unit and Integration Test Results](W4/results.md) | Một phần | Có 7 kiểm thử Node và 5 kiểm thử browser đạt. Cần bổ sung lần chạy tích hợp với backend thật. |
| W4-05 | [Updated technical documentation](W4/changes.md) | Có | Có tài liệu kiến trúc, API, thay đổi chuyển hướng và hướng dẫn chạy test. |

## Tuần 5

| Mã | Đầu ra | Minh chứng | Đã có và phần cần bổ sung |
|---|---|---|---|
| W5-01 | [Test Execution Report](W5/test-report.md) | Một phần | Có kết quả theo ca và phạm vi đã chạy. Cần chạy đủ 20 TC để kết luận nghiệm thu. |
| W5-02 | [Defect Log](W5/bugs.md) | Có | Có cách tái hiện, SHA sửa và kết quả kiểm lại cho ô tìm kiếm và chuyển hướng. |
| W5-03 | [UAT Results](W5/uat.md) | Chờ | Cần kết quả từ người dùng thử và quyết định chấp nhận. |
| W5-04 | [Deployed MVP](W5/deploy.md) | Một phần | URL tham chiếu có trang chủ 200. Đường dẫn trực tiếp trả 404 và chưa xác minh SHA bàn giao. |
| W5-05 | [Release Notes](W5/release.md) | Một phần | Có ghi chú ứng viên phát hành. Repo chưa có tag hoặc xác nhận phát hành. |
| W5-06 | [Product Usage Guide](W5/guide.md) | Có | Có hướng dẫn theo code và lối chạy prototype bằng dữ liệu mẫu. |

## Tuần 6

| Mã | Đầu ra | Minh chứng | Đã có và phần cần bổ sung |
|---|---|---|---|
| W6-01 | [Final Working Product](W6/final.md) | Một phần | Có bản FE build được, ma trận FR01–07, kịch bản đi luồng chính và lỗi, test fixture và mẫu xác nhận bàn giao. Bản tích hợp và xác nhận bàn giao còn chờ. |
| W6-02 | [Complete SDLC Artifact Repository](W6/index.md) | Một phần | Có chỉ mục từ sáu giai đoạn, cách tra theo người đọc, sáu chuỗi truy vết và mẫu ghi minh chứng. Cần xác nhận quyền xem tài liệu ngoài repo và đầu ra thực thi còn thiếu. |
| W6-03 | [AI Skills Kit](W6/skills/README.md) | Có | Sáu skill có ví dụ sát dự án và hướng dẫn bàn giao. Có bài kiểm chứng US-03 và bài dùng lại kit cho US-06. Review độc lập của nhóm còn chờ. |
| W6-04 | [Product Value Assessment](W6/value.md) | Chờ | Có đề A/B, bảng phân thứ tự, mẫu lượt và cách tính chỉ số. Cần lượt thử thật và số đo của cả hai công cụ. |
| W6-05 | [Final Presentation](W6/slides.md) | Có | Có 10 slide Marp, [lời dẫn theo slide và hỏi đáp](W6/presenter-guide.md), phương án demo dự phòng. Nhóm cần duyệt và diễn tập. |
| W6-06 | [Team Retrospective](W6/retro.md) | Chờ | Có dữ liệu đầu vào, kịch bản họp 40 phút, câu hỏi và đề xuất R-A/B/C theo vấn đề của MapAI. Cần họp, quyết định, người nhận và hạn kiểm thực tế. |
