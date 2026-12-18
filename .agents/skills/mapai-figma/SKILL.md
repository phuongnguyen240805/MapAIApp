---
name: mapai-figma
description: Đối chiếu frame Figma với React MapAI và bàn giao sai khác về bố cục, token, trạng thái hoặc luồng cho Dev và QA.
---
# MapAI · Figma và UX

## Đầu vào

- [Design system và prototype](../../../docs/mapai-scrum/sources/design.md).
- [PRD](../../../docs/mapai-scrum/W2/PRD.md), [journey](../../../docs/mapai-scrum/sources/journey-features.md), [prototype minh họa](../../../docs/mapai-scrum/W2/prototype.html).
- [Đối chiếu node 18:1688](../../../docs/mapai-scrum/W2/check.md) ghi bốn cụm Web Trang chủ, Tài khoản, Bản đồ và Quản trị cùng đường dẫn React.

## Quy trình

1. Xác định SCR, PF, component DS và US/AC tương ứng. Ghi rõ phần mô tả thiết kế và phần đã đối chiếu với snapshot frontend.
2. Chọn màn hình và trạng thái theo yêu cầu. Khi kiểm responsive, dùng 390×844, 1024×768 và 1440×900. Kiểm tra màu, chữ, spacing và focus theo mức truy cập. Giữ attribution và điều hướng bàn phím khi sửa.
3. Đối chiếu nhánh thành công và trạng thái loading, rỗng hoặc lỗi của luồng đang xét. Ghi trạng thái mới chỉ mô tả trên thiết kế là chưa xác minh trên React.
4. Ghi frame/node, ảnh hoặc link, sai khác, hướng sửa và tiêu chí QA. Nếu chỉ xem được canvas, ghi mức quan sát bố cục. Chỉ ghi thông số token và trạng thái tương tác sau khi đã đọc layer hoặc chạy prototype. Đề xuất sửa qua handoff và xác nhận phạm vi trước khi chỉnh file thiết kế.

## Bàn giao

Ghi SCR/US, frame, viewport, trạng thái, sai khác, AC và mục cần xác nhận. Ví dụ với SCR-02 của US-03, nối cụm Web - Bản đồ với `MapPage` và `SearchBar`. Ghi riêng phần đo token theo layer. [Bài kiểm chứng US-03](../../../docs/mapai-scrum/W6/skills/README.md)

## Handoff theo màn hình MapAI

| Màn hình cần review | Đối chiếu React | Trạng thái cần ghi |
|---|---|---|
| SCR-02/03 · Bản đồ, tìm và chi tiết | [MapPage](../../../src/pages/MapPage.jsx) · [SearchBar](../../../src/components/SearchBar.jsx) · [PlaceDetailPanel](../../../src/components/PlaceDetailPanel.jsx) | Loading, gợi ý, rỗng, lỗi, focus và thẻ chi tiết có nhãn nguồn. Ghi riêng trạng thái chỉ có trong thiết kế và trạng thái đã thấy trên code chạy. |
| SCR-04 · Chỉ đường | [DirectionsPanel](../../../src/components/DirectionsPanel.jsx) · [MapLibreView](../../../src/components/MapLibreView.jsx) | Điểm đầu nhập tay khi từ chối GPS, điểm đích đã chọn, phương tiện, tuyến tải lỗi và khả năng thao tác trên mobile. |
| SCR-05/06 · Tài khoản | [Login](../../../src/pages/Login.jsx) · [Register](../../../src/pages/Register.jsx) | Nhãn trường, thông báo lỗi, thứ tự Tab và quay về URL yêu cầu sau đăng nhập. Đối chiếu với TC-07 trước khi bàn giao. |

Một dòng bàn giao gồm node ID chi tiết, đường dẫn React, viewport, trạng thái, quan sát, sai khác và AC để QA kiểm. Ví dụ FR05 cần input điểm đầu còn dùng được sau khi từ chối GPS ở `390×844`. Nếu dữ liệu nguồn chỉ cho xem canvas, gắn trạng thái `Đã xem bố cục` và để mục token/Present chờ lượt có quyền xem layer.
