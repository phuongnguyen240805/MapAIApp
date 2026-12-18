# W6-04 · Product Value Assessment

## Câu hỏi và dữ liệu hiện có

MapAI có giúp khách tự túc lần đầu đến Đà Nẵng (`P1`) tự tìm một nơi phù hợp và mở tuyến mà ít phải nhập lại địa điểm hay đổi ứng dụng hơn? Căn cứ là cơ hội O1 và mục tiêu BG-01. Ngày 26/12/2026 có dữ liệu kỹ thuật về prototype ở ba viewport. Chưa có người thử cho bài so sánh, nên chưa có số đo giá trị. [Persona](../sources/personas.md) · [Discovery](../W1/discovery.md) · [Kết quả kỹ thuật](final.md)

## Giao thức so sánh

1. Chốt lần thử với PO khi có bản tích hợp và nguồn dữ liệu thật đã xác nhận. Ghi SHA, URL, thiết bị, kết nối, công cụ đối chứng do người tham gia thường dùng và ngưỡng thời gian do nhóm thống nhất trước.
2. Dùng hai tình huống tương đương, ví dụ tìm một quán cà phê gần chỗ ở đã cho và mở tuyến đi bộ từ chỗ ở. Chuẩn bị trước điểm xuất phát, vùng chấp nhận và điều kiện xác nhận đúng điểm đến. Chia lượt MapAI trước và công cụ quen thuộc trước để giảm hiệu ứng học thứ tự.
3. Bắt đầu tính giờ khi người thử đọc xong đề bài. Dừng khi mở đúng tuyến hoặc chạm ngưỡng. Ghi tác vụ hoàn thành độc lập, hoàn thành có trợ giúp, sai điểm đến hoặc bỏ dở, cùng lần nhập lại địa điểm và lần đổi ứng dụng. Tách thử nghiệm với prototype nếu cần chạy thử phiếu ghi.
4. Tổng hợp theo công cụ, công bố số người và số lượt. Giữ lượt thất bại trong mẫu số tỷ lệ hoàn thành. Chỉ tính trung vị thời gian trên lượt hoàn thành và ghi số lượt đi kèm. Mô tả giới hạn người thử, thiết bị và dữ liệu.

| Mục tiêu | Cách đo | Dữ liệu tuần 6 |
|---|---|---|
| BG-01 · Tìm và chỉ đường liền mạch | Lượt tự mở đúng tuyến / tổng lượt hợp lệ, trung vị thời gian trên lượt hoàn thành, số lần đổi ứng dụng và nhập lại đích. Ngưỡng `≥80%` tự hoàn thành là đề xuất cần PO chốt. | Chưa đo ở người dùng cho cả MapAI và công cụ đối chứng. |
| BG-02 · Minh bạch nguồn | Thẻ có nhãn đúng / tổng thẻ kiểm tra, số trường AI suy diễn / tổng trường thiếu được thử. Mục tiêu trong BA là 100% nhãn đúng và 0% trường suy diễn. | Cần mẫu thẻ và câu trả lời trên API tích hợp. |
| BG-03 · Toàn vẹn dữ liệu yêu thích | Lần lưu/bỏ lưu báo đúng sau ACK và đúng chủ sở hữu / tổng lần thử lưu/bỏ lưu. | FR07 thuộc backlog của snapshot. Chờ phạm vi và môi trường có lưu thực. |
| BG-04 · Chất lượng bản bàn giao | Tỷ lệ ca viewport, bàn phím và đường dẫn HTTPS đạt trên bản xác định được SHA. | Có ba ca viewport prototype đạt. Cần kiểm bàn phím, URL/SHA bàn giao và các tiêu chí còn lại trên bản tích hợp. |

## Phiếu ghi một lượt

| Mã người thử | Công cụ và thứ tự | Mã tác vụ | Hoàn thành và mức hỗ trợ | Thời gian giây | Đổi ứng dụng / nhập lại | Quan sát ẩn danh |
|---|---|---|---|---:|---|---|
| Chờ dữ liệu | — | — | — | — | — | — |

Sau khi có dữ liệu cả hai công cụ, báo chênh lệch tỷ lệ hoàn thành theo điểm phần trăm, chênh lệch trung vị theo giây và số lần đổi công cụ. Nếu không đủ lượt để so, ghi số dữ liệu thực có và quyết định của PO về lượt thử tiếp theo. [Mục tiêu BG](../sources/BA.md) · [Kịch bản UAT](../W5/uat.md)
