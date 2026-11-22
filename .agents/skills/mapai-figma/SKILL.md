---
name: mapai-figma
description: Đối chiếu thiết kế MapAI, chuẩn hóa token và mô tả giao diện trước khi triển khai hoặc review.
---
# MapAI Figma / UX
## Đầu vào
- [Design system và prototype](../../../docs/mapai-scrum/sources/design.md).
- [PRD](../../../docs/mapai-scrum/W2/PRD.md), [journey](../../../docs/mapai-scrum/sources/journey-features.md), [prototype minh họa](../../../docs/mapai-scrum/W2/prototype.html).
- File Figma do nhóm cung cấp, node 18:1688. Chỉ mở được khi có quyền; không giả lập kết quả kiểm tra frame.
## Quy trình
1. Xác định SCR, PF, component DS và US/AC tương ứng; phân biệt tài liệu thiết kế mục tiêu với code snapshot.
2. So màu, chữ, spacing, breakpoint, trạng thái loading/empty/error và focus. Kiểm tra 390×844, 1024×768, 1440×900. Giữ attribution và điều hướng bàn phím.
3. Kiểm tra luồng map → search → detail → route, AI, đăng nhập. Không gọi việc chưa có code là đã triển khai.
4. Ghi frame/node, ảnh hoặc link, sai khác, hướng sửa, tiêu chí QA. Nếu quyền Figma thiếu, báo chưa kiểm chứng và dùng tài liệu gốc, không sửa file Figma.
## Đầu ra
Bảng SCR/US | frame/source | trạng thái | sai khác | AC | người review thực tế; bàn giao cho BA/Dev/QA, chờ quyết định.
