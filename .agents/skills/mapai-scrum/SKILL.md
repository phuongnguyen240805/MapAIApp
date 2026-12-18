---
name: mapai-scrum
description: Lập kế hoạch sprint MapAI, liên kết increment với checklist và tổng hợp sprint review hoặc retro từ ghi chép thật.
---
# MapAI · Scrum

## Đầu vào

Nhận Sprint Goal, backlog ưu tiên, capacity đã xác nhận, Definition of Done và các ref PR/SHA/test. [Kế hoạch thực thi](../../../docs/mapai-scrum/interleaved-execution.md) · [Bảng phân công](../../../docs/mapai-scrum/team-work-plan.md)

## Cách làm

1. Chọn story và mã checklist gắn với Sprint Goal. Ghi đầu vào, impediment và người phụ trách đã nhận việc.
2. Link AC, test và increment khi chuyển việc sang review. Nếu mới kiểm một nhánh, ghi phần đã có minh chứng và phần vẫn mở trước khi xét Done.
3. Khi có review hoặc retro thật, ghi quyết định theo biên bản và hành động cải tiến đã được nhận cùng hạn kiểm lại. Tách mốc kế hoạch khỏi ngày diễn ra và nơi lưu minh chứng.

## Bàn giao

Trả về Sprint Goal, mã việc, trạng thái, PR/SHA/test và quyết định hoặc blocker. Ví dụ với US-03, ghi nhánh phản hồi đảo thứ tự có minh chứng fixture và nhánh `Partial`/`Empty` còn mở. [Bài kiểm chứng US-03](../../../docs/mapai-scrum/W6/skills/README.md)

## Điều phối các đầu ra bàn giao

| Đầu ra | Bằng chứng cần gom | Điểm kiểm trước khi đề xuất Done |
|---|---|---|
| W6-01 và W6-05 · Demo, slides | URL và SHA, phạm vi FR01–07, kết quả QA, demo tích hợp hoặc phương án prototype. [Kịch bản demo](../../../docs/mapai-scrum/W6/final.md) · [Slides](../../../docs/mapai-scrum/W6/slides.md) | PO xác nhận phạm vi, QA kiểm direct URL và luồng chính. Giữ rõ phần prototype, fixture và bản chạy thật khi trình bày. |
| W6-02 và W6-03 · Hồ sơ, skills | Mã checklist, BG/US/TC, nguồn, PR/test và link output theo vai trò. [Chỉ mục](../../../docs/mapai-scrum/W6/index.md) · [Bài US-03](../../../docs/mapai-scrum/W6/skills/README.md) | Người review mở đúng SHA, kiểm link, ca test và phần còn phụ thuộc quyền truy cập. Ghi tên người thực sự kiểm. |
| W6-04 và W6-06 · Giá trị, retro | Phiếu người dùng ẩn danh, mẫu số, phép so với cách dùng hiện tại, nhận xét và hành động retro. [Phiếu giá trị](../../../docs/mapai-scrum/W6/value.md) · [Khung retro](../../../docs/mapai-scrum/W6/retro.md) | Chốt việc tiếp theo sau khi có dữ liệu. Ghi ngày họp, người nhận action và tiêu chí kiểm lại từ quyết định thật. |

Dùng một dòng theo dõi gồm `mã checklist/US`, `increment có thể mở`, `điều kiện còn thiếu`, `người đã nhận` và `mốc kiểm lại`. Ví dụ route `/map` trả `404` là blocker của bàn giao W6-01 trên URL tham chiếu. Build thành công và demo prototype vẫn được ghi làm minh chứng riêng.

## Ví dụ điều phối một vòng chốt demo

**Sprint Goal đề xuất.** Đưa luồng P1 từ tìm đến mở tuyến lên bản tích hợp có thể trình diễn, với bằng chứng về URL trực tiếp, quyền GPS và đúng đích. Nối mục tiêu với `W6-01`, `W6-05`, `US-03` và `US-06`. [Kịch bản demo](../../../docs/mapai-scrum/W6/final.md) · [Phân công](../../../docs/mapai-scrum/team-work-plan.md)

| Điều kiện | Cách xử lý trong sprint | Tiêu chí mời review |
|---|---|---|
| URL tham chiếu mở trang chủ và `/map` trả 404 | Tạo công việc kiểm route trực tiếp và xác nhận bản deploy, gắn kết quả HTTP. Trong lúc chờ, chuẩn bị demo prototype cho W6-05. | Dẫn URL, thời điểm, status, SHA FE/BE và kết quả reload ở `/map` và `/login`. |
| TC-03-B đạt fixture khi chạy riêng sau timeout | Ghi phần đã kiểm, lượt timeout và cách tái kiểm. Giữ nhánh `Partial`/`Empty` và `canonicalId` là việc còn mở. | Hai nhánh đủ dữ liệu, kết quả tách biệt, trace và SHA của lượt test. |
| US-06 có code và test payload, chưa kiểm GPS bị từ chối ở bản bàn giao | Cùng QA chia việc thành payload, UI và môi trường tích hợp. Cho QA kiểm lại nhánh từ chối GPS trước khi trình PO. | Kết quả điểm thủ công, đúng đích/phương tiện, lỗi tuyến và bằng chứng trên cùng bản. |
| Chưa có dữ liệu UAT và retro | Sau review tích hợp, chốt buổi thử theo kế hoạch giá trị và đưa quan sát vào retro. | Có số lượt, phiếu ẩn danh, quyết định cải tiến, người nhận và ngày xem lại. |

### Khi chuyển trạng thái

- `In progress` khi đã có người nhận và đầu vào cần làm. `Blocked` kèm điều kiện thiếu và bước tiếp theo có thể kiểm được. `Review` khi reviewer có đúng ref, kịch bản và minh chứng. `Done` theo AC, mức kiểm và quy trình nhóm đã chốt.
- Khi sprint có ba thành viên, chọn cột ba người ở kế hoạch phân công và hỏi ai phụ trách, ai review phần đó. Nếu công việc cần chuyên môn chéo, chia kết quả có thể review độc lập theo BA, FE hoặc QA.
- Sau sprint review, cập nhật backlog theo quyết định có thật. Trong retro, lấy kết quả đã thu, chọn thử nghiệm cải tiến có thời hạn và đối chiếu hiệu quả ở lần review sau. [Khung retro MapAI](../../../docs/mapai-scrum/W6/retro.md)
