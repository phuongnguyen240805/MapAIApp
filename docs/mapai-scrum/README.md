# MapAI · Theo dõi 36 đầu ra VKU
[Đề cương](https://claude.ai/artifact/P4n5zVN9U6prFjyUQzEd36#week-2) · [Cách chia PR](GIT.md) · [Thiết kế gốc](sources/design.md) · [PAD](sources/PAD.md)

Đây là baseline rà soát thực ngày 25/12/2026. [Nguồn và giới hạn](evidence/source-baseline.md) · [Cửa sổ minh chứng](evidence/review-window.md). [Kế hoạch đan xen](interleaved-execution.md) · [Audit theo từng tiêu chí](evidence/coverage-2026-12-25.md). Chín tài liệu nguồn từ ZIP được chuẩn hóa tên và tham chiếu chính. Phần bổ sung do AI soạn cần nhóm duyệt. Các ô trống chưa có bằng chứng nghiệm thu. Ghi người thực hiện, link và SHA khi có. Chỉ đếm các mục đã duyệt khi tính tỷ lệ nội bộ.

## Tuần 1

|Mã|Đầu ra|Tình trạng|Người làm|Issue / PR / minh chứng|
|---|---|---|---|---|
|W1-01|[Opportunity Backlog](W1/discovery.md)|Chờ duyệt| | |
|W1-02|[Problem Statement](W1/discovery.md)|Chờ duyệt| | |
|W1-03|[Target User / Persona](sources/personas.md)|Chờ duyệt| | |
|W1-04|[Evidence of problem validation](W1/discovery.md)|Chờ bổ sung| | |
|W1-05|[Business Goal & Expected Outcome](sources/BA.md)|Chờ duyệt| | |
|W1-06|[Initial Product Opportunity Canvas](W1/discovery.md)|Chờ duyệt| | |

## Tuần 2

|Mã|Đầu ra|Tình trạng|Người làm|Issue / PR / minh chứng|
|---|---|---|---|---|
|W2-01|[Product Vision](W2/PRD.md)|Chờ duyệt| | |
|W2-02|[Value Proposition](W2/PRD.md)|Chờ duyệt| | |
|W2-03|[PRD](W2/PRD.md)|Chờ duyệt| | |
|W2-04|[User Journey Map](sources/journey-features.md)|Chờ duyệt| | |
|W2-05|[Product Backlog](sources/backlog.md)|Chờ duyệt| | |
|W2-06|[User Stories and Acceptance Criteria](sources/backlog.md)|Chờ duyệt| | |
|W2-07|[UI/UX Prototype](W2/prototype.html)|Chờ bổ sung| | |
|W2-08|[Solution Architecture and Database Design](W2/architecture.md)|Chờ bổ sung| | |

## Tuần 3

|Mã|Đầu ra|Tình trạng|Người làm|Issue / PR / minh chứng|
|---|---|---|---|---|
|W3-01|[Development environment](W3/setup.md)|Build PASS; lint exit 0 (4 warnings)| | |
|W3-02|[Repository and project structure](W3/structure.md)|Có snapshot code| | |
|W3-03|[Database and API foundation](W3/api.md)|Có API client; DB chưa xác minh| | |
|W3-04|[Initial working application](W3/smoke.md)|Build và HTTP smoke PASS; UI chưa chạy| | |
|W3-05|[Pull Requests and code review records](W3/review.md)|PR nguồn ngoài kỳ; review chưa xác minh| | |

## Tuần 4

|Mã|Đầu ra|Tình trạng|Người làm|Issue / PR / minh chứng|
|---|---|---|---|---|
|W4-01|[Core MVP features](W4/mvp.md)|Có FR01–06 FE; FR07 thiếu| | |
|W4-02|[Integrated frontend and backend](W4/integration.md)|Chưa chạy tích hợp| | |
|W4-03|[Test Cases and Test Data](W4/cases.md)|20 ca dự kiến| | |
|W4-04|[Unit and Integration Test Results](W4/results.md)|4 unit PASS; integration chưa chạy| | |
|W4-05|[Updated technical documentation](W4/changes.md)|Tài liệu cập nhật hôm nay| | |

## Tuần 5

|Mã|Đầu ra|Tình trạng|Người làm|Issue / PR / minh chứng|
|---|---|---|---|---|
|W5-01|[Test Execution Report](W5/test-report.md)|Có log kỹ thuật; 20 AC chưa chạy| | |
|W5-02|[Defect Log](W5/bugs.md)|Đã xử lý 6 lỗi; còn 4 warnings/quality| | |
|W5-03|[UAT Results](W5/uat.md)|Chưa UAT| | |
|W5-04|[Deployed MVP](W5/deploy.md)|Chưa xác minh deploy| | |
|W5-05|[Release Notes](W5/release.md)|Ghi chú import; chưa phát hành| | |
|W5-06|[Product Usage Guide](W5/guide.md)|Hướng dẫn nháp| | |

## Tuần 6

|Mã|Đầu ra|Tình trạng|Người làm|Issue / PR / minh chứng|
|---|---|---|---|---|
|W6-01|[Final Working Product](W6/final.md)|Build PASS; chưa nghiệm thu| | |
|W6-02|[Complete SDLC Artifact Repository](W6/index.md)|Mục lục toàn bộ 36 mục| | |
|W6-03|[AI Skills Kit](../../.agents/skills/)|6 skill hướng dẫn; chờ review| | |
|W6-04|[Product Value Assessment](W6/value.md)|Chưa có số đo| | |
|W6-05|[Final Presentation](W6/slides.md)|Dàn ý; chưa duyệt slide| | |
|W6-06|[Team Retrospective](W6/retro.md)|Phiếu retro; chưa có sự kiện| | |

## Cần kiểm tra thêm

- Evidence of problem validation — Thu quan sát theo phiếu, đính kèm bằng chứng ẩn danh và kết luận.
- UI/UX Prototype — Mô phỏng tìm, xem và mở đường. Bổ sung luồng AI, tài khoản, lưu và lỗi theo sources/design.md.
- Solution Architecture and Database Design — Duyệt mô hình đề xuất và so với schema backend.
- Test Execution Report — Điền kết quả từng ca trên bản build cụ thể.
- AI Skills Kit — Chạy thử PO, BA, Dev, QA. Ghi đầu vào, đầu ra, người kiểm tra và thay đổi sau góp ý.
