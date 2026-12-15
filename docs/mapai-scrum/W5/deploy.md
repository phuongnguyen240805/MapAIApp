# W5-04 · Deployed MVP

Kiểm tra HTTPS, truy cập trực tiếp và tải lại /trip-planner nếu được duyệt. Ghi URL, mã HTTP, SHA, kết quả trên điện thoại và cách rollback.

|Ngày / người|SHA / môi trường|Thực tế và quyết định|Minh chứng|Việc tiếp theo|
|---|---|---|---|---|
|—|—|Chưa xác minh|—|—|

## GET kiểm tra ngày 25/12/2026

| URL tham chiếu từ Dot | HTTP |
|---|---:|
| [Trang chủ](https://mapai-test.phupc-23ite.workers.dev/) | 200 |
| [Truy cập trực tiếp bản đồ](https://mapai-test.phupc-23ite.workers.dev/map) | 404 |
| [Truy cập trực tiếp đăng nhập](https://mapai-test.phupc-23ite.workers.dev/login) | 404 |
| [Truy cập trực tiếp Trip Planner](https://mapai-test.phupc-23ite.workers.dev/trip-planner) | 404 |

Đã kiểm tra qua HTTPS. Chưa xác định SHA đang deploy, backend và route thuộc baseline MapAIApp. Điều kiện bàn giao là ghi URL + SHA đúng bản, sau đó kiểm tải lại `/map`, tài khoản demo và luồng tìm → xem → mở đường. Chỉ áp dụng Trip Planner khi phát hành bản có route này.
