# W6-02 · Complete SDLC Artifact Repository

Rà trên `main` tại `0a70d2d` ngày 26/12/2026. Đã xác nhận 36/36 mã có file đầu ra mở được trong repo, theo số lượng từng tuần `6/8/5/5/6/6`. Bảng dưới đây nối từng giai đoạn với điều kiện còn thiếu. [Chỉ mục 36 đầu ra](../README.md)

| Giai đoạn | Điểm vào để kiểm hồ sơ | Minh chứng còn cần |
|---|---|---|
| W1 · Discovery | [Cơ hội và kiểm chứng](../W1/discovery.md) · [Persona](../sources/personas.md) | Phiếu phỏng vấn hoặc quan sát ẩn danh có ngày và mẫu số. |
| W2 · Define & Design | [PRD](../W2/PRD.md) · [Backlog và RTM](../sources/backlog.md) · [Figma/React](../W2/check.md) · [Kiến trúc](../W2/architecture.md) | Phạm vi phát hành Guest/FR07, Figma Present và token layer, schema đúng bản bàn giao. |
| W3 · Develop I | [Setup](../W3/setup.md) · [API](../W3/api.md) · [PR và review](../W3/review.md) | FE/BE và DB chạy chung trong môi trường được xác nhận, review thực tế cho bản nộp. |
| W4 · Develop II | [MVP](../W4/mvp.md) · [20 ca nghiệm thu](../W4/cases.md) · [Kết quả](../W4/results.md) | Kết quả tích hợp và nhánh chưa phủ ở TC-03, TC-08 và các AC liên quan. |
| W5 · Verify & Release | [QA](../W5/test-report.md) · [UAT](../W5/uat.md) · [Deploy](../W5/deploy.md) · [Release notes](../W5/release.md) | Kết quả UAT, log đủ phạm vi đã duyệt, URL/SHA bàn giao và quyết định release. |
| W6 · Validate & Showcase | [Bản demo](final.md) · [AI Skills Kit](skills/README.md) · [Giá trị](value.md) · [Slides](slides.md) · [Retro](retro.md) | Bàn giao bản tích hợp, dữ liệu giá trị từ người dùng, review nhóm và biên bản retro đã họp. |

## Dò một yêu cầu từ mục tiêu tới minh chứng

1. **Tìm kiếm**. `BG-01/BG-02` → `FR02` → `US-03` → `SCR-02/SCR-03` → [TC-03-A/B](../W4/cases.md#tc-03-a) → [SearchBar](../../../src/components/SearchBar.jsx) và [kiểm tra thứ tự phản hồi](../../../tests/browser/map.spec.js). Nhánh `Partial`/`Empty` và `canonicalId` còn mở.
2. **Đăng nhập và trở lại bản đồ**. `BG-03` → `FR06` → `US-07` → [TC-07-A/B](../W4/cases.md#tc-07-a) → [ProtectedRoute](../../../src/components/ProtectedRoute.jsx) và [test đăng nhập](../../../tests/browser/map.spec.js). Test hiện có kiểm lỗi đăng nhập và URL quay về, còn những tiêu chí tài khoản khác cần ca riêng.
3. **Yêu thích**. `BG-03` → `FR07` → `US-08` → [TC-08-A/B](../W4/cases.md#tc-08-a). PRD ghi tính năng ở backlog. Giữ đầu ra ở trạng thái chờ triển khai và kiểm chứng server khi được duyệt phạm vi.

## Điểm kiểm bàn giao hồ sơ

- Mở 36 link đầu ra và kiểm mã `Wn-xx`, nhóm tuần, tên file. Giữ SHA cho bằng chứng từ các repo tham chiếu. [Nguồn và phạm vi](../evidence/source-baseline.md)
- Khi gom hồ sơ nộp, mở repo bằng quyền tương đương người chấm và xác nhận riêng quyền xem Figma, biên bản UAT, video nếu có và môi trường deploy. Link nội bộ có thể kiểm tra trong Git, quyền xem tài liệu ngoài repo còn cần xác nhận với người chấm.
- Khi có review, UAT hoặc release thực, ghi URL, người xác nhận, ngày và SHA trong đầu ra tương ứng rồi cập nhật trạng thái ở chỉ mục.

## Hồ sơ theo người đọc

| Người dùng hồ sơ | Đi theo đường dẫn | Phần cần kiểm và ghi lại |
|---|---|---|
| Người chấm cần xem sản phẩm | [Slides](slides.md) → [Demo và SHA](final.md) → [Kết quả HTTP](../W5/deploy.md) | Bản đang thấy, môi trường, bước demo đã chạy và vị trí có kết quả phản hồi thử. |
| Người chấm cần xem phương pháp Agile | [Kế hoạch 36 đầu việc](../interleaved-execution.md) → [Quy ước đóng góp](../../../CONTRIBUTING.md) → [PR và review](../W3/review.md) → [Retro](retro.md) | Thẻ backlog, người nhận việc có xác nhận, thay đổi trong PR, nhận xét từ reviewer và hành động sau review. |
| BA/QA kiểm coverage | [PRD](../W2/PRD.md) → [RTM](../sources/backlog.md) → [Ca nghiệm thu](../W4/cases.md) → [Báo cáo QA](../W5/test-report.md) | Mỗi AC có mã, điều kiện xảy ra, môi trường, kết quả và phần chưa kiểm. Đối chiếu `Đạt một phần` với hiện trạng trên bản bàn giao. |
| UX/Dev tiếp nhận giao diện | [Đối chiếu Figma/React](../W2/check.md) → [Design system](../sources/design.md) → [Skill Figma](../../../.agents/skills/mapai-figma/SKILL.md) | Frame, trạng thái, viewport, component React, token nếu đọc được và điểm QA cần soi. |
| PO xem giá trị | [Cơ hội và persona](../W1/discovery.md) → [UAT](../W5/uat.md) → [Phép đo và phiếu lượt thử](value.md) | Số người/lượt, công cụ so sánh, kết quả theo mục tiêu, kết luận tương ứng với chất lượng dữ liệu. |

## Dò thêm luồng xuyên suốt nhiều vai trò

| Luồng | Chuỗi minh chứng | Ranh giới kết luận |
|---|---|---|
| Chỉ đường khi từ chối GPS | `BG-01 → FR05 → US-06 → BR-04 → SCR-04/PF-03` → [TC-06-A/B](../W4/cases.md#tc-06-a) → [DirectionsPanel](../../../src/components/DirectionsPanel.jsx) → [test API](../../../tests/map-api.test.js) | Test có payload và lỗi API giả lập. Cần quyền GPS, bản tích hợp và bằng chứng tuyến thật để chốt ca UI. |
| Trợ lý hỏi đáp | `BG-01/BG-02 → FR04 → US-05 → SCR-02/03/PF-02` → [TC-05-A/B](../W4/cases.md#tc-05-a) → [aiService](../../../src/services/aiService.js) | Code gọi `/ai/ask` và trả nhánh lỗi. Cần kiểm hội thoại mơ hồ, căn cứ gợi ý, tọa độ và thao tác mở địa điểm tại bản tích hợp. |
| Chất lượng bàn giao | `BG-04 → US-09/US-10 → TC-09-A/B, TC-10-A/B` → [test prototype](../../../tests/browser/prototype.spec.js) → [HTTP](../W5/deploy.md) | Ba viewport prototype đạt, còn bàn phím, React trên URL bàn giao và deep link là kiểm tra riêng. |

## Quy tắc điền một dòng minh chứng mới

| Trường | Nội dung phải đủ để người khác kiểm |
|---|---|
| Đầu ra và phạm vi | Mã W, FR/US/TC nếu có, nhánh đặt kỳ vọng và phiên bản repo hiện hành. |
| Nguồn | Tên repo, SHA đầy đủ hoặc ref xác định được, file hoặc node Figma, quyền xem tài liệu. Đối với release ghi cả URL và môi trường. |
| Thực thi | Người thực hiện, ngày/giờ, dữ liệu thử, lệnh hoặc thao tác, kỳ vọng, kết quả thực. |
| Giới hạn và quyết định | Fixture hay bản tích hợp, điều kiện chưa có, ai cần xác nhận và link issue/PR nếu đã mở. |

Khi một file có mặt nhưng minh chứng mới nằm trong kế hoạch hoặc fixture, giữ trạng thái tương ứng ở [chỉ mục](../README.md). Ví dụ có màn hình `/map` trong code và có test đăng nhập cục bộ là hai bằng chứng khác với việc người ngoài nhóm mở được URL deploy.
