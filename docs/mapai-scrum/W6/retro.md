# W6-06 · Team Retrospective

## Dữ liệu đầu vào ngày 26/12/2026

Đây là phần chuẩn bị từ đợt rà repo, build, test và HTTP. Cuộc họp nhóm và xác nhận người nhận việc đang chờ.

| Quan sát có minh chứng | Thử nghiệm cải tiến đề xuất | Vai trò mời nhận | Tiêu chí kiểm lại |
|---|---|---|---|
| Bản tham chiếu mở trang chủ, còn `/map` và `/login` trả 404. [HTTP](../W5/deploy.md) | Đưa kiểm tra direct URL và reload của SPA vào lần xác nhận bản bàn giao, ghi URL cùng SHA FE/BE. | DevOps và QA | Kiểm tra `/map` và `/login` trên bản tích hợp trước buổi demo. Lưu mã HTTP và kết quả đăng nhập quay lại đích. |
| TC-03-B từng timeout ở lượt chạy bộ test và đạt khi chạy riêng lúc 08:15. [Kết quả demo](final.md) | Tách smoke test ngắn khỏi build, lưu trace khi TC-03-B lỗi và chạy lặp lại trên cùng SHA để phân biệt rủi ro môi trường với lỗi frontend. | Dev và QA | Ghi kết quả từng lượt, số lần timeout, request gợi ý và tình trạng Vite. |
| Ba viewport prototype đã đạt, phần Figma mới kiểm bố cục. [Đối chiếu UX](../W2/check.md) | Dùng một frame của bản đồ để thống nhất kích thước, focus và trạng thái tìm kiếm trước khi mở rộng review. | UX và BA | Lưu node ID cùng kiểm tra layer, trạng thái và thiết bị tương ứng. |
| Có kịch bản UAT và cách đo nhưng thiếu lượt thử thật. [Kế hoạch giá trị](value.md) | Chạy phiên thử có ghi mẫu số cho luồng tìm → mở tuyến sau khi bản tích hợp sẵn sàng. | PO và QA | Có phiếu ẩn danh, số lượt hợp lệ và thời gian theo cả hai công cụ. |

## Khung họp và biên bản

1. Cả nhóm đọc bảng quan sát và chọn một việc nên giữ, một việc cần đổi trong sprint tới.
2. Chọn tối đa hai thử nghiệm có người sẵn sàng nhận. Chốt hạn kiểm lại, điều kiện đạt và nơi lưu minh chứng.
3. Ghi ngày, người tham gia và quyết định từ buổi họp vào biên bản. Mở action trong backlog để theo dõi lại ở sprint review.

| Ngày và người tham gia | Quyết định của nhóm | Người nhận việc | Hạn kiểm lại | Minh chứng và kết quả |
|---|---|---|---|---|
| Chờ cuộc họp | Chưa chốt | — | — | — |
