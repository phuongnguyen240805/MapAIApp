# W5-02 · Defect Log

Mỗi lỗi ghi ID, TC, môi trường, bước tái hiện, kỳ vọng, thực tế, mức ảnh hưởng, người xử lý, PR sửa và retest.

|Ngày / người|SHA / môi trường|Thực tế và quyết định|Minh chứng|Việc tiếp theo|
|---|---|---|---|---|
|—|—|Chưa xác minh|—|—|

## Phát hiện từ lint 25/12 (baseline f082019)
| ID | Mức | Phát hiện | Cách kiểm lại | Trạng thái |
|---|---|---|---|---|
| DEV-01 | Medium | SearchSuggestions xuất cả helper và component, vi phạm fast refresh | npm run lint | Open |
| DEV-02 | Medium | Explore đặt state trực tiếp trong effect | npm run lint | Open |
| DEV-03 | Low | Home, LocationManagement, mapServices có biến chưa dùng | npm run lint | Open |
| DEV-04 | Medium | 4 warning thiếu dependencies trong DirectionsPanel/Admin pages | npm run lint | Open |
| SEC-01 | Medium | validatePassword doc ghi 8 ký tự nhưng code chỉ 6; phía server chưa xác minh | unit test + review auth | Open |
| PERF-01 | Low | Bundle JS vượt cảnh báo 500 kB | npm run build | Open |

## Retest sau bản sửa frontend, ngày 25/12
- DEV-01, DEV-02, DEV-03: sửa lỗi lint; lint exit 0, 0 errors. DEV-02 thay effect reset pagination bằng việc reset trong handler thay đổi filter/từ khóa. Hành vi UI Explore vẫn cần kiểm thử trình duyệt.
- DEV-04: 4 cảnh báo hook dependency tồn tại, chưa xử lý.
- SEC-01 và PERF-01 vẫn mở.
- Không đóng lỗi UI hoặc API chưa được kiểm thử; kết quả chỉ xác nhận lint, build và 4 unit tests.

## Phát hiện tiếp theo

| ID | Điều kiện kiểm lại | Kết quả |
|---|---|---|
| DEV-05 · TC-03-B | Tại ô tìm kiếm bản đồ, cho request A trả trễ hơn B, nhập lần lượt A rồi B | Sửa tại `bc48f65`. Kiểm lại trên Edge tại `564a9ce` đạt phần thứ tự trả về và xóa truy vấn. Trạng thái Partial/Empty còn chờ |
| DEV-06 · TC-07-A | Mở `/map` khi chưa đăng nhập, gửi form hợp lệ | Ở `ec6bf90` điều hướng rơi về trang chủ. Đã sửa tại `564a9ce`. Kiểm lại bằng fixture trên Edge quay về đúng URL có query |
| DEP-01 · W5-04 | HTTP GET trực tiếp `/map`, `/login` và `/trip-planner` ở URL demo dẫn trong Dot | Cả ba trả 404 ngày 25/12/2026, trong khi `/` trả 200. Cần xác nhận dự án và SHA deployment để xác định nguyên nhân |
