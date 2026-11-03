# MapAI — User Journey và tính năng

**Tình huống chính:** Khách lần đầu đến Đà Nẵng muốn tìm một chỗ ăn phù hợp trong khu vực đang xem, cân nhắc thông tin rồi mở đường đi. Luồng tương tự có thể áp dụng cho nhu cầu tham quan và vui chơi.

**Persona:** [P1 — Khách lần đầu đến Đà Nẵng](personas.md).

## 1. Hành trình dự kiến

| Bước | Người dùng muốn làm gì | Điểm vướng cần kiểm chứng | MapAI hỗ trợ | Quan sát khi thử |
|---|---|---|---|---|
| 1. Mở bản đồ | Xác định khu vực muốn khám phá. | Chưa quen khu vực hoặc chưa biết đặt điểm xuất phát ở đâu. | F1 — Mở bản đồ và chọn khu vực. | Có xác định được khu vực cần tìm không? |
| 2. Tìm địa điểm | Nhập tên, từ khóa hoặc mô tả nhu cầu bằng câu tự nhiên. | Khó diễn đạt nhu cầu thành từ khóa khi chưa biết tên địa điểm. | F2 — Tìm kiếm hoặc F5 — hỏi trợ lý AI. | Câu nhập đầu tiên là gì? Người dùng sửa mấy lần? |
| 3. Cân nhắc kết quả | Đọc mô tả và đối chiếu vị trí để chọn một nơi. | Thông tin chưa đủ rõ để phân biệt các kết quả. | F3 — Xem chi tiết địa điểm và vị trí trên bản đồ. | Chọn nơi nào? Dựa vào thông tin nào? |
| 4. Xem đường đi | Kiểm tra cách di chuyển từ điểm xuất phát đến nơi đã chọn. | Chưa rõ địa điểm có thuận tiện để ghé không. | F4 — Xem tuyến đường. | Có tự mở được tuyến đường đến đúng địa điểm không? |

Trợ lý AI có thể được dùng ngay ở bước tìm kiếm hoặc khi người dùng muốn xem thêm gợi ý. Cả hai cách đều quay về bước xem thông tin, chọn địa điểm và xem đường đi.

## 2. Product Backlog sơ bộ

| Mã | Hạng mục | Ưu tiên đề xuất | Tiêu chí chấp nhận sơ bộ |
|---|---|---|---|
| F1 | Bản đồ và khu vực khám phá | Cốt lõi | Khi mở bản đồ Đà Nẵng và chọn một khu vực, người dùng thấy khu vực đang xem. Khi có kết quả, các vị trí tương ứng xuất hiện trên bản đồ. |
| F2 | Tìm kiếm theo tên hoặc từ khóa | Cốt lõi | Khi người dùng nhập từ khóa có kết quả, hệ thống hiển thị danh sách để chọn. Khi chưa có kết quả, giao diện cho biết và cho phép sửa truy vấn. |
| F3 | Thông tin địa điểm | Cốt lõi | Khi chọn một địa điểm từ danh sách hoặc bản đồ, giao diện hiển thị tên, mô tả và vị trí tương ứng nếu có dữ liệu. |
| F4 | Xem tuyến đường | Cốt lõi | Khi chọn địa điểm và cung cấp điểm xuất phát, người dùng có thể xem tuyến đường. Nếu chưa có điểm xuất phát, giao diện cho phép nhập hoặc chọn điểm. |
| F5 | Gợi ý bằng trợ lý AI | Kiểm chứng cùng prototype | Với câu hỏi có nhu cầu và khu vực đủ rõ, người dùng nhận gợi ý có thể mở trên bản đồ. Nếu thiếu khu vực hoặc thông tin quan trọng, trợ lý hỏi lại để làm rõ. |

## 3. Kịch bản thử prototype

- **Tác vụ 1 — Từ khóa:** Tìm một địa điểm ăn uống trong khu vực đang xem, chọn kết quả phù hợp và mở đường đi từ nơi lưu trú.
- **Tác vụ 2 — Câu tự nhiên:** Tìm một nơi phù hợp với nhu cầu đã cho bằng câu tiếng Việt, sau đó kiểm tra một gợi ý trên bản đồ.
- **Trường hợp cần thử thêm:** Truy vấn không có kết quả, câu hỏi chưa rõ khu vực và tình huống người dùng chọn nhập điểm xuất phát thủ công.

Ghi lại kết quả theo từng tác vụ. Dùng các chỗ người dùng phải dừng, nhập lại hoặc cần được hướng dẫn để cập nhật prototype và Product Backlog.
