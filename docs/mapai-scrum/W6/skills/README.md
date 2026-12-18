# W6-03 · AI Skills Kit

Đề cương yêu cầu bộ skill có thể tái sử dụng cho PO, BA, Developer và QA. MapAI bổ sung Figma và Scrum. Bản dùng chung của cả sáu skill nằm trong `.agents/skills/`. Mở file theo vai trò, cung cấp mã đầu việc và nguồn có sẵn, rồi kiểm đầu ra theo AC hoặc quyết định cần hỗ trợ. [Đề cương tuần 6](https://claude.ai/artifact/P4n5zVN9U6prFjyUQzEd36#week-6) · [Hướng dẫn chọn skill](../../../../AGENTS.md)

## Bài kiểm chứng US-03

Rà soát ngày 25–26/12/2026 trên mã tại `4f6fe49`. Bài thử kit dùng luồng tìm kiếm địa điểm khi hai truy vấn trả về đảo thứ tự để xác định phần còn thiếu trước khi nghiệm thu `US-03`. Bảng ghi đầu vào, kết quả rà soát và điểm để thành viên kiểm lại theo từng vai trò.

| Skill | Đầu vào | Đầu ra của lượt rà soát | Điểm để kiểm lại |
|---|---|---|---|
| [PO](../../../../.agents/skills/mapai-po/SKILL.md) | P1, cơ hội O1 và mục tiêu BG-01. [Discovery](../../W1/discovery.md) · [Mục tiêu BG](../../sources/BA.md) | Đề xuất ưu tiên luồng tìm → chi tiết → chỉ đường. Phép đo là số lượt P1 tự hoàn thành mà không nhập lại đích đến chia cho tổng lượt thử. Chưa có số đo người dùng. | Xác nhận mẫu, cách lấy số liệu gốc và ưu tiên với PO. |
| [BA](../../../../.agents/skills/mapai-ba/SKILL.md) | FR02 và RTM của US-03. [PRD](../../W2/PRD.md) · [Backlog và RTM](../../sources/backlog.md) | BG-01/02 → FR02 → US-03 → SCR-02/03, PF-01 → TC-03-A/B. Trong TC-03-B, tách kỳ vọng kết quả cũ không ghi đè UI và kỳ vọng phân biệt `Partial` với `Empty`. | Xác nhận cả hai nhánh vẫn có tiêu chí và điều kiện test riêng. |
| [Figma](../../../../.agents/skills/mapai-figma/SKILL.md) | Biên bản quan sát Figma node `18:1688`, cụm Web - Bản đồ. [Đối chiếu](../../W2/check.md) | SCR-02 nối với `MapPage` và `SearchBar`. Ghi các trạng thái cần bàn giao là đang tải, có gợi ý, rỗng và lỗi. Mức đối chiếu Figma hiện có là bố cục tổng quan. | Kiểm trạng thái theo frame chi tiết, focus, viewport và token khi có quyền xem layer hoặc Present. |
| [Dev](../../../../.agents/skills/mapai-dev/SKILL.md) | [SearchBar](../../../../src/components/SearchBar.jsx) · [Hợp đồng API](../../W3/api.md) | `SearchBar` đặt `isCurrentQuery` thành `false` khi effect được dọn dẹp. Guard này chặn phản hồi cũ cập nhật kết quả, thông báo lỗi và trạng thái tải của truy vấn mới. | Đọc cleanup và chạy ca đua phản hồi trong [map.spec.js](../../../../tests/browser/map.spec.js). |
| [QA](../../../../.agents/skills/mapai-qa/SKILL.md) | [TC-03-A/B](../../W4/cases.md), test API và trình duyệt dùng fixture. | Gợi ý của truy vấn cũ bị giữ lại cho đến khi truy vấn mới hiển thị. Test kiểm kết quả mới vẫn hiện, kết quả cũ vắng mặt và thao tác xóa dọn gợi ý. Coverage hiện có cho nhánh đảo thứ tự của TC-03-B. | Chạy lại ca trên fixture. Bổ sung môi trường/dữ liệu để kiểm `Partial`/`Empty` và đồng bộ `canonicalId` của TC-03-A. |
| [Scrum](../../../../.agents/skills/mapai-scrum/SKILL.md) | Checklist, kế hoạch và kết quả phân tích TC-03-A/B. [Kế hoạch](../../interleaved-execution.md) | Đề xuất demo phần tìm kiếm đã có minh chứng và giữ yêu cầu kiểm nhãn nguồn, `canonicalId` và `Partial`/`Empty` trong công việc còn mở. | Xác nhận người nhận việc và ghi quyết định tại sprint review của nhóm. |

## Kiểm tra kit và duyệt nhóm

- Mỗi skill có tình huống sử dụng, nguồn đầu vào, các bước xử lý và đầu ra cần bàn giao. Bài US-03 liên kết sáu đầu ra với tài liệu, code và test có sẵn trong repo.
- `npm test` đạt 7/7 với Node.js 24.19.0. `npm run test:browser -- --workers=1` đạt 5/5 ngày 26/12/2026 trên Edge 159.0.4402.78, gồm ca đảo thứ tự phản hồi `TC-03-B`. Playwright chạy với API giả lập và prototype dữ liệu mẫu. [Test API](../../../../tests/map-api.test.js) · [Test bản đồ](../../../../tests/browser/map.spec.js) · [Test prototype](../../../../tests/browser/prototype.spec.js)
- Thành viên nhóm chạy lại phần phụ trách trên cùng SHA, ghi đầu vào đã dùng, link đầu ra và nhận xét cụ thể. Người review xác nhận phần cần sửa hoặc phần chấp nhận được trên PR hay biên bản thật.
- Kit và lượt rà soát đã có trong repo. Kết quả review độc lập của nhóm đang chờ.
