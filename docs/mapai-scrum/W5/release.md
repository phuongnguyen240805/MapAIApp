# W5-05 · Release Notes

Ghi tag, SHA, ngày phát hành thực, thay đổi theo US, lỗi đã sửa, hạn chế còn lại và bản ổn định có thể quay về.

|Ngày / người|SHA / môi trường|Thực tế và quyết định|Minh chứng|Việc tiếp theo|
|---|---|---|---|---|
|—|—|Chưa xác minh|—|—|

## Nhập baseline và tài liệu (25/12)
Import frontend f082019, đưa source và công cụ SDLC vào repo đích, bổ sung bốn unit test validators. Lint ban đầu thất bại và đã được sửa trong [PR #3](https://github.com/phuongnguyen240805/MapAIApp/pull/3).

## Bản xem xét

- US-03: bỏ qua gợi ý về muộn khi đổi hoặc xóa từ khóa (`bc48f65`).
- US-03, US-05, US-06: thêm ba bài kiểm tra fixture cho search, route và lỗi AI (`2a1149f`).
- US-07: đăng nhập quay lại URL bản đồ đã yêu cầu. Ca hồi quy, tìm kiếm đảo thứ tự và prototype đều chạy qua Playwright (`564a9ce`).
- Lint exit 0 với bốn cảnh báo, 7/7 test và build đạt. Bản triển khai và UAT đang chờ xác nhận. Mốc đối chiếu trước thay đổi là `ab9dc8e`.
