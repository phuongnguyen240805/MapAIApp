# MapAI · PRD 0.1 · Chờ nhóm duyệt
## Product Vision
Giúp khách tự túc khám phá Đà Nẵng từ một câu hỏi tiếng Việt đến một điểm đến có thể ghé thăm, ngay trên cùng bản đồ.

## Value Proposition
Khách chưa biết tên quán có thể mô tả nhu cầu, đối chiếu nguồn thông tin và mở đường mà không phải chép địa chỉ qua ứng dụng khác.

## Phạm vi và chỉ số
Ưu tiên P1, kiểm tra thêm P2 và P3. Đo tỷ lệ tự hoàn thành tìm → xem → mở đường, tỷ lệ thẻ có nguồn (mục tiêu 100%), số dữ liệu bịa (0), số lần báo lưu thành công khi máy chủ chưa xác nhận (0). Đánh giá trên 390×844, 1024×768 và 1440×900. Mục tiêu chưa phải số đo.

|Yêu cầu|Hành vi và ngoại lệ|Story|Nghiệm thu|
|---|---|---|---|
|FR01 Bản đồ|Khách mở bản đồ, thử lại khi tải lỗi|US-02|TC-02-A/B|
|FR02 Tìm kiếm|Đồng bộ ghim và thẻ, bỏ kết quả cũ về muộn|US-03|TC-03-A/B|
|FR03 Chi tiết|Hiện nguồn và nhãn thiếu dữ liệu|US-04|TC-04-A/B|
|FR04 Trợ lý|Hỏi lại nếu thiếu khu vực, giữ câu khi lỗi|US-05|TC-05-A/B|
|FR05 Đường đi|Chọn điểm đầu thủ công khi từ chối GPS|US-06|TC-06-A/B|
|FR06 Tài khoản|Đăng ký, đăng nhập, đăng xuất và báo lỗi tại trường|US-07|TC-07-A/B|
|FR07 Yêu thích|Khôi phục đúng điểm sau đăng nhập, đợi máy chủ xác nhận|US-08|TC-08-A/B|

## Điều kiện phát hành
US-01 kiểm tra thiết kế, US-09 kiểm tra bàn phím và responsive, US-10 kiểm tra HTTPS và truy cập đường dẫn trực tiếp. Áp dụng BR-01..05 trong BA và NFR trong PAD. Xem [backlog và RTM](../sources/backlog.md).

## Quyết định cần PO xác nhận
Đặt tour, thanh toán ngoài MVP. Offline, đóng góp và đánh giá thuộc nhóm mở rộng. README repo có đề cập MapTiler và Admin, còn tài liệu đề xuất OpenFreeMap và phạm vi hẹp hơn. Đối chiếu cấu hình và bản phát hành trước khi chốt.
Trip Planner chưa được xác nhận trong 10 story. Nếu đưa vào MVP, thêm US-11 “Là khách tự túc, tôi muốn sắp xếp điểm đến theo ngày để theo dõi chuyến đi.” Khi thêm hai điểm rồi đổi thứ tự và tải lại, thứ tự mới phải được giữ. Khi lưu lỗi, giữ bản nháp và cho thử lại. Sau khi duyệt, cập nhật journey, ERD, API, RTM và test.

## Baseline reconciliation 25/12
Snapshot nguồn đã được xác định: f082019. FR01–06 có code frontend; FR07 chưa có evidence đủ. Các flow Trip Planner, offline và Capacitor trong Discovery thuộc nhánh khác, không tự thêm vào phạm vi baseline. Figma live chưa truy cập được; prototype HTML là minh họa, không thay thế kiểm thử.
