# Báo cáo kiểm thử MapAIApp

Ghi SHA, môi trường, thiết bị, ngày và người kiểm tra trước mỗi đợt. Tính tỷ lệ đạt trên số ca đã chạy và báo riêng số chưa chạy.

|Case|Trạng thái|Thực tế|Log / lỗi|
|---|---|---|---|
|TC-01-A|Chưa chạy|—|—|
|TC-01-B|Đạt một phần|Prototype tìm và mở tuyến mẫu ở ba viewport. Chưa chạy toàn bộ PF-01–06.|[Prototype](../W2/check.md)|
|TC-02-A|Chưa chạy|—|—|
|TC-02-B|Chưa chạy|—|—|
|TC-03-A|Chưa chạy|—|—|
|TC-03-B|Đạt một phần|Browser giữ kết quả B khi A trả sau và xóa được gợi ý. Chưa kiểm phân biệt Partial và Empty.|DEV-05|
|TC-04-A|Chưa chạy|—|—|
|TC-04-B|Chưa chạy|—|—|
|TC-05-A|Chưa chạy|—|—|
|TC-05-B|Chưa chạy|—|—|
|TC-06-A|Chưa chạy|—|—|
|TC-06-B|Chưa chạy|—|—|
|TC-07-A|Đạt một phần|Đăng nhập giả lập quay lại đúng path và query bản đồ. Chưa chạy đăng ký, đăng xuất và server thật.|DEV-06|
|TC-07-B|Đạt một phần|UI hiển thị lỗi và giữ email. Chưa kiểm thông báo theo trường và log trên môi trường thật.|[Ca trình duyệt](../../../tests/browser/map.spec.js)|
|TC-08-A|Chưa chạy|—|—|
|TC-08-B|Chưa chạy|—|—|
|TC-09-A|Chưa chạy|—|—|
|TC-09-B|Chưa chạy|—|—|
|TC-10-A|Bị chặn|Trang chủ URL tham chiếu 200. Truy cập trực tiếp /map, /login và /trip-planner đều 404. Chưa xác định SHA deploy.|[Kết quả GET](deploy.md)|
|TC-10-B|Chưa chạy|—|—|

## Kiểm tra kỹ thuật độc lập (không thay cho 20 AC)
| Kiểm tra | Kết quả | Ghi chú |
|---|---|---|
| npm ci | PASS | 245 packages |
| npm run build | PASS | Vite 8.0.1, cảnh báo size bundle |
| npm run lint | FAIL | 6 errors / 4 warnings |
| node --test tests/validators.test.js | PASS | 4/4 ca; không phải integration |
| 20 ca nghiệm thu | Chưa chạy | Không có backend/credentials và thiết bị thật |
| Smoke HTTP Vite preview | PASS | /, /map, /login, /explore trả 200; không phải browser E2E |

## Retest ngày 25/12 sau bản sửa lint
| Kiểm tra | Kết quả | Giới hạn |
|---|---|---|
| npm ci | PASS | Cài dependency |
| npm run lint | PASS (exit 0) | 0 errors; 4 warnings cũ |
| npm test | PASS 4/4 | Unit validator, không phải E2E |
| npm run build | PASS | Cảnh báo bundle vẫn còn |
| Explore UI / API / UAT | Chưa chạy | Chưa có môi trường browser + backend đã xác minh |

## Lượt kiểm tra tại 2a1149f

`npm test` đạt 7/7 (4 unit validator và 3 service/HTTP client với fixture). `npm run build` đạt, còn cảnh báo kích thước bundle. `npm run lint` exit 0, còn 4 cảnh báo cũ. Kết quả fixture và compile được ghi riêng với 20 AC. Xem [kết quả chi tiết](../W4/results.md).

## Lượt kiểm tra tại 564a9ce

Có 4/20 TC đã kiểm một phần, 1/20 bị chặn bởi môi trường và 15/20 chưa chạy. Bộ kiểm tự động đạt 7/7 ca Node và 5/5 ca trình duyệt. Xem [phạm vi fixture và cách chạy](../W4/results.md#kiểm-thử-trình-duyệt-tại-564a9ce).

Lần rà ngày 26/12/2026 có kết quả build, test và các lượt chạy lại TC-03-B tại [báo cáo bàn giao tuần 6](../W6/final.md). Hai báo cáo ghi kết quả theo từng lượt kiểm tra và cùng giới hạn về môi trường tích hợp.
