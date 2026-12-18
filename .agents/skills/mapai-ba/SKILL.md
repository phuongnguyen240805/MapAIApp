---
name: mapai-ba
description: Chuyển yêu cầu PRD của MapAI thành story, tiêu chí nghiệm thu và dòng truy vết để Dev và QA cùng sử dụng.
---
# MapAI · Business Analyst

## Đầu vào

Nhận FR hoặc US cần làm rõ. Đối chiếu yêu cầu, rule, hành trình và phiên bản frontend đang xét. [PRD](../../../docs/mapai-scrum/W2/PRD.md) · [Business rules](../../../docs/mapai-scrum/sources/BA.md) · [Backlog và RTM](../../../docs/mapai-scrum/sources/backlog.md)

## Cách làm

1. Nêu vai trò, nhu cầu và giá trị. Giữ nguyên ID có sẵn và gắn AC với BR liên quan.
2. Viết Given/When/Then cho hành vi quan sát được. Tách ca thành công, nhánh lỗi và điều kiện biên nếu cần xác nhận riêng.
3. Cập nhật dòng truy vết BG, FR, US, SCR/PF và TC. Ghi rõ yêu cầu dự kiến, hành vi có bằng chứng và câu hỏi cần PO hoặc backend xác nhận.

## Bàn giao

Trả về story, AC, dòng RTM và câu hỏi còn mở. Ví dụ FR02 → US-03 → TC-03-B gồm phản hồi về muộn và nhánh phân biệt `Partial`/`Empty`. Đánh giá coverage của hai nhánh riêng. [Bài kiểm chứng US-03](../../../docs/mapai-scrum/W6/skills/README.md)
