---
name: mapai-figma
description: Đối chiếu thiết kế MapAI, chuẩn hóa token và mô tả giao diện trước khi triển khai hoặc review.
---
# MapAI Figma / UX
## Đầu vào
- [Design system và prototype](../../../docs/mapai-scrum/sources/design.md).
- [PRD](../../../docs/mapai-scrum/W2/PRD.md), [journey](../../../docs/mapai-scrum/sources/journey-features.md), [prototype minh họa](../../../docs/mapai-scrum/W2/prototype.html).
- [Đối chiếu node 18:1688](../../../docs/mapai-scrum/W2/check.md) ghi bốn cụm Web Trang chủ, Tài khoản, Bản đồ và Quản trị cùng đường dẫn React.
## Quy trình
1. Xác định SCR, PF, component DS và US/AC tương ứng; phân biệt tài liệu thiết kế mục tiêu với code snapshot.
2. So màu, chữ, spacing, breakpoint, trạng thái loading/empty/error và focus. Kiểm tra 390×844, 1024×768, 1440×900. Giữ attribution và điều hướng bàn phím.
3. Kiểm tra luồng map → search → detail → route, AI, đăng nhập. Không gọi việc chưa có code là đã triển khai.
4. Ghi frame/node, ảnh hoặc link, sai khác, hướng sửa và tiêu chí QA. Nếu chỉ xem được canvas, ghi mức quan sát bố cục. Chỉ ghi thông số token và trạng thái tương tác sau khi đã đọc layer hoặc chạy prototype. Đề xuất sửa qua handoff và xác nhận phạm vi trước khi chỉnh file thiết kế.
## Đầu ra
Bảng SCR/US | frame/source | trạng thái | sai khác | AC | người review thực tế; bàn giao cho BA/Dev/QA, chờ quyết định.
