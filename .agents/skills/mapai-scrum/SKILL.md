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
