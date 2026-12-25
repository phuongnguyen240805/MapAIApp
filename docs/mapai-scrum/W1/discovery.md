# Khám phá nhu cầu ở Đà Nẵng
Bản tổng hợp hồi cứu từ [BA](../sources/BA.md), [project intake](../sources/project-intake.md) và [persona](../sources/personas.md) trong Discovery. Mức ưu tiên dưới đây là giả thuyết để PO thảo luận.

|Cơ hội|Ai gặp và hậu quả|Ưu tiên đề xuất|Cách bác bỏ giả thuyết|
|---|---|---|---|
|O1 Chuyển ứng dụng nhiều lần|P1 phải nhập lại địa chỉ khi xem đường|1, ảnh hưởng toàn hành trình|Quan sát khách hoàn thành dễ dàng trong công cụ sẵn có|
|O2 Không biết tên quán|P1 khó tìm bằng từ khóa|2, ảnh hưởng bước đầu|So sánh số lần sửa câu khi dùng từ khóa và AI|
|O3 Thiếu nguồn thông tin|P2, P3 khó đánh giá độ tin cậy|3, ảnh hưởng lựa chọn|Quan sát việc gắn nguồn có làm thay đổi quyết định|

## Problem Statement
Khách tự túc lần đầu tới Đà Nẵng biết nhu cầu nhưng chưa biết tên điểm đến. Khi thông tin bị phân tán, họ dễ mất ngữ cảnh giữa lúc tìm, chọn và mở đường.

## Opportunity Canvas
- Nhóm chính là P1. Lựa chọn hiện tại gồm Google Maps, Tripadvisor và bài giới thiệu du lịch.
- Cơ hội O1 kết nối tìm kiếm, so sánh và chỉ đường. O2 và O3 hỗ trợ chọn nơi khi chưa biết tên.
- Thử nghiệm tối thiểu dùng hai tác vụ cùng độ khó, đổi thứ tự giữa các người thử. Một tác vụ dùng công cụ quen thuộc và một dùng MapAI.
- Giá trị kỳ vọng là tự mở đúng tuyến mà không nhập lại điểm đến. Đo số lượt tự hoàn thành / tổng lượt, số lần đổi ứng dụng và thời gian. Xem BG-01 đến BG-04 trong BA.
- Rủi ro gồm thiếu dữ liệu địa điểm, GPS bị từ chối và AI gợi ý sai. Cho nhập điểm đầu thủ công, gắn nguồn và báo trường thiếu.

## Phiếu xác thực chưa thu dữ liệu
Nguồn [project intake §3](../sources/project-intake.md#3-nghiên-cứu-đã-thực-hiện) ghi nhận nghiên cứu đối chiếu Google Maps, Apple Maps, Tripadvisor và Danang Fantasticity. Đó là nghiên cứu thứ cấp. Hồ sơ hiện có chưa ghi số người được phỏng vấn, ngày khảo sát hoặc quan sát người dùng. P1, P2 và P3 là các nhóm giả định.

Hỏi về lần tìm quán gần nhất, bước khó nhất và cách họ quyết định. Xin phép ghi chép, dùng mã ẩn danh. Giao nhiệm vụ tìm nơi ăn tối gần chỗ ở và mở đường, tránh hướng dẫn thao tác.

|Mã / ngày|Công cụ|Hoàn thành độc lập|Giây / số lần đổi app|Ghi nhận thực tế|Nguồn đã ẩn danh|Quyết định|
|---|---|---|---|---|---|---|
|Chưa thu|—|—|—|—|—|—|

Tách quan sát khỏi suy diễn. Chỉ kết luận sau khi ghi số mẫu và giới hạn nghiên cứu.
