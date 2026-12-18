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
