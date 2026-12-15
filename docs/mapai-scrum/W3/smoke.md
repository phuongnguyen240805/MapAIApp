# W3-04 · Initial working application

Mở bản build, thử tìm một điểm và xem chi tiết. Ghi URL, SHA, ảnh màn hình và lỗi nếu có.

|Ngày / người|SHA / môi trường|Thực tế và quyết định|Minh chứng|Việc tiếp theo|
|---|---|---|---|---|
|—|—|Chưa xác minh|—|—|

## Smoke check local 25/12/2026
Vite preview sau build; HTTP GET /, /map, /login và /explore đều 200; root HTML có React mount.
Đây chỉ là kiểm tra phục vụ SPA và fallback trên local, không chứng minh trình duyệt render thành công, session login hay API thực.

## Smoke trình duyệt tại 564a9ce

Playwright chạy Vite và Edge trên Windows ngày 25/12/2026. Mở trực tiếp `/map?lat=16.06&lng=108.22` khi chưa đăng nhập được đưa tới `/login`. Phản hồi lỗi giả lập hiển thị trong giao diện. Sau khi đăng nhập thử, trình duyệt quay lại URL bản đồ có đủ query và hiển thị ô tìm địa điểm. Xem [ca kiểm](../../../tests/browser/map.spec.js) và [cách chạy](../W4/results.md#kiểm-thử-trình-duyệt-tại-564a9ce).
